# Critical audit remediation

13 December 2026. PR #30 candidate fixes for the [6 December audit](launch-audit-report.md). No deployment, merge, or release authorization.

## Finding status

| Finding | Result | Evidence and limit |
| --- | --- | --- |
| F01, duplicate imports | Fixed | Batch-owned content locks preserve distinct asset provenance, publish identical bytes once, unwind rejected imports, and settle cancelled waits. Store and import regressions also exercise a subsequent mutation and unused-handle cleanup. |
| F02, transport integrity | Fixed | The worker validates the complete original job and its hash before rebasing. It retains the parsed job snapshot so caller mutation cannot replace the validated plan during asynchronous staging. |
| F03, verification receipts | Fixed | Cloud results return receipt bytes and an object reference. Receipt and artifact digests agree after worker cleanup. Object-store consumers must persist both the output and receipt bytes. |
| F04, source-mutation synchronization | Fixed | The regression awaits mutation at the staged evidence write boundary. Removing the final hash check makes the regression fail. No recursive filesystem watcher or timing retry remains. |
| F05, execution environment | Fixed for the declared macOS toolchain | Only verified system aliases are normalized. Symlink and hardlink rejection remains. Preflight checks actual filter and encoder availability, font selection is explicit, and test discovery excludes archived workspaces. Other operating systems have not been validated. |
| F06, configured media tools | Fixed | Direct import forwards the existing host media configuration. Tests cover valid explicit binaries with unusable environment fallbacks and invalid explicit binaries with valid fallbacks. |
| F07, secondary media references | Contained in the macOS cloud experiment | Every decoder child runs under a Seatbelt file and network policy with a minimal environment. Tests reject an outside-file playlist, a loopback playlist, system wallpaper reads, and outside writes. Unsupported operating systems refuse cloud execution. Hosted tenant isolation and resource quotas remain unverified. |
| F08, dependencies | Updated | Zod is at least 4.6.7 and Vitest at least 5.1.2. The local dependency audit reports zero advisories. This is an inventory result, not an exploitability or future-security guarantee. |
| F09, live AI and human evidence | Open | Paid smoke attempts and their failures are retained locally. Tool guidance and a false monetary-budget rejection were corrected. Synthetic edits do not establish creative quality. Independent human reviews remain 0/3. |
| F10, frontend | Open | The owner confirmed that no frontend exists. The handoff document is an integration contract, not an implemented product. |

## Verification

The repeatable check is `npm run check`. It runs TypeScript, toolchain preflight, all repository tests, and the dependency audit. It makes no paid provider calls. The new macOS CI workflow runs the same command with Node 26.15.0, bundled Chromium, and Homebrew `ffmpeg-full`. The local implementation pass ended before remote CI; the later run is recorded below.

Local verification uses Node 26.15.0 and FFmpeg/ffprobe 9.1 from `/opt/homebrew/opt/ffmpeg-full/bin`. It uses the standard macOS Arial font. The first integration run exposed additional system-alias comparisons in inspection, motion, render, and preview evidence. Those consumers now use the same narrow normalization helper. Two rollback fault-injection tests now compare against the store's actual canonical path.

The integrated check passed with 477 tests passing, one platform-specific skip, and zero npm advisories. The subsequent layer-inspection change passed 48 focused tests and the TypeScript build. The subsequent [GitHub Actions check](https://github.com/maybemnv/Replex/actions/runs/49101731487/job/151041174893) on the PR #30 candidate passed 478 tests with one platform-specific skip and zero npm advisories. See the [pinned review](pr-30-review.md) for the current verdict and limits. Local logs and paid-run traces remain in ignored `work/critical-audit-fixes/`.

## Live evaluation and spending

The owner authorized at most USD 0.50 and requested low spending. Each GPT-4.1 mini turn has a USD 0.05 cap. The stronger-model smoke uses a USD 0.08 turn cap and stops on its first failed turn. Failed runs are retained, not replaced by successful retries.

The diagnostic run observed 2,483 counted input tokens and 2,484 billed input tokens with 38 output tokens. The old adapter rejected that response even though the actual charge fit the amount reserved for the call. The adapter now compares integer micro-USD charges against that reservation. Output-token ceilings, missing-usage rejection, overflow rejection, job caps, and retry blocking remain enforced.

GPT-4.1 mini exhausted the four-call limit. GPT-4.1 produced a verified preview but changed the title style against the prompt. The inspector now supplies a bounded, sanitized layer summary. The final paid recheck did not complete. The local ledger records about USD 0.033 in estimated usage at uncached rates and USD 0.091 in reservations.

These are narrow synthetic title-edit experiments. They do not measure varied footage selection, publication intent, independent correction time, or creative quality. Three real independent reviewers and broader live scenarios remain release gates. Model rates come from the official [GPT-4.1 mini](https://developers.openai.com/api/docs/models/gpt-4.1-mini) and [GPT-4.1](https://developers.openai.com/api/docs/models/gpt-4.1) documentation. Spend estimates ignore cache discounts and are not billing statements.

## Design and review decisions

Laziness Protocol kept existing media options and rollback callbacks instead of adding a configuration layer or a second publication pipeline. Model the Domain placed batch lock ownership in a private set held by the shared import transaction. Fix Root Causes replaced watcher synchronization and corrected every observed alias boundary. Test Behavior, Not Implementation drove assertions on published assets, receipts, queue recovery, denied reads, and actual charges. Prove It Works required real FFmpeg runs and adversarial input fixtures.

Separate Before Serializing Shared State assigned exclusive files to three implementation agents. Foundational Thinking and Sequence Work into Verifiable Units put regression reproduction before fixes and focused verification before integration. Build the Lever produced repeatable regression tests and `npm run check`. Attack the Premise replaced repeated budget guesses with a captured count-versus-usage comparison. Explain the Number keeps failed trials and estimated spending separate from product-quality claims.

The parent inspected the actual diffs. An independent review identified batch timeout classification, a caller-mutation race, and an overly broad system-runtime read permission. All three were corrected. The reviewer used the inherited model family; cross-model diversity was not established. Agent usage limits prevented a final delegated recheck, so the parent owns final integrated verification. One contested-lock test still uses a bounded timing assertion; restoring the old lock implementation made that cancellation regression fail locally.

## Remaining release gates

Gate D remains open. No frontend has been built or audited. A successful local cloud experiment does not approve hosted execution. The cloud policy permits directory metadata, explicitly approved native runtime files, shared loader caches, and the selected font. It does not establish CPU or memory quotas, resistance to native decoder exploitation, or production tenant isolation. Direct local import and rendering continue to rely on the trusted host.

The December 6 audit remains a historical snapshot. The [readiness tracker](launch-readiness-tracker.md) records the current main and candidate separately. Gate G remains open.
