# Commercial V1 execution plan

14 December 2026. This is the active execution order. Commercial V1 is the first supported product release built on Project Schema V2 and service-contract v1. The earlier browser-first V1 POC remains compatibility history. See the [PRD](../REPLEX_V2_PRD.md), [readiness tracker](launch-readiness-tracker.md), [PR #30 review](pr-30-review.md), [archived V2 task IDs](../archive/v2-implementation-history.md), and [production planning context](production-planning-context.md).

## Target and sequence

A paying small product team can install or access a supported Replex product, create a project, import footage or capture an approved flow, edit and correct the same project, selectively recapture a changed scene, and export a verified video. Projects survive restart and supported upgrades. Customers can manage access, usage, data and support. The owner can measure costs, diagnose failures and stop or roll back a release. Gate D requires real user evidence. Gate G authorizes the commercial launch.

Keep the typed reducer, immutable assets, revision and verification identities, and frozen service-contract v1. Prefer one supported local-first platform and one workspace owner unless the topology decision shows a requirement that these cannot satisfy. Add a hosted control plane only for selected commercial needs. Hosting media, syncing projects and running authenticated browsers remotely are separate scope decisions. Use existing file-backed storage until measured durability or multi-owner requirements justify changing it.

Critical path for the local-first target: **#30 → D1 → D2 → U1 and X1 → U2 → Q1 → H1 → G1**. E1 starts alongside U1/X1 and supplies U2 with the evaluation protocol. C1 starts after D2 when identity and offer decisions are ready and must finish before H1. X1 and U2 may overlap once their artifact and job interfaces are agreed. Recruit Q1 reviewers early and use operator-assisted trials for feedback before the completed U2 journey. X2 joins the path only if hosted media is selected.

Effort is focused engineering time. Reserve roughly **16–28 engineer-weeks for the local-first path**, including integration/rework. For one primary developer at four focused days per week, plan **5–9 calendar months**. For 2–3 engineers sharing runtime, UX and release/commerce ownership, plan **3–5 months** given prompt decisions and available reviewers. Hosted media can add **3–6 engineer-weeks** and a separate security rehearsal. These are planning ranges, not dates. Packaging and commercially acceptable AI quality carry the largest uncertainty. Reviewer recruitment, legal review, sign-off, and provider access may add elapsed time.

## Execution rules

For each PR, retain the F/R mapping, dependencies, narrow scope, non-goals, likely modules, executable acceptance checks, risks and effort. Pin the actual reviewed SHA and update the tracker and affected docs with evidence when the PR lands. Use existing fixtures and targeted independent review for high-risk boundaries. Do not rerun the whole historical audit for every change. Treat required CI, observed behavior and contract integrity as merge controls, not skill-pack output or test-count targets. No rewrite, new platform abstraction, speculative scaling, paid call or provider provisioning without a demonstrated requirement and appropriate approval. A narrowly supported commercial V1 is not a disposable MVP.

## PRs in dependency order

### PR #30 · Critical remediation · merged
- **Deliverable / evidence:** F01–F08, partial F09. R-02/03/05/07/08/12/13/15/16. Use the [pinned review](pr-30-review.md) and existing regression fixtures.
- **Dependencies and approach:** The existing import/store and render boundaries remain in use. Candidate CI passed and the reviewed tree merged into main.
- **Acceptance / done:** The owner authorized the merge. The integrated main tree matches the verified PR tree. The existing `npm run check` covers import queue, artifacts, sandbox and budget regressions on the declared macOS toolchain.
- **Non-goals / risks:** No hosted provider, architecture rewrite, paid eval or new PR for completed remediation. Keep broader provider, packaging and concurrency limits visible.

### D1 · Consolidate execution and evidence docs · 0.5–2 days
- **Deliverable / evidence:** F11, R-01/10/20. Changes prepared in this planning pass. Keep the PRD, ADRs, roadmap, tracker and handoff in their respective roles.
- **Dependencies and approach:** Base the publishable docs on the disposition of #30. Update baseline pins if it merges or changes. Preserve dated evidence and archive old work orders. Likely files are README and the Docs index, PRD, architecture, v2 plan/tracker/roadmap/handoff.
- **Acceptance / done:** All R IDs retained, score recalculates from row weights, changed links resolve, historical report unchanged. Run `git diff --check` and local Markdown link validation. Owner decisions explicitly pending. Preserve the discussion and superseded estimates in the linked planning context; do not copy them into current scores.
- **Non-goals / risks:** No runtime changes or gate approvals. Preserve the pre-merge score and evidence as history.

### D2 · Production topology and contracts · 3–7 days
- **Deliverable / evidence:** F07/F10/F11, R-10/11/12/13/14/15/16/19. Owner-reviewed ADRs and contract notes for platform, identity, trust, data custody, local/hosted split, crash recovery, supported media/capture and distribution.
- **Dependencies and approach:** D1. Start at ADR-003/007/011/012, `src/service-contract/` and the local host interface. Compare local-only execution plus minimal commerce services with a hosted-media alternative. Record consequences for offline access, ownership, upgrades, project portability, budget and deletion.
- **Acceptance / done:** One chosen support envelope, data-flow and trust diagram, one writer per project, explicit artifact and job contracts, and owners for privacy/availability. Record decisions and test contract examples via `npm test -- tests/service-contract.test.ts`. Confirm the first paying customer/workflow and support envelope before setting quality or performance thresholds. Establish required Check enforcement with the owner before subsequent runtime PRs merge; if repository permissions or plan restrictions prevent it, document the manual exact-head CI merge rule and owner. Record actual enforcement separately from a successful run.
- **Non-goals / risks:** No default desktop framework, queue, database or provider. Avoid selecting topology by sunk cost. Hosted capture with credentials requires separate authorization and design.

### E1 · Live evaluation harness and bounded pilot · 1–3 weeks
- **Deliverable / evidence:** F09, R-07/08/09/17/19. Extend existing evaluation tooling to replay first turns and follow-ups on authorized representative launch clips, recordings and mixed captures.
- **Dependencies and approach:** D2 defines scope and cost policy. Use `src/evaluation.ts`, agent tools, fixture catalog, existing rendered artifact checks. Record prompts and model versions where consent permits, operations, output IDs and digests, attempt outcomes, elapsed time, usage and operator intervention. Include footage selection and failed/cancelled attempts.
- **Acceptance / done:** Before running, preregister a task set, preservation assertions and thresholds. Test arithmetic, restart and no-provider fallback using `npm test -- tests/agent-v2-openai.test.ts tests/evaluation.test.ts`. After fresh budget/media approval, run real first-pass and follow-up trials, tracking time and cost per accepted export. Missing or failed trials remain visible.
- **Non-goals / risks:** No model leaderboard or tool rewrite. Budget and provider variability can limit the pilot. Carry the [PR #30 agent review](pr-30-review.md) findings explicitly: fix aggregate usage overflow so a rejected response persists the blocked state, preserves safe totals and prevents the next reservation; reuse the adapter/ledger mock with prior usage, overflow and remaining budget. For text-only edits, use existing pinned-layer inspection and canonical operations to preserve omitted style fields, including non-default fonts/size/color and targets beyond the 32-layer summary. Plan the smallest bounded lookup or projection change if needed, and verify scripted behavior before an approved live recheck. Coordinate any contract changes with U2; do not promise the workflow on smoke evidence alone.

### U1 · Create, capture or import, and reopen · 2–4 weeks
- **Deliverable / evidence:** F10, R-04/05/06/10/11/13/14/16. A real product shell and first complete journey on the selected host.
- **Dependencies and approach:** D2. Reuse opaque project/asset IDs, capability discovery, host-authorized file picking and approved capture. Add the smallest supervised launch and token custody path. Use `src/service-contract/`, `src/service/`, the chosen UI/host and [handoff](frontend-handoff.md).
- **Acceptance / done:** New user creates and reopens a project containing imported footage and capture provenance. Playwright journey tests on the installed/selected host cover loading, empty states, keyboard access, revoked permission, cancellation, offline and reconnect. Verify `npm run check` and the UI E2E command established in the PR.
- **Non-goals / risks:** No general file server, second canonical state store, unsupported capture or fake hosted capabilities. Host security and platform packaging can set the pace.

### X1 · Durable jobs, revision recovery, and artifact handoff · 2–4 weeks
- **Deliverable / evidence:** F01–F03/F05/F07, R-03/04/05/07/12/13/14/15/17. Strengthen selected persistence and delivery paths for U2.
- **Dependencies and approach:** #30, D2; coordinate shared endpoints with U1. Keep store/reducer semantics in `project-store.ts`, `local-jobs.ts`, render modules and host artifact handling. Define commit boundary, interrupted job recovery, scoped artifact access, history retention and project backup/restore. Reuse current job idempotency, receipts and verification.
- **Acceptance / done:** Crash around source promotion, revision publication and job completion. Restart preserves one authoritative revision and verified artifact or reports a recoverable failure. Exercise disk-full, invalid bytes, duplicate/cancelled work and recovery using the store/job/render tests under `npm run check`. Preserve the single-writer invariant; before allowing additional writers, fix the inverse project/content lock order identified in the [PR #30 review](pr-30-review.md) and use deterministic barriers to test overlapping capture/import batches, identical bytes, timeout, cancellation, rollback and subsequent mutations. Keep shared assets and authorized handles safe. Do not introduce a transaction framework for the already-serialized path. Download or play only permitted outputs bound to the pinned revision.
- **Non-goals / risks:** No parallel mutation writers, storage migration or queue service unless D2 requires it. An optional hosted worker is X2.

### U2 · Edit, preview, revise, recapture, and export · 3–5 weeks
- **Deliverable / evidence:** F09/F10, R-06/07/08/09/11/13/14/17. Complete the supported editing and delivery journey in the real product.
- **Dependencies and approach:** U1, E1 evaluation protocol and X1 artifact contract; close integration after X1. Render through the canonical engine. Display attributable revision history, verify stale previews, support bounded manual correction and selective recapture, and surface job failure and re-entry.
- **Acceptance / done:** UI E2E drives two edits, correction, lost connection/event resync, stale revision rejection, recapture preservation, verified export and successful reopen. Compare preview and exported revisions to actual receipt and asset digests. Test accessibility and error recovery on the chosen host.
- **Non-goals / risks:** No general timeline editor or second renderer. Use capabilities to limit visible controls. Missing model prose or new operations requires contract review rather than UI assumptions.

### Q1 · Close Gate D with independent users · 1–3 weeks
- **Deliverable / evidence:** F09/F10, R-08/09/11/17/19. Decision report with real attempts, usability, distinct publish/send intent, timed corrections, motion quality and accepted-export cost.
- **Dependencies and approach:** E1, U2 or operator-assisted E1 for early feedback; final evidence must include supported product journey. Recruit three independent target users. Agree thresholds before running, including quality, preservation, cost and customer recovery. Use runnable scenarios, retained artifacts and attributable feedback.
- **Acceptance / done:** Each independent user completes or visibly fails the prescribed scenarios. Verify render receipts, operator intervention, raw failures and denominators. Owner accepts or returns Gate D for rework. Compare results against agreed thresholds, never synthetic reviewer stand-ins.
- **Non-goals / risks:** No implied paid-call authority or treating a single successful render as user acceptance. Recruitment and correction variability affect elapsed time.

### X2 · Optional hosted media execution · 3–6 weeks if selected
- **Deliverable / evidence:** F02/F03/F07, R-07/12/13/14/15/17/18. Persist verified artifacts and receipts, support retries, and confine each hosted media job.
- **Dependencies and approach:** D2 decision, X1, Gate D before exposing hosted execution. Use existing cloud-render and renderer seams. Validate bounded render profiles before accepting jobs, persist output and receipt with collision-safe identity and scoped access, enforce CPU/memory/disk/time quotas and tenant isolation, and expire/delete artifacts. Carry the [PR #30 hosted review](pr-30-review.md): reject otherwise hash-valid jobs outside planner limits (dimensions, fps, duration, transforms) before worker startup; reject duplicate or missing object entries at validation; bind immutable receipt identity to transport and output identities so different transport refs cannot overwrite a prior receipt. Reuse parity and sandbox fixtures for invalid bytes, caller mutation, outside-file/network references, cleanup and fail-closed unsupported execution. Validate the actual provider boundary rather than extending the macOS experiment into a generic sandbox.
- **Acceptance / done:** Run approval-scoped staging parity, quota, restart/retry/duplicate/cancel, cross-tenant denial, deletion and provider-cost checks. Prove no partial publication or orphaned accepted receipt on worker failures. Include failure recovery and direct readback after temp cleanup.
- **Non-goals / risks:** No generic sandbox framework or hosted browser credentials. If local-only is selected, explicitly record deferred scope in D2 and obtain owner acceptance before considering any tracker denominator change.

### C1 · Commercial access, usage and customer lifecycle · 2–4 weeks
- **Deliverable / evidence:** F09/F10, R-10/14/15/18/19. Onboarding, account/entitlement lifecycle, quota/cost trace, privacy and deletion. Billing applies to the selected offer.
- **Dependencies and approach:** D2 and owner offer decision, with U1/X1 contracts for integration. Reuse managed identity/payment where demonstrably needed. Keep seat/account identity separate from canonical project ownership. State offline expiration and graceful recovery.
- **Acceptance / done:** Staging tests cover authorization, quota exhaustion and recovery, billing replay and restore/cancel/refund if applicable, consent and deletion including backups and provider retention. Onboard a user without internal tools. Compare cost per accepted export to owner-approved economics.
- **Non-goals / risks:** No collaboration/team admin platform unless the selected offer demands it. Do not provision services or accept payment before separate authorization.

### H1 · Production hardening and release rehearsal · 2–4 weeks
- **Deliverable / evidence:** F04/F05/F07/F08, R-02/03/07/12–19. Supported packages, operational measurement, security review, support and rollback.
- **Dependencies and approach:** Q1/U2/X1/C1 and X2 if selected. Use existing CI, one supported platform and one staging path. Measure user journey latency, cost, RSS/disk and failure recovery with declared workloads and hardware. Confirm redistributable binaries/fonts, open-source notices and update safety. Resolve the PR #30 preflight/engines discrepancy for the selected supported Node policy and pin distributed FFmpeg/ffprobe and font versions; do not promise untested Node/OS combinations. Verify the required Check rule established during D2 and preserve actual logs, skip reasons and advisory results.
- **Acceptance / done:** Required CI on the protected branch, clean install/export/upgrade/rollback and migration/restore with retained fixtures. Run `npm ci`, declared toolchain preflight, `npm run check`, packaged UI E2E, audit, failure-injection drills and content-free incident/support rehearsal. Close security findings and define service/support ownership.
- **Non-goals / risks:** No large matrix, speculative scaling or launch by CI status alone. License, OS signing, deletion and breach response need explicit evidence.

### G1 · Commercial release authorization · 2–5 days
- **Deliverable / evidence:** F09/F10, all applicable P0s and R-20. Signed Gate G record and approved release/rollback decision.
- **Dependencies and approach:** H1 and Gate D. Release candidates pin source, installer/service versions, dependency inventory, operational limits and evidence. Owner and independent release reviewer examine accepted-export economics, risk and obligations.
- **Acceptance / done:** Every applicable P0 closes or the owner explicitly narrows scope with documented justification and safeguards. Rehearse release/rollback against the exact candidate. Owner records GO, HOLD or REWORK before commercial exposure. Gate review is a record, not an automatic deploy.
- **Non-goals / risks:** No public launch from a successful operator demo or threshold score. A change in supported environment or trust model invalidates affected evidence.

## Owner decisions

1. Choose the first paying user, supported workflow, media lengths/formats, capture targets, and first supported OS/hardware. Decide whether account access and offline operation are required.
2. Approve required CI enforcement or its documented manual fallback, then choose where projects, model credentials, and media live. Decide whether hosted media is required for V1 and who owns recovery, security and deletion.
3. Approve representative media, a fresh evaluation budget, three independent reviewers, and quality/correction/spend thresholds before paid evaluation.
4. Choose pricing, refunds/support commitments, distribution channel, retention and consent terms. Assign security, release and incident owners.
5. Require launch evidence and explicit Gate G authorization before accepting customers.

This documentation pass carries no implementation, deployment or spending authorization.
