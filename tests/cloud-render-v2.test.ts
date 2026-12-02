import { createHash } from "node:crypto";
import { mkdtemp, readFile, readdir, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { buildCompositionExecutionJob, executeMediaExecutionJob } from "../src/render-v2.js";
import { ProjectV2Schema } from "../src/schema-v2.js";
import { semanticHashV2 } from "../src/operations-v2.js";
import { createCloudRenderBundle, executeCloudRenderBundle } from "../src/cloud-render-v2.js";
import { mediaAvailable, ffmpegPath, ffprobePath } from "./media.js";
import { projectWithClip } from "./service-fixture.js";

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

  it.skipIf(!mediaAvailable)("executes a verified render in a cleaned worker workspace", async () => {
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
    const result = await executeCloudRenderBundle(bundle, { ffmpegPath, ffprobePath, workerParentRoot: workerParent });

    expect(result.artifact.verification.status).toBe("passed");
    expect(result.artifact.sourceRevisionHash).toBe(cloudRevisionHash);
    expect(result.transportJobHash).toBe(cloudJob.jobHash);
    expect(result.artifact.renderJobHash).toMatch(/^[a-f0-9]{64}$/);
    expect(result.artifact.probe).toEqual(local.artifact.probe);
    expect(result.outputBytes).toEqual(await readFile(join(projectDirectory, local.artifact.ref)));
    expect(result.outputRef).toMatch(/^object:\/\//);
    expect(result.bundleHash).toMatch(/^[a-f0-9]{64}$/);
    expect(await readdir(workerParent)).toEqual([]);

    await expect(executeCloudRenderBundle(bundle, {
      ffmpegPath: "/missing/replex-ffmpeg",
      ffprobePath,
      workerParentRoot: workerParent,
    })).rejects.toThrow();
    expect(await readdir(workerParent)).toEqual([]);
  }, 300_000);
});
