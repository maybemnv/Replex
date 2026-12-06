# Replex V2 launch readiness tracker

Audit date: 6 December 2026. **Audit only. Production is not authorized.**

## Authority and baseline

Current main is `3ab8d3b53e5f12b03e9b409946f5773cd1101035`. The clean execution archive is `351ae8639a5fa53d5ba2e9a64f671a201999ad61`; the sole intervening change adds the supplied seed tracker, so executable source, tests and lockfile are identical. PR #29 merged on 6 December at 14:03:18 UTC, head/merge `4dcbc8ccc611a4422281718a3c7b65fc36030abe`; open PR inventory is empty. There is no separate combined candidate to validate. See the [audit report](launch-audit-report.md) for evidence, commands, findings and limitations.

This file reconciles the supplied `Docs/Replex_Launch_Readiness_Tracker.md` seed into the requested V2 location, retaining all R-01 through R-20 IDs. The seed remains untouched as historical input. This is the reconciled execution index for future authorized work; there is no second set of IDs. Normative V2 decisions govern. `Docs/production/*` remains conditional history. Gate D is deferred and open; Gate G has no approval. No N/A exclusions have owner approval, and none are silently applied.

Statuses: V means verified only within the stated bounds; P partial; U unknown; B blocked. P0 is a blocker for the stated release scope, P1 important, P2 deferable. A row can have bounded verified engineering evidence and still block a broader release. Owners below are proposed roles, not newly assigned people. Every evidence ID resolves in the report and is pinned to the main SHA above unless explicitly labeled historical.

## Reconciled tracker

| ID | Priority/scope | Status | Proposed owner/decision | Dependencies | Pinned evidence | Current result | Executable acceptance / next action |
|---|---|---|---|---|---|---|---|
| R-01 | P1 | V | Lead | None | E01; Docs/README.md:5; report status conflicts | Main/PR state reconciled; no open PRs. Historical status headers remain stale. | Re-query open PRs and main; label dated statements before next implementation; never infer a gate from a checkbox. |
| R-02 | P0 alpha+ | P | Runtime/CI lead | R-01 | E02–E04; package.json:6; vitest.config.ts:3 | Clean install and build pass; default suite fails; configured suite still has watcher failure. | Run pinned clean install/build/full suite with recorded tools; zero unexplained failures/skips; preserve first-failure log and bounded rerun. |
| R-03 | P0 general workflow | P | Runtime lead | R-02 | F01/F04/F05; src/import-v2.ts:608; tests/media-evidence.test.ts:172 | Duplicate-content batch hangs despite abort. HTTP overflow and pre-cancelled handle regressions are covered; slow-stream/process escalation not proven. | Two same-byte batch assets settle with one revision; cancellation settles; watcher mutation deterministically occurs before final source check; slow oversized HTTP gets 413 without EPIPE and no publication. |
| R-04 | P0 | V bounded | Core lead | R-01 | E05; src/operations-v2.ts:190; src/service/project-store.ts:434 | Strict schema, frozen v1 projection, reducer replay/CAS and immutable source pins implemented and exercised. Power-loss durability remains outside proof. | Run schema/migrate/operations/store suites; stale or invalid batch leaves no revision; V1 file survives explicit migration; reopen replays identical semantic hash. |
| R-05 | P0 | P | Media lead | R-03/04 | E05; F01/F06; src/import-v2.ts:193; src/service/local.ts:175 | Video/image/audio import and restart/rollback tests exist. Duplicate batch and configured-tool propagation remain defects. | Valid three media types hash/probe/decode/import; malformed/oversized/symlink sources reject without residue; configured binaries work with empty fallback PATH; lost precommit handle reports UPLOAD_INTERRUPTED. |
| R-06 | P0 | V bounded | Capture/security lead | R-04/15 | E06; src/capture-network-policy.ts:62; Docs/architecture/ADR-012-local-demo-capture-network.md:11 | V2 guarded origin/action capture and mixed-project preservation exercised. V1 entry point has weaker origin-only policy; private LAN and credentialed browser targets unsupported. | Existing capture-policy/network/recapture suites pass; redirects, mixed DNS, private targets reject; exact synthetic fixture grant works; unrelated asset/edit hashes and target lineage survive recapture. |
| R-07 | P0 | V local / P cloud | Media lead | R-04/05/06 | E07; F02/F03/F07; src/render-v2.ts:1059 | Local composition preview/final verification and decode are implemented; portable receipt missing and secondary media-file reads escape worker inputs. | Probe/decode exported MP4; bind receipt to output/revision/job/source; failed/cancelled work never publishes; check representative frames and unsupported composition errors; cloud receipt readable after cleanup. |
| R-08 | P0 alpha+ | P | Agent/evaluation lead | R-04/05/07; approval for paid calls | E08; src/agent-v2-openai.ts:35; src/demo/scripted-model.ts:12 | Scripted same-project edits and conservative durable budget controls verified. No V2 live-provider quality/cost acceptance evidence. | After separately approved provider budget, retain initial/follow-up runs on varied authorized footage with token/spend/time/intervention, grounded operation replay, explicit failures and safe no-op/unsupported handling. |
| R-09 | P0 alpha+ | B | Product owner + 3 independent reviewers | R-08 | E09; Docs/v2/roadmap.md:61; Docs/v2/frontend-handoff.md:3 | Gate D deferred; 0/3 reported independent reviewers, correction time and publication intent unmeasured. | Three attributable independent target-user reviews include story comprehension, camera-push quality, timed correction, usefulness and separate publish/send intent; synthetic/internal review cannot pass D. |
| R-10 | P0 alpha+ | B | Owner | R-09 informs decision | E10; Docs/architecture/ADR-003-local-cloud-execution.md:11 | No selected release topology, distribution OS, trust model, budget or retention policy evidenced. Scenarios below are audit assumptions only. | Record owner-selected target, OS/browser/hardware, local/hosted responsibilities, spend/data/capture policy and supported entry points; keep PROD backlog dormant and cloud browser auth deferred. |
| R-11 | P0 self-service | U/B | Frontend/host lead; location needed | R-10; actual repo access | E11; Docs/v2/frontend-handoff.md:207; src/service/http.ts:229 | Frontend/host external state unknown. This repo has no UI, playback/download bridge or packaging. Demo resolves media internally. | Pin actual frontend repo/head; drive create/open→import/capture→edit→preview→correction→verify→export→restart/reopen with keyboard/error/stale/cancel/event-resync states and authorized scoped playback. Preserve v1 reply/motion limits. |
| R-12 | P0 hosted / P1 local | P/B | Worker/security lead; owner topology decision | R-10; F02/03/07 | E12; src/cloud-render-v2.ts:88; tests/cloud-render-v2.test.ts:89 | Local object-reference experiment only. No hosted provider or tenant sandbox. Hash and receipt defects reproduced; controlled secondary-file read succeeded. | Before hosted use: validate complete transport hash before rebase; reject secondary media references; return durable bound receipt; prove real filesystem/network/process isolation, scoped object auth/TTL/quotas, malformed/cancel/timeout cleanup, parity and measured provider cost. |
| R-13 | P0 alpha+ | P | Runtime lead | R-03/10 | E13; src/service/local-jobs.ts:138; src/service/project-store.ts:683 | Single-owner local persisted jobs/replay exist. Duplicate lock deadlock, crash windows, history ceilings and hosted retry/promotion remain. | Supported daemon/CLI lease rejects second owner; terminate at precommit/postcommit and restart to one revision/result; disk-full/corrupt state fails safely; overlapping retries/cancel settle; define history limit recovery. Hosted only after topology. |
| R-14 | P0 alpha+ | P/B | Host/security lead | R-10/11 | E14; src/service/http.ts:68; tests/local-auth.test.ts:1 | Loopback random bearer token/Host/origin guards implemented. Secure packaged token custody and hosted identity/tenant isolation unknown. | Unauthorized/duplicate-header/wrong Host/origin requests fail before parse/effects; restart rotates token; selected host safely bootstraps and serves media. Hosted requires project/object/job authorization across tenants before exposure. |
| R-15 | P0 public+ | P/B | Security/privacy owner | R-10/14 | E15; F07/F08; src/inspect-v2.ts:164; npm-audit-production.json | Bounded sanitized text and typed tools exist. Pixel privacy, retention/deletion and malicious decoder containment unproved; lockfile Zod advisory remains. | Triage production/dev advisories and prove mitigations/upgrades; test canaries in model-visible text/images; consent before provider disclosure; delete project/capture/evidence/provider/object copies per declared policy; license inventory for chosen binary/font distribution. |
| R-16 | P0 self-service | U/B | Release/CI lead | R-02/10 | E16; package.json:9; GitHub main branch API | No tracked CI test workflow, no required branch checks, no installer/signed release/update/rollback proof. GitGuardian on PR29 is not a test gate. | CI clean install/build/media+browser/full suite required on PR heads; pinned tool/font/browser setup; selected clean-machine install→export→upgrade→rollback and V1 migration restore proof. No deployment during audit. |
| R-17 | P0 alpha+ | P/B | Runtime/performance lead | R-03/10/13 | E17; src/service/local-jobs.ts:46; src/import-v2.ts:382 | Local limits and bounded fixtures exist; no representative hardware/long-session/p95 or power-loss/process-tree evidence. Timings in this report are single observations. | Declare hardware/media/concurrency envelopes; retain latency/RSS/disk limits and failure counts; exercise cancel/kill/tool absence/disk-full/corrupt assets; ensure no stuck queue, leaked child or authoritative partial output. |
| R-18 | P1 alpha; P0 paid | P/B | Operations/support owner | R-10/15/17 | E18; src/service/local-jobs.ts:424; Docs/production/task.md:115 | Job state/events and local errors exist. No proven content-free diagnostics bundle, consented health signals, alerting/runbooks or customer support ownership. | Chosen local/hosted support path can diagnose stuck/failed export without sharing secrets/media; retention+consent documented; synthetic incident proves alert/runbook/recovery on hosted path. |
| R-19 | P0 public/paid | U/B | Product/support/billing owner | R-09/10/11/14 | E19; Docs/production/task.md:125; README.md:158 | Operator CLI instructions and job caps exist. Self-service onboarding/offer/support/economics absent; billing conditional on paid scope. | New invited user completes loop without manifest edits; limits/cost/errors understood; support owner named. Paid only: entitlement/webhook idempotency, cancel/refund/payment recovery and measured margin per accepted export. |
| R-20 | P0 release | B | Owner + independent launch reviewer | Applicable P0 rows; R-09/10 | E20; Docs/v2/roadmap.md:64; Docs/production/task.md:5 | No Gate G approval. Audit provides evidence and sequencing only. | Review complete technical/human/cost/risk record, close applicable blockers or explicitly narrow scope, retain failures, and obtain explicit owner release decision; do not auto-activate PROD-1+. |

## Release scenarios and rubric

These are planning scenarios, not an owner selection of topology. Local demo means a technical operator runs the disclosed scripted synthetic workflow on this exact Mac toolchain. Invited alpha means invited users can perform real edits through a trusted host/UI on one selected OS with support, measured V2 provider behavior and timed independent review. Public MVP means that same bounded workflow is safely installable/self-service with privacy, support, quotas and rollback. Paid production adds entitlements/payment recovery, measured accepted-export economics and operational support. Hosted media execution is an optional alternative, with its own unmet criteria in R-12; authenticated cloud browser capture remains deferred.

Scoring uses the supplied rubric: 0 absent/no verified credit; .25 design; .5 partial; .75 bounded executable proof; 1 selected scenario acceptance demonstrated. Each dimension is its weight multiplied by the arithmetic mean of its primary rows. Rows appear in exactly one dimension. The table below makes the scenario judgment reproducible; these values measure evidence against each scenario, not percentage of code written. A working synthetic title edit can score 1 for a disclosed scripted demo and .5 or .25 for a real user release. R-09 demo credit is candidly labeled internal frame/preservation evidence, **not Gate D**. R-12 demo credit is local execution completeness, **not cloud readiness**. Demo R-20 credit is reviewable evidence, **not Gate G**. No weight is reallocated and no hosted feature is assumed authorized.

| ID | Local demo | Invited alpha | Public MVP | Paid production |
|---|---:|---:|---:|---:|
| R-01 | 1 | 1 | 1 | 1 |
| R-02 | 0.5 | 0.5 | 0.5 | 0.5 |
| R-03 | 0.5 | 0.5 | 0.5 | 0.5 |
| R-04 | 1 | 0.75 | 0.75 | 0.75 |
| R-05 | 0.75 | 0.75 | 0.75 | 0.75 |
| R-06 | 1 | 0.75 | 0.75 | 0.75 |
| R-07 | 1 | 0.75 | 0.75 | 0.75 |
| R-08 | 1 | 0.5 | 0.5 | 0.25 |
| R-09 | 0.75 | 0 | 0 | 0 |
| R-10 | 0.75 | 0.25 | 0.25 | 0.25 |
| R-11 | 0.75 | 0 | 0 | 0 |
| R-12 | 1 | 0.75 | 0.5 | 0.5 |
| R-13 | 0.75 | 0.5 | 0.5 | 0.25 |
| R-14 | 1 | 0.5 | 0.25 | 0.25 |
| R-15 | 0.75 | 0.25 | 0.25 | 0.25 |
| R-16 | 0.5 | 0.25 | 0 | 0 |
| R-17 | 0.75 | 0.25 | 0.25 | 0.25 |
| R-18 | 0.75 | 0.25 | 0 | 0 |
| R-19 | 1 | 0.25 | 0 | 0 |
| R-20 | 0.75 | 0 | 0 | 0 |

| Dimension | Weight | Primary rows | Demo points | Alpha points | MVP points | Paid points |
|---|---:|---|---:|---:|---:|---:|
| Core project/media/capture/render | 25 | R-04, R-05, R-06, R-07 | 23.44 | 18.75 | 18.75 | 18.75 |
| Agent and human value | 20 | R-08, R-09 | 17.50 | 5.00 | 5.00 | 2.50 |
| User experience | 15 | R-11 | 11.25 | 0.00 | 0.00 | 0.00 |
| Execution/infrastructure | 15 | R-12, R-13, R-14 | 13.75 | 8.75 | 6.25 | 5.00 |
| Security/privacy | 10 | R-15 | 7.50 | 2.50 | 2.50 | 2.50 |
| Reliability/release/operations | 10 | R-01, R-02, R-03, R-16, R-17, R-18 | 6.67 | 4.58 | 3.75 | 3.75 |
| Launch scope/onboarding/authorization | 5 | R-10, R-19, R-20 | 4.17 | 0.83 | 0.42 | 0.42 |
| **Total** | **100** | | **84.27** | **40.42** | **36.67** | **32.92** |

| Target | Evidence score / unresolved-information range | Verdict | Binding limitation |
|---|---|---|---|
| Local scripted demo | 84.3 / 84.3 | GO for this operator-led fixture; HOLD for a general local workflow | Does not establish creative quality. Configured baseline has watcher failure and general batch deadlock. |
| Invited self-service alpha | 40.4 / 40.4–55.8 | HOLD | Frontend/host unknown, human/provider evidence absent, reliability and release scope open. Founder-assisted evaluation can precede alpha. |
| Public MVP | 36.7 / 36.7–52.1 | NO-GO | No verified self-service distribution, privacy/support/release evidence or product gate. |
| Paid production | 32.9 / 32.9–48.3 | NO-GO | Public blockers plus unproved paid economics, billing/entitlement and operational acceptance. |

Unknown weight is 16.67 points for alpha/public/paid: R-11 contributes 15, R-10 contributes 5/3. Upper bounds grant full R-11 credit if an existing external frontend proves acceptance and raise R-10 from .25 to .5 if an existing owner decision is supplied, adding 15 + .25×5/3 = 15.4167. All known defects and absent evaluation stay unchanged. Demo has no unknown credit under its exact operator/fixture scope. These ranges are **information bounds**, not confidence intervals or forecasts after fixes. They do not override any P0. The prior 55% public-MVP estimate is replaced, not used as a target.

## Execution order and historical IDs

The report contains the complete POC/V2/PROD mapping. The old TODOs are useful provenance and requirement sources; stale states and dormant topology make them unsuitable as the sole execution queue. Keep the R IDs above and link narrowly scoped future PRs to them. Proposed first work is duplicate-content transaction/cancellation, portable render integrity/receipt/secondary-reference confinement, then reproducible toolchain/CI. Live evaluation, frontend integration and a topology decision follow or proceed independently where safe. No task here authorizes implementation, spending, merging or deployment.
