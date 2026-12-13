import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { mkdtemp, readFile, readdir, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { buildCompositionExecutionJob, executeMediaExecutionJob } from "../src/render-v2.js";
import { ProjectV2Schema } from "../src/schema-v2.js";
import { semanticHashV2 } from "../src/operations-v2.js";
import { createCloudRenderBundle, executeCloudRenderBundle } from "../src/cloud-render-v2.js";
import { mediaAvailable, ffmpegPath, ffprobePath } from "./media.js";
import { projectWithClip } from "./service-fixture.js";
import { canonicalJson } from "../src/canonical-json.js";

describe("cloud render portability", () => {
  const roots: string[] = [];

  afterEach(async () => {
    await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
  });

  it("rejects host paths in a remote bundle", () => {
    expect(() => createCloudRenderBundle({
      jobVersion: 2,
      projectId: "project-cloud",
      sourceRevisionId: "revision-cloud",
      sourceRevisionHash: "a".repeat(64),
      assetInputs: [{ assetId: "asset-video", handle: { assetId: "asset-video", sha256: "b".repeat(64), ref: "/Users/manav/source.mp4" }, kind: "video", source: { hasAudio: false } }],
      jobHash: "c".repeat(64),
    }, [{ assetId: "asset-video", ref: "object://replex/asset-video.mp4", sha256: "d".repeat(64), bytes: Buffer.from("source") }])).toThrow();
  });

  it("rejects object bytes whose digest does not match the job handle", () => {
    expect(() => createCloudRenderBundle({
      jobVersion: 2,
      projectId: "project-cloud",
      sourceRevisionId: "revision-cloud",
      sourceRevisionHash: "a".repeat(64),
      assetInputs: [{ assetId: "asset-video", handle: { assetId: "asset-video", sha256: "b".repeat(64), ref: "object://replex/asset-video.mp4" }, kind: "video", source: { hasAudio: false } }],
      jobHash: "c".repeat(64),
    }, [{ assetId: "asset-video", ref: "object://replex/asset-video.mp4", sha256: "b".repeat(64), bytes: Buffer.from("source") }])).toThrow(/hash mismatch/);
  });

  it("rejects unsafe object references before worker startup", () => {
    expect(() => createCloudRenderBundle({
      jobVersion: 2,
      projectId: "project-cloud",
      sourceRevisionId: "revision-cloud",
      sourceRevisionHash: "a".repeat(64),
      assetInputs: [{ assetId: "asset-video", handle: { assetId: "asset-video", sha256: "b".repeat(64), ref: "object://replex/asset-video.mp4" }, kind: "video", source: { hasAudio: false } }],
      jobHash: "c".repeat(64),
    }, [{ assetId: "asset-video", ref: "object://replex/../asset-video.mp4", sha256: "b".repeat(64), bytes: Buffer.from("source") }])).toThrow();
  });

  it.skipIf(!mediaAvailable || process.platform !== "darwin")("executes a verified render in a cleaned worker workspace", async () => {
    const fixture = await projectWithClip(roots, "replex-cloud-render");
    const workerParent = await mkdtemp(join(tmpdir(), "replex-cloud-worker-parent-"));
    roots.push(workerParent);

    const projectDirectory = await realpath(join(fixture.workspaceRoot, "projects", createHash("sha256").update(fixture.projectId).digest("hex")));
    const project = ProjectV2Schema.parse(JSON.parse(await readFile(join(projectDirectory, "project.json"), "utf8")));
    const sourceAsset = project.assets[fixture.assetId]!;
    const sourcePath = join(projectDirectory, ...sourceAsset.path!.split("/"));
    const localHandle = { assetId: sourceAsset.id, sha256: sourceAsset.sha256, ref: sourceAsset.path! };
    const localResolvedHandle = { ...localHandle, path: sourcePath };
    const localJob = buildCompositionExecutionJob(project, [localHandle]);
    const local = await executeMediaExecutionJob(localJob, {
      projectRoot: projectDirectory,
      resolvedHandles: [localResolvedHandle],
      isRevisionCurrent: async () => true,
    }, { ffmpegPath, ffprobePath });

    const objectRef = `object://replex/${sourceAsset.id}.mp4`;
    const { path: _path, ...assetWithoutPath } = sourceAsset;
    const cloudProjectInput = ProjectV2Schema.parse({
      ...project,
      assets: { ...project.assets, [sourceAsset.id]: { ...assetWithoutPath, objectRef } },
    });
    const cloudRevisionHash = semanticHashV2(cloudProjectInput);
    const cloudProject = ProjectV2Schema.parse({
      ...cloudProjectInput,
      revisions: cloudProjectInput.revisions.map((revision) => revision.id === cloudProjectInput.currentRevisionId
        ? { ...revision, manifestSha256: cloudRevisionHash }
        : revision),
    });
    const cloudHandle = { assetId: sourceAsset.id, sha256: sourceAsset.sha256, ref: objectRef };
    const cloudJob = buildCompositionExecutionJob(cloudProject, [cloudHandle]);
    const bundle = createCloudRenderBundle(cloudJob, [{ assetId: sourceAsset.id, ref: objectRef, sha256: sourceAsset.sha256, bytes: await readFile(sourcePath) }]);
    expect(() => createCloudRenderBundle({ ...cloudJob, jobHash: "0".repeat(64) }, bundle.objects)).toThrow(/hash/);
    const { jobHash: _jobHash, ...payload } = cloudJob;
    const malformed = { ...payload, composition: { ...payload.composition, width: -1 } };
    expect(() => createCloudRenderBundle({ ...malformed, jobHash: createHash("sha256").update(canonicalJson(malformed)).digest("hex") }, bundle.objects)).toThrow();
    await expect(executeCloudRenderBundle({ ...bundle, job: { ...cloudJob, jobHash: "0".repeat(64) } }, { workerParentRoot: workerParent })).rejects.toThrow(/hash/);
    expect(await readdir(workerParent)).toEqual([]);
    const unsafeId = "../../outside";
    expect(() => createCloudRenderBundle({ ...cloudJob, assetInputs: cloudJob.assetInputs.map((input) => ({ ...input, assetId: unsafeId, handle: { ...input.handle, assetId: unsafeId } })) }, bundle.objects)).toThrow();
    const mutableJob = JSON.parse(JSON.stringify(cloudJob));
    const pending = executeCloudRenderBundle({ ...bundle, job: mutableJob }, { ffmpegPath, ffprobePath, workerParentRoot: workerParent });
    mutableJob.composition.width = 640;
    mutableJob.jobHash = "0".repeat(64);
    const result = await pending;

    expect(result.artifact.verification.status).toBe("passed");
    expect(result.artifact.sourceRevisionHash).toBe(cloudRevisionHash);
    expect(result.transportJobHash).toBe(cloudJob.jobHash);
    expect(result.artifact.renderJobHash).toMatch(/^[a-f0-9]{64}$/);
    expect(result.artifact.probe).toEqual(local.artifact.probe);
    expect(result.outputBytes).toEqual(await readFile(join(projectDirectory, local.artifact.ref)));
    expect(result.outputRef).toMatch(/^object:\/\//);
    expect(result.bundleHash).toMatch(/^[a-f0-9]{64}$/);
    expect(createHash("sha256").update(result.receiptBytes).digest("hex")).toBe(result.artifact.verification.evidenceSha256);
    expect(result.artifact.verification.evidenceRefs).toEqual([result.receiptRef]);
    const receipt = JSON.parse(result.receiptBytes.toString("utf8"));
    expect(receipt.artifactRef).toBe(result.outputRef);
    expect(receipt.artifactSha256).toBe(result.artifact.sha256);
    expect(receipt.renderJobHash).toBe(result.artifact.renderJobHash);
    expect(receipt.transportJobHash).toBe(cloudJob.jobHash);
    expect(await readdir(workerParent)).toEqual([]);

    await expect(executeCloudRenderBundle(bundle, {
      ffmpegPath: "/missing/replex-ffmpeg",
      ffprobePath,
      workerParentRoot: workerParent,
    })).rejects.toThrow();
    expect(await readdir(workerParent)).toEqual([]);
  }, 300_000);

  it.skipIf(!mediaAvailable || process.platform !== "darwin")("rejects secondary media outside the worker and denies decoder network access", async () => {
    const workerParent = await mkdtemp(join(tmpdir(), "replex-cloud-isolation-"));
    roots.push(workerParent);
    const externalMedia = resolve("Docs/v2/research/ffmpeg-skill-v1.26.0/fixtures/synthetic-2s-320x180.mp4");
    const mediaBytes = await readFile(externalMedia);
    let requests = 0;
    const server = createServer((_request, response) => { requests++; response.end(mediaBytes); });
    await new Promise<void>((resolvePromise) => server.listen(0, "127.0.0.1", resolvePromise));
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("test server has no address");
    try {
      for (const source of [externalMedia, `http://127.0.0.1:${address.port}/source.mp4`]) {
        const bytes = Buffer.from(`#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-TARGETDURATION:2\n#EXT-X-MEDIA-SEQUENCE:0\n#EXTINF:2.0,\n${source}\n#EXT-X-ENDLIST\n`);
        const sha256 = createHash("sha256").update(bytes).digest("hex");
        const ref = "object://synthetic/asset-a.m3u8";
        const payload = {
          jobVersion: 2, projectId: "project-a", sourceRevisionId: "revision-a", sourceRevisionHash: "a".repeat(64),
          assetInputs: [{ assetId: "asset-a", handle: { assetId: "asset-a", ref, sha256 }, kind: "video", source: { width: 320, height: 180, durationMs: 2000, hasAudio: false } }],
          composition: { width: 320, height: 180, fps: 24, durationMs: 1000, outputDurationMs: 1000 },
          videoClips: [{ id: "clip-a", assetId: "asset-a", timelineStartMs: 0, sourceInMs: 0, sourceOutMs: 1000, speed: 1, transform: { x: 0, y: 0, scale: 1, rotation: 0, anchorX: 0.5, anchorY: 0.5 }, opacity: 1, audioGainDb: 0, muted: false }],
          layers: [],
        };
        const job = { ...payload, jobHash: createHash("sha256").update(canonicalJson(payload)).digest("hex") };
        const bundle = createCloudRenderBundle(job, [{ assetId: "asset-a", ref, sha256, bytes }]);
        await expect(executeCloudRenderBundle(bundle, { ffmpegPath, ffprobePath, workerParentRoot: workerParent }).then(() => "rendered")).rejects.toThrow();
        expect(await readdir(workerParent)).toEqual([]);
      }
      expect(requests).toBe(0);
    } finally {
      await new Promise<void>((resolvePromise, reject) => server.close((error) => error ? reject(error) : resolvePromise()));
    }
  }, 60_000);
});
