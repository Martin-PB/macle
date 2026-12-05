# LeanUI capability spike — consultant DSL projection

This directory contains two deliberately separate experiments:

- `specgraph-projection.mjs` and `projection-plan.json`: the original generic capability spike from PR #72.
- `consultant-offer-projection.mjs`, `leanui-port-contracts.json` and `consultant-offer-projection.test.mjs`: a new, reproducible projection of the current MACLE consultant-offer DSL.

## Reproduce

From the repository root, with Node.js 22:

```sh
node --test experiments/leanui-capability-spike/consultant-offer-projection.test.mjs
```

No LeanUI dependency is installed or executed. The test uses a small snapshot of the exact LeanUI node-port contracts at:

- repository: `wieslawsoltes/LeanUI`
- commit: `f276569f98fcc63240d5b9de90d97e926d6ae97c`
- `packages/core/src/types.ts` blob: `dfaab07863755702ef33a74e58315643d825265a`
- `packages/core/src/graph/ports.ts` blob: `34c2e9a58fc5def604013b405136a50ae7c3a2df`

The pin was checked against LeanUI `main`; the branch resolved to the same commit when this snapshot was made.

## What is projected

- MACLE domain entities and properties → LeanUI `domain_entity` / `domain_field`.
- MACLE capabilities and realizations → LeanUI `service_contract` / `service_class` / `service_method`.
- The composition DAG → service-method result/data edges where the pinned port contracts permit them.
- Practice processes and the human-review gate → `state_machine`.
- The primary domain object's intake form → `form_builder` / `form_field`.
- The report template's named placeholders → `report_document` / `report_band` / `report_field`.

## Important result: structurally possible, semantically lossy

The generated SpecGraph edges are checked against the pinned LeanUI port contract snapshot. That does **not** make the projection executable or behaviorally equivalent.

Material losses are emitted in the projection's `lossReport`:

- MACLE MIME types such as `application/json` are coerced to LeanUI's `List` or primitive types. A structured JSON object is not a first-class LeanUI `AnyValue`; the object schema is lost.
- MACLE port flow (`single`, `stream`, `event`) has no equivalent field in LeanUI `PortDefinition`.
- Capability/realization identity can be approximated by service contracts/classes, but adapter IDs, protocols, effects, assurance and configuration remain sidecar metadata.
- LeanUI `StateMachineNode` can display process states/transitions, but does not natively preserve MACLE step-to-composition bindings or approver authority/provenance.
- Form fields and report placeholders can be projected, but the MACLE dynamic intake and deterministic Markdown template execution are not reproduced.
- The service method bodies are intentionally empty. No MACLE adapter is executed by LeanUI.

The projection therefore returns `executable: false`. It is an interoperability experiment and loss report, not a production integration.

## Decision

Keep the MACLE DSL as the canonical semantic model and keep the local MACLE runner as a small reference executor for the initial consultant workflow. LeanUI remains a candidate visual/specification projection target. Do not make it the canonical DSL or replace the MACLE runtime unless a future, real integration demonstrates that the loss report is acceptable or can be reduced without hiding semantics.
