# Cloud Render Portability Spike

## Intent

Prove that a verified Replex V2 render can execute in a separate render worker using object-style asset references, while preserving the frozen job hash, revision pin, source hashes, and output verification receipt.

## Goals

- Package one supported V2 composition job with immutable asset bytes and no host paths.
- Execute that package in an isolated worker workspace through the existing native FFmpeg backend.
- Return a verified artifact receipt that is bound to the source revision and frozen job hash.
- Exercise the full package → worker → output flow in an end-to-end test and record parity evidence.

## Non-goals

- Choosing a cloud provider, deploying infrastructure, or adding authentication and billing.
- Moving browser credentials or browser capture into the worker.
- Changing the frozen service-contract v1 or local executor behavior.
- Claiming production cloud isolation, cost, or availability.

## Approaches

1. Add a provider-specific cloud service. This is premature because no provider, object store, or isolation boundary has been selected.
2. Reuse the frozen render job with a portable bundle and a worker interface. This keeps the existing renderer authoritative and tests the contract that a future provider must implement.
3. Copy the local project directory into a remote process. This leaks host layout into the protocol and does not prove object-reference portability.

The implementation uses approach 2 because it is the smallest reversible proof of the roadmap's portability gate.

## Design

`src/cloud-render-v2.ts` defines a strict bundle containing a frozen transport render job, immutable object references, and bounded media bytes. The worker resolves object references into a private temporary workspace, creates a worker-local job with relative asset references, runs the existing render execution function, and removes the workspace after the terminal result. The transport job hash and worker job hash are both retained so the reference rebasing is explicit. The bundle and result validation reject absolute paths, credentials, and mismatched hashes.

The end-to-end test uses an existing deterministic media fixture, builds a composition job from a project, stores the source bytes in an in-memory object store, executes the worker, and checks output probe, source revision hash, render job hash, and verification status. The test also checks that the bundle contains no host path and that worker cleanup removes staged data.

## Success criteria

The portability test passes with zero source-path leakage, a verified H.264 output, matching source revision and render-job hashes, and no retained worker staging directory. The roadmap is updated to mark Gate D explicitly deferred while recording the technical Gate F spike result.
