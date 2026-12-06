# Replex V2 — Launch readiness tracker

Baseline: 2026-12-06 | Status: audit seed, not production authorization

## Authority and scope

Current V2 PRD, approved ADRs, and frozen service-contract v1 govern the audit. The roadmap and V2 implementation plan supply task history. `Docs/production/task.md` and `implementation-plan.md` are conditional legacy references, not executable mandates. Preserve their IDs when mapping relevant requirements; do not silently revive the old Electron/SQLite topology or assume hosted SaaS is approved. Owner must reconfirm launch topology, scope, and budget. Gate D is deferred, not waived; Gate G remains closed.

## Baseline snapshot

- Main base observed for PR #29: `55fe6b0b53f0b06c71b9a9b9d1287a5dd596143b`; PR head `4dcbc8ccc611a4422281718a3c7b65fc36030abe`. Refresh both before audit.
- PR #29: open, mergeable at inspection, 14 commits, 9 files; portable object-referenced rendering and local worker cleanup. Reported build pass; 458/459 configured Mac tests passed; recursive fs.watch race outstanding. Four focused portability tests passed. Results not independently rerun here.
- Main README records 455/455 demo-branch tests and six-second 1080p H.264 export; historical branch status may be stale.
- Gates A–C and E: bounded technical evidence; D: 0/3 independent reviews per roadmap, correction time unmeasured; F: local portability on PR #29 only, hosted evidence missing; G: not authorized.
- Prior public-MVP estimate: 55%, heuristic only; replace with audited scores below. Do not treat test pass rate as readiness.

## Tracker

Status: U = unverified; E = prior evidence, needs reproduction; P = partial; B = blocked by decision/evidence; V = verified on pinned SHA; N/A = explicitly approved exclusion. Every row must gain source paths/lines, test or artifact evidence, affected SHA, owner, dependencies, and next action during audit. IDs below are stable. P0 blocks the selected launch; P1 is important; P2 is deferable. Priorities are provisional until topology is approved.

| ID | Priority | Area / acceptance criterion | Seed status | Dependency / source |
|---|---|---|---|---|
| R-01 | P0 | Pin main and PR heads, reconcile actual merges, docs and contract versions | U | roadmap, PR #29 |
| R-02 | P0 | Reproducible clean install/build/full suite on declared toolchain, no unexplained skips or failures | P | PR #29; R-01 |
| R-03 | P0 | Reproduce and isolate fs.watch race, resource leaks, cancellation and HTTP limit regressions | P | PR #29; R-02 |
| R-04 | P0 | Schema/migrations/reducer replay, stale edits atomic, immutable hashes and revision lineage | E | Gate A; PROD-1 |
| R-05 | P0 | Import video/image/audio, validate bounds and malformed inputs, recover interrupted imports | E | Gate B; PROD-1 |
| R-06 | P0 | Approved browser flow, origin/action policy, credential isolation, SSRF and selective recapture preservation | E | Gate E; PROD-2/8 |
| R-07 | P0 | Composition preview and verified export; probe/decode, media parity, cancellation and cleanup | E | Gate B; PROD-4/5 |
| R-08 | P0 | Scripted and live agent editing, multi-turn revision grounding, bounded costs, malicious inputs and fallback | P | Gate C; PROD-7 |
| R-09 | P0 | Independent creative review, usefulness, correction time and actual publication intent | B | Gate D; R-08 |
| R-10 | P0 | Select local-first vs hosted topology, launch target, supported OS/browser, cost ceiling, data policy | B | owner; ADR-003; PROD-0 |
| R-11 | P0* | Frontend repository and contract integration; create/import/capture/edit/preview/export/reopen E2E | U | frontend-handoff; PROD-3 |
| R-12 | P0* | Hosted render bundle integrity, real worker isolation, storage lifecycle, measured cost and parity | P | Gate F; PR #29; R-10 |
| R-13 | P0* | Durable jobs/retry/idempotency/restart, concurrency and artifact promotion under selected topology | P | PROD-4/9; R-10 |
| R-14 | P0* | Production identity, authorization and tenant isolation or secure packaged local boundary | P | PROD-6/8; R-10 |
| R-15 | P0 | Privacy, secret redaction, upload abuse, prompt injection, deletion/retention, dependency/license checks | U | PROD-8; R-10 |
| R-16 | P0 | CI required checks, release packaging/deploy, clean install, rollback and migration rehearsal | U | PROD-10; R-02/10 |
| R-17 | P0 | Failure injection, resource ceilings, latency/render benchmarks, safe diagnostics and recovery | U | PROD-9; R-13 |
| R-18 | P1 | Operational health, alerting and consented content-free telemetry | U | PROD-11; R-10 |
| R-19 | P0* | Onboarding, usage limits, cost controls and support; billing only if paid launch selected | U | R-10/11/14 |
| R-20 | P0 | Independent launch review, all applicable blockers closed and explicit owner authorization | B | Gate G; all applicable P0 |

* Scope-dependent: do not automatically mark N/A; record owner-approved rationale. Hosted render may remain optional for local-first release. Billing is not required for free invite-only alpha.

## Readiness scoring (audit replaces heuristic)

Score each dimension 0 (absent), 0.25 (design/scaffold), 0.5 (partial implementation), 0.75 (bounded executable evidence), 1 (all selected release acceptance criteria verified). Unknown receives no verified credit; report unknown weight separately and an upper bound if all unknown criteria pass. No double counting; map each row to one primary dimension, record rationale and evidence. A high score never overrides a P0 or formal gate.

| Dimension | Weight | Primary rows |
|---|---:|---|
| Core project/media/capture/render | 25 | R-04–07 |
| Agent and human value | 20 | R-08–09 |
| User experience | 15 | R-11 |
| Execution/infrastructure | 15 | R-12–14 |
| Security/privacy | 10 | R-15 |
| Reliability/release/operations | 10 | R-01–03, R-16–18 |
| Launch scope/onboarding/authorization | 5 | R-10, R-19–20 |

Calculate separately for local demo, invited alpha, public MVP and paid release. For each target, explicitly define scope before scoring; reallocate approved N/A weights transparently. Report readiness range and hard blockers alongside percentage. Gate D and Gate G must remain explicitly open until evidence/owner decision exists.

## Evidence record template

`ID | target | status | severity | owner | SHA | file:line | command/artifact | actual result | reproduction | dependency | next action | acceptance check`

Store sanitized logs and artifacts under an ignored local evidence directory; commit only summaries and safe reproducible metadata. Never commit credentials, customer media, or raw browser state.

## Audit exit

Produce `Docs/v2/launch-audit-report.md`, update this tracker in place, and propose dependency-ordered small PRs with acceptance checks. No implementation, deployment, paid calls, merging, or gate authorization in the audit pass. Report missing access and unrun tests explicitly.
