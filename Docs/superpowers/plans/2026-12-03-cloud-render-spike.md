# Cloud Render Spike Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prove portable, isolated execution of one verified V2 render without changing the local service contract.

**Architecture:** A strict bundle carries a frozen render job plus immutable object references. A worker resolves those references into a private temporary workspace and delegates rendering and verification to the existing native FFmpeg execution path.

**Tech Stack:** TypeScript, Zod, Node filesystem APIs, existing FFmpeg/FFprobe renderer, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-03-cloud-render-spike-design.md`

## Global Constraints

- Keep service-contract v1 unchanged.
- Do not include browser capture, credentials, host paths, or secrets in the cloud bundle.
- Preserve source revision hash, frozen render-job hash, artifact hash, and verification receipt.
- Enforce bounded object references and media bytes.

## Review Focus

- Absolute host paths or secret-shaped values entering a bundle → schema rejection test.
- Object bytes changing after bundle creation → hash mismatch test.
- Worker output targeting a different revision → receipt binding test.
- Staging cleanup after success and failure → cleanup tests.
- Cancellation or FFmpeg failure → terminal error and cleanup test.

### Task 1: Portable bundle and worker

**Files:**
- Create: `src/cloud-render-v2.ts`
- Test: `tests/cloud-render-v2.test.ts`

**Interfaces:**
- Produces `CloudRenderBundleSchema`, `CloudRenderResultSchema`, `createCloudRenderBundle`, and `executeCloudRenderBundle`.
- Consumes existing `CompositionExecutionJob`, `MediaExecutionAuthorization`, and `executeMediaExecutionJob`.

- [ ] Write failing schema and worker tests.
- [ ] Implement strict object-reference and bundle schemas.
- [ ] Implement bounded object-store resolution into a private temporary workspace.
- [ ] Delegate execution to the existing renderer and bind the result to the bundle hashes.
- [ ] Run focused tests and the TypeScript build.

### Task 2: End-to-end parity evidence

**Files:**
- Modify: `tests/cloud-render-v2.test.ts`
- Modify: `Docs/v2/roadmap.md`

- [ ] Run the portable worker against a deterministic composition fixture.
- [ ] Assert verified output, probe parity, hash binding, no path leakage, and staging cleanup.
- [ ] Record the bounded technical Gate F result and retain Gate D as explicitly deferred.
- [ ] Run the complete test suite.
