# Replex

> **V2 direction:** Media composition is the project; browser capture is one intelligent media source.

**Repository status (21 October 2026):** The V2 local POC is technically complete through Gate E. The final demo branch passed its build and all 455 tests; the demo exported a six-second 1920×1080 H.264 MP4 and remained discoverable after shutdown. PR #23's inherited path-fixture failure and parallel-suite timeouts are repaired; its build and default test command now pass all 375 tests. The PR stack remains unmerged. See the [validation record](Docs/v2/local-demo-validation.md) for commit IDs, tool versions, and evidence. Gate D (independent human review and correction-time evidence) is deferred, not waived. The historical V1 formal product gate remains `REWORK` for that evidence gap.

Replex V2 is implemented as a bounded local POC. Gates A–C (model/contract, media, agent) and Gate E (differentiation) have technical evidence. The core includes:

- the V2 schema, reducer, and frozen service contract v1
- immutable video/image/audio import with native FFmpeg evidence
- 2D composition rendering and the `camera-push.v1` motion treatment
- selective browser recapture in a mixed project, with machine-readable preservation evidence
- a local executor serving import, operation, agent-edit, browser capture and recapture, verification, and preview/final render jobs over loopback HTTP and a command CLI, with long-running jobs cancellable until they commit

Gate E (differentiation) has bounded technical evidence: over HTTP, a project captures an approved flow, composes a scene with an upload, recaptures that scene after a product change, verifies, and exports a final render. Still open: Gate D (independent human review; the existing reviews are synthetic and correction time is unmeasured). The agent workflow is proven with a deterministic scripted model only; no live-model quality is claimed. The cloud portability harness now proves object-referenced render execution in an isolated worker with local-output parity. Hosted cloud rendering, provider cost, and production remain undecided. See the [V2 roadmap](Docs/v2/roadmap.md) for gate status, and start with the [documentation index](Docs/README.md), [V2 architecture](Docs/architecture/REPLEX_V2.md), and [V2 PRD](Docs/REPLEX_V2_PRD.md).

## Product evolution

The original Release Replay thesis remains a supported and differentiating capability: an approved Playwright flow can become reproducible source footage that is selectively recaptured later. V2 broadens the canonical project so browser captures, uploaded video, images, and audio can converge in one composition, operation log, revision history, and render pipeline. The sections below describe the implemented historical V1 POC unless explicitly marked V2.

> **Playwright flow + feature brief → reproducible, editable release video.** When the product changes, recapture only the affected scene — not the whole video.

**V1 status:** Local POC only. Evidence for hypothesis validation, not a production foundation. See [`Docs/PRD.md`](Docs/PRD.md) and [`Docs/poc/technical_poc.md`](Docs/poc/technical_poc.md).

---

## What the V1 POC proves

Two independent hypotheses against three adversarial browser apps (normal, dynamic, difficult):

**A — Reproducible compilation:** an approved flow deterministically reaches declared states, produces 3–5 immutable captures, maps them to stable scenes, accepts validated edits, verifies invariants, renders via FFmpeg, and replaces one affected capture without changing unrelated state.

**B — Agentic editing:** one configured model inspects bounded evidence, invokes only typed tools, creates a valid revision, and renders a useful draft. Text alone does not count — accepted tool calls and a verified MP4 do.

Pass requires: 5/6 flows complete without intervention, 100% checkpoint correctness, 3/3 selective recaptures preserve unrelated sources/edits, 9/9 valid renders (1920×1080, 30fps, 25–35s), median correction <10m, and no safety/privacy breach. See `Docs/PRD.md:17`.

---

## Architecture

```mermaid
flowchart TD
    A["approved flow + brief<br/><i>stable IDs • checkpoints • allowed origins</i>"] --> B["Playwright Capture<br/>fresh context • trace • screenshots • raw video"]
    B --> C["Immutable Evidence<br/>captures • run log • action events"]
    C --> D["Canonical Scene Manifest<br/><i>stable sceneIds • immutable captureIds • revisions</i>"]

    E["Manual Baseline<br/>fixed operations"] --> G
    D --> G["Validated Operation Reducer<br/><i>Zod + semantic checks • pure • atomic</i>"]
    F["AgentModel<br/>Gemini 3.8 Flash<br/><i>bounded tools</i>"] --> T["Typed Tools<br/>inspect_* • edit • verify • render"]
    T --> G

    G --> H["Verification<br/>browser • scene • duration • overlay • blank-frame"]
    H --> I["RenderJob<br/><i>verified revision • fixed primitives • hashed</i>"]
    I --> J["FFmpeg<br/>trim / speed / focus / overlay<br/>1920×1080 30fps H.264/AAC"]
    J --> K["MP4 + Targeted Inspection<br/>probe • full decode • boundary frames"]
    K --> L["Selective Recapture<br/>replace_capture • lineage • preservation hash"]
    L --> G

    classDef input fill:#0f172a,stroke:#38bdf8,stroke-width:1.5px,color:#e2e8f0
    classDef capture fill:#1e293b,stroke:#38bdf8,color:#e2e8f0
    classDef core fill:#0f172a,stroke:#a78bfa,stroke-width:1.5px,color:#e2e8f0
    classDef verify fill:#1e1b4b,stroke:#f472b6,color:#e2e8f0
    classDef render fill:#172554,stroke:#22d3ee,color:#e2e8f0

    class A input
    class B,C capture
    class D,E,F,G,T core
    class H verify
    class I,J,K,L render
```

The manifest revision is authoritative. The model proposes; tools validate; the reducer mutates; verification authorizes; the renderer translates a `RenderJob` to fixed FFmpeg argv. No model-authored shell, JS, or filtergraph.

Full constraints: `Docs/poc/technical_poc.md:5-6`. Production direction (gated): `Docs/production/prod_stack.md`.

---

## Repository structure

```text
src/
  cli.ts          # command parsing / orchestration only
  capture.ts      # approved-flow runner, evidence collection
  project.ts      # schemas, load, atomic revisions, stable IDs
  operations.ts   # validated pure reducer — sole mutation boundary
  agent.ts        # one-method model seam, bounded tool loop
  verify.ts       # browser / scene / recapture / render checks
  render.ts       # RenderJob -> argv -> FFmpeg/ffprobe
  inspect.ts      # bounded inspection views
  reconcile.ts    # selective recapture and preservation asserts
  report.ts       # static report.html
  *-v2.ts         # V2: schema, migrate, operations, import, media evidence,
                  #     inspect, agent (+ OpenAI client), render, motion, recapture
  service-contract/  # V2 frozen service contract v1 (Zod schemas)
  service/        # V2 local executor: project store, jobs, loopback HTTP, CLIs
fixtures/
  apps/normal/    # App A — normal SaaS workflow
  apps/dynamic/   # App B — authenticated async + modal/dropdown/toast
  apps/difficult/ # App C — wizard + file upload + slow validation
  operator.ts     # deterministic operator helpers
tests/            # Vitest — unit, integration, golden, browser, render
Docs/
  PRD.md, Architrure.md, DIFFUSION_STUDIO_TAKEAWAYS.md
  poc/technical_poc.md, poc/task.md, poc/implementation-plan.md, poc/FIXTURE_CATALOG.md
  production/prod_stack.md
```

Module boundaries: `Docs/poc/technical_poc.md:7`. Work artifacts are gitignored under `projects/` and `work/`.

---

## Prerequisites

- Node.js `^22.12.0 || ^24.0.0 || >=26.0.0`. Local audit-fix verification uses Node 26.15.0.
- npm (lockfile committed) — `technical_poc` notes `pnpm` as gated production choice
- FFmpeg + ffprobe on `PATH` (versions recorded in preflight). The demo requires version 9+ or a compatible development build. The 21 October full-suite pass used `N-127790-g56dbd4cd37-20261020`; older system builds such as 6.1 are unsupported for the demo. Point `REPLEX_FFMPEG_PATH` / `REPLEX_FFPROBE_PATH` at absolute direct binaries to use a specific build. Absolute paths also enable the motion tests, which are skipped otherwise.
- Playwright bundled Chromium (`npx playwright install chromium`)

The FFmpeg build must include the filters and encoders checked by `npm run demo -- --check`, including `drawtext`, `zoompan`, H.264, AAC, and VP9. A version number alone does not establish compatibility. On macOS, install `ffmpeg-full` and select its direct binaries:

```bash
brew install ffmpeg-full
export REPLEX_FFMPEG_PATH="$(brew --prefix ffmpeg-full)/bin/ffmpeg"
export REPLEX_FFPROBE_PATH="$(brew --prefix ffmpeg-full)/bin/ffprobe"
```

Rendering uses the standard macOS Arial font when no font is configured. Set `REPLEX_FONT_FILE` to a readable TrueType font to select another font. An invalid explicit path fails instead of silently changing fonts.

---

## Quick start

```bash
npm ci
npm run build        # tsc --noEmit
npm test             # vitest run
npm run check        # build, toolchain preflight, full tests, dependency audit
npm run cli -- --help
```

Preflight validates FFmpeg/ffprobe, Chromium, disk paths, origins, and approvals before any capture.

The cloud portability experiment requires macOS `sandbox-exec` and `otool`. Its decoder processes have no network access and cannot read arbitrary host file bytes. Linux and Windows cloud execution fail closed until their process isolation is implemented. This does not establish hosted tenant isolation or resource quotas. Cloud results return output and receipt bytes with their object references; an object-store caller must persist both.

Current fixes and remaining release gates are recorded in [the audit remediation report](Docs/v2/audit-remediation.md). No frontend exists yet. Live model smoke evidence does not replace independent human review.

---

## V2 local service

The V2 executor runs one workspace at a time on a workspace-derived loopback port.

```bash
# Long-running loopback HTTP service; prints {"url", "bearerToken"} on stdout
npm run service:v2 -- --workspace <dir> [--import-root <dir>]... [--allow-origin <origin>]... [--agent-model <model>] [--browser-config <file>]

# One-shot command: runs one service command from a JSON request and waits for its job
npm run service:v2:command -- --workspace <dir> --command <command> --input <request.json> [--source-path <file>] [--agent-model <model>] [--browser-config <file>]
```

Commands: `create_project`, `open_project`, `import_asset` (requires `--source-path`), `apply_operations`, `request_agent_edit`, `start_browser_capture`, `recapture_browser_scene`, `verify_revision`, `render_preview`, `render_final`, `cancel_job`. Agent edits are enabled only when `--agent-model` names a model and `OPENAI_API_KEY` is set in the environment or a local `.env`; otherwise capabilities omit `request_agent_edit` and requests fail with `CAPABILITY_UNAVAILABLE`. Browser capture and recapture are enabled only when `--browser-config` maps approved flow IDs to host-owned browser environments (and, for capture, the approved flow). Final renders require a passed verification of the same revision, from `verify_revision` or a preview. HTTP routes, events, and error shapes are documented in [`Docs/v2/frontend-handoff.md`](Docs/v2/frontend-handoff.md).

Live mode also requires `REPLEX_AGENT_INPUT_MICRO_USD_PER_MILLION` and `REPLEX_AGENT_OUTPUT_MICRO_USD_PER_MILLION`: positive integer, conservative uncached rates for the named model, including image/reasoning tokens. See [`.env.example`](.env.example). Startup fails if rates are missing or invalid. The default cap is USD 0.10 per job (`REPLEX_AGENT_MAX_JOB_MICRO_USD=100000`); the default workspace limit is 12 provider requests/minute (`REPLEX_AGENT_REQUESTS_PER_MINUTE`), counting both input counting and generation. Provider input counting includes linked history and images. A reservation covers counted input and maximum output; retries, failures, and cancellation do not refund it. SDK retries are disabled. The cap depends on correct host rates and the provider honoring counted input/output bounds; it is not an account-wide billing limit. Missing or excessive reported usage blocks further generation for that intent.

The host-only `.replex-agent-budget.json` in the selected workspace persists spending reservations, rate timestamps, and aggregate token usage across restarts. It contains no prompts, images, response IDs, or credentials. Keep it with the workspace; deleting it resets accounting. Corrupt/full ledgers fail closed. No provider call is needed to run the scripted test suite. Gate D remains deferred, not waived.

List existing projects with `npm run service:v2:projects -- --workspace <dir>`. This host-only command rebuilds a catalog from validated project files and prints project IDs, names, and current revision IDs. `unavailableCount` reports corrupt/incomplete entries without repairing them. Use those IDs with `open_project`; service-contract v1 gains no project-list API. Reuse the same workspace on restart to retain projects, revisions, jobs, events, and conversations. Uncommitted file imports need file reselection after restart because their authorization tokens belong to the previous process.

---

## Local invite-only demo

After installing the prerequisites above (Node 22+, compatible FFmpeg/ffprobe 9 or development build, bundled Chromium, and a TrueType font), run:

```bash
npm run demo
```

This starts a fake product fixture and the token-protected executor on loopback, captures an approved flow, imports generated sample footage, composes a six-second video, applies a scripted agent edit with a verified preview, changes the fake product, selectively recaptures its scene, verifies preservation, and exports a final MP4. It prints the preview/final file paths and a per-session API URL/bearer token. Open the MP4 locally; the demo runs the backend workflow. Press Ctrl+C to stop the executor and fixture. Each run creates a new project; prior projects remain under `work/invite-demo` and can be reopened through the project-list command.

```bash
npm run demo -- --check                      # tools only; no provider calls or services
npm run demo -- --once                       # export, close services, and exit
npm run demo -- --workspace work/my-demo     # choose a persistent workspace
npm run service:v2:projects -- --workspace work/invite-demo
```

The default is deterministic and makes no paid provider calls, even when a key is present. Optional live mode requires `npm run demo -- --live --agent-model <model>` plus the key and conservative pricing settings in [`.env.example`](.env.example). Live mode sends bounded selected evidence to that provider and may incur usage charges under the per-job cap. No provider key is printed or stored in project files. Check prerequisites with `--check`; use absolute `REPLEX_FFMPEG_PATH` / `REPLEX_FFPROBE_PATH` for specific trusted binaries and `REPLEX_FONT_FILE` for a font.

V2 capture/recapture blocks ordinary private/internal destinations using the approved per-capture network guard. Only the launcher’s exact running loopback fixture receives an in-memory exception; browser config and API requests cannot grant private access. Startup cleanup removes recognized abandoned staging older than 24 hours before jobs resume, preserving canonical files and capture evidence. Limits include 256 MiB per import, 4 MiB JSON requests, 16 pending imports, 16 active/pending jobs, and 10,000 retained job records. Hosting remains undecided. Gate D is deferred, not waived; this scripted demo does not establish live-model quality or independent human usefulness.

---

## V1 CLI

```bash
npm run cli -- capture --help
npm run cli -- baseline --help
npm run cli -- agent-draft --help
npm run cli -- verify --help
npm run cli -- render --help
npm run cli -- recapture --help
npm run cli -- report --help
```

All time values are integer milliseconds. Unknown persisted/tool fields are rejected. See `Docs/poc/technical_poc.md:9`.

---

## Fixtures — Apps A / B / C

Each fixture exposes `flow.ts` (stable IDs, checkpoints, `sceneKey`), `reset.ts`, `change.ts`, and a `README.md` describing its complexity:

- **App A (normal):** navigation + form/control + visible result. See [`fixtures/apps/normal/`](fixtures/apps/normal/).
- **App B (dynamic):** authenticated flow, async loading, modal/dropdown/toast. `POST /__reset`, `POST /__change`, `POST /__failure?action=dynamic-load-async`. See [`fixtures/apps/dynamic/README.md`](fixtures/apps/dynamic/README.md).
- **App C (difficult):** wizard + file upload + slow validation. `POST /__reset`, `POST /__change`, `POST /__failure?action=difficult-run-validation`. See [`fixtures/apps/difficult/README.md`](fixtures/apps/difficult/README.md).

The common harness resets, runs twice, builds baseline and agent draft, changes one target state, recaptures one scene, verifies, renders, and emits the same result schema.

---

## Inspect → Edit → Verify → Render

```
INSPECT application, states, selectors, safety constraints
   → execute approved flow, capture trace/screenshots/video
   → create 3–5 stable scenes in minimal manifest
   → EDIT through validated fixed operations
   → VERIFY browser/media/timing/overlay/blank-frame invariants
   → RENDER one authoritative 30s MP4 via FFmpeg
   → human review + correction time
   → change one product state → recapture + replace only affected scene
   → verify preservation + render revised MP4
```

Editing tools are typed wrappers around `trim_scene`, `reorder_scene`, `replace_capture`, `set_focus`, `set_callout`, `set_title`, `set_speed`, `set_transition`. The agent never writes the manifest directly. Inspection is bounded and redacted — no secrets, raw storage state, or full trace. See `Docs/poc/technical_poc.md:15-17`.

---

## Verification

Checks before render: approved flow completed, every expected checkpoint reached, origins allowed, expected UI visible, no prohibited action, captures exist with matching hashes and probe success, ranges valid, scene keys/IDs unique, overlays safe, duration 25–35s, RenderJob primitives allowed, no blank/frozen interval, output probes to H.264/AAC 1920×1080 30fps and fully decodes. Recapture additionally proves unaffected semantic projections hash identically. Human decides story/pacing.

---

## Docs

| Doc | Purpose |
|-----|---------|
| [`Docs/README.md`](Docs/README.md) | Status-labelled documentation index |
| [`Docs/architecture/REPLEX_V2.md`](Docs/architecture/REPLEX_V2.md) | Normative V2 architecture; partly implemented (see roadmap) |
| [`Docs/REPLEX_V2_PRD.md`](Docs/REPLEX_V2_PRD.md) | V2 product definition and POC scope |
| [`Docs/v2/implementation-plan.md`](Docs/v2/implementation-plan.md) | Dependency-ordered implementation plan with per-slice status and validation records |
| [`Docs/v2/roadmap.md`](Docs/v2/roadmap.md) | V2 phases, decision gates, and current gate status |
| [`Docs/v2/local-demo-validation.md`](Docs/v2/local-demo-validation.md) | PR #23–#28 validation results, exact commits, toolchain, and merge blocker |
| [`Docs/v2/frontend-handoff.md`](Docs/v2/frontend-handoff.md) | Gurbaaz frontend handoff |
| [`Docs/PRD.md`](Docs/PRD.md) | Normative POC scope, requirements POC-01…POC-20, pass/fail gates |
| [`Docs/poc/technical_poc.md`](Docs/poc/technical_poc.md) | Minimal local architecture, data model, contracts |
| [`Docs/poc/implementation-plan.md`](Docs/poc/implementation-plan.md) | Spec for agentic workers |
| [`Docs/poc/task.md`](Docs/poc/task.md) | Dependency-ordered tasks POC-1…POC-15 |
| [`Docs/poc/FIXTURE_CATALOG.md`](Docs/poc/FIXTURE_CATALOG.md) | App definitions and expected metadata |
| [`Docs/DIFFUSION_STUDIO_TAKEAWAYS.md`](Docs/DIFFUSION_STUDIO_TAKEAWAYS.md) | Research basis for the compiler model |
| [`Docs/Architrure.md`](Docs/Architrure.md) | Early agent → media → edit → FFmpeg sketch |
| [`Docs/production/prod_stack.md`](Docs/production/prod_stack.md) | Historical conditional production stack; superseded for V2 sequencing |

---

## Stacked branches

This repo uses a stacked PR series (do not squash history when reviewing):

```
main
 └─ poc/core      # runtime, schemas, startup checks
     └─ poc/ui        # browser capture, provenance, safety gates
         └─ poc/test      # canonical identity, revisions, persistence
             └─ poc/deploy    # operations, verify, render, agent, reconcile
```

Each branch targets its parent. Local worktrees live under `C:/tmp/Replex-poc-*`. Keep `node_modules` and `projects/` gitignored.

---

## POC tasks

Track via `Docs/poc/task.md`. Critical path: `POC-1 → POC-2 → … → POC-6` (first MP4) → `POC-9` (first agent draft) → `POC-12` (agent edits survive recapture) → `POC-13–POC-15` (adversarial evaluation and gate decision).

---

## License

Private POC. No license grant for external use.
