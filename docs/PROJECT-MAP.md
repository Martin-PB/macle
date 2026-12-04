# MACLE — Project map

This document separates the project's conceptual foundation, initial product scope, platform integrations, candidate tools, and unresolved decisions. It is a navigation document, not an implementation specification.

## 1. Conceptual foundation

**MACLE — Multimodal Articulation through Concrescence of Linked Events**

MACLE is conceived as a perception and articulation layer: it captures, extracts, normalizes, structures, correlates, and exposes observations about a situation. Its value lies in preserving relations between signals, participants, events, time, and context—not merely collecting independent media streams.

The consuming system (an agent, an LLM, or another application) remains responsible for interpretation, reasoning, projection, and action. MACLE does not require a proprietary LLM or a specific agent architecture.

This conceptual foundation is deliberately broader than the first product.

## 2. First application domain: meetings

The focus is the meeting, not only what is said but the wider situation in which the meeting unfolds.

The meeting is treated as a temporally evolving situation involving people, interactions, media, shared content, and technical events. Speech is only one observable dimension.

## 3. Initial operational scope: videoconferencing

**Confirmed scope:** the first operational target is a meeting mediated by videoconferencing software.

This includes meetings where:
- one person participates from one computer;
- several people share one computer, camera, or room endpoint;
- participants join from multiple devices;
- audio, camera video, screen sharing, chat, and platform events coexist.

A shared camera or endpoint does not turn this initial use case into an in-person meeting. Dedicated in-person and room-sensing scenarios are outside the initial operational scope.

## 4. Separate workstreams

| Workstream | Purpose | Status |
|---|---|---|
| Conceptual foundation | Situation, events, relations, time, concrescence | Established as framing |
| Meeting domain model | Describe what can happen in a meeting independently of vendors | PROPOSED conceptual draft added; review and validation pending |
| Videoconferencing platforms | Study platform APIs, SDKs, permissions, limitations | Google Meet is the first product integration priority; Discord is deferred; comparative research remains |
| Capture mechanisms | Native SDK, bot participant, desktop capture, post-meeting artifacts | Candidate strategies documented; repeatable evaluation protocol added |
| Adjacent tools | Transcription, diarization, recording, calendar, chat, documents, workflow tools | Study candidates |
| MACLE product requirements | Decide what MACLE itself must provide | Not yet baselined; competency questions drafted as proposals |
| Architecture and implementation | Select interfaces, storage, runtime, languages, deployment | Shared Rust session/observation core with Chrome WebAssembly and Android native/JNI hosts is implemented as a first source-level slice. Android currently records screen only; Chrome captures the rendered Meet tab and tab audio. Offline/local operation and synthetic-only validation remain authoritative. Native/WASM builds and physical-device/browser compatibility validation are still outstanding; modality parity is not established. |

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
