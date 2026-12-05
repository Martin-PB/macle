# MACLE

**Multimodal Articulation through Concrescence of Linked Events**

MACLE is an open-source environment for composing cognitive work: it helps people describe a professional domain, connect its business objects to the practices and processes that act on them, and assemble interfaces that make the right information and interactions available in context.

The product is not tied to one métier, one collaboration method, one agent, one model provider or one workflow engine. Each organization and professional community can describe its own vocabulary and ways of working.

## The composition model

MACLE connects three complementary descriptions:

- **Business domain** — concepts, objects, properties, states, relations, constraints and events.
- **Processes and practices** — activities, actors, decisions, interactions, transitions and human responsibilities.
- **Interfaces** — views, components, layouts, bindings and actions that help people perceive and manipulate the domain at the right moment.

Messages and collaboration are contextualized around these same objects, processes and decisions. The long-term goal is to compose existing software, human expertise, organizational practices and services rather than reimplementing them or imposing a universal method.

## First workbench prototype

The first experimental slice is a local-first, declarative workbench with an operational local data layer:

- edit a business dictionary and relations;
- describe a process with actors, activities and decisions;
- assemble an interface from an allowlisted component catalogue and edit domain relations;
- preview the composed view and create, edit and delete local business records through bound lists and forms;
- validate structural references;
- save locally and import/export a versioned JSON model;
- define contextual message types.

To run it locally, use `python3 -m http.server 8000 --directory apps/workbench` from the repository root, then open `http://localhost:8000/studio.html` for the visual three-panel Studio, or `http://localhost:8000/index.html` for the original step-by-step editor. The Studio keeps the model explorer, live preview and context-sensitive inspector visible together; see the [interface proposal](docs/research/STUDIO-INTERFACE-PROPOSAL-2026-12-04.fr.md). The sample domain is a network for sharing professional expertise. Its example records can be edited locally; changes are saved in the browser storage and included in model export. Process steps are described and navigable but are not executed as an automated workflow.

This is an early prototype, not yet a production DSL, durable workflow execution engine, messaging transport or real-time collaborative editor. Structural checks do not prove that a business model is complete, a process is appropriate or an interface is ergonomic.

## Offer DSL and composition MVP

The [DSL-native consultant Studio](apps/workbench/offer-studio.html) is the consultant-first entry point and the first usable local MVP slice. It lets an individual author an offer, domain objects, properties and relations, practice steps with component bindings and branches, capabilities, realizations, adapter configurations, typed ports and composition connections; the case-intake form is generated from the selected domain entity. The local scenario supports explicit human approval/rejection, configurable summary templates, browser-local persistence and offline reload after first installation. The initial consultant-offer DSL is documented in [the DSL guide](dsl/README.fr.md), with a [versioned example](dsl/examples/consultant-diagnostic.macle.json), a [JSON Schema](dsl/schema/offer-dsl-0.1.0.schema.json), a [semantic validator](tools/validate-macle-dsl.mjs), and an [MVP architecture brief](docs/architecture/MVP-CONSULTANT-OFFER-DSL.md). Competitive approaches are compared in [the composition ecosystem study](docs/studies/COMPOSITION-ECOSYSTEM-COMPETITORS-2026-12-05.md). The DSL now has an initial allowlisted local runtime, a read-only practice-process planner and a resumable process interpreter API. The interpreter executes only the composition nodes bound to the current process step, preserves serializable state, and pauses for human approval or explicit branch choices. The consultant Studio now runs dossiers through the process interpreter, persists pending process state in browser storage, and resumes after explicit approval, rejection or branch selection. The DSL/runtime also support guarded transitions evaluated against declared process outputs, with fail-closed behavior for unmatched or ambiguous guards; the consultant Studio now exposes guarded transition authoring and a static route preview. See the [consultant scenario runner](tools/run-macle-composition.mjs). It remains a prototype: the runner's internal store is in-memory for one run, while the Studio persists dossiers and reports in browser localStorage. SQL/AI adapters are intentionally unavailable.

## Existing capture capabilities

Meeting capture and multimodal observation remain useful capabilities and possible inputs to a broader work environment. The existing Chrome and Android prototypes are retained as a separate technical workstream; they no longer define MACLE's product identity.

## Architecture principles

- The business model is independent of its renderer and execution engines.
- Generated or imported interfaces use controlled component catalogues; arbitrary model-authored scripts are not executed.
- Human decisions, machine calculations, heuristic recommendations and formal proofs remain distinct.
- Existing organizational services remain systems of record where possible; MACLE's target is a client-side workspace, not a new central customer-data SaaS.
- Collaboration, permissions, provenance and external sharing must be explicit, not inferred from UI embedding or transport.

## Research and navigation

See the [Studio getting-started guide](docs/guides/STUDIO-GETTING-STARTED.fr.md), [the project map](docs/PROJECT-MAP.md), the [business-domain/process/interface MVP study](docs/research/BUSINESS-DOMAIN-PROCESS-INTERFACE-MVP-2026-12-04.fr.md), the [cognitive composition and infrastructure study](docs/studies/COGNITIVE-COMPOSITION-AND-INFRASTRUCTURE-ECOSYSTEM.md), and the [LeanUI composition-engine investigation](docs/studies/LEANUI-COMPOSITION-ENGINE-ADAPTATION.md).

## License

MACLE is distributed under the [Apache License, Version 2.0](LICENSE).
