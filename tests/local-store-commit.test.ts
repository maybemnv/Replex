import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { applyOperationBatch, createProjectV2, semanticHashV2 } from "../src/operations-v2.js";
import { authorizeLocalImport, importLocalAssetV2, type LocalAssetFacts } from "../src/import-v2.js";
import { MediaAssetSchema } from "../src/schema-v2.js";
import { mediaAvailable, ffmpegPath, ffprobePath } from "./media.js";
import { LocalProjectStore } from "../src/service/project-store.js";

describe("LocalProjectStore candidate commits", () => {
  let root: string | undefined;
  afterEach(async () => {
    if (root) await rm(root, { recursive: true, force: true });
    root = undefined;
  });

  async function setup() {
    root = await mkdtemp(join(tmpdir(), "replex-store-commit-"));
    const store = new LocalProjectStore(root);
    const base = await store.create(createProjectV2({ projectId: "commit-project", brief: {}, width: 320, height: 180, fps: 24, durationMs: 2000 }), "f".repeat(64), "Commit");
    const reduced = applyOperationBatch(base, {
      baseRevisionId: base.currentRevisionId,
      actor: "agent",
      intentId: "intent-agent-title",
      evidenceRefs: ["evidence/index.json"],
      operations: [{ type: "add_text_layer", layer: { id: "title", trackId: "track-overlay", kind: "text", timelineStartMs: 0, durationMs: 500, properties: { text: "Hello" }, keyframes: [] } }],
      createdAt: "2026-10-06T00:00:00.000Z",
    });
    if (!reduced.ok) throw new Error(reduced.detail);
    return { store, base, reduced };
  }

  async function duplicateSources() {
    const sourceRoot = join(root!, "sources");
    await mkdir(sourceRoot, { recursive: true });
    const bytes = Buffer.concat([Buffer.from("P6\n2 2\n255\n"), Buffer.alloc(12, 120)]);
    return Promise.all(["first.ppm", "second.ppm"].map(async (filename, index) => {
      const path = join(sourceRoot, filename);
      await writeFile(path, bytes);
      return {
        source: await authorizeLocalImport(path, [sourceRoot]),
        buildAsset: (facts: LocalAssetFacts) => MediaAssetSchema.parse({
          id: `asset-${index}`, type: facts.type, path: facts.path, sha256: facts.sha256, probe: facts.probe,
          provenance: { kind: "upload", originalFilename: facts.originalFilename, importedAt: facts.importedAt,
            sourceSha256: facts.sha256, importMethod: facts.importMethod, originalProbe: facts.probe },
        }),
      };
    }));
  }

  it.skipIf(!mediaAvailable)("commits identical batch bytes once with distinct assets and leaves the project queue usable", async () => {
    const { store, base } = await setup();
    const result = await store.applyBatchWithLocalAssets(base.projectId, {
      baseRevisionId: base.currentRevisionId, intentId: "duplicate-batch",
      sources: await duplicateSources(), options: { ffmpegPath, ffprobePath },
      buildBatch: (assets) => ({
        baseRevisionId: base.currentRevisionId, actor: "user", intentId: "duplicate-batch", evidenceRefs: [],
        operations: assets.map((asset) => ({ type: "import_asset", asset })),
      }),
    });
    expect(result.ok).toBe(true);
    const current = await store.current(base.projectId);
    const assets = Object.values(current.assets);
    expect(current.revisions).toHaveLength(2);
    expect(assets).toHaveLength(2);
    expect(assets.map(({ provenance }) => provenance.kind === "upload" && provenance.originalFilename)).toEqual(["first.ppm", "second.ppm"]);
    expect(assets[0]!.path).toBe(assets[1]!.path);
    const directory = await store.projectRoot(base.projectId);
    expect(await readdir(join(directory, "media/assets"))).toEqual([assets[0]!.sha256]);
    expect(await readFile(join(directory, assets[0]!.path!))).toHaveLength(23);
    const next = await store.applyBatch(base.projectId, {
      baseRevisionId: current.currentRevisionId, actor: "user", intentId: "after-duplicate", evidenceRefs: [],
      operations: [{ type: "add_text_layer", layer: { id: "after", trackId: "track-overlay", kind: "text", timelineStartMs: 0, durationMs: 100, properties: { text: "Queue works" }, keyframes: [] } }],
    });
    expect(next.ok).toBe(true);
  }, 3000);

  it.skipIf(!mediaAvailable)("preserves existing content when duplicate batch publication is rejected", async () => {
    const { store, base } = await setup();
    const initial = await store.applyBatchWithLocalAssets(base.projectId, {
      baseRevisionId: base.currentRevisionId, intentId: "initial-duplicates",
      sources: await duplicateSources(), options: { ffmpegPath, ffprobePath },
      buildBatch: (assets) => ({
        baseRevisionId: base.currentRevisionId, actor: "user", intentId: "initial-duplicates", evidenceRefs: [],
        operations: assets.map((asset) => ({ type: "import_asset", asset })),
      }),
    });
    if (!initial.ok) throw new Error(initial.detail);
    const before = await store.current(base.projectId);
    const directory = await store.projectRoot(base.projectId);
    const files = await readdir(join(directory, "media/assets"));
    await expect(store.applyBatchWithLocalAssets(base.projectId, {
      baseRevisionId: initial.revisionId, intentId: "rejected-duplicates",
      sources: await duplicateSources(), options: { ffmpegPath, ffprobePath },
      buildBatch: () => { throw new Error("reject batch"); },
    })).rejects.toThrow("reject batch");
    expect(await store.current(base.projectId)).toEqual(before);
    expect(await readdir(join(directory, "media/assets"))).toEqual(files);
    expect(await readFile(join(directory, "media/assets", files[0]!))).toHaveLength(23);
    expect(await readdir(join(directory, ".replex-staging"))).toEqual([]);
    expect(await store.applyBatch(base.projectId, {
      baseRevisionId: initial.revisionId, actor: "user", intentId: "after-rollback", evidenceRefs: [],
      operations: [{ type: "add_text_layer", layer: { id: "after", trackId: "track-overlay", kind: "text", timelineStartMs: 0, durationMs: 100, properties: { text: "Queue works" }, keyframes: [] } }],
    })).toMatchObject({ ok: true });
  }, 3000);

  it.skipIf(!mediaAvailable)("cancels duplicate publication, removes its bytes, and releases the mutation queue", async () => {
    const { store, base } = await setup();
    const controller = new AbortController();
    const sources = await duplicateSources();
    const second = sources[1]!;
    sources[1] = { ...second, buildAsset: (facts) => {
      const asset = second.buildAsset(facts);
      controller.abort();
      return asset;
    } };
    await expect(store.applyBatchWithLocalAssets(base.projectId, {
      baseRevisionId: base.currentRevisionId, intentId: "cancelled-duplicates", sources,
      options: { ffmpegPath, ffprobePath, signal: controller.signal },
      buildBatch: () => { throw new Error("cancelled batch must not commit"); },
    })).rejects.toMatchObject({ code: "IMPORT_CANCELLED" });
    const directory = await store.projectRoot(base.projectId);
    expect(await readdir(join(directory, "media/assets"))).toEqual([]);
    expect(await readdir(join(directory, ".replex-staging"))).toEqual([]);
    const next = await store.applyBatch(base.projectId, {
      baseRevisionId: base.currentRevisionId, actor: "user", intentId: "after-cancellation", evidenceRefs: [],
      operations: [{ type: "add_text_layer", layer: { id: "after", trackId: "track-overlay", kind: "text", timelineStartMs: 0, durationMs: 100, properties: { text: "Queue works" }, keyframes: [] } }],
    });
    expect(next.ok).toBe(true);
  }, 3000);

  it.skipIf(!mediaAvailable)("closes authorized handles for sources not visited after batch cancellation", async () => {
    const { store, base } = await setup();
    const sources = await duplicateSources();
    const controller = new AbortController();
    controller.abort();
    await expect(store.applyBatchWithLocalAssets(base.projectId, {
      baseRevisionId: base.currentRevisionId, intentId: "pre-cancelled-duplicates", sources,
      options: { ffmpegPath, ffprobePath, signal: controller.signal },
      buildBatch: () => { throw new Error("cancelled batch must not commit"); },
    })).rejects.toMatchObject({ code: "IMPORT_CANCELLED" });
    const directory = await store.projectRoot(base.projectId);
    for (const { source } of sources) {
      await expect(importLocalAssetV2(base, directory, source)).rejects.toMatchObject({ code: "SOURCE_NOT_AUTHORIZED" });
    }
  }, 3000);

  it("publishes a reducer-equivalent candidate and stays idempotent on retry", async () => {
    const { store, base, reduced } = await setup();
    const input = { baseRevisionId: base.currentRevisionId, baseRevisionHash: semanticHashV2(base), project: reduced.project, operationLog: reduced.operationLog };

    const committed = await store.commitCandidate("commit-project", input);
    expect(committed).toMatchObject({ ok: true, revisionId: reduced.revisionId });
    expect((await store.current("commit-project")).currentRevisionId).toBe(reduced.revisionId);
    expect(await store.operationLog("commit-project")).toHaveLength(1);

    // A retried CAS with the old base is stale rather than double-applied.
    expect(await store.commitCandidate("commit-project", input)).toMatchObject({ ok: false, code: "STALE_REVISION" });
  });

  it("rejects a candidate whose semantic state differs from the replayed batch", async () => {
    const { store, base, reduced } = await setup();
    const tampered = structuredClone(reduced.project);
    tampered.brief = { message: "smuggled" };

    await expect(store.commitCandidate("commit-project", {
      baseRevisionId: base.currentRevisionId, baseRevisionHash: semanticHashV2(base), project: tampered, operationLog: reduced.operationLog,
    })).rejects.toMatchObject({ code: "INVALID_OPERATION" });
    expect((await store.current("commit-project")).currentRevisionId).toBe(base.currentRevisionId);
  });

  it("rejects a candidate built against a different base hash", async () => {
    const { store, base, reduced } = await setup();
    expect(await store.commitCandidate("commit-project", {
      baseRevisionId: base.currentRevisionId, baseRevisionHash: "0".repeat(64), project: reduced.project, operationLog: reduced.operationLog,
    })).toMatchObject({ ok: false, code: "STALE_REVISION" });
  });
});
