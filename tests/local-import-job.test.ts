import { createHash } from "node:crypto";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LocalExecutor } from "../src/service/executor.js";
import { LocalProjectService } from "../src/service/local.js";
import { LocalProjectStore } from "../src/service/project-store.js";
import { authorizeLocalImport, importLocalAssetV2, LocalImportError } from "../src/import-v2.js";
import { ffmpegPath, ffprobePath, mediaAvailable } from "./media.js";

describe("local asset import jobs", () => {
  let roots: string[] = [];
  afterEach(async () => {
    vi.useRealTimers();
    await Promise.all(roots.map((root) => rm(root, { recursive: true, force: true })));
    roots = [];
  });

  async function setup(media?: { ffmpegPath?: string; ffprobePath?: string }) {
    const workspace = await mkdtemp(join(tmpdir(), "replex-v2-702-workspace-"));
    const sourceRoot = await mkdtemp(join(tmpdir(), "replex-v2-702-source-"));
    roots.push(workspace, sourceRoot);
    const sourcePath = join(sourceRoot, "fixture.mp4");
    const fixture = spawnSync(ffmpegPath, ["-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc2=size=160x90:rate=8:duration=1", "-c:v", "libx264", "-pix_fmt", "yuv420p", sourcePath], { windowsHide: true, shell: false, timeout: 30_000 });
    expect(fixture.status, fixture.stderr?.toString()).toBe(0);
    const executor = new LocalExecutor({ workspaceRoot: workspace, media });
    await executor.start();
    const project = await executor.createProject({ contractVersion: "v1", idempotencyKey: "create-import-project", name: "Import job" });
    return { executor, project, sourceRoot, sourcePath };
  }

  it.skipIf(!mediaAvailable)("honors configured import tools instead of falling back to the environment", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup({ ffprobePath: "/nonexistent/replex-configured-ffprobe" });
    try {
      const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
      const submitted = await executor.submitImportAsset({
        contractVersion: "v1", idempotencyKey: "configured-import-tools", projectId: project.projectId,
        baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename,
      });
      expect(await executor.waitForJob(submitted.id, 30_000)).toMatchObject({ state: "failed" });
      expect((await executor.openProject({ contractVersion: "v1", idempotencyKey: "configured-import-open", projectId: project.projectId, revisionId: project.revisionId })).assets).toHaveLength(0);
    } finally {
      await executor.stop();
    }
  }, 60_000);

  it.skipIf(!mediaAvailable)("imports with explicit tools when environment fallbacks are unusable", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup({ ffmpegPath, ffprobePath });
    vi.stubEnv("REPLEX_FFMPEG_PATH", "/nonexistent/replex-fallback-ffmpeg");
    vi.stubEnv("REPLEX_FFPROBE_PATH", "/nonexistent/replex-fallback-ffprobe");
    try {
      const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
      const submitted = await executor.submitImportAsset({
        contractVersion: "v1", idempotencyKey: "explicit-import-tools", projectId: project.projectId,
        baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename,
      });
      expect(await executor.waitForJob(submitted.id, 30_000)).toMatchObject({ state: "succeeded" });
    } finally {
      vi.unstubAllEnvs();
      await executor.stop();
    }
  }, 60_000);

  it.skipIf(!mediaAvailable)("imports deterministic media through the service and publishes one asset revision", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup();
    const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
    expect(source).toMatchObject({ token: expect.any(String), filename: "fixture.mp4" });
    const submitted = await executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "import-fixture", projectId: project.projectId, baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename });
    const completed = await executor.waitForJob(submitted.id, 30_000);
    expect(completed).toMatchObject({ state: "succeeded", result: { assetId: expect.any(String) } });
    if (completed.state !== "succeeded") throw new Error("import did not succeed");
    const snapshot = await executor.openProject({ contractVersion: "v1", idempotencyKey: "open-imported", projectId: project.projectId, revisionId: completed.result.revisionId ?? project.revisionId });
    expect(snapshot.assets).toHaveLength(1);
    expect(snapshot.summary.currentRevisionId).not.toBe(project.revisionId);
    expect((await executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "import-fixture", projectId: project.projectId, baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename })).id).toBe(submitted.id);
    await expect(executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "reuse-consumed-token", projectId: project.projectId, baseRevisionId: completed.result.revisionId!, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename })).rejects.toMatchObject({ code: "VALIDATION_FAILED" });
    await executor.stop();
  }, 60_000);

  it.skipIf(!mediaAvailable)("reserves an authorized source token for the first queued import", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup();
    vi.useFakeTimers();
    try {
      const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
      const first = await executor.submitImportAsset({
        contractVersion: "v1", idempotencyKey: "reserve-first-import", projectId: project.projectId,
        baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename,
      });

      await expect(executor.submitImportAsset({
        contractVersion: "v1", idempotencyKey: "reserve-second-import", projectId: project.projectId,
        baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename,
      })).rejects.toMatchObject({ code: "VALIDATION_FAILED" });
      expect((await executor.getJob(first.id)).state).toBe("queued");
    } finally {
      vi.useRealTimers();
      await executor.stop();
    }
  }, 60_000);

  it.skipIf(!mediaAvailable)("reports an import timeout as a failed job", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup();
    const importAsset = vi.spyOn(LocalProjectService.prototype, "importAsset")
      .mockRejectedValue(new LocalImportError("IMPORT_TIMEOUT", "probe exceeded its deadline"));
    try {
      const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
      const submitted = await executor.submitImportAsset({
        contractVersion: "v1", idempotencyKey: "timeout-import", projectId: project.projectId,
        baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename,
      });

      expect(await executor.waitForJob(submitted.id, 30_000)).toMatchObject({
        state: "failed",
        error: { code: "EXECUTION_FAILED", retryable: true },
      });
    } finally {
      importAsset.mockRestore();
      await executor.stop();
    }
  }, 60_000);

  it.skipIf(!mediaAvailable)("cancels a running import without publishing bytes or a revision", async () => {
    const { executor, project, sourceRoot } = await setup();
    let unsubscribe = () => {};
    try {
      const sourcePath = join(sourceRoot, "slow-fixture.mp4");
      const fixture = spawnSync(ffmpegPath, ["-nostdin", "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "testsrc2=size=3840x2160:rate=60:duration=10", "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p", sourcePath], { windowsHide: true, shell: false, timeout: 60_000 });
      expect(fixture.status, fixture.stderr?.toString()).toBe(0);
      const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
      const events: Array<{ type: string; job?: { id: string; state: string } }> = [];
      unsubscribe = executor.onEvent((event) => events.push(event));
      const submitted = await executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "cancel-running-import", projectId: project.projectId, baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename });
      const deadline = Date.now() + 15_000;
      for (;;) {
        const current = await executor.getJob(submitted.id);
        if (current.state === "running") break;
        if (current.state !== "queued" && current.state !== "cancelling") throw new Error("import completed before the running state was observed");
        if (Date.now() >= deadline) throw new Error("import did not enter the running state");
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
      const projectRoot = await new LocalProjectStore(roots[0]!).projectRoot(project.projectId);
      const assetsBefore = await readdir(join(projectRoot, "media", "assets")).catch(() => [] as string[]);
      await executor.cancelJob({ contractVersion: "v1", idempotencyKey: "cancel-running-import-request", projectId: project.projectId, jobId: submitted.id });
      expect(await executor.waitForJob(submitted.id, 30_000)).toMatchObject({ state: "cancelled" });
      expect(events.some((event) => event.type === "job.updated" && event.job?.id === submitted.id && event.job.state === "cancelled")).toBe(true);
      const snapshot = await executor.openProject({ contractVersion: "v1", idempotencyKey: "open-after-running-cancel", projectId: project.projectId, revisionId: project.revisionId });
      expect(snapshot.summary.currentRevisionId).toBe(project.revisionId);
      expect(snapshot.assets).toHaveLength(0);
      expect(await readdir(join(projectRoot, "media", "assets")).catch(() => [] as string[])).toEqual(assetsBefore);
      expect(await readdir(join(projectRoot, ".replex-staging")).catch(() => [] as string[])).toHaveLength(0);
    } finally {
      unsubscribe();
      await executor.stop();
    }
  }, 120_000);

  it.skipIf(!mediaAvailable)("rejects cancellation after the import enters its commit stage", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup();
    let unsubscribe = () => {};
    let lateCancellation: Promise<unknown> | undefined;
    const events: Array<{ type: string; job?: { id: string; state: string; stage: string; cancellable: boolean } }> = [];
    try {
      const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
      unsubscribe = executor.onEvent((event) => {
        events.push(event);
        if (event.type === "job.updated" && event.job.state === "running" && event.job.stage === "finalizing") {
          lateCancellation = executor.cancelJob({ contractVersion: "v1", idempotencyKey: "late-cancel-request", projectId: project.projectId, jobId: event.job.id }).then(
            (response) => response,
            (error: unknown) => error,
          );
        }
      });
      const submitted = await executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "late-cancel", projectId: project.projectId, baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename });
      const deadline = Date.now() + 15_000;
      while (!events.some((event) => event.type === "job.updated" && event.job?.id === submitted.id && event.job.state === "running" && event.job.stage === "finalizing" && !event.job.cancellable)) {
        const current = await executor.getJob(submitted.id);
        if (current.state !== "queued" && current.state !== "running") throw new Error("import completed before its commit event was observed");
        if (Date.now() >= deadline) throw new Error("import did not publish its non-cancellable commit event");
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
      expect(lateCancellation).toBeDefined();
      const cancellation = await lateCancellation!;
      const completed = await executor.waitForJob(submitted.id, 30_000);
      expect(completed).toMatchObject({ state: "succeeded" });
      if (completed.state !== "succeeded") throw new Error("late cancellation did not succeed");
      if (cancellation instanceof Error) expect(cancellation).toMatchObject({ code: "JOB_NOT_CANCELLABLE" });
      else expect(cancellation).toMatchObject({ disposition: "already_terminal" });
      const snapshot = await executor.openProject({ contractVersion: "v1", idempotencyKey: "open-late-cancel", projectId: project.projectId, revisionId: completed.result.revisionId! });
      expect(snapshot.summary.currentRevisionId).not.toBe(project.revisionId);
      expect(snapshot.assets).toHaveLength(1);
    } finally {
      unsubscribe();
      await executor.stop();
    }
  }, 60_000);
  it.skipIf(!mediaAvailable)("bounds outstanding import handles and rejects authorization after stop", async () => {
    const { executor, sourceRoot, sourcePath } = await setup();
    for (let index = 0; index < 16; index += 1) await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
    await expect(executor.authorizeLocalImport(sourcePath, [sourceRoot])).rejects.toMatchObject({ code: "VALIDATION_FAILED" });
    await executor.stop();
    await expect(executor.authorizeLocalImport(sourcePath, [sourceRoot])).rejects.toMatchObject({ code: "EXECUTOR_OFFLINE" });
  }, 60_000);

  it.skipIf(!mediaAvailable)("rejects unauthorized, corrupt, and stale imports without canonical mutation", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup();
    await expect(executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "unauthorized", projectId: project.projectId, baseRevisionId: project.revisionId, source: { kind: "local_token", ref: "not-authorized" }, declaredFilename: "fixture.mp4" })).rejects.toMatchObject({ code: "VALIDATION_FAILED" });

    await writeFile(sourcePath, "not media");
    const corrupt = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
    const corruptJob = await executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "corrupt", projectId: project.projectId, baseRevisionId: project.revisionId, source: { kind: "local_token", ref: corrupt.token }, declaredFilename: corrupt.filename });
    expect(await executor.waitForJob(corruptJob.id, 30_000)).toMatchObject({ state: "failed", error: { code: "ASSET_UNSUPPORTED" } });
    const afterCorrupt = await executor.openProject({ contractVersion: "v1", idempotencyKey: "open-corrupt", projectId: project.projectId, revisionId: project.revisionId });
    expect(afterCorrupt.summary.currentRevisionId).toBe(project.revisionId);
    expect(afterCorrupt.assets).toHaveLength(0);

    const cancelSource = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
    const cancelJob = await executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "cancelled", projectId: project.projectId, baseRevisionId: project.revisionId, source: { kind: "local_token", ref: cancelSource.token }, declaredFilename: cancelSource.filename });
    await executor.cancelJob({ contractVersion: "v1", idempotencyKey: "cancel-import", projectId: project.projectId, jobId: cancelJob.id });
    expect(await executor.waitForJob(cancelJob.id, 30_000)).toMatchObject({ state: "cancelled" });

    const staleSource = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
    const edit = await executor.submitApplyOperations({ contractVersion: "v1", idempotencyKey: "advance", projectId: project.projectId, baseRevisionId: project.revisionId, actor: "user", operations: [{ type: "add_text_layer", layer: { id: "title", trackId: "track-overlay", kind: "text", timelineStartMs: 0, durationMs: 1000, properties: { text: "advance" }, keyframes: [] } }] });
    await executor.waitForJob(edit.id, 30_000);
    const stale = await executor.submitImportAsset({ contractVersion: "v1", idempotencyKey: "stale", projectId: project.projectId, baseRevisionId: project.revisionId, source: { kind: "local_token", ref: staleSource.token }, declaredFilename: staleSource.filename });
    expect(await executor.waitForJob(stale.id, 30_000)).toMatchObject({ state: "failed", error: { code: "STALE_JOB_INPUT" } });
    await executor.stop();
  }, 90_000);

  it.skipIf(!mediaAvailable)("serializes import and revision jobs so a stale import cannot publish orphaned bytes", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup();
    const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
    const imported = await executor.submitImportAsset({
      contractVersion: "v1", idempotencyKey: "race-import", projectId: project.projectId,
      baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename,
    });
    const edit = await executor.submitApplyOperations({
      contractVersion: "v1", idempotencyKey: "race-edit", projectId: project.projectId,
      baseRevisionId: project.revisionId, actor: "user",
      operations: [{ type: "add_text_layer", layer: { id: "racing-title", trackId: "track-overlay", kind: "text", timelineStartMs: 0, durationMs: 1000, properties: { text: "race" }, keyframes: [] } }],
    });

    const importedResult = await executor.waitForJob(imported.id, 30_000);
    expect(importedResult).toMatchObject({ state: "succeeded" });
    expect(await executor.waitForJob(edit.id, 30_000)).toMatchObject({ state: "failed", error: { code: "STALE_JOB_INPUT" } });
    if (importedResult.state !== "succeeded") throw new Error("import did not succeed");
    const snapshot = await executor.openProject({ contractVersion: "v1", idempotencyKey: "open-race", projectId: project.projectId, revisionId: importedResult.result.revisionId! });
    expect(snapshot.assets).toHaveLength(1);
    await executor.stop();
  }, 60_000);

  it.skipIf(!mediaAvailable)("marks an interrupted queued import without a live source as upload-interrupted after restart", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup();
    const source = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
    vi.useFakeTimers();
    const submitted = await executor.submitImportAsset({
      contractVersion: "v1", idempotencyKey: "restart-import", projectId: project.projectId,
      baseRevisionId: project.revisionId, source: { kind: "local_token", ref: source.token }, declaredFilename: source.filename,
    });
    await executor.stop();
    vi.useRealTimers();
    const restarted = new LocalExecutor({ workspaceRoot: roots[0]! });
    await restarted.start();

    expect(await restarted.waitForJob(submitted.id, 30_000)).toMatchObject({ state: "failed", error: { code: "UPLOAD_INTERRUPTED" } });
    expect((await restarted.openProject({ contractVersion: "v1", idempotencyKey: "open-restart", projectId: project.projectId, revisionId: project.revisionId })).assets).toHaveLength(0);
    await restarted.stop();
  }, 60_000);

  it.skipIf(!mediaAvailable)("recovers an import whose canonical revision committed before the job result", async () => {
    const { executor, project, sourceRoot, sourcePath } = await setup();
    const queuedSource = await executor.authorizeLocalImport(sourcePath, [sourceRoot]);
    const idempotencyKey = "recover-committed-import";
    vi.useFakeTimers();
    const submitted = await executor.submitImportAsset({
      contractVersion: "v1", idempotencyKey, projectId: project.projectId,
      baseRevisionId: project.revisionId, source: { kind: "local_token", ref: queuedSource.token }, declaredFilename: queuedSource.filename,
    });
    await executor.stop();
    vi.useRealTimers();

    const recoveredSource = await authorizeLocalImport(sourcePath, [sourceRoot]);
    const store = new LocalProjectStore(roots[0]!);
    const current = await store.current(project.projectId);
    const imported = await importLocalAssetV2(current, await store.projectRoot(project.projectId), recoveredSource);
    const committed = await store.applyBatch(project.projectId, {
      baseRevisionId: project.revisionId,
      actor: "user",
      intentId: "intent-" + createHash("sha256").update(idempotencyKey).digest("hex").slice(0, 32),
      evidenceRefs: [],
      operations: [{ type: "import_asset", asset: imported.asset }],
    });
    expect(committed.ok).toBe(true);

    const jobsPath = join(roots[0]!, ".replex-service", "jobs.json");
    const state = JSON.parse(await readFile(jobsPath, "utf8")) as { jobs: Record<string, { job: Record<string, unknown>; commitFenced?: boolean }> };
    state.jobs[submitted.id]!.commitFenced = true;
    Object.assign(state.jobs[submitted.id]!.job, { state: "running", stage: "finalizing", cancellable: false, cancellationRequested: false });
    await writeFile(jobsPath, JSON.stringify(state));

    const restarted = new LocalExecutor({ workspaceRoot: roots[0]! });
    let unsubscribe = () => {};
    let lateCancellation: Promise<unknown> | undefined;
    try {
      unsubscribe = restarted.onEvent((event) => {
        if (event.type === "job.updated" && event.job.id === submitted.id && event.job.state === "running" && event.job.stage === "finalizing") {
          lateCancellation = restarted.cancelJob({ contractVersion: "v1", idempotencyKey: "cancel-recovered-import", projectId: project.projectId, jobId: submitted.id }).then(
            (response) => response,
            (error: unknown) => error,
          );
        }
      });
      await restarted.start();
      const recovered = await restarted.waitForJob(submitted.id, 30_000);
      expect(recovered).toMatchObject({ state: "succeeded", result: { assetId: imported.asset.id, revisionId: expect.any(String) } });
      if (recovered.state !== "succeeded") throw new Error("committed import was not recovered");
      expect(lateCancellation).toBeDefined();
      const cancellation = await lateCancellation!;
      expect(cancellation).toMatchObject({ code: "JOB_NOT_CANCELLABLE" });
      expect((await restarted.openProject({ contractVersion: "v1", idempotencyKey: "open-recovered-import", projectId: project.projectId, revisionId: recovered.result.revisionId! })).assets).toHaveLength(1);
    } finally {
      unsubscribe();
      await restarted.stop();
    }
  }, 60_000);
});
