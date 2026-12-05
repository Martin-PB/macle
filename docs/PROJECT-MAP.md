# MACLE — Project map

This document separates the project's conceptual foundation, initial product scope, platform integrations, candidate tools, and unresolved decisions. It is a navigation document, not an implementation specification.

## 1. Current product framing

**MACLE — Multimodal Articulation through Concrescence of Linked Events**

MACLE is a platform-independent, local-first cognitive work and composition environment. It helps people and collectives describe their professional domains, discover and compose heterogeneous capabilities, make their own practices explicit when useful, and assemble interfaces that support work and decisions in context.

MACLE does not prescribe a universal organizational method, deliberation protocol, business ontology, agent, model provider, or workflow engine. Organizations and professional communities remain responsible for their vocabularies, practices, authorities and decisions.

Meeting capture and multimodal observation remain useful capabilities and possible inputs; they no longer define the product identity.

## 2. Three connected descriptions

The core composition model connects:

- **Business domain** — concepts, objects, properties, states, relations, constraints and events.
- **Processes and practices** — activities, actors, decisions, interactions, transitions, exceptions and human responsibilities.
- **Interfaces** — views, components, layouts, bindings, context and actions that make relevant information available at the right moment.

Messages and collaboration are contextualized around the same objects, processes, decisions and artifacts. The descriptions are distinct but cross-referenced: an interface component can present a domain object in the context of a process step; an operation can read or update typed business objects; a decision can refer to evidence and human authority.

The model must remain independent of its renderers and execution engines. The initial prototype uses a versioned JSON representation and a controlled component catalogue; this is an implementation experiment, not a final universal DSL.

## 3. Product and implementation status

The first workbench slice is implemented in `apps/workbench/`:

- [Original step-by-step editor](../apps/workbench/index.html)
- [Visual three-panel Studio](../apps/workbench/studio.html)
- [Versioned example model](../apps/workbench/example.json)
- [Model validation](../apps/workbench/model.mjs)
- [Business-domain/process/interface MVP study](research/BUSINESS-DOMAIN-PROCESS-INTERFACE-MVP-2026-12-04.fr.md)
- [Studio interface proposal](research/STUDIO-INTERFACE-PROPOSAL-2026-12-04.fr.md)
- [LeanUI as a candidate composition engine](studies/LEANUI-COMPOSITION-ENGINE-ADAPTATION.md) (exploratory audit, heterogeneous-capability spike, pinned consultant-DSL SpecGraph projection and explicit loss report; no adoption decision). Reproduction: [projection experiment](../experiments/leanui-capability-spike/README.md).

The Studio exposes a model explorer, a live composition surface and a context-sensitive inspector. It supports local editing of objects, properties, process steps and interface components, local persistence, import/export, and structural validation. Its sample data are illustrative; business actions and messaging transport are not connected.

Meeting capture remains a separate workstream. Existing Chrome and Android prototypes are retained as capabilities and data sources, not as the center of the product.

### Consultant-offer DSL MVP (implementation, 2026-12-05)

- [DSL guide](../dsl/README.fr.md), [JSON Schema](../dsl/schema/offer-dsl-0.1.0.schema.json), [consultant diagnostic fixture](../dsl/examples/consultant-diagnostic.macle.json), and [semantic validator](../tools/validate-macle-dsl.mjs).
- [MVP architecture brief](architecture/MVP-CONSULTANT-OFFER-DSL.md) and [competitive ecosystem study](studies/COMPOSITION-ECOSYSTEM-COMPETITORS-2026-12-05.md).
- Initial scope: an individual consultant models an offer, domain, practice, capabilities, concrete realizations, ports, connections and work interfaces. Marketplace and multi-user collaboration are excluded.
- Status: first consultant MVP slice delivered. The Studio supports authoring domain entities, properties and relations; practice steps with explicit component bindings and multiple next transitions; capabilities and realizations; typed composition nodes/connections; generated dossier forms; non-secret adapter settings; configurable summary templates; and explicit human approval/rejection. It persists dossiers and reports in browser localStorage and runs offline after first installation. The runner's internal store remains in-memory per execution; SQL/AI providers remain unconnected and fail closed. The Studio exposes a read-only process route preview with explicit branch choices. The runtime now also provides a resumable process interpreter API with step-scoped component invocation and serializable state; the Studio's dossier flow is now wired to the interpreter and persists resumable process state locally. The DSL/runtime support declarative guarded transitions; the Studio now exposes a controlled editor for guarded transitions and a static route preview. The runtime exposes a trusted host adapter registry; async composition/process APIs with timeout and cancellation are delivered; Studio integration for typed resources and host secret references is delivered; an opt-in HTTP JSON reference adapter is available; production SQL/AI connectors, retries and host egress policy remain open.
- [Consultant Studio](../apps/workbench/offer-studio.html), [Chromium browser smoke test](../tests/offer-studio-smoke.test.mjs), [local composition runtime](../tools/macle-runtime.mjs), [CLI runner](../tools/run-macle-composition.mjs), [runtime tests](../tests/macle-runtime.test.mjs), and [sample intake data](../dsl/examples/consultant-diagnostic.input.json).

## 4. Separate workstreams

| Workstream | Purpose | Status |
|---|---|---|
| Product model | Compose business domains, processes/practices and contextual interfaces | Initial local-first workbench implemented; conceptual model remains open |
| Generative UI | Render declarative, controlled component compositions | Static allowlisted catalogue and visual preview prototyped; agent-driven generation not integrated |
| Capability discovery | Discover existing software, human, organizational and infrastructural capabilities | Research dossiers and heuristic test cases; no production recommender |
| Messaging and sharing | Contextual exchanges and controlled model sharing | Message contracts described; transport tracked in issue #51 |
| Collaboration | Concurrent multi-user editing, authority, permissions and provenance | Deferred; issue #51 separates this from messaging and package sharing |
| Meeting observation | Capture meetings and multimodal events | Existing separate Chrome/Android prototypes; modality parity and real-world validation remain incomplete |
| Execution and integrations | Connect specialized engines and customer systems | Candidate technologies researched; no universal execution engine selected |

## 5. Document governance

Keep these categories distinct:

- **Concept:** explanatory or philosophical framing; not automatically a software requirement.
- **Scope:** an explicitly accepted boundary of the product.
- **Requirement:** a capability MACLE is expected to provide.
- **Study:** research into an external technology, product, standard, or approach.
- **Decision:** an explicit choice with rationale and consequences.
- **Open question:** an unresolved issue requiring evidence or user arbitration.
- **Implementation:** work actually present in the repository.
- **Verified:** behavior actually tested in a stated environment.

A study recommendation is not a decision. A vendor feature is not automatically a MACLE requirement. An API capability is not proof that access is available to every tenant, account, participant, or meeting.

## 6. Current documents

- [Initial scope](01-SCOPE.md)
- [Initial conceptual domain model](02-DOMAIN-MODEL.md) (PROPOSED)
- [Competency questions](03-COMPETENCY-QUESTIONS.md) (PROPOSED)
- [Observation envelope](04-OBSERVATION-ENVELOPE.md) (PROPOSED)
- [Meeting observation catalogue](studies/MEETING-OBSERVATION-CATALOG.md)
- [Videoconferencing platform study](studies/VIDEOCONFERENCING-PLATFORMS.md)
- [Google Meet first-integration study](studies/GOOGLE-MEET-INTEGRATION.md) (invitee-side browser capture is the core path; REST/OAuth is optional enrichment)
- [Android capture feasibility](studies/ANDROID-CAPTURE-FEASIBILITY.md) (MediaProjection screen-only prototype; audio playback remains unverified)
- [Cross-platform architecture feasibility](studies/CROSS-PLATFORM-ARCHITECTURE.md) (shared core, native capture adapters, WASM assessment; candidate architecture only)
- [Shared Rust core](../core/macle-core/README.md) (session/observation contracts, validation, append-only log and incremental SHA-256)
- [Android capture prototype](../apps/android/README.md) (synthetic-only MediaProjection screen capture; playback audio and microphone not implemented)
- [Chrome WASM build](../connectors/google-meet/chrome-extension/BUILD.md) (shared Rust validator and incremental artifact hashing)
- [Capture strategy study](studies/CAPTURE-STRATEGIES.md)
- [Platform capability and evidence matrix](studies/PLATFORM-CAPABILITY-MATRIX.md)
- [Capture evaluation protocol](studies/CAPTURE-EVALUATION-PROTOCOL.md)
- [Data protection and governance study](studies/DATA-PROTECTION-AND-GOVERNANCE.md)
- [Adjacent tools and components study](studies/ADJACENT-TOOLS.md)
- [Computational execution engines and infrastructures](studies/COMPUTATIONAL-EXECUTION-ENGINES.md) (PROPOSED implementation landscape; audit of current MACLE coverage and comparative study of orchestration, databases, spreadsheets, logic, probabilistic inference, optimization, ML/LLM, and proof engines)
- [Software discovery, reuse, assurance reuse, and sustainability study](studies/SOFTWARE-DISCOVERY-REUSE-AND-SUSTAINABILITY.md) (research dossier; reuse-first discovery and waste reduction are strategic proposals, not implemented capabilities)
- [Sharing, mutualisation, and differentiated assurance conceptual model](studies/SHARING-AND-ASSURANCE-CONCEPTUAL-MODEL.md) (PROPOSED cross-domain conceptual model; assets, arrangements, claims, assessments, evidence, contexts, and consumer decisions)
- [Percolation, discovery, and need–offer matching study](studies/PERCOLATION-AND-NEED-OFFER-MATCHING.md) (PROPOSED research on network diffusion, economic search/matching, knowledge brokerage, folksonomies, ontologies, hybrid semantic discovery, and outcome evaluation)
- [Sharing and assurance model test cases](studies/SHARING-AND-ASSURANCE-MODEL-TEST-CASES.md) (PROPOSED conceptual validation cases; positive and negative examples across software, conformity, practices, services, infrastructure, and reciprocal exchange)
- [External source and version traceability audit](studies/SOURCE-TRACEABILITY-AUDIT.md) (PROPOSED audit)
- [Provenance, temporal relations, and event-envelope standards study](studies/PROVENANCE-TIME-EVENT-STANDARDS.md)
- [Open reference environments study](studies/REFERENCE-ENVIRONMENTS.md)
- [Reference spike readiness and version pins](studies/REFERENCE-SPIKE-READINESS.md) (PROPOSED; not executed)
- [Data egress and privacy gate](studies/DATA-EGRESS-AND-PRIVACY-GATE.md) (PROPOSED)
- [Temporal and revision semantics](studies/TEMPORAL-AND-REVISION-SEMANTICS.md) (PROPOSED)
- [Architecture decision template](decisions/TEMPLATE.md) (PROPOSED)
- [Initial demonstrator data/deployment boundary brief](decisions/DEPLOYMENT-BOUNDARY-ARBITRATION.md) (OPEN; user arbitration required)
- [Issue taxonomy and decomposition proposal](GOVERNANCE-ISSUES.md) (PROPOSED)
- [Reference meeting fixture 01](fixtures/REFERENCE-MEETING-01.md) (PROPOSED; not yet executed)
- [Ground-truth annotation dry run 01](fixtures/GROUND-TRUTH-DRY-RUN-01.md) (simulated worked example; no real annotators or recording)
- [Open questions](OPEN-QUESTIONS.md)
- [Google Meet local connector](../connectors/google-meet/README.md) (single-device invitee-side tab recorder; local processing; optional REST/OAuth enrichment; synthetic-only validation)
- [Google Meet single-device smoke test](studies/GOOGLE-MEET-SINGLE-DEVICE-SMOKE-TEST.md) (manual validation pending; includes one-command post-capture workflow)
- [Local speech transcription study](studies/LOCAL-SPEECH-TRANSCRIPTION.md) (first optional local ASR backend)
- [Local video frame observations](studies/LOCAL-VIDEO-FRAME-OBSERVATIONS.md) (sparse local visual references)
- [Local HTML report generation](../connectors/google-meet/README.md#local-html-report) (offline inspection of observation exports)
- [Google Meet single-device participant watch](../connectors/google-meet/README.md#watch-participant-state-during-a-synthetic-meeting) (sampled REST polling; implementation in progress)
- [Decision register](decisions/README.md)
- [ADR 0001 — Initial scope](decisions/ADR-0001-INITIAL-SCOPE.md)

## 7. Important restraint

The README remains the concise public introduction. These working documents carry the detailed distinctions and may evolve without forcing premature technical commitments into the README.

### Studio — première tranche opérationnelle

- Guide utilisateur : [`docs/guides/STUDIO-GETTING-STARTED.fr.md`](guides/STUDIO-GETTING-STARTED.fr.md)
- Studio fournit désormais un CRUD local sur les enregistrements des objets liés aux listes/formulaires, des références typées, une validation des contraintes de données et l'édition des relations métier.
- Les processus sont encore descriptifs et navigables ; leur moteur d'exécution, la messagerie transportée, les permissions et la coédition ne sont pas inclus dans cette tranche.
