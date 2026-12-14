# Commercial V1 launch readiness tracker

14 December 2026. Main is scored against the preserved pre-merge and reviewed PR baselines. The [December 6 audit](launch-audit-report.md) is historical. Use the [execution plan](implementation-plan.md) for sequencing and the [PR #30 review](pr-30-review.md) for exact evidence and remaining fixtures.

- Pre-merge main: `a32554f88570f98126e1fd62370e5e277ced6238`. The audit’s runtime evidence applies to this historical baseline.
- Reviewed PR #30 head: `7419edfff1ec2edeada4c9d3d8f8d9c54ee4a35f`. Candidate CI verified 478 passing, one platform skip and zero advisories.
- Current main: `c4b8f4b5cd030abdbc613daddebee8feff105bfe`. PR #30 merged and its verified source tree matches this commit.
- Commercial V1 is **NO-GO** in every case below. Gate D is open, Gate G is unauthorized. No weight or row is removed pending topology approval. The [planning context](production-planning-context.md) preserves earlier estimates and the rationale for targeting commercial V1; it is not a scoring source.

## Stable tracker rows

| ID | Pre-merge baseline | Current evidence or binding acceptance | Plan |
| --- | --- | --- | --- |
| R-01 | Baseline pinned and review reconciled. | Repeat at changes to main, candidate or scope. | D1 |
| R-02 | Clean install and build, configured suite had one watcher failure. | Candidate CI passed one macOS toolchain; verify selected distribution environment. | 30, H1 |
| R-03 | Duplicate batch deadlock and watcher race. | Duplicate, cancellation and mutation regressions pass. Crash, slow stream and resource failures remain broader acceptance. Inverse lock ordering must be resolved before allowing additional writers; keep the single-writer invariant until then. | 30, X1, H1 |
| R-04 | Bounded typed reducer, frozen wire and migration/replay. | Prove packaged upgrade and recovery with original data retained. | X1, H1 |
| R-05 | Bounded media import with batch and tool option gaps. | Candidate closes F01/F06; limits and supported packaging still apply. | 30, U1, X1 |
| R-06 | Bounded guarded capture and selective recapture tested. | Validate approved capture on chosen host and unrelated state preservation in real journey. | U1, U2 |
| R-07 | Verified local exports; cloud transport/receipt defects. | Candidate returns bound receipts and protects worker reads; user artifact delivery remains. Hosted receipt identity and readback must survive retries and distinct transport references. | 30, X1, X2 |
| R-08 | Scripted edit and budget-control evidence. | Partial live smoke and accounting/inspection checks; final preservation and representative quality open. Aggregate-budget overflow blocking and pinned-layer style preservation/access beyond the summary cap remain E1 acceptance. | 30, E1, Q1 |
| R-09 | 0/3 independent reviews; correction times not measured. | Actual timed field review and publish/send intent required. | Q1 |
| R-10 | No commercial platform, topology, support or privacy selection. | Record owner decisions, scope and operating budgets. | D2 |
| R-11 | Owner confirms no frontend. | Complete the real supported journeys and accessible recovery. | U1, U2 |
| R-12 | Portable local cloud experiment; F02/F03/F07 defects. | Candidate proves bounded macOS execution, returned receipts and parity. Hosted isolation, quotas, frozen-job profile enforcement, duplicate/missing envelope entry rejection and collision-safe durable publishing remain open. | D2, X2 if selected |
| R-13 | Single-owner persisted jobs with limited recovery proof. | Candidate removes same-batch lock cycle. Prove crash/retry finalization and disk failure for launch. | X1, H1 |
| R-14 | Bounded loopback token and Host/origin controls. | Prove packaged custody, scoped artifact access and chosen commercial authorization. | U1, X1, C1 |
| R-15 | Typed/sanitized boundaries and advisory inventory; privacy gaps. | Candidate’s zero-advisory result and scoped confinement do not close consent, deletion or licensing. | X2, C1, H1 |
| R-16 | No required CI test workflow or commercial packaging proof. | Candidate adds and passes CI. Required Check enforcement is due before subsequent runtime PRs merge (D2); installer, supported runtime/toolchain and upgrade/rollback proof remain pending. | 30, D2, H1 |
| R-17 | Fixture limits only; representative envelope unmeasured. | Measure latency and resources with failure/recovery and actual workloads. | E1, X1, H1 |
| R-18 | Local job events and errors. | Prove consented diagnostics, incident drill and named support ownership. | C1, H1 |
| R-19 | Operator demo entry only. | Prove onboarding, economics, entitlements and payment lifecycle for selected offer. | Q1, C1 |
| R-20 | No Gate G approval. | Require accepted evidence, applicable P0 closure and explicit authorization. | G1 |

## Commercial rubric

Use the same audit scale: 0 absent, .25 design, .5 partial, .75 bounded executable proof, 1 demonstrated acceptance for the selected scenario. For each dimension, multiply its weight by the mean of its primary rows. Sum before rounding. Pre-merge main scores stay numerically unchanged because the runtime was identical and F10 is confirmed absent rather than unknown. The earlier upper range premised on a possible external frontend no longer applies. Scores measure evidence, not code completion. Candidate scores credit only evidence observed on that head.

| ID | Pre-merge main | Reviewed PR #30 | Current main |
| --- | ---: | ---: | ---: |
| R-01 | 1 | 1 | 1 |
| R-02 | 0.5 | 0.75 | 0.75 |
| R-03 | 0.5 | 0.75 | 0.75 |
| R-04 | 0.75 | 0.75 | 0.75 |
| R-05 | 0.75 | 0.75 | 0.75 |
| R-06 | 0.75 | 0.75 | 0.75 |
| R-07 | 0.75 | 0.75 | 0.75 |
| R-08 | 0.25 | 0.5 | 0.5 |
| R-09 | 0 | 0 | 0 |
| R-10 | 0.25 | 0.25 | 0.25 |
| R-11 | 0 | 0 | 0 |
| R-12 | 0.5 | 0.75 | 0.75 |
| R-13 | 0.25 | 0.25 | 0.25 |
| R-14 | 0.25 | 0.25 | 0.25 |
| R-15 | 0.25 | 0.25 | 0.25 |
| R-16 | 0 | 0.25 | 0.25 |
| R-17 | 0.25 | 0.25 | 0.25 |
| R-18 | 0 | 0 | 0 |
| R-19 | 0 | 0 | 0 |
| R-20 | 0 | 0 | 0 |

| Dimension | Weight | Primary rows | Pre-merge points | Reviewed PR points | Current main points |
| --- | ---: | --- | ---: | ---: | ---: |
| Core project/media/capture/render | 25 | R-04, R-05, R-06, R-07 | 18.75 | 18.75 | 18.75 |
| Agent and human value | 20 | R-08, R-09 | 2.50 | 5.00 | 5.00 |
| User experience | 15 | R-11 | 0.00 | 0.00 | 0.00 |
| Execution/infrastructure | 15 | R-12, R-13, R-14 | 5.00 | 6.25 | 6.25 |
| Security/privacy | 10 | R-15 | 2.50 | 2.50 | 2.50 |
| Reliability/release/operations | 10 | R-01, R-02, R-03, R-16, R-17, R-18 | 3.75 | 5.00 | 5.00 |
| Launch scope/onboarding/authorization | 5 | R-10, R-19, R-20 | 0.42 | 0.42 | 0.42 |
| **Total** | **100** | | **32.92%** | **37.92%** | **37.92%** |

Current main inherits the reviewed results because its tree matches the verified candidate. The merge earns no additional technical credit. A fresh approved preservation recheck could verify one behavior; representative quality, user reviews, and commercial acceptance remain open.

The candidate gains credit for one clean toolchain check (R-02), bounded reliability fixes (R-03), retained live smoke and budget evidence (R-08), a bounded cloud experiment (R-12), and initial automated CI (R-16). R-05 and R-07 were already credited at bounded local proof. R-15 remains partial design credit given open commercial security/privacy scope.

Binding launch gaps are supported topology and distribution, representative live quality and independent review, a real UI, recovery and operational readiness, customer access/privacy and paid economics, hosted worker isolation if selected, and explicit Gate G.
