# Replex V2 launch audit

Subsequent local fixes and remaining gates are recorded in the [13 December remediation report](audit-remediation.md). This document preserves the original audit snapshot.

6 December 2026. Read-only engineering and product audit. No production authorization, formal Gate G decision, fixes, commits, remote writes, paid model calls or provisioning.

## Executive verdict

Replex has a real, bounded local composition engine and an executable scripted demonstration. It has not yet demonstrated the central product promise with V2 live-model edits and independent users. The best next release is a founder-assisted local evaluation on one declared toolchain, using authorized media, same-project follow-ups, preview, verified export and selective recapture. That evaluation can collect the evidence needed to decide an invited alpha. It does not require a hosted renderer or billing.

The local scripted fixture is **GO for an operator-led demonstration** on the recorded configuration. A general local workflow is **HOLD** because duplicate-content batch import can deadlock and the configured full suite still fails its recursive watcher test. An invited self-service alpha is **HOLD**. Public MVP and paid production are **NO-GO**. Gate D remains deferred and open; Gate G is not approved.

| Release scenario | Verified-credit score | Unresolved-information range | What it means |
|---|---:|---:|---|
| Scripted local demo, exact operator/toolchain/fixture | 84.3 | 84.3 | Real browser/media/export mechanics; no creative-quality promise. |
| Invited self-service alpha, one OS and trusted local host | 40.4 | 40.4–55.8 | Missing frontend evidence, human/provider validation, reproducibility and release scope. |
| Public local-first MVP | 36.7 | 36.7–52.1 | No verified public distribution, privacy/support/rollback acceptance. |
| Paid production, same bounded workflow | 32.9 | 32.9–48.3 | Public blockers plus paid economics, billing/entitlements and support acceptance. |

The [reconciled tracker](launch-readiness-tracker.md) preserves R-01 through R-20 and shows every row score, primary dimension, weight and formula. These are evidence scores, not implementation percentages, probabilities or forecasts after fixes. Unknown frontend and owner-scope evidence accounts for 16.67 weighted points in the non-demo scenarios; the stated upper bound adds only 15.4167. Known defects and missing human/model evaluation do not gain upper-bound credit. No N/A weight was silently removed. The earlier 55% public-MVP hypothesis is unsupported as a precise estimate and is replaced by this rubric.

The five largest blockers are:

1. R-03/R-05/R-13, valid same-byte assets in one batch can hold the workspace queue indefinitely, even after cancellation.
2. R-02/R-16, a clean configured full suite has one reproducible watcher failure; default Mac setup has 37 failures and seven skips; no required test CI exists.
3. R-08/R-09, scripted title editing does not establish V2 live-model quality, accepted-export cost or correction time; independent reviews remain 0/3 in current records.
4. R-11, actual frontend/host integration is unknown, including privileged file selection, token custody and authorized preview/export playback.
5. R-10/R-14–20, topology, supported distribution, privacy/deletion/support and release authorization remain undecided or unverified. If hosted rendering is selected, transport integrity, durable receipts and decoder isolation are additional blockers.

## Scope, snapshot and remote state

The original checkout was `main` at `351ae8639a5fa53d5ba2e9a64f671a201999ad61` with untracked `.DS_Store` and supplied `Docs/Replex_Launch_Readiness_Tracker.md`. Remote is `https://github.com/maybemnv/Replex.git`. A clean `git archive` snapshot at `work/launch-audit-20261206/snapshot` isolates install and execution. Existing dependencies, source, tests and local data were preserved.

Main and the user's checkout advanced during inspection to `3ab8d3b53e5f12b03e9b409946f5773cd1101035`, which only adds that same seed tracker. `git diff --name-status 351ae86..3ab8d3b` has one added documentation file and no source/test/lockfile change. This report uses `3ab8d3b` as the owning main pin; clean execution results use source-equivalent `351ae86`. Reviewers read those identical source files. No branch checkout, reset or merge was performed by this audit.

| Item | Pinned observation | Evidence |
|---|---|---|
| Open PRs | Empty, complete nontruncated T3 inventory and GitHub `/pulls?state=open` | `open-prs.json` contains `[]`. No open bases/heads/files/comments/checks to enumerate. |
| [PR #29](https://github.com/maybemnv/Replex/pull/29) | Merged 2026-12-06 14:03:18 UTC; base `55fe6b0b53f0b06c71b9a9b9d1287a5dd596143b`; head and merge `4dcbc8ccc611a4422281718a3c7b65fc36030abe`; 14 commits, 9 changed files | `pr29.json`, `pr29-files.json`, `pr29-review.json`. Mergeability now unknown because merged; previous mergeability is not asserted. |
| PR #29 checks/reviews | One success, GitGuardian Security Checks, not required; no failed/pending checks. Two unresolved review threads, no approval implied by COMMENTED review | Transport hash and missing receipt comments independently corroborated below. No build/test CI claim. |
| Current main checks | Zero check runs and zero commit statuses; branch unprotected, required-status-check enforcement off | `main-current-checks.json`, `main-status.json`, `main-branch.json`. GitHub's empty aggregate `pending` is not an actual running test. |
| Main vs PR candidate | PR #29 is already in main. Later source delta is none; skill cleanup and seed documentation only | No unmerged or combined candidate exists. No integration snapshot/merge required. |

PR #29 changed `src/cloud-render-v2.ts`, `src/import-v2.ts`, `src/service/http.ts`, cloud/import tests, README, roadmap and spike design/plan. It added a local object-reference worker experiment, fixed pre-cancelled import handle ownership, and drained oversized streamed requests. The original base had none of the cloud module. Reproduced hash/receipt problems are present in current main, not hypothetical unmerged risk.

### Evidence labels

**Verified** means directly read from pinned source, current remote response, or actually executed in this pass. **Reported** means a dated repository record or reviewer artifact not independently replayed here. **Hypothesis** means a plausible risk or estimate needing a specific test. **Blocked/unknown** means necessary evidence/access/owner decision is absent. A successful synthetic run never becomes human creative approval.

All source references below apply to the main pin above. Logs, synthetic probe scripts, JSON metadata and artifacts are in ignored `work/launch-audit-20261206/evidence/`; the synthetic demo is in `work/launch-audit-20261206/demo/`. These local artifacts will not be in a fresh clone. The two audit documents are the only authored nonignored deliverables.

## Gates A–G

| Gate | Verdict in this audit | Verified evidence | Remaining limit |
|---|---|---|---|
| A, canonical model and frozen contract | Bounded technical evidence | Strict V2 schema, pure reducer batches, semantic hashes/revision replay, explicit V1 migration and frozen service-contract v1; schema/operations/migrate/store tests in configured suite | Not a power-loss durability or unrestricted schema-support claim. |
| B, imported media to verified output | Bounded technical evidence | Configured media/import/composition suites and actual scripted export/probe/decode | Two contiguous video clips, optional audio, bounded static image/text, supported cut/crossfade; duplicate batch issue and malicious secondary-reference risk remain. |
| C, conversational editing | Scripted technical proof only | HTTP integration performs two same-thread edits and verified previews/final; provider adapter and reservation logic tested with mocks | No V2 live-model quality, varied-footage success rate or accepted-export cost evidence. |
| D, usefulness and motion quality | **OPEN, deferred, not passed** | Current roadmap/handoff explicitly report 0/3 independent reviews and no measured corrections | Three independent users, timed corrections, publication intent, motion quality and actual spend/intervention remain. Internal frame inspection does not count. |
| E, mixed-media selective recapture | Bounded technical evidence | Real HTTP/browser workflow and actual demo preserve unrelated composition/uploads while replacing targeted browser footage, verify and export | Changed actions remain host-asserted; no automatic change detector or arbitrary private-site capture claim. |
| F, optional cloud | **PARTIAL local experiment; hosted gate unverified** | Four portability tests, local worker output-byte/probe parity and cleanup | Transport hash and receipt defects, secondary-file read, no tenant sandbox/provider/object auth/quotas/cost. D prerequisite remains unmet. |
| G, production | **NOT AUTHORIZED** | Explicit PRD/roadmap prohibition | Separate human decision after technical, usefulness, cost and risk evidence. This audit does not approve it. |

Normative sources are [Docs/REPLEX_V2_PRD.md:46](../../Docs/REPLEX_V2_PRD.md#L46) and [Docs/v2/roadmap.md:58](../../Docs/v2/roadmap.md#L58). The reviewed accepted decisions are [ADR-001](../../Docs/architecture/ADR-001-media-composition-core.md) and [ADR-002](../../Docs/architecture/ADR-002-media-backends.md) for canonical media and typed backend boundaries; [ADR-003](../../Docs/architecture/ADR-003-local-cloud-execution.md) for hosted deferral; [ADR-004](../../Docs/architecture/ADR-004-ffmpeg-skill.md) and [ADR-008 native evidence](../../Docs/architecture/ADR-008-native-v2-evidence-provider.md) for an evaluation-only ffmpeg-skill result; [ADR-005](../../Docs/architecture/ADR-005-v2-clip-mute-state.md), [ADR-006](../../Docs/architecture/ADR-006-v2-revision-transition-and-output-semantics.md), and [ADR-008 geometry](../../Docs/architecture/ADR-008-v2-transform-geometry.md) for canonical mute, revision, transition, artifact, and geometry semantics; [ADR-007](../../Docs/architecture/ADR-007-service-contract-v1.md) for frozen wire v1; [ADR-009](../../Docs/architecture/ADR-009-v2-composition-render-profile.md) for bounded composition; [ADR-010](../../Docs/architecture/ADR-010-v2-motion-presets.md) for camera-push; [ADR-011](../../Docs/architecture/ADR-011-local-executor-transport.md) for single-owner local execution; and [ADR-012](../../Docs/architecture/ADR-012-local-demo-capture-network.md) for guarded V2 capture. ADR-008 is numbered twice (`ADR-008-native-v2-evidence-provider.md` and `ADR-008-v2-transform-geometry.md`); the decisions are distinct, but the identifier collision is documentation ambiguity. Gates are not a claim that every canonical shape has a renderer. Unsupported valid compositions must continue to fail closed.

## Real architecture and journey

```mermaid
flowchart TD
  Host[Trusted local host: project discovery, file selection, flow approval, token custody]
  UI[Frontend: external implementation unknown]
  Wire[Frozen service-contract v1: IDs, revisions, capabilities, jobs, events]
  HTTP[Loopback HTTP and command CLI: same dispatcher, one workspace listener]
  Jobs[File-backed local jobs: idempotency, ordered events, commit fence]
  Core[Canonical Project V2 and typed operation reducer]
  Store[Snapshots, revision history, operation log, immutable media]
  Capture[Approved Playwright capture and per-capture egress proxy]
  Evidence[Native bounded probe, frames, scene and audio evidence]
  Agent[Bounded inspect and propose-edit loop with budget ledger]
  Plan[Frozen media job and separate motion job]
  Render[Trusted direct FFmpeg and ffprobe children]
  Verify[Probe, decode, output hash and retained receipt]
  Cloud[Optional local object-reference worker experiment]
  UI --> Wire --> HTTP --> Jobs
  Host --> HTTP
  Jobs --> Core --> Store
  Jobs --> Capture --> Store
  Store --> Evidence --> Agent --> Core
  Store --> Plan --> Render --> Verify
  Verify --> Store
  Plan -. optional .-> Cloud
```

The architecture's useful depth sits in canonical validation/reducer/store publication and structured rendering. The interface is the test surface: callers and tests should exercise create/open, accepted/rejected typed batch, job settlement and retrievable verified export. Thin transport adapters earn locality by delegating to the same dispatcher; deleting that seam would duplicate trust rules across CLI/frontend. Do not create new abstractions simply to split long files.

| User step | Source and invariants | Exercised checks / handoff |
|---|---|---|
| Create/open/discover | [src/service/local.ts:115](../../src/service/local.ts#L115), [src/service/project-store.ts:89](../../src/service/project-store.ts#L89); opaque IDs, manifest validation, creation fingerprint/idempotency, host-owned authorized root discovery | `local-service`, `local-project-discovery`, `local-command-cli`, demo reopen; [Docs/v2/frontend-handoff.md:81](../../Docs/v2/frontend-handoff.md#L81) |
| Import | [src/import-v2.ts:193](../../src/import-v2.ts#L193), [src/service/local.ts:156](../../src/service/local.ts#L156); authorized process-bound file handle, byte cap, staged hash/probe/decode, immutable promotion and reducer commit | 16 import tests plus local import/restart cases; F01/F06 remain |
| Browser capture | [src/service/local.ts:299](../../src/service/local.ts#L299), [src/capture-network-policy.ts:62](../../src/capture-network-policy.ts#L62), [src/capture.ts:50](../../src/capture.ts#L50); approved actions/origins, exact fixture capability, pinned public destination, immutable scene provenance | Capture/network/browser suites; V1 CLI lacks V2 egress guard and is outside invite-demo entry points |
| Inspect | [src/media-evidence.ts:200](../../src/media-evidence.ts#L200), [src/inspect-v2.ts:164](../../src/inspect-v2.ts#L164); at most four selected frames, hash-bound evidence index, bounded sanitized text and referenced images | `media-evidence`, `inspect-v2`; watcher test does not reliably inject its mutation |
| Agent edit / follow-up | [src/agent-v2.ts:600](../../src/agent-v2.ts#L600), [src/agent-v2-openai.ts:35](../../src/agent-v2-openai.ts#L35); only inspect/propose tools, known evidence references, current base revision, bounded calls/output, reservation before generation | `agent-v2`, `agent-v2-openai`, budget/agent-job suites, two-prompt HTTP integration; scripted model in demo |
| Typed operation / revision | [src/operations-v2.ts:190](../../src/operations-v2.ts#L190), [src/service/project-store.ts:218](../../src/service/project-store.ts#L218); clone/validate batch before commit, semantic hash excludes outputs/verification, revision/CAS, replay candidate before persistence | `operations-v2`, `local-store-commit`, service/recapture rollback and stale tests |
| Preview | [src/service/local.ts:458](../../src/service/local.ts#L458), [src/render-v2.ts:1059](../../src/render-v2.ts#L1059), [src/motion-v2.ts:1](../../src/motion-v2.ts#L1); frozen source/revision/job pins, separate camera-push intermediate and receipt, verify before registration | Render/motion/preview suites; supported canonical operations exceed bounded render profile, so unsupported shape errors matter |
| Recapture | [src/recapture-v2.ts:398](../../src/recapture-v2.ts#L398), [src/service/local.ts:388](../../src/service/local.ts#L388); target provenance/lineage, preservation projection, one replacement revision, rollback incompatible retained ranges | Recapture core and HTTP integration; actual demo preservation flag plus reopen evidence |
| Verify and export | [src/render-v2.ts:1084](../../src/render-v2.ts#L1084), [src/render-v2.ts:1095](../../src/render-v2.ts#L1095); independent output probe/decode/hash, source/revision recheck before/after publication; final requires passed pinned verification | Verified actual MP4 below; local receipt durable, cloud receipt currently deleted |
| Cancel/restart/retry | [src/service/local-jobs.ts:138](../../src/service/local-jobs.ts#L138), [src/service/http.ts:75](../../src/service/http.ts#L75); persisted idempotency/events/commit fence, one supported owner, lost uncommitted import token requires reselect | Job/store/restart/cancellation tests; F01 can prevent settlement; no general cross-process or hard-power-loss guarantee |

Frozen v1 intentionally has no assistant reply field or motion metadata view. The frontend must not invent those fields or patch canonical JSON. It cannot infer project discovery or media playback from service mocks. [Docs/v2/frontend-handoff.md:107](../../Docs/v2/frontend-handoff.md#L107) and [Docs/v2/frontend-handoff.md:207](../../Docs/v2/frontend-handoff.md#L207) acknowledge these limits. There is no media/download HTTP route in [src/service/http.ts:229](../../src/service/http.ts#L229); the demo uses an internal store to turn artifact references into local paths. A trusted host bridge is still needed for ordinary browser playback.

### Architecture deepening opportunities

**Strong, F01.** Concentrate multi-source immutable publication in one transaction module. Its interface should own deduplication, lock acquisition, publication and rollback so callers cannot recursively reacquire a held content lock. The deletion test shows that existing import validation must remain: deleting it would spread authorization, hashing and cleanup into callers. The opportunity is greater depth and locality in transaction ownership, not a new generic adapter. Leverage comes from fixing capture and future batch imports once. Test through the batch interface with identical sources and cancellation.

**Strong for portable execution, F02/F03/F07.** The worker seam needs complete frozen-job validation and a complete returned verified artifact, including receipt bytes/reference and input closure. Local and object-backed execution are two real adapters; their output contract should preserve the same verifiable revision/source/output meaning. The current shallow wrapper hides reference rebasing but leaks receipt lifetime and source-read policy. Deepening it improves locality of trust rules and leverage of parity tests. Keep canonical state, typed operations and frozen service v1 unchanged. Do not design hosted infrastructure before topology and product evidence warrant it.

**Speculative, not a launch refactor.** Full-history replay on each store read may make long sessions slow. No representative benchmark demonstrates this yet. Retain integrity checks; first measure reopen/read cost versus revision count and identify the limiter. Splitting files alone fails the deletion test.

## Deduplicated findings

Priorities below refer to the affected release scenario. A P1 engineering defect can be a P0 tracker blocker when it prevents a promised release workflow. No demonstrated P0 exploit or existing customer data loss is claimed. Source-confirmed limits are separated from reproduced failures.

### F01. P1 core reliability, high confidence, reproduced: identical batch sources deadlock

At [src/service/project-store.ts:357](../../src/service/project-store.ts#L357), `applyBatchWithLocalAssets` recursively imports the next source inside the first import's publication callback. [src/import-v2.ts:245](../../src/import-v2.ts#L245) holds a per-project/content-hash lock until that callback returns. The second identical hash awaits the first at [src/import-v2.ts:608](../../src/import-v2.ts#L608), while the first awaits the second. `await previous` cannot observe abort/deadline. The workspace mutation queue and orderly stop can remain blocked.

A synthetic valid MP4 authorized twice reached neither batch publication nor cancellation settlement. Abort occurred at two seconds; the bounded observer still found `HUNG`, `signalAborted:true`, `publishCalled:false` at four seconds and exited 2. Lead reran the same probe independently with the same outcome. No source was changed. The bounded observation plus lock cycle proves the defect; it is not a claim that an ordinary successful operation takes four seconds. Artifact `duplicate-import-parent.log`; reproduction `node_modules/.bin/tsx work/launch-audit-20261206/evidence/duplicate-import-repro.ts` from repository root.

Repeated/static captured scenes can legitimately share bytes. Existing import dedup/concurrency tests exercise separate publications, not this nested batch. Remedy in a future PR: stage/deduplicate before publication, acquire each distinct content lock once, preserve all-or-nothing reducer/rollback behavior and make contested waits cancellable. Test one stored content object, two provenance-bearing assets, one revision, bounded cancellation and orderly shutdown. R-03/R-05/R-13.

### F02. P1 hosted integrity, high confidence, reproduced: transport job hash is discarded unchecked

[src/cloud-render-v2.ts:88](../../src/cloud-render-v2.ts#L88) verifies source object digests/membership, but only parses an envelope of the job. [src/cloud-render-v2.ts:120](../../src/cloud-render-v2.ts#L120) discards the supplied `jobHash` and computes a worker hash over the received payload. The renderer validates that newly generated worker hash, so it cannot detect an invalid original hash. Return metadata still repeats the original hash.

A synthetic job with an intentionally wrong 64-character transport hash rendered successfully with `verification.status:"passed"` and returned that wrong transport hash. Lead reran the saved probe, inspected output and source. `cloud-audit-probe.json` and `cloud-audit-parent.log` retain expected/supplied/returned hashes. This reproduces PR #29's unresolved hash thread. A bundle hash computed after receipt is not authentication of the original plan.

Future remedy: fully validate the frozen incoming job and its supplied hash before rebasing any reference; authorize its immutable revision and object namespace when a hosted adapter exists. Test composition/clip/layer mutation under unchanged hash, malformed payload, duplicate inputs and rejection before worker startup. No signing system is assumed necessary for this local experiment; hosted authorization is a separate topology requirement. R-12/R-15.

### F03. P1 for portable verified export, high confidence, reproduced: verification receipt is deleted

[src/render-v2.ts:1095](../../src/render-v2.ts#L1095) creates a JSON receipt with output/revision/job/hash/backend pins and returns its `evidenceRef` and `evidenceSha256`. [src/cloud-render-v2.ts:160](../../src/cloud-render-v2.ts#L160) returns output bytes but no receipt bytes, leaves verification references relative to the worker, then deletes that worker at line 170. Its artifact reference alone is rebased to `object://`. The caller cannot retrieve the receipt to check the digest, and the receipt's own artifact reference would still name the worker path.

The synthetic cloud probe returned a passed flag, nonempty evidence reference/digest and output bytes while the worker parent was empty. Parent source inspection corroborates the lifecycle. Existing parity test [tests/cloud-render-v2.test.ts:89](../../tests/cloud-render-v2.test.ts#L89) checks bytes/probe/passed flag/cleanup, never receipt retrieval. This reproduces PR #29's unresolved receipt thread. That review called it P2; this audit ranks it P1 for a release promising verified portable export because the proof is lost. Local export receipt retention is unaffected.

Future remedy: return or publish retrievable receipt bytes and intentionally bind transport job, worker job, source revision, output object/digest and receipt digest. Test retrieval/hash validation after cleanup, including render failure/cancel paths. R-07/R-12.

### F04. P1 reproducibility, high confidence, reproduced: watcher test is not a deterministic mutation barrier

[tests/media-evidence.test.ts:172](../../tests/media-evidence.test.ts#L172) waits for recursive `fs.watch` notification of a staged scene-boundaries file before replacing the source. The configured full suite instead returned `completed` before `mutated`; mutation was not guaranteed to happen before the final source check. This proves a broken test synchronization assumption, not acceptance of changed bytes. The source provider still rehashes before publication.

Default run also failed this case amid path-alias failures. Configured full run had 458 passes and this sole failure at line 198. One isolated rerun is retained in `watch-rerun.log`; its outcome never erases the original. Future remedy: a deterministic barrier at the existing source-resolution/generation interface, or a filesystem fixture that can prove mutation occurred before final validation. Keep the source-hash rejection assertion. Acceptance is a bounded mutation race that fails when the final hash check is absent and passes without timing retries, on the selected platform. R-02/R-03/R-16.

### F05. P1 portability/release, high confidence, reproduced: default supported-looking Mac environment is insufficient

Default `npm run demo -- --check` rejected the absent default TrueType font. Default `npm test` ended with 415 passes, 37 failures, seven skips. Causes include missing render font, missing full-build drawtext support, and `/var/...` temporary aliases rejected by path-realpath confinement in [src/media-evidence.ts:537](../../src/media-evidence.ts#L537) and recapture evidence checks. The configured Mac run fixes those environment conditions and reaches 458/459 without skips, leaving F04.

Both system and full FFmpeg identify as version 9.1, but their capabilities differ. [src/demo/preflight.ts:20](../../src/demo/preflight.ts#L20) checks version, Chromium and font readability, not every renderer filter/codec. Node's engine range alone does not describe this toolchain. Future remedy: pin/test required executable capabilities, font/browser paths and canonical temporary root in developer/CI/packaging setup; either intentionally support canonicalization of benign OS aliases without weakening symlink confinement, or report that requirement before work begins. Test a clean selected machine with missing filter/font and noncanonical TMPDIR. R-02/R-16.

### F06. P2 now, P1 for packaged tools, high confidence, reproduced: direct import drops host media options

[src/service/local.ts:175](../../src/service/local.ts#L175) calls `importLocalAssetV2` with `signal` and `commit`, omitting `this.media`, unlike capture/evidence/render. Import falls back to environment/PATH at [src/import-v2.ts:235](../../src/import-v2.ts#L235). A synthetic import succeeded with deliberately nonexistent configured tools because valid environment tools were used. This establishes option bypass; the inverse packaged scenario can fail when explicit binaries exist but PATH does not.

Artifact `import-tool-options-repro.log`; script of same stem. Future remedy: forward existing media options, no new configuration layer. Test import through the real local interface with correct explicit binaries and unusable fallback paths. R-05/R-16.

### F07. P1 security for untrusted/cloud media, high confidence, synthetic execution: worker directory does not confine secondary decoder reads

The cloud wrapper hashes and confines each staged input path at [src/cloud-render-v2.ts:97](../../src/cloud-render-v2.ts#L97), but its object extension can select a media format with secondary references. The FFmpeg invocation at [src/render-v2.ts:1081](../../src/render-v2.ts#L1081) uses the trusted process's filesystem permissions. A synthetic playlist object referencing the repository's public synthetic MP4 outside the worker produced a valid verified output. The input hash bound the playlist bytes, not the external media bytes actually decoded. `cloud-external-media-probe.json` records passed verification/output; `hls-local.m3u8` names only the authorized synthetic fixture. No secrets, customer media or remote service was accessed.

This is a demonstrated input-closure/isolation failure in the local cloud experiment, not proof of arbitrary native code execution or a live cross-tenant breach. Import's extensionless HLS probe was also tried and rejected with no HTTP hits in `media-reference-probe.json`; do not generalize the cloud result into a demonstrated local-import SSRF. Real worker isolation and network denial remain unverified. Temp directory mode 0700 is not a filesystem/process/network/tenant sandbox.

Future remedy: reject unsupported external-reference demuxers and ensure all decoder input bytes are explicitly authorized/hash-bound; use actual process/filesystem/network isolation before untrusted hosted execution. Test synthetic secondary-file and loopback-reference fixtures for refusal, cleanup and no reads, then container/worker escape and resource policies within the chosen authorized environment. R-07/R-12/R-15. Do not expose this experiment as a hosted endpoint.

### F08. P1 dependency triage before public release, high confidence inventory; exploitability not established

The unchanged lockfile resolves Zod 4.5.4, Vitest 3.2.7, Vite 7.3.6 and Tinypool 1.1.1. `npm audit --json` returned six affected packages, two critical, three high and one moderate. Production-only audit returned one high, Zod. The registry findings are advisory evidence, not six independently demonstrated vulnerabilities in Replex. Zod parses untrusted service inputs, though authentication, 4 MiB request caps and many schema caps limit exposure. Vitest/Tinypool/Vite are development tooling; no public dev server or prototype-pollution chain was demonstrated.

Current [Zod advisory](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) lists affected versions below 4.6.6 and oversized validation memory risk. [Tinypool advisory](https://github.com/advisories/GHSA-85c8-ppgw-ccpr) requires a prototype-pollution prerequisite and caller options; no such chain was established here. Full audit JSON records every advisory and proposed version. Future remedy: triage reachability, update within a focused dependency PR or document a tested mitigation, rerun schema/contract/full checks; do not run `npm audit fix` blindly. R-15/R-16.

### F09. P0 alpha/public product evidence, high confidence gap: scripted mechanics do not prove user value

[src/demo/workflow.ts:23](../../src/demo/workflow.ts#L23) generates synthetic footage, manually composes two clips and a title, then asks a fixed title-change prompt. [src/demo/scripted-model.ts:12](../../src/demo/scripted-model.ts#L12) emits the predetermined title edit. Real Chromium/FFmpeg/HTTP and preservation run, but story selection, arbitrary intent/footage and self-correction are not evaluated. The two-turn integration likewise uses scripted model replies. Provider tests mock the SDK.

[Docs/poc/task.md:5](../../Docs/poc/task.md#L5) reports a historical V1 live six-run batch with 6/6 browser completions, 9/9 outputs and 3/3 preservation proofs, but a REWORK decision and `productionAuthorized:false`. That record is historical, not fresh V2 validation. No actual provider calls were made in this audit. Current Gate D reports 0/3 independent reviews and unmeasured correction time.

Future remedy is a bounded evaluation, not more editor features: after separate paid-call approval, retain failed and successful initial/follow-up attempts, immutable revisions/outputs, model/prompt/tool versions, actual cost/time/intervention and three independent timed reviews. Separate technical validity, usefulness and publication intent. Test the existing evaluation approach against missing artifacts, hidden retries, synthetic reviewers and absent timing. R-08/R-09/R-20.

### F10. P0 self-service release, high confidence local absence; external frontend unknown

There is no tracked frontend, package shell, deploy configuration or CI workflow in this repository. The tracked-file scan `git ls-files | rg -i 'tsx$|\\.vue$|\\.svelte$|tauri|electron|wrangler|\\.github|docker'`, workspace search `find /Volumes/Disk/projects/workspace -maxdepth 4 -iname '*replex*' -o -iname '*release*replay*'`, handoff/reference search, and accessible `maybemnv` repository-name/description search found no external Replex frontend. This does not prove Gurbaaz has no repository elsewhere. Actual UI/host head, UX, accessibility, playback/import/token custody and end-to-end error recovery remain unknown.

[Docs/v2/frontend-handoff.md:227](../../Docs/v2/frontend-handoff.md#L227) is acceptance guidance, not evidence that screens ship. Current capabilities and wire v1 must govern; no assistant text/motion controls may be assumed. Impact: self-service alpha cannot be evaluated for accessibility, safe media playback, token custody, or recoverable errors from this repository alone. Future action is to obtain the actual repository location and head and audit it first. Acceptance: run that repository's declared install/build/E2E commands, then drive create/import/capture/edit/preview/correction/verify/export/reopen with stale/offline/cancel/event-cursor handling, keyboard/focus, and authorized scoped playback. No credible frontend implementation estimate before access. R-10/R-11/R-14/R-16/R-19.

### F11. P1 execution clarity, high confidence: current-state documents conflict

[Docs/README.md:5](../../Docs/README.md#L5) indexes older implementation evidence; its ADR-001–004 rows say proposed although the ADRs are accepted. [Docs/architecture/REPLEX_V2.md:3](../../Docs/architecture/REPLEX_V2.md#L3) says local media/runtime unimplemented. [Docs/REPLEX_V2_PRD.md:3](../../Docs/REPLEX_V2_PRD.md#L3) says features unimplemented. README line 5 and [Docs/v2/frontend-handoff.md:3](../../Docs/v2/frontend-handoff.md#L3) still say the demo PR stack is unmerged. [Docs/v2/implementation-plan.md:327](../../Docs/v2/implementation-plan.md#L327) gives earlier noncancellable limits superseded by V2-704 below it; line 353 says cloud not started and E unproven despite current code and roadmap. [Docs/v2/local-demo-validation.md:57](../../Docs/v2/local-demo-validation.md#L57) still requires post-merge PR #23 validation; its [Docs/v2/local-demo-validation.md:66](../../Docs/v2/local-demo-validation.md#L66) count of 455/455 belongs to that dated branch record, not this audit's current main baseline. The two accepted ADR-008 files also duplicate the same identifier.

Impact: contributors can repeat completed work or treat deferred cloud/production planning as authorization. Future documentation PR should label old evidence as dated history and point current execution to the reconciled tracker, without erasing failures, reviving PROD-1 onward or treating F as hosted completion. Acceptance test: search current-status headers across the named docs; every merged/unmerged claim must match pinned PR state, every test total must identify its historical SHA, Gate D stays open, Gate G stays unauthorized, and the ADR-008 collision is unambiguous or explicitly preserved pending owner numbering. R-01/R-20.

## Security, privacy and operations

| Area | Existing safeguard, directly inspected | Material gap / release acceptance |
|---|---|---|
| Browser origin/action and SSRF | [src/capture-network-policy.ts:1](../../src/capture-network-policy.ts#L1) rejects nonpublic IPv4/IPv6, mixed DNS, credentials/internal names; each validated numeric address is used by proxy. [src/capture-network.ts:1](../../src/capture-network.ts#L1) bounds sockets/bytes/time and pins forwarding. Approved actions/checkpoints remain in capture. | This is bounded browser egress, not exploit containment. V1 CLI keeps origin-only behavior. No private-LAN capture grant or cloud browser credentials support is implied. Policy/Chromium tests use synthetic fixtures. |
| Local auth/token | [src/service/http.ts:68](../../src/service/http.ts#L68) binds only 127.0.0.1, random per-start token, fixed workspace port, duplicate-header/Host/origin checks before body/side effects | Same OS user with filesystem/process access is trusted. Token bootstrap to a real host, artifact serving authorization and packaged secret storage not verified. Hosted identity/tenant authorization absent. |
| File confinement and immutable data | Authorized import roots/open handles, symlink/hardlink/stat/hash checks; renderer rechecks source/revision before and after publication | F01 lock cycle, F06 tool routing, F07 secondary media reads. No claim of resilience to malicious same-user filesystem replacement beyond existing tests. |
| Model authority / prompt injection | [src/agent-v2.ts:589](../../src/agent-v2.ts#L589) instruction limits plus executable tool/schema/evidence/reducer checks; no shell/raw FFmpeg/manifest tool | Cited evidence and typed syntax cannot guarantee a malicious visual/text instruction will not influence an otherwise allowed edit. Require adversarial media/text quality tests and human correction; never use model self-review as product gate. |
| Privacy/redaction | [src/inspect-v2.ts:164](../../src/inspect-v2.ts#L164) strips secret-like text, email and local paths; selected evidence bounded; session state stays host-side. [src/agent-v2-openai.ts:87](../../src/agent-v2-openai.ts#L87) caps provider images. | Pixels can contain secrets/people; regex text redaction does not redact images. Consent, provider retention/history deletion, raw capture trace/DOM/media lifecycle and support-export sanitization unproved. No live data inspected. |
| Media/process safety | Structured argv with `shell:false`, trusted direct binaries, deadlines/size limits; render uses terminate/escalate/drain; wrappers unsupported | Import helper [src/import-v2.ts:382](../../src/import-v2.ts#L382) uses SIGTERM without SIGKILL escalation and waits for close; noncooperative child is an untested hypothesis. No OS CPU/RSS/disk/egress sandbox. F07 demonstrates why argv safety is insufficient for arbitrary media. |
| Jobs/recovery/atomicity | File-backed jobs/idempotency/events, serialized mutation, commit fence; recovery of published intent; atomic file replacement and validated replay | Tests inject state/error outcomes, not every kill/power-loss point. Temp file fsync without parent-directory fsync is not established hard-power-loss durability. No unapproved DB/queue rewrite recommended. |
| Limits and cleanup | JSON 4 MiB, selected source 256 MiB, 16 import handles/active jobs, 10k retained jobs, 20k events/32 MiB job state; capture 1000 requests, 64 sockets, 512 MiB/120s. Cleanup before resume is recognized-name/age/inode bounded. | No long-session archive/recovery support or representative resource/latency envelope. 24h abandoned staging cleanup does not delete raw captures/projects/provider history. Slow-body HTTP, disk-full, abrupt process kill, noncooperative child follow-ups remain. |
| Licenses/supply chain | Lockfile license inventory is MIT/Apache-2.0/ISC/BSD-3-Clause. Runtime did not adopt ffmpeg-skill or Remotion per ADR decisions. | Recorded full FFmpeg binary has `--enable-gpl`/`--enable-version3`; font is system Arial. Distribution needs exact binary/source/notice/font/browser rights review. Local installed use is not permission to redistribute. No legal conclusion or purchase/provisioning. |
| Ops/support/billing | Local job events/errors and conservative persisted model reservations are implemented | No content-free diagnostic package/support owner/incident drill, hosted health/alerting, rollback rehearsal or accepted-export economics. Billing is conditional paid scope only. |

No live attacks, paid calls, credential changes or provider writes were performed. The independent security reviewer was stopped by an automated cybersecurity filter before producing its final report. Its completed synthetic local evidence is retained; the lead read the relevant source, replayed the basic cloud hash probe and reconciled these partial results. Do not label the interrupted lane a complete independent security signoff. No separate external penetration test or legal audit is claimed.

## Local-first and hosted paths

| Option | What already works | Necessary missing evidence | Decision consequence |
|---|---|---|---|
| Founder-assisted local evaluation | Existing canonical files, CLI/loopback jobs, capture guards, scripted preview/final, persisted project | Close general reliability defects, record exact prerequisites; approved real-model budget and timed independent evaluation | Smallest path to learning whether Replex delivers its intended job. Can stay unpaid and local. |
| Self-service local-first alpha/MVP | Same core and job semantics; media/browser can remain on user's device | Actual trusted UI/host, secure playback/file bridge, supported OS install/update/rollback, privacy/provider disclosure, support/recovery and quality evidence | Avoids a hosted render fleet; does not avoid packaging/security/support obligations. |
| Hosted media-only adapter | Object-reference local experiment and local byte/probe parity | Complete transport/receipt/input binding; real tenant/process/network isolation, object authorization/TTL, durable jobs/retry/promotion, quotas, observability and measured provider/egress cost | Optional and unselected. No account provisioning, deployment or provider choice in this audit. |

Current bounded composition can deliver two contiguous primary clips, one optional audio clip, static text/image overlays, cut/crossfade and one camera-push preset per supported clip. Arbitrary NLE timelines/effects and full keyframe editing are not launch prerequisites. A UI must advertise renderer limits and make unsupported edits recoverable. Gate D must decide whether that bounded result is useful before expanding scope.

## Historical TODO reconciliation

The supplied seed's R IDs are retained; no historical checkbox was changed. `Docs/poc/task.md` is usable as V1 implementation/evaluation provenance. `Docs/v2/implementation-plan.md` has useful stable IDs but stale inline statuses. `Docs/production/task.md` is dormant behind PROD-0. None is an adequate sole current launch execution queue; use the reconciled tracker with these mappings.

Categories below are requirement-level tags: **covered** means bounded evidence exists; **keep** means the trust/product requirement remains; **superseded** means the historical implementation, stack, or fixed acceptance target is no longer V2 authority; **missing** means required proof is absent; **conditional** means it applies only after a selected topology or paid scope. “Partial” qualifies evidence that satisfies only part of the historical row. These mappings retain the historical IDs and do not change checkboxes or activate conditional work.

| Historical ID(s) | Classification | V2 evidence / disposition |
|---|---|---|
| POC-1 | covered | package scripts/demo preflight exist; no installer implied; task:7-15 |
| POC-2,3 | covered/keep policy | approved capture plus immutable media persists; V2-704 and capture guards; task:17-35 |
| POC-4,5 | covered/superseded model | strict V2 + stable identity/reducer/file-backed revisions replace browser-only V1 model; V2-101–104; task:37-55 |
| POC-6 | covered/superseded fixed output | verified render remains; V1 25–35sec three-scene target is not universal V2 acceptance (V2 PRD:19-30); V2-203,501 |
| POC-7,8 | covered/keep trust rules | bounded V2 inspect/typed tools + explicit host model budget; no shell/raw JSON authority; V2-301,302 |
| POC-9,10 | partial/keep | V2 scripted edit→verified export works; old live-model batch cannot prove V2 quality; verification never creative approval |
| POC-11,12 | covered/keep differentiation | V2-901+704 mixed-project preservation and HTTP test, not just core adapter |
| POC-13 | covered historical | normal/dynamic/difficult browser fixtures remain; do not invent broader compatibility |
| POC-14,15 | missing/keep | unchecked human/timed-correction evidence and formal decision; task:137-153; map V2-1001/R-09/R-20 |
| V2-001,002,101,102,103,104 | covered | V2 compatibility/schema/reducer/frozen contract; plan:42-134, corrected Gate A recap:5 |
| V2-150 | covered research | PARTIAL-GO capability study, not runtime adoption; plan:137-154 |
| V2-201,202,203 | covered bounded | immutable import/native evidence/basic render; plan:158-209 |
| V2-301,302 | covered technical/partial value | bounded inspection, scripted two-prompt revisions; live-provider product evidence missing; plan:211-240 |
| V2-401 | superseded/excluded decision | explicit NO-GO for ffmpeg-skill runtime, retain native; plan:244-257; no install |
| V2-501 | covered bounded | at most two contiguous primary video clips, optional audio, bounded overlays, cut/crossfade; plan:261-272; not unrestricted NLE |
| V2-601,602 | covered technical/partial quality | FFmpeg motion candidate camera-push.v1; Remotion NO-GO, title-reveal deferred; plan:28-30,276-301 |
| V2-701,702,703,704 | covered bounded | actual local jobs/transport/recovery; plan:305-349; v1 no assistant text, no waiting-input implementation, no credentials/storage state targets |
| V2-801 | partial/conditional | local object-reference portability harness now exists; old 'not started' paragraph stale; remote isolation/cost/quotas/auth/lifecycle not evidenced; plan:353-366 vs roadmap:48 |
| V2-901 | covered bounded | core proof plus approved HTTP workflow; plan:370-387 |
| V2-1001 | missing | formal V2 technical+human+spend gate report, migration/rollback rehearsal; plan:391-402 |
| V2-1002 | conditional | only after gate and explicit authorization; no automatic production continuation; plan:404-414 |
| PROD-0 | keep principle/blocked | explicit scope/spend/technical+market authority; task:5-13; mapped R-10/R-20, not revived verbatim |
| PROD-1 | covered partial / superseded SQLite | revision/immutability rules still required; current files stay canonical, SQLite/package reorganization not requirement; task:15-23; R-04 |
| PROD-2 | keep partial / conditional packaging | capture guards exist; packaged browser/keychain/auth profile/resume requirements await topology; task:25-33; R-06/R-14/R-16 |
| PROD-3 | missing / superseded shell | usable UI required for end users; Electron assumption stale; task:35-43; R-11 |
| PROD-4 | covered partial / superseded SQLite | local durable jobs/render exists; process-kill/disk-full/packaged performance evidence must be scoped; task:45-53; R-07/R-13/R-17 |
| PROD-5 | covered bounded / keep | verify-before-final exists; negative-path scope/human separation still required; task:55-63; R-07/R-17 |
| PROD-6 | conditional | hosted control plane/tenant identity only if chosen; Fastify default not current authority; task:65-73; R-10/R-14 |
| PROD-7 | partial / conditional proxy | typed edit + budgets implemented; disclosure UI/live eval/model rollout absent; hosted mediation not assumed; task:75-83; R-08/R-11/R-15 |
| PROD-8 | keep partial / superseded Electron | privacy/deletion/license/host isolation required on chosen path; task:85-93; R-15/R-14 |
| PROD-9 | keep partial | current recovery tests not hardware p95/diskfull/process-tree or support proof; task:95-103; R-03/R-17 |
| PROD-10 | missing / topology conditional | required CI/release/install/rollback evidence absent; exact signing/package target decided later; task:105-113; R-16 |
| PROD-11 | missing / scope conditional | local diagnostic evidence exists, no proven consented health/support program; telemetry vendor not mandatory for local demo; task:115-123; R-18 |
| PROD-12 | conditional paid only | paid offer/billing/entitlements/economics absent; free alpha does not require Stripe; task:125-133; R-19 |
| PROD-13 | keep principle / conditional | staged evidence+owner approvals needed; legacy numeric cohort thresholds not automatically V2 requirements; task:135-143; R-20 |

The historical production documents conflict in topology. `production/implementation-plan.md` selects an older Electron/SQLite/Fastify/Claude/container direction, while `prod_stack.md` labels itself conditional/superseded and describes later Tauri/files/Workers choices. Package scripts are npm TypeScript, not evidence of either planned stack shipping. Reuse live file-backed canonical semantics and the frozen wire contract; do not recreate obsolete topology to satisfy old IDs.

## Dependency-ordered execution proposal

This is a proposal for later authorization, not an instruction to implement during this audit. Estimates are engineer effort, exclude review scheduling and unknown product rework, and assume the existing typed model/contract remains intact.

| Order | Small future PR / owner | Depends on | Acceptance and estimated effort |
|---|---|---|---|
| 1 | Fix identical-content batch publication and cancellable lock waits / core-runtime | Existing interfaces; R-03/05/13 | Retain atomic rollback and immutable content; two same-byte assets finish one revision; contested abort/stop settles; core/import/capture/restart tests. 0.5–2 days. |
| 2 | Complete portable render input/hash/receipt validation / media-security | R-12; can proceed independently of PR1 | Reject changed payload under stale transport hash and secondary reference media; retain/retrieve bound receipt after cleanup; malformed/cancel/failure parity tests. 1–3 days. This does not implement hosted tenancy. |
| 3 | Make selected Mac baseline reproducible and required in CI / runtime-release | PR1, PR2 regression cases | Deterministic watcher barrier, forward host binary options, pin/check FFmpeg capabilities/font/browser/TMPDIR; clean install/build/full browser+media suite with zero unexplained skips; required PR checks. 1–3 days. Small separable commits encouraged. |
| 4 | Reconcile current docs and record evaluation/release scope / lead-owner | Current tracker; decisions before infrastructure | Label stale headers, preserve dated evidence, choose initial target/OS/trust/data/budget limits; keep D/G open. 0.5–1 day, plus owner decision time. |
| 5 | Retain V2 live evaluation and three timed independent reviews / evaluation-product | Stable runtime; separately approved provider spend | Initial/follow-up cases, varied authorized footage, immutable outputs/replay, actual cost/time/intervention, failed attempts and publication intent. 1–2 engineer days plus 1–3 calendar days for reviewers; outcomes can require rework. |
| 6 | Frontend/host vertical integration / frontend-host | Actual repo/head, R-10; provider disclosure/privacy | Audit existing UI before edits; real create/import/capture/edit/preview/correction/verify/export/reopen, authorized playback, token custody, keyboard/error states. 3–8 days if screens already work; 2–4 weeks if absent. Provisional until access. |
| 7 | Selected-path privacy/recovery/package/support acceptance / security-release | R-10/11, dependency triage, evaluation | Dependency/license/retention proof, clean-machine install and upgrade/rollback, kill/disk-full/history/cost limits, support drill. 1–3 weeks for narrow local path, uncertainty high. |
| Conditional | Hosted worker/storage/jobs / infrastructure | Chosen topology, D and explicit budget approval | Real isolation/object auth/quotas/lifecycle/cost/observability and protocol parity. No credible estimate before provider/trust envelope; local experiment is not a deploy plan. |
| Conditional paid | Billing/entitlements/economics / product-payments | Public acceptance, offer/support owner and explicit paid scope | Idempotent payment/entitlement lifecycle, cancellation/refund/recovery and measured margin. Rough 1–2 weeks for a narrow integration after offer is fixed, not a current mandate. |
| Final | Independent launch review and owner decision | All applicable P0s and retained evidence | Explicit target-specific GO/HOLD/NO-GO with no automatic production continuation. Gate G remains closed in this audit. |

Estimates are hypotheses, not booked work or evidence of readiness. A failed usefulness evaluation can narrow or stop the product; it must not automatically trigger a larger editor build.

## Skills, plugins and independent review receipt

Actual registry/manifests/instructions were inspected rather than guessed. No project `AGENTS.md`, `CONTEXT.md` or applicable project-local installed skill remained in the current snapshot. The prior `.agents/skills/prompt-master` was deleted by main's cleanup commit; no project skills were installed.

| Skill/package | Exact installed source inspected | Applied use and overlap avoided |
|---|---|---|
| Ponytail 5.3.3 | `/Users/maybemnv/.codex/plugins/cache/ponytail/ponytail/5.3.3/skills/ponytail/SKILL.md` | Minimal complete audit and focused future PRs; no speculative framework/dependency changes. |
| Anti Slop core + Anti Slop Code | `/Users/maybemnv/.agents/skills/antislop/SKILL.md`, `/Users/maybemnv/.agents/skills/antislop-code/SKILL.md` | Read as explicitly requested; no comment cleanup because source/comments are out of scope. UI/install wizard inapplicable and forbidden by audit authority. |
| Improve Codebase Architecture + Codebase Design | `/Users/maybemnv/.codex/skills/improve-codebase-architecture/SKILL.md`, `/Users/maybemnv/.codex/skills/codebase-design/SKILL.md` | Independent exploration, depth/interface/seam/adapter/locality/leverage vocabulary and deletion test. Two evidenced opportunities above. User's two-document audit scope overrides standalone HTML/open/grill/refactor/CONTEXT edits. |
| Matt Pocock skills 1.3.1 | `/Users/maybemnv/.claude/plugins/cache/claude-plugins-official/mattpocock-skills/1.3.1/.claude-plugin/plugin.json`; `skills/engineering/diagnosing-bugs/SKILL.md` | Manifest confirms spelling Matt Pocock and relevant architecture/design/diagnosis skills. Used bounded synthetic red-capable reproductions and recorded failures; skipped fix/regression-source phases by audit instruction. Avoided duplicate review fan-outs from equivalent packs. |
| pstack-for-codex 0.5.0 | `/Users/maybemnv/.codex/plugins/cache/pstack-for-codex-local/pstack-for-codex/0.5.0/.codex-plugin/plugin.json`; `skills/poteto-mode/playbooks/investigation.md`; `skills/poteto-mode/references/codex-agent-runtime.md`; `skills/principle-prove-it-works/SKILL.md`; `skills/unslop/SKILL.md` | Read-only investigation, parent authority/isolation, directly exercise actual artifact, trace before accepting review comments. No sticky Poteto activation, shipping/babysit/install/auto-fix or formal verification generation. Throughput checkpoint is n/a, read-only investigation. |
| Superpowers 7.0.2 | `/Users/maybemnv/.claude/plugins/installed_plugins.json`; cached `skills/verification-before-completion/SKILL.md`, `skills/dispatching-parallel-agents/SKILL.md` | Evidence before claims, independent scoped lanes, parent reconciliation. No implementation plan execution or finishing/merge stages. |

`/Users/maybemnv/.agents/skills/setup-pstack/` exists but is empty; it is not treated as a working skill. The actual cached pstack plugin above is available. No standalone security signoff/pentest capability is inferred from its name. A same-provider architecture/runtime reviewer and product/frontend reviewer completed independent notes; security/cloud reviewer produced synthetic artifacts but its final turn was filter-blocked. All inherited model settings, no cross-model diversity claim. The parent ran authoritative baseline, inspected probes and source, deduplicated overlapping cloud findings and recorded the receipt-priority difference. No reviewer wrote source/tests or the two final docs. No live security signoff is claimed.

## Baseline and evidence ledger

### Reproduction record and actual checks

The audit pin is current main `3ab8d3b53e5f12b03e9b409946f5773cd1101035`. Tests ran in a clean `git archive` snapshot at `351ae8639a5fa53d5ba2e9a64f671a201999ad61`; the only difference is the supplied tracker document, so source, tests, and lockfile are byte-for-byte equivalent for this baseline. This preserves the user's checkout and its existing untracked `.DS_Store`.

| Environment | Observed value |
|---|---|
| OS / architecture | macOS 27.2.1, build 26B131; Darwin 27.2.0, arm64 |
| Node / npm | Node v26.14.0; npm 11.21.3 |
| Default media tools | `/opt/homebrew/bin/ffmpeg` and `ffprobe`, version 9.1; this build lacks the `drawtext` filter |
| Configured media tools | `/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg` and `ffprobe`, version 9.1; FFmpeg has `drawtext` with libfreetype |
| Chromium | Playwright Google Chrome for Testing 151.0.7922.34 at `/Users/maybemnv/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing` |
| Font | `/System/Library/Fonts/Supplemental/Arial.ttf` |
| Default / configured temp | Environment default `/var/folders/qh/cs01870j35z18dmr_lzg4x4w0000gn/T/`; reproducible configured path `/private/tmp` |
| Dependency snapshot | Clean archive, lockfile install; 62 packages added, no lockfile edits. Install emitted npm's install-script approval warning for esbuild/fsevents. |

All commands below ran from `work/launch-audit-20261206/snapshot`, except the saved source-level synthetic reproductions, which are named under the findings. Environment configuration for the portable media runs was:

```sh
export TMPDIR=/private/tmp
export REPLEX_FFMPEG_PATH=/opt/homebrew/opt/ffmpeg-full/bin/ffmpeg
export REPLEX_FFPROBE_PATH=/opt/homebrew/opt/ffmpeg-full/bin/ffprobe
export REPLEX_FONT_FILE=/System/Library/Fonts/Supplemental/Arial.ttf
```

| Check | Command | Result |
|---|---|---|
| Isolated dependency install | `npm ci --no-audit --no-fund` | Pass; 62 packages; no dependency or source edits. |
| TypeScript build | `npm run build` | Pass, exit 0, 1.64 s. |
| Default demo prerequisites | `npm run demo -- --check` | Fail, exit 1: readable TrueType font not configured. |
| Configured demo prerequisites | `npm run demo -- --check` with exports above | Pass, exit 0; FFmpeg/FFprobe 9.1, Chromium present, zero provider calls. |
| Default full suite | `npm test` | **415 passed, 37 failed, 7 skipped / 459 total**, 145.03 s. Failures include missing font/filter and noncanonical temp-path constraints; watcher case also fails. |
| Configured full suite | `npm test` with exports above | **458 passed, 1 failed, 0 skipped / 459 total**, 241.55 s. Sole failure: recursive `fs.watch` mutation test expected `mutated`, observed `completed` (`tests/media-evidence.test.ts:198`). |
| Focused security/import/cloud regressions | `npm test -- tests/local-resource-limits.test.ts tests/import-v2.test.ts tests/cloud-render-v2.test.ts tests/local-auth.test.ts tests/local-cleanup.test.ts tests/capture-network-policy.test.ts tests/capture-network.test.ts` with exports above | **79 passed, 0 failed, 0 skipped; 7/7 files**, 12.55 s. This is a subset, not a green full-suite claim. |
| Bounded watcher rerun | `npm test -- tests/media-evidence.test.ts -t 'rejects a changed source after analysis'` with exports above | **1 failed, 8 filtered/skipped**, 0.743 s; same `completed` vs `mutated` outcome. This retained rerun does not erase the original failure. |
| Scripted local demo | `npm run demo -- --workspace /Volumes/Disk/projects/workspace/AI-Agents-and-LLM/Replex/work/launch-audit-20261206/demo --once` with exports above | Pass, exit 0, 27.663 s. Capture/import, scripted edit, selective recapture, verification, preview/final render; `preservationPassed:true`; executor stopped. No provider call. |
| Reopen/discovery after shutdown | `npm run service:v2:projects -- --workspace /Volumes/Disk/projects/workspace/AI-Agents-and-LLM/Replex/work/launch-audit-20261206/demo` with exports above | Pass, exit 0, 0.452 s; same project/revision found, `unavailableCount:0`. |

The final MP4 is six seconds, 1920×1080 H.264 at 30 fps with mono AAC at 48 kHz; `ffprobe` exited 0 and a complete FFmpeg decode to null exited 0 in 0.089 s. Size is 4,272,998 bytes; SHA-256 `61060c1743f9dd4f889b00930c4b130fcb4fb6c96414af14c50ca85c99873b80`. The preview also probed/decoded successfully (4,251,494 bytes; SHA-256 `9f541a1d909228b365e85cab45668a8f81de1ac811c2d23dd951574500277850`). Extracted final frames at 1 s and 4 s were visually inspected from the actual output. This verifies artifact mechanics and fixture content only; it is not a creative-quality or target-user review.

The first default run was retained before the configured run. There was one bounded reproduction attempt of the watcher failure; no retry-until-green. CI is distinct from these local checks: current main has zero check runs and zero commit statuses, GitGuardian was the only PR #29 check and is not a test, and branch protection requires no checks. Full logs, command wrapper/results, probe JSON, frame PNGs, and SHA metadata are retained under ignored `work/launch-audit-20261206/evidence/`; demo project/media are under ignored `work/launch-audit-20261206/demo/`.

#### E01–E20 evidence map

| ID | Evidence and bounded conclusion |
|---|---|
| E01 | `main-branch.json`, `main-current-checks.json`, `main-status.json`, `open-prs.json`, `pr29.json`, `pr29-files.json`, `pr29-review.json`: pinned branch/PR/check state and PR #29 delta; no open PRs. |
| E02 | `install.log`, `build.log`: clean archive `npm ci` and build; toolchain/version details above. |
| E03 | `full-default.log`, `demo-check-default.log`: default Mac suite and prerequisite failures, retained before setup changes. |
| E04 | `full-configured.log`, `focused.log`, `watch-rerun.log`, `demo-check-configured.log`, `remaining-results.json`: configured suite counts, focused counts, bounded repeat failure, and demo smoke results. |
| E05 | Main-pinned `src/operations-v2.ts`, `src/service/project-store.ts`, `src/import-v2.ts`, service-contract schemas and associated schema/migration/store/import tests; strict typed operations, replay/immutable-source behavior within the executed test bounds. F01 and F06 are exceptions. |
| E06 | Main-pinned `src/capture-network-policy.ts`, `src/capture-network.ts`, capture/recapture tests and configured workflow; policy tests and mixed-project preservation, not unrestricted browser or private-LAN access. |
| E07 | `demo-once.log`, `discovery.log`, `demo-session.json`, `export-validation.json`, `final-ffprobe.json`, `final-decode.log`, `final-1s.png`, `final-4s.png`; actual fixture export, reopen, probe, decode, hashes, and inspected frames. |
| E08 | `src/demo/scripted-model.ts`, agent/workflow tests, budget code/tests: scripted edit and same-project workflow only; no live-provider call, quality, or cost measurement. |
| E09 | `Docs/v2/roadmap.md:61`, `Docs/v2/frontend-handoff.md:3`, `Docs/v2/implementation-plan.md:3`: Gate D open/deferred, 0/3 independent user reviews reported, correction time not measured. |
| E10 | ADR-003 and production planning documents: local/cloud protocol exists, topology/support/data/budget decision absent; production plans conflict and remain conditional history. |
| E11 | Tracked-file and bounded workspace/repository search, `product-frontend.md`, frontend handoff: no frontend in this repository; external frontend state remains unknown. |
| E12 | `cloud-audit-probe.json`, `cloud-external-media-probe.json`, `media-reference-probe.json`, cloud tests and PR review threads: local synthetic hash/receipt/secondary-file observations; no actual hosted worker or tenant sandbox. |
| E13 | Main-pinned `src/service/local-jobs.ts`, `src/service/project-store.ts`, job/restart tests plus `duplicate-import-parent.log`: durable local job behavior in tested cases and reproduced duplicate-content batch deadlock. No full power-loss or hosted retry proof. |
| E14 | `tests/local-auth.test.ts` and `src/service/http.ts`: tested loopback bearer/Host/origin boundary. No packaged token custody or hosted identity proof. |
| E15 | `src/inspect-v2.ts`, `src/agent-v2.ts`, `src/agent-v2-openai.ts`, `npm-audit.json`, `npm-audit-production.json`, `dependency-licenses.json`, `ffmpeg-license.txt`: bounded text/prompt/tool controls and dependency/license inventory; pixel privacy, deletion, distribution legality and isolation remain open. |
| E16 | `package.json`, tracked-file scan, `main-branch.json` and GitHub check/status artifacts: no tracked CI workflow/package installer/required checks. GitGuardian is not a test gate. |
| E17 | `src/service/local-jobs.ts`, `src/import-v2.ts`, `src/capture-network.ts`, limit tests and bounded demo timings: code-level bounds and fixture checks exist; representative performance, hard-kill, disk-full, and process-tree recovery evidence is absent. |
| E18 | Local job event/error implementation and `Docs/production/task.md:115-123`: job state exists; no proven diagnostic/incident/support process. Production task is conditional. |
| E19 | Operator CLI/help and `Docs/production/task.md:125-133`: local operator entry exists; self-service onboarding and paid offer/economics are unverified; billing applies only if paid scope is selected. |
| E20 | `Docs/REPLEX_V2_PRD.md:66-74`, `Docs/v2/roadmap.md:64`, `Docs/production/task.md:5-13`: no formal Gate G or production authorization. |

Local experiments were synthetic and ran in isolated ignored workspaces with repository media fixtures; no live system attacks, customer data, paid APIs, provider provisioning, or credential changes. An extensionless HLS reference probe was rejected with no HTTP hits; this does not negate the separate controlled cloud-worker secondary-file finding, which used an explicit local playlist.

### Follow-up checks that remain unrun or blocked

| Check | Reason not complete | Concrete next command/check |
|---|---|---|
| Green full suite | Current watcher failure; no fixes allowed | After deterministic fix, run recorded configured `npm test` and retain original and new logs. |
| Real frontend/host E2E | Repo/head not accessible | Supply repository location; inspect its declared install/build/E2E scripts, then drive the exact R-11 journey. Do not invent a command for an unknown repo. |
| Live V2 provider/economics | Paid calls not authorized | After explicit spend and media consent, configure required key and conservative pricing out of logs, then `npm run demo -- --workspace <new-authorized-workspace> --live --agent-model <approved-model> --once`; this alone is only a smoke test, not varied-footage evaluation. |
| Independent creative reviews | Humans and timed sessions absent | Run R-09's three attributable review sessions; commands cannot fabricate usefulness or elapsed correction. |
| Slow oversized upload / noncooperative child / hard kill / disk-full | No existing deterministic full coverage; new source/tests forbidden | Future PR extends `npm test -- tests/local-resource-limits.test.ts tests/import-v2.test.ts tests/local-jobs.test.ts tests/local-store-commit.test.ts` with bounded synthetic failure cases before claiming them. |
| Malformed cloud media / cancellation / tenant isolation | Existing tests cover missing tool cleanup, not complete matrix; no provider selected | Future PR extends `npm test -- tests/cloud-render-v2.test.ts` to reject malformed/secondary refs, stale payload hash and cancel/timeout without residue; actual tenant sandbox test waits for chosen authorized environment. |
| Clean selected-machine packaging/upgrade/rollback | No package target or installer | Owner selects OS and delivery, then define executable packaging acceptance; no honest current command exists. |
| Legal distribution / provider retention / production recovery | Unselected topology and missing owner/legal evidence | Inventory exact shipped FFmpeg/browser/font artifacts and privacy data flow; review R-15/16/20 before release. No claim of legal clearance. |

## Audit stop condition

All R-01–R-20 areas have pinned evidence or explicit unknown/blocked status. Main/open-PR inventory is reconciled; there are no pending PR candidates to merge. Baseline full runs, bounded rerun and demo checks are retained, including failures. Independent notes were reconciled with partial security-lane limits. Scores are reproducible from row values and fixed weights. The proposed next execution sequence is defined. Remaining gaps are implementation, human validation, missing frontend access and owner release decisions, so this audit stops without changing them.

Skipped: no production deployment, live customer media, paid APIs, installation of skills, source/test fixes, commits or remote writes. Risk remains in general batch reliability, portable render trust/isolation, and unproved self-service product value.
