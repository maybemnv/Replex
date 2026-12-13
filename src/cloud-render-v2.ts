import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { z } from "zod";
import { canonicalJson } from "./canonical-json.js";
import { createCloudMediaSandbox, resolveCloudMediaExecutable } from "./cloud-media-policy.js";
import { resolveRenderFont } from "./render.js";
import {
  AssetHandleSchema,
  type AssetHandle,
} from "./schema-v2.js";
import {
  executeMediaExecutionJob,
  validateCompositionExecutionJob,
  type CompositionExecutionJob,
  type MediaExecutionOptions,
  type RenderArtifactV2,
} from "./render-v2.js";

const sha256Schema = z.string().regex(/^[a-f0-9]{64}$/);
const objectRefSchema = z.string().regex(/^object:\/\/[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*$/);
const MAX_OBJECT_BYTES = 256 * 1024 * 1024;
const MAX_BUNDLE_BYTES = 512 * 1024 * 1024;

const cloudObjectSchema = z.object({
  assetId: z.string().min(1),
  ref: objectRefSchema,
  sha256: sha256Schema,
  bytes: z.instanceof(Buffer).refine((value) => value.byteLength > 0 && value.byteLength <= MAX_OBJECT_BYTES, "cloud object exceeds the media limit"),
}).strict();

const jobEnvelopeSchema = z.object({
  jobVersion: z.literal(2),
  projectId: z.string().min(1),
  sourceRevisionId: z.string().min(1),
  sourceRevisionHash: sha256Schema,
  assetInputs: z.array(z.object({
    assetId: z.string().min(1),
    handle: AssetHandleSchema,
    kind: z.enum(["video", "audio", "image"]),
  }).passthrough()).min(1).max(4),
}).passthrough();

export const CloudRenderBundleSchema = z.object({
  version: z.literal(1),
  job: z.unknown(),
  objects: z.array(cloudObjectSchema).min(1).max(4),
}).strict();

export type CloudRenderObject = z.infer<typeof cloudObjectSchema>;
export type CloudRenderBundle = z.infer<typeof CloudRenderBundleSchema>;

export interface CloudRenderOptions extends Omit<MediaExecutionOptions, "processSandbox"> {
  /** Test and development hook. A real provider supplies its own private worker volume. */
  workerParentRoot?: string;
}

export interface CloudRenderResult {
  bundleHash: string;
  transportJobHash: string;
  outputRef: string;
  outputBytes: Buffer;
  receiptRef: string;
  receiptBytes: Buffer;
  artifact: RenderArtifactV2;
}

const digest = (value: string | Buffer): string => createHash("sha256").update(value).digest("hex");

function assertPortableJob(input: unknown): asserts input is CompositionExecutionJob {
  const job = jobEnvelopeSchema.parse(input);
  const serialized = JSON.stringify(input);
  const hostPath = serialized.match(/(?:^|["'])((?:[A-Za-z]:[\\/]|\/(?:Users|home|tmp|private|var|etc|Volumes|workspace|workspaces)\/))/im);
  if (hostPath) {
    throw new Error(`cloud render job must not contain host paths: ${hostPath[0]}`);
  }
  for (const inputAsset of job.assetInputs) {
    const handle = AssetHandleSchema.parse(inputAsset.handle);
    if (!objectRefSchema.safeParse(handle.ref).success) throw new Error("cloud render job requires object references");
    if (handle.assetId !== inputAsset.assetId) throw new Error("cloud render asset handle identity does not match its input");
  }
}

function bundleHash(bundle: CloudRenderBundle): string {
  return digest(canonicalJson({
    version: bundle.version,
    job: bundle.job,
    objects: bundle.objects.map(({ bytes: _bytes, ...metadata }) => metadata),
  }));
}

function validateBundle(input: CloudRenderBundle): CloudRenderBundle {
  const bundle = CloudRenderBundleSchema.parse(input);
  assertPortableJob(bundle.job);
  const job = jobEnvelopeSchema.parse(bundle.job);
  const expected = new Map(job.assetInputs.map(({ assetId, handle }) => [assetId, handle]));
  const refs = new Set<string>();
  let totalBytes = 0;
  for (const object of bundle.objects) {
    if (refs.has(object.ref)) throw new Error("cloud render object references must be unique");
    refs.add(object.ref);
    totalBytes += object.bytes.byteLength;
    if (totalBytes > MAX_BUNDLE_BYTES) throw new Error("cloud render bundle exceeds the media limit");
    if (digest(object.bytes) !== object.sha256) throw new Error(`cloud render object hash mismatch for ${object.assetId}`);
    const handle = expected.get(object.assetId);
    if (!handle || handle.ref !== object.ref || handle.sha256 !== object.sha256) {
      throw new Error(`cloud render object does not match asset input ${object.assetId}`);
    }
  }
  if (expected.size !== bundle.objects.length) throw new Error("cloud render bundle is missing an asset object");
  return { ...bundle, job: validateCompositionExecutionJob(bundle.job) };
}

export function createCloudRenderBundle(job: unknown, objects: readonly CloudRenderObject[]): CloudRenderBundle {
  return validateBundle(CloudRenderBundleSchema.parse({ version: 1, job, objects }));
}

function extensionFor(kind: "video" | "audio" | "image", ref: string): string {
  const extension = extname(ref).toLowerCase();
  if (extension && /^[.][a-z0-9]{1,8}$/.test(extension)) return extension;
  return kind === "video" ? ".mp4" : kind === "audio" ? ".wav" : ".png";
}

function rebaseJobForWorker(job: CompositionExecutionJob, refs: ReadonlyMap<string, string>): CompositionExecutionJob {
  const { jobHash: _transportJobHash, ...payload } = job;
  const workerPayload = {
    ...payload,
    assetInputs: job.assetInputs.map((input) => ({
      ...input,
      handle: { ...input.handle, ref: refs.get(input.assetId)! },
    })),
  };
  return Object.freeze({ ...workerPayload, jobHash: digest(canonicalJson(workerPayload)) }) as CompositionExecutionJob;
}

/** Executes a portable render package in a private worker directory and returns the output bytes. */
export async function executeCloudRenderBundle(input: CloudRenderBundle, options: CloudRenderOptions = {}): Promise<CloudRenderResult> {
  const bundle = validateBundle(input);
  const job = bundle.job as CompositionExecutionJob;
  const jobInputs = jobEnvelopeSchema.parse(job).assetInputs;
  const workerRoot = await realpath(await mkdtemp(join(options.workerParentRoot ?? tmpdir(), "replex-cloud-worker-")));
  try {
    const assetRoot = join(workerRoot, "assets");
    await mkdir(assetRoot, { recursive: true, mode: 0o700 });
    const objectsByAsset = new Map(bundle.objects.map((object) => [object.assetId, object]));
    const workerRefs = new Map<string, string>();
    const resolvedHandles: Array<AssetHandle & { path: string }> = [];
    for (const inputAsset of jobInputs) {
      const object = objectsByAsset.get(inputAsset.assetId);
      if (!object) throw new Error(`cloud render object is missing for ${inputAsset.assetId}`);
      const ref = `assets/${inputAsset.assetId}${extensionFor(inputAsset.kind, object.ref)}`;
      const path = join(workerRoot, ...ref.split("/"));
      await writeFile(path, object.bytes, { flag: "wx", mode: 0o600 });
      workerRefs.set(inputAsset.assetId, ref);
      resolvedHandles.push({ ...inputAsset.handle, ref, path });
    }
    const workerJob = rebaseJobForWorker(job, workerRefs);
    const authorization = {
      projectRoot: workerRoot,
      resolvedHandles,
      isRevisionCurrent: async (revisionId: string, revisionHash: string) => revisionId === workerJob.sourceRevisionId && revisionHash === workerJob.sourceRevisionHash,
    };
    const ffmpegPath = await resolveCloudMediaExecutable(options.ffmpegPath ?? process.env.REPLEX_FFMPEG_PATH ?? "ffmpeg");
    const ffprobePath = await resolveCloudMediaExecutable(options.ffprobePath ?? process.env.REPLEX_FFPROBE_PATH ?? "ffprobe");
    const fonts = job.layers.some((layer) => layer.kind === "text") ? [resolveRenderFont().file] : [];
    const processSandbox = await createCloudMediaSandbox(workerRoot, [ffmpegPath, ffprobePath], fonts);
    const { artifact } = await executeMediaExecutionJob(workerJob, authorization, { ...options, ffmpegPath, ffprobePath, processSandbox });
    const outputBytes = await readFile(join(workerRoot, artifact.ref));
    const outputRef = `object://replex-renders/${artifact.outputId}.mp4`;
    const localReceipt = await readFile(join(workerRoot, artifact.verification.evidenceRefs[0]!));
    if (digest(localReceipt) !== artifact.verification.evidenceSha256 || digest(outputBytes) !== artifact.sha256) throw new Error("cloud render output or receipt hash mismatch");
    const receiptRef = `object://replex-renders/${artifact.outputId}.json`;
    const receiptBytes = Buffer.from(`${canonicalJson({ ...JSON.parse(localReceipt.toString("utf8")), artifactRef: outputRef, transportJobHash: job.jobHash })}\n`);
    return {
      bundleHash: bundleHash(bundle),
      transportJobHash: job.jobHash,
      outputRef,
      outputBytes,
      receiptRef,
      receiptBytes,
      artifact: { ...artifact, ref: outputRef, verification: { ...artifact.verification, evidenceRefs: [receiptRef], evidenceSha256: digest(receiptBytes) } },
    };
  } finally {
    await rm(workerRoot, { recursive: true, force: true });
  }
}
