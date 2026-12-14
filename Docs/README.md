# Replex documentation index

Commercial V1 uses the V2 core. Each active document owns one kind of decision. Dated evidence and old work orders are retained so their claims can be traced.

| Status | Document | Responsibility |
| --- | --- | --- |
| ACTIVE | [README](../README.md) | Repository entry and local commands |
| ACTIVE | [V2 PRD](REPLEX_V2_PRD.md) | Product requirements and acceptance |
| ACTIVE | [V2 architecture](architecture/REPLEX_V2.md) and [accepted ADRs](architecture/) | Design and rationale |
| ACTIVE | [Roadmap](v2/roadmap.md) | Milestones and gates |
| ACTIVE | [Implementation plan](v2/implementation-plan.md) | Single dependency-ordered commercial execution plan |
| ACTIVE | [Launch tracker](v2/launch-readiness-tracker.md) | Verified status, stable IDs and readiness scoring |
| ACTIVE | [Frontend handoff](v2/frontend-handoff.md) | Integration boundaries, capabilities and UX contract |
| ACTIVE | [Fixture catalog](poc/FIXTURE_CATALOG.md) | Reusable fixture scenarios. Dated pass/merge labels are historical |
| HISTORICAL | [Launch audit](v2/launch-audit-report.md), [remediation](v2/audit-remediation.md), [PR #30 review](v2/pr-30-review.md), [October demo validation](v2/local-demo-validation.md) | Pinned findings and evidence |
| HISTORICAL | [Production planning context](v2/production-planning-context.md) | Owner intent, external architecture assessment, earlier estimates, review principles and decision rationale; not a second plan |
| HISTORICAL | [Original PRD](PRD.md), [technical POC](poc/technical_poc.md), [POC tasks](poc/task.md), [seed launch tracker](Replex_Launch_Readiness_Tracker.md) | Original scope, compatibility intent and evidence |
| HISTORICAL | [Early architecture](Architrure.md), [Diffusion Studio research](DIFFUSION_STUDIO_TAKEAWAYS.md) | Design history |
| HISTORICAL | [FFmpeg research](v2/ffmpeg-skill-spike.md), [retained measurement artifacts](v2/research/ffmpeg-skill-v1.26.0/README.md), [motion spike](v2/motion-spike-report.md), [capture network proposal](v2/demo-capture-network-proposal.md), [V2-901 design](v2/v2-901-selective-recapture-design.md) | Evidence and rationale. Accepted ADRs govern any active rules |
| HISTORICAL | [Selective recapture plan](superpowers/plans/2026-09-27-selective-browser-recapture.md), [cloud spike plan](superpowers/plans/2026-12-03-cloud-render-spike.md), [cloud spike spec](superpowers/specs/2026-12-03-cloud-render-spike-design.md) | Completed design and implementation history |
| SUPERSEDED | [V2 implementation history](archive/v2-implementation-history.md), [POC execution plan](poc/implementation-plan.md), [POC operator instructions](poc/DEPLOYMENT.md), [POC/PWA plan](superpowers/plans/2026-09-09-replex-poc-completion-and-pwa.md) | Archived work orders. Keep IDs and history |
| SUPERSEDED | [Production plan](production/implementation-plan.md), [production tasks](production/task.md), [production stack](production/prod_stack.md) | Archived in place. Candidate technologies and old thresholds carry no current mandate |

All ADRs 001–012 are retained as accepted decisions with their original scope. Two historical ADRs share 008. Cite the full filename to distinguish [native evidence](architecture/ADR-008-native-v2-evidence-provider.md) from [geometry](architecture/ADR-008-v2-transform-geometry.md). Use service schema and [contract fixtures](../src/service-contract/fixtures.ts) to confirm advertised behavior.

The cleanup updated the active entry points and added status labels to old work orders. It moved the previous V2 execution text to the archive, kept the December 6 audit unchanged, and retained historical evidence and reference paths. No file was classified REDUNDANT for deletion.
