# Replex roadmap

14 December 2026. The target is a durable commercial V1 built on the V2 core. See the [execution plan](implementation-plan.md) for PR order and the [readiness tracker](launch-readiness-tracker.md) for current evidence.

| Milestone | State | Exit evidence |
| --- | --- | --- |
| Local technical foundation | Bounded technical evidence on main. The operator demo uses a supported fixture and an explicit toolchain. | Immutable media, V1 migration, replay, typed edits, verified previews/exports and selective recapture. |
| Remediation | PR #30 merged after its macOS check passed. | Preserve exact head and regression evidence. Track broader release gates separately. |
| Supported product and independent quality | Open. No frontend exists. Live smoke surfaced quality gaps and three target-user reviews remain outstanding. | Select first platform/topology, deliver complete user journeys, validate real initial and follow-up edits, time corrections, and meet agreed quality and cost thresholds. |
| Commercial readiness | Open. | Demonstrate supported install, recovery, privacy, customer lifecycle, economics, operations and rollback. Validate hosted isolation only if hosted media is selected. Obtain Gate G authorization. |

## Decision gates

- **A, model and contract.** Bounded evidence for migration, typed reducer, revision integrity and frozen service-contract v1.
- **B, media.** Bounded evidence for immutable import, pinned rendering and technical verification.
- **C, agent.** Scripted same-project follow-up and grounded edit evidence. The live smoke is partial.
- **D, usefulness.** Open. Three independent target-user reviews, motion/story quality, correction time and economics.
- **E, differentiation.** Bounded evidence for selective recapture preserving unrelated footage and edits.
- **F, optional cloud.** Local portability evidence only. Hosted execution needs an owner decision and worker/persistence proof.
- **G, production.** Open. Explicit authorization after applicable P0 closure and release rehearsal.

[October local demo validation](local-demo-validation.md), [December audit](launch-audit-report.md) and [remediation evidence](audit-remediation.md) retain the historical runs. The [archived task history](../archive/v2-implementation-history.md) preserves completed foundation work and V2 IDs. The original POC budget is historical and does not authorize commercial spend.
