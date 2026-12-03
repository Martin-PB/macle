# MACLE Research — Software discovery, reuse, assurance reuse, and waste reduction

**Status:** Research dossier and architectural proposal; not an accepted implementation specification or technology decision.  
**Prepared:** 2026-12-03  
**Scope:** Reusable assets and collective arrangements across technical, informational, organizational, procedural, social, institutional, and physical domains; software is one important case.  
**Primary concern:** Avoid unnecessary software reimplementation while improving reliability and reducing the lifecycle resources spent on software.

## 1. Executive summary

Generative software agents make it increasingly inexpensive to produce a new implementation of an idea. That apparent convenience creates a systemic risk: agents may repeatedly regenerate functionality that already exists in maintained libraries, components, services, tools, and open-source projects. The result can be duplicated engineering effort, additional code and dependencies to maintain, repeated testing and assurance work, avoidable execution and build costs, and a larger attack surface.

MACLE should help reverse this default. Before proposing a new implementation, an agent should be able to search for existing capabilities, compare them precisely with the need, inspect their constraints and evidence, and determine whether direct reuse, composition, or a small adaptation is preferable. New development remains appropriate when no acceptable candidate exists or when reuse would create greater total cost or risk.

The broader ambition is not merely a better package search engine. It is a **capability-, sharing-, and evidence-aware discovery process**. Software reuse is one important application, but the same model must also cover knowledge, methods, workflows, functions, services, infrastructure, and collectively governed resources. The kind of evidence required depends on the nature of the asset and the claim being made. The process should:

1. express the need in a structured, machine-processable form;
2. discover candidate components across registries, repositories, catalogues, and local inventories;
3. compare semantics, interfaces, behavior, constraints, lifecycle, licensing, and operational context;
4. distinguish documented claims, executable tests, independent evaluations, formal models, and machine-checked proofs;
5. identify which existing guarantees apply to the exact artifact and configuration being considered;
6. reason about composition and adaptation, reusing existing evidence where justified and identifying proof obligations introduced by integration;
7. record why reuse or new development was selected.

This can reduce waste and improve software assurance at the same time. It does **not** follow that every reuse is safer, cheaper, or greener: a neglected dependency, incompatible contract, vulnerable release, unsuitable license, or costly adapter can make reuse worse than a focused implementation. MACLE must support evidence-based comparison rather than reward reuse unconditionally.

## 2. Problem statement: generative duplication

A common agent workflow is:

- infer a design from a natural-language request;
- generate a fresh implementation;
- create tests for that implementation;
- debug and maintain it.

This workflow is incomplete when it omits systematic discovery. The model may have latent knowledge of popular packages, but that is not a dependable, current, version-specific catalogue. Nor does a name match establish behavioral suitability, maintenance status, compatibility, license compatibility, security posture, or assurance.

The waste is broader than tokens used to generate code:

- repeated implementation and review;
- duplicated dependency and build trees;
- repeated test design and execution;
- repeated formalization and verification of equivalent behavior;
- additional vulnerability management and patching;
- duplicated documentation and operational knowledge;
- additional runtime, storage, network, and hardware demand;
- embodied impacts from hardware capacity and infrastructure that may be needed to support unnecessary development and operation.

A reuse-first process should therefore be a design activity, not an afterthought or a package-manager command at the end of implementation.

### 2.1 The decision is not “reuse at any cost”

The relevant comparison is between complete alternatives:

- reuse unchanged;
- reuse through configuration;
- wrap or adapt an existing component;
- compose multiple components;
- fork or maintain a derivative;
- implement a missing capability;
- develop a new component because existing candidates fail essential constraints.

The best answer depends on functional fit, assurance, security, compatibility, lifecycle, license, maintainability, performance, energy, and adaptation cost. MACLE should expose trade-offs and hard constraints instead of hiding them in one opaque similarity score.

## 3. Intended MACLE capability

The proposed capability can be described as **software capability discovery and assurance-aware reuse**. It is a cross-cutting capability, not a commitment to one registry, ontology, language, or implementation.

### 3.1 Inputs: a structured need description

A natural-language request should be transformed into a structured description that can be refined by the user or architect. Candidate dimensions include:

| Dimension | Questions to represent |
|---|---|
| Purpose and behavior | What task must be performed? Which cases and edge conditions matter? |
| Inputs and outputs | Which data, events, protocols, formats, and interfaces are accepted or produced? |
| Semantics | What does the output mean? What observable behavior is required? |
| Contracts | What are the preconditions, postconditions, invariants, exceptions, and failure modes? |
| Quality attributes | What latency, throughput, availability, portability, accessibility, or resource limits apply? |
| Security and privacy | What assets, threats, trust boundaries, permissions, and data flows matter? |
| Assurance | Which properties need evidence, tests, model checking, proof, certification, or independent assessment? |
| Context | Runtime, operating systems, architecture, language, deployment model, network, hardware, and other dependencies |
| Governance | License, attribution, redistribution, patent, data, and policy constraints |
| Lifecycle | Version policy, maintenance, support, release cadence, end-of-life, ownership, and bus factor |
| Environmental impact | Build and runtime energy, resource demand, hardware requirements, and measurement boundary |

The description must preserve uncertainty. A requirement may be mandatory, preferred, negotiable, or unknown. Unknown must not silently become satisfied.

### 3.2 Candidate description

A candidate component needs more than a name, README, tags, or package metadata. MACLE should be able to collect and normalize, where available:

- stable identity and exact version or immutable artifact digest;
- source repository, package coordinates, release and distribution locations;
- interfaces, schemas, protocols, supported languages and platforms;
- declared functionality and behavior contracts;
- dependencies and dependency constraints;
- license and rights metadata;
- security advisories, vulnerability status, and update history;
- maintenance signals and support policy;
- build and release provenance;
- tests, benchmarks, model-checking reports, proofs, certificates, and assurance cases;
- assumptions, scope, limitations, and environment to which each claim applies.

Every item should carry provenance: who asserted it, when, about which artifact/version, using which method, and with what confidence or verification status.

### 3.3 Search and qualification pipeline

A candidate workflow is:

1. **Parse the need.** Extract capabilities, constraints, properties, interfaces, context, and assurance expectations.
2. **Resolve ambiguity.** Ask focused questions only where an unresolved distinction changes candidate suitability.
3. **Generate search facets.** Use functional terms, interface types, domain concepts, standards, package identifiers, and required properties.
4. **Discover candidates.** Search package registries, source forges, curated catalogues, internal inventories, SBOMs, and known component repositories.
5. **Resolve identity.** Distinguish similarly named projects, forks, packages, releases, and immutable artifacts.
6. **Normalize descriptions.** Map source-native metadata and documentation into a common comparison model while retaining original records.
7. **Apply hard constraints.** Reject or flag candidates that violate mandatory behavior, platform, license, security, or assurance requirements.
8. **Compare behavior and contracts.** Check more than textual similarity; determine whether the candidate's actual contract is compatible with the required one.
9. **Assess evidence.** Inspect the provenance, scope, freshness, and strength of tests, analyses, attestations, and proofs.
10. **Evaluate composition/adaptation.** Identify integration obligations and which claims may remain valid.
11. **Compare lifecycle and environmental costs.** Include discovery, adaptation, operation, maintenance, migration, and eventual replacement.
12. **Produce an auditable recommendation.** Explain candidates, rejected alternatives, gaps, assumptions, and the reason to reuse or implement.

Search completeness must be stated. “No suitable candidate found in the searched catalogues at this time” is defensible; “no such component exists” generally is not.

## 4. Precision: from package search to semantic and contractual matching

### 4.1 Why keyword matching is insufficient

Two components may use different names for equivalent capabilities, or the same name for incompatible behavior. Embedding similarity and language-model summaries can help retrieve candidates, but they cannot establish semantic equivalence or contractual substitutability.

MACLE should separate at least four questions:

- **Lexical/semantic relevance:** Does the description look related to the need?
- **Functional fit:** Does the component offer the required capabilities?
- **Behavioral substitutability:** Does it satisfy the required contract in the relevant context?
- **Assurance adequacy:** Is there sufficient evidence for the claims on which the decision depends?

A candidate can score highly on relevance and still fail the contract or assurance checks.

### 4.2 Contracts and formal descriptions

Useful description elements include:

- typed interfaces and data schemas;
- preconditions and postconditions;
- invariants and state machines;
- temporal and resource constraints;
- error and degradation behavior;
- security properties and trust assumptions;
- environmental assumptions;
- refinement or conformance relations.

Formal languages and methods are complementary rather than interchangeable. Potential building blocks include type systems, interface definition languages, JSON Schema, OpenAPI, RDF/OWL vocabularies, SHACL constraints, temporal logic, behavioral types, state-machine models, and formal specification/proof systems.

The project has mentioned “LIN” as a possible description language. Its exact intended expansion and technical reference are not yet established in this dossier. It must therefore remain an open research candidate, not be treated as an identified standard or selected solution. The study should compare it with established alternatives and consider whether MACLE needs one language at all, or a layered representation with interoperable profiles.

### 4.3 Candidate matching should be explainable

A recommendation should expose a vector of findings rather than only a single score:

- required capability coverage;
- contract compatibility;
- unresolved semantic mismatches;
- platform and version compatibility;
- license compatibility;
- security and maintenance status;
- evidence and assurance coverage;
- adaptation effort;
- environmental and lifecycle estimate.

Hard constraints should remain hard constraints. A high overall similarity score must not compensate for a violated safety property, incompatible license, or unsupported platform.

## 5. Standards and technologies to investigate

The following are relevant existing resources. They solve different parts of the problem; none, alone, provides the full capability described here.

### 5.1 Component inventory and identity

**SPDX 3.0.** SPDX is a standardized way to exchange information about software and other system components. Its scope includes packages, files and snippets, build information, AI models, datasets, provenance, licenses, vulnerabilities, quality data, relationships, and lifecycle information. Its machine-readable model and multiple serializations make it a strong candidate for inventory interchange and identity-related metadata. It is not, by itself, a behavioral specification or proof that a component satisfies a requirement.

Sources:
- [ISO/IEC 5962 — SPDX Specification V3.0](https://www.iso.org/standard/93810.html)
- [SPDX 3.0 specification and model](https://spdx.github.io/spdx-spec/v3.0/)
- [SPDX 3 model repository](https://github.com/spdx/spdx-3-model)

**CycloneDX / ECMA-424.** CycloneDX provides a bill-of-materials model for software and wider technology supply chains. It is relevant to discovering what a product contains and connecting components to dependency, vulnerability, and supply-chain information. Like SPDX, an SBOM is an inventory, not a complete capability description or assurance proof.

Source:
- [ECMA-424 — CycloneDX Bill of Materials Specification, 2nd edition (December 2025)](https://ecma-tc54.github.io/ECMA-424/)

### 5.2 Provenance and supply-chain attestations

**W3C PROV.** PROV provides a domain-agnostic model for entities, activities, agents, derivations, and provenance. It is relevant to recording how a component, build, test result, model, or proof artifact came to exist and how evidence was derived. Provenance can support trust assessment, but provenance metadata alone does not establish that a claim is true.

Source:
- [W3C PROV-DM: The PROV Data Model](https://www.w3.org/TR/prov-dm/)

**in-toto attestations and SLSA provenance.** in-toto provides a framework for authenticated, verifiable claims about software artifacts and the processes that produce them. SLSA defines more specific expectations for build provenance and supply-chain integrity. These mechanisms can help bind evidence to a source, build process, and artifact digest. They do not prove arbitrary functional or safety properties of the software.

Sources:
- [in-toto Attestation Framework](https://github.com/in-toto/attestation)
- [in-toto attestation predicates](https://github.com/in-toto/attestation/tree/main/spec/predicates)
- [SLSA Build Provenance](https://slsa.dev/spec/v1.2/provenance)

### 5.3 Assurance cases and evidence

**OMG SACM.** The Structured Assurance Case Metamodel provides a structured representation for claims, arguments, and evidence supporting assurance claims about a defined system and context. SACM 2.3 is a formal OMG version; SACM 2.4 beta was listed in September 2026. MACLE should preserve the status distinction and avoid depending on a beta as though it were a stable formal standard. SACM can represent assurance reasoning, but a well-structured assurance case is not itself a proof that its claims are correct.

Sources:
- [OMG SACM 2.3 — formal specification and machine-readable XML](https://www.omg.org/spec/SACM/2.3)
- [OMG SACM 2.4 beta — September 2026](https://www.omg.org/spec/SACM)

### 5.4 Environmental measurement

**Software Carbon Intensity (SCI).** The Green Software Foundation's SCI specification, standardized as ISO/IEC 21031:2024, offers a methodology for measuring the carbon intensity of software. It provides a basis for making environmental comparisons more disciplined. MACLE should not invent energy savings from code-volume reduction alone; it should define a measurement boundary, functional unit, baseline, time horizon, and include relevant operational and hardware effects.

Sources:
- [Green Software Foundation — SCI](https://greensoftware.foundation/standards/sci/)
- [SCI specification repository](https://github.com/Green-Software-Foundation/sci)

### 5.5 Compositional reasoning

Assume-guarantee reasoning is a relevant formal-methods family for reasoning about component behavior and composition. A component's guarantee is understood relative to assumptions about its environment. This is directly relevant to reuse: a component may be correct under assumptions that the new system does not satisfy. Composition therefore requires explicit compatibility checks and proof obligations, not simply wiring interfaces together.

Research example:
- Chris Chilton, Bengt Jonsson, Marta Kwiatkowska, [“Assume-Guarantee Reasoning for Safe Component Behaviours”](https://qav.cs.ox.ac.uk/papers/facs12.pdf), FACS 2012.

## 6. Reuse of assurance: preserve what remains valid, re-establish what does not

This is a central differentiator for MACLE.

A component may arrive with evidence of different kinds:

| Evidence kind | What it can support | What it does not automatically establish |
|---|---|---|
| Documentation / vendor claim | Declared purpose and intended use | Truth, completeness, or tested behavior |
| Unit/integration tests | Behavior for tested cases and environments | Universal correctness |
| Static analysis | Findings under a particular analyzer and configuration | Absence of all defects |
| Fuzzing / dynamic analysis | Observed behavior over generated inputs and executions | Exhaustive behavior |
| Model checking | Properties of a specified model within the checked state space and assumptions | Correctness of an inaccurate model or unmodeled implementation |
| Formal proof | A theorem under a formal specification, assumptions, and trusted proof/kernel chain | Correctness of the specification, compiler, runtime, hardware, or integration unless covered |
| Certification / independent assessment | Conformance within the assessment's stated scheme and scope | Properties outside that scope |
| Provenance / attestation | Origin and process claims that can be authenticated and checked | Functional correctness by itself |

### 6.1 Bind every claim to its scope

A reusable assurance claim should identify at least:

- the exact component identity and version;
- the immutable artifact digest where applicable;
- the source revision and build identity;
- the property claimed;
- the formal specification or test oracle;
- assumptions and environmental conditions;
- tools, versions, configuration, and trusted computing base;
- evidence artifacts and their provenance;
- known limitations and exclusions;
- date, status, and any revocation or supersession information.

A proof for one version must not silently be attached to a different release. A test report for one target platform must not be generalized to all platforms.

### 6.2 Adaptation impact analysis

For each adaptation, MACLE should classify the impact on existing claims:

- **Unaffected:** the change is outside the proof/test dependency boundary, with justification.
- **Preserved under conditions:** the claim remains applicable if explicit conditions are maintained.
- **Requires revalidation:** evidence may remain relevant, but a new check is necessary.
- **Invalidated:** the change breaks a premise or modifies the verified behavior.
- **Unknown:** impact cannot currently be established; do not present the old claim as applicable.

Examples:

- Reusing an immutable binary with the same configuration may preserve artifact-specific evidence, subject to runtime and deployment assumptions.
- Rebuilding from source can require renewed build provenance and reproducibility checks, even if source code is unchanged.
- Wrapping a component requires reasoning about the wrapper's behavior and its interaction with the component contract.
- Changing a parser, serializer, concurrency boundary, cryptographic configuration, or trust boundary can invalidate relevant properties.
- Updating a transitive dependency can affect a proof or test result even when the top-level API is unchanged.

### 6.3 Composition creates new obligations

Even when every component is individually well tested or formally verified, the assembled system may fail because of mismatched assumptions, protocol sequences, resource contention, shared state, timing, concurrency, error handling, or trust boundaries.

MACLE should represent composition obligations explicitly:

- interface and type compatibility;
- contract refinement and assumption satisfaction;
- protocol/state-machine compatibility;
- data-flow and information-flow constraints;
- resource and timing constraints;
- fault and recovery behavior;
- security boundary composition;
- end-to-end properties not implied by local component guarantees.

Assume-guarantee reasoning, behavioral types, refinement, and compositional verification are candidates for the formal foundation. The exact method should be selected per property and system model.

### 6.4 Shared assets are heterogeneous: assurance must fit the object

MACLE should not treat every shared asset as if it were an executable software library, nor impose one universal proof requirement. The sharing model may cover objects at several levels and of different natures:

- source packages, libraries, binaries, plugins, and services;
- reusable components, subsystems, and complete software products;
- compositions, architectures, deployment configurations, and infrastructure definitions;
- workflows, pipelines, orchestration recipes, and automation sequences;
- methods, methodologies, procedures, and operational playbooks;
- business processes, domain practices, decision models, and organizational approaches;
- templates, schemas, ontologies, rulesets, datasets, and other knowledge assets.

These objects have different semantics and different possible forms of assurance. A cryptographic implementation may warrant formal properties and machine-checked proofs. A workflow may be assessed through execution traces, failure-injection tests, and operational evidence. A business methodology may be supported by empirical studies, documented case histories, expert review, and explicit limits on the populations and contexts in which it was evaluated. A conceptual model may be assessed for consistency, coverage, traceability, and agreement with domain stakeholders.

The absence of a formal proof is therefore not, by itself, a defect in a shared asset. Conversely, an asset must not be presented as formally verified merely because some other kind of evidence exists. MACLE should identify the applicable assurance methods for the asset's nature and intended use, and make the absence of expected evidence visible.

### 6.5 Explicit assurance coverage, not a single badge or score

For every shared asset, MACLE should expose an **assurance coverage profile**. This profile should make clear, at minimum:

1. **What is being assessed:** the asset, its exact version or revision, constituent parts, configuration, and dependencies.
2. **Which claims are made:** functional, behavioral, safety, security, privacy, reliability, performance, legal, operational, methodological, or other claims.
3. **Which claims have supporting evidence:** with links to the evidence and its provenance.
4. **What kind of evidence supports each claim:** documentation, expert review, empirical study, tests, audits, static analysis, model checking, formal proof, certification, field observations, or other method.
5. **What the evidence actually covers:** properties, scenarios, inputs, interfaces, states, workflows, populations, threat classes, platforms, and operating conditions.
6. **What is not covered:** explicit exclusions, untested paths, unmodeled threats, unverified dependencies, assumptions, and known limitations.
7. **How strong and current the evidence is:** method, independence where relevant, reproducibility, date, tool/version, artifact identity, and status.
8. **What remains uncertain or disputed:** missing evidence, conflicting results, stale reports, unverified claims, and unresolved assumptions.

Coverage should be represented claim by claim, not compressed into an unexplained global label. A summary indicator may help navigation, but it must link to the underlying coverage map and must not hide critical gaps. “No evidence supplied” is different from “evidence considered and found insufficient”, and both differ from “property assessed and failed”.

A useful presentation is a matrix of **claims × evidence × scope × status**, with separate indicators for:
- supported within the stated scope;
- partially supported;
- tested or assessed only in specified scenarios;
- contradicted or failed;
- not assessed;
- unknown or evidence unavailable;
- stale or superseded.

The matrix must not imply that different evidence methods are interchangeable or linearly ranked. A proof may be strong for a precise formal property while saying nothing about usability, operational security, or the correctness of the formal model. An empirical study may be more relevant than a proof for a claim about a human-centered methodology. The relevant question is whether the evidence is appropriate to the claim and context.

### 6.6 Reuse decisions are relative to the consumer's context and threat model

A shared asset's assurance profile describes evidence in its declared context; it does not decide whether every consumer should accept the asset.

A consumer may have a different:
- threat model, adversary capability, attack surface, or trust boundary;
- safety or security objective and consequence of failure;
- legal, regulatory, contractual, or organizational obligation;
- deployment environment, platform, configuration, and operational control;
- tolerance for residual risk and uncertainty;
- required assurance level or independence of assessment.

MACLE should therefore distinguish **publisher-provided assurance** from **consumer acceptance**. The publisher describes the asset, its intended context, assumptions, claims, evidence, and known limitations. The consumer describes its own requirements and context, then evaluates whether the published coverage is sufficient and applicable.

A component may be acceptable to one consumer and unacceptable to another without either assessment being irrational. For example, a library whose evidence covers accidental faults and a limited attacker model may be suitable for a low-consequence internal tool but unacceptable for a system exposed to a capable adversary or protecting high-value assets.

The consumer must be able to reject reuse and choose to build an alternative, strengthen the component, isolate it, wrap it, or combine it with additional controls. MACLE should support that decision with an explicit gap analysis: which required claims are uncovered, which assumptions do not hold, which threats are outside the evidence, and what additional work would be needed to close the gap.

A stricter consumer implementation may later be shared as a new asset or derivative. Its description should identify its lineage and differences from the upstream asset, the additional requirements it addresses, the changes made, and the new evidence obtained. It must not inherit upstream claims indiscriminately: each inherited claim should be mapped to the derivative and marked as preserved, conditionally preserved, revalidated, invalidated, or unknown.

This creates a virtuous cycle of shared improvement. One participant can contribute a broadly useful asset; another can harden it for a stricter context; a third can reuse the hardened derivative where its requirements match. MACLE should preserve provenance and credit while allowing independent consumers to make different acceptance decisions.

### 6.7 Sharing is not certification or universal endorsement

Publication in a MACLE-compatible catalogue must not be interpreted as MACLE certification, a guarantee of quality, or a recommendation for every use. The catalogue should expose the publisher's assertions and the evidence available, along with independent assessments where present. It should distinguish self-declared metadata from independently verified results and from machine-checkable proof artifacts.

The act of sharing should not require an asset to meet one universal assurance threshold. Instead, it should require honest, structured disclosure of identity, intended use, known limitations, evidence, and coverage to the extent available. Consumers then apply their own acceptance criteria. Separate curated profiles or assurance policies may be defined for particular domains, but they must be explicit about their scope and authority.

## 7. Environmental objective: reduce avoidable work, measure the real effect

The environmental argument is important, but must be made carefully.

Reuse can avoid repeated implementation, builds, tests, verification, maintenance, and runtime duplication. However, searching a large catalogue, analyzing a dependency, building adapters, operating a heavyweight framework, or retaining an unnecessary dependency can consume more resources than a small new implementation.

MACLE should evaluate the **net lifecycle effect** of alternatives, not infer a saving from the fact that code was reused.

### 7.1 Proposed accounting boundary

For each candidate solution, estimate or measure:

- discovery and qualification effort;
- adaptation, integration, and migration effort;
- build and CI energy;
- test and verification energy;
- runtime energy and hardware requirements;
- network and storage costs where material;
- maintenance, patching, and upgrade effort;
- expected lifetime and replacement costs;
- embodied hardware impact where the alternative changes hardware demand.

Use a consistent functional unit, such as energy or carbon per completed task, per processed record, or per service period. State assumptions and uncertainty. Compare equivalent service levels and workloads.

### 7.2 Avoid misleading proxies

Lines of code, number of generated tokens, package count, or number of tests are not reliable environmental measures by themselves. They can be useful diagnostic indicators, but the environmental result should be grounded in measurements or transparent estimates.

The SCI methodology is a candidate common basis for software carbon intensity. The project should investigate how to adapt it to development-time work (generation, builds, tests, verification) as well as operational software use, while clearly separating measured values from estimates.

### 7.3 Quality and sustainability can reinforce each other

Reuse can reduce the number of independently maintained implementations and concentrate review, hardening, testing, and proof effort. It may also reduce defects by using mature components. These are plausible benefits, not universal truths: widely reused components can become high-impact single points of failure, and a dependency can import vulnerabilities or opaque behavior. The selection process must account for concentration risk and dependency health.

## 8. Security, legal, and lifecycle safeguards

A reuse-first policy must not become a dependency-maximization policy.

Every recommendation should consider:

- license compatibility, attribution, notices, patent clauses, and distribution obligations;
- known vulnerabilities, exploitability, reachability, and remediation status;
- source and release provenance, artifact integrity, and build trust;
- dependency depth, transitive dependencies, and dependency confusion risks;
- maintainer activity, governance, release policy, and end-of-life signals;
- reproducibility, availability of source, and ability to rebuild;
- portability and exit/migration strategy;
- data handling, privacy, permissions, and external services;
- operational and organizational concentration risk.

A candidate with an unknown license or unverifiable origin must not be treated as freely reusable. An SBOM is valuable but does not replace vulnerability analysis, license review, or behavioral qualification.

## 9. Proposed architecture for MACLE

The following is a research proposal, not a decision.

### 9.1 Layered model

1. **Need model** — structured requirements, constraints, contracts, properties, and context.
2. **Source adapters** — package registries, source forges, internal catalogues, SBOMs, documentation, standards repositories, and local project inventories.
3. **Identity and version resolver** — canonical component identity, version, digest, fork/derivative relationships, and lifecycle status.
4. **Description normalizer** — map source-native information into a common model while retaining original data and source links.
5. **Capability and contract matcher** — semantic retrieval followed by deterministic constraint and compatibility checks.
6. **Evidence and assurance resolver** — claims, evidence, proof artifacts, scope, assumptions, provenance, freshness, and status.
7. **Composition/adaptation analyzer** — identify new obligations and analyze which guarantees survive.
8. **Lifecycle and sustainability evaluator** — security, maintenance, legal, cost, performance, and environmental comparison.
9. **Decision record** — explainable recommendation, alternatives, gaps, assumptions, and user/architect approval where needed.

### 9.2 A graph may be useful, but is not assumed

The domain naturally contains relations among needs, capabilities, interfaces, contracts, components, versions, dependencies, artifacts, claims, assumptions, evidence, proofs, tests, vulnerabilities, licenses, and deployment contexts.

A graph representation could support traversal and provenance. RDF/OWL and related technologies are candidates, but the choice must be driven by query requirements, validation, versioning, identity, performance, and formal semantics. A graph does not automatically make relations meaningful or correct. Each relation needs a defined interpretation and provenance.

### 9.3 Keep source-native evidence

Normalization must not erase the original evidence. MACLE should retain links or snapshots, content hashes, version identifiers, retrieval dates, and mappings from normalized claims to their source-native records. Conflicts between sources should remain visible.

### 9.4 Human oversight and explanation

An agent may discover and rank candidates, but decisions involving security-critical properties, licensing uncertainty, significant adaptation, or unverifiable claims should be escalated. The system should explain why a component was selected, rejected, or left unqualified.

## 10. Decision policy for an agent using MACLE

A proposed decision sequence:

1. Search for existing components before generating a new implementation.
2. Reuse directly when the candidate satisfies mandatory requirements and its operational and legal conditions are acceptable.
3. Prefer a small, bounded adaptation when the gap is limited and the adaptation cost/risk is lower than independent implementation.
4. Compose existing components when their contracts and assumptions can be reconciled and system-level obligations can be addressed.
5. Implement only the missing capability when the rest can be reused safely.
6. Develop from scratch when no candidate meets mandatory conditions, when integration risk dominates, or when reuse is legally or operationally unacceptable.
7. Record the search scope, candidates, decision rationale, evidence gaps, and any unresolved uncertainty.

The agent must not claim exhaustive discovery without a defined and sufficiently broad search. It must not claim formal assurance merely because a repository contains tests, a badge, or a document titled “proof”.

## 11. Research questions and proposed work

### 11.1 Description and query model

- What is the exact “LIN” reference intended in the initial discussion? Is it an existing language, a project-specific proposal, or a misremembered name?
- Can a layered description combine natural language, structured metadata, interface schemas, contracts, and formal properties?
- Which parts should be machine-checkable, and which remain explanatory?
- How should partial, uncertain, context-dependent, and conflicting descriptions be represented?
- How can semantic retrieval be separated from conformance checking?

### 11.2 Catalogues and identity

- Which registries and source forges expose sufficient metadata and stable APIs?
- How should package coordinates, source repositories, forks, vendored code, and immutable artifacts be reconciled?
- Can SPDX 3.0 and CycloneDX be ingested without treating an SBOM as a capability model?
- What minimum metadata should a project publish to become discoverable by MACLE?
- How can private/internal components be indexed without leaking confidential information?

### 11.3 Contracts and formal assurance

- Which contract languages and behavioral models are interoperable enough for a first demonstrator?
- How should evidence from tests, static analysis, model checking, theorem proving, and certification be represented without flattening their differences?
- Which proof formats and kernels can be independently checked?
- How can proof dependencies and trusted computing bases be made explicit?
- Which assume-guarantee or refinement methods are practical for composition?
- How can adaptation impact be calculated conservatively?

### 11.4 Security, governance, and law

- What policy engine should handle license and organizational constraints?
- How should vulnerability status, maintenance health, and end-of-life be refreshed?
- What makes a release attestation trustworthy in the threat model?
- How should conflicting or revoked evidence be handled?
- Which user decisions must remain explicit?

### 11.5 Sustainability

- What is the most useful functional unit for comparing alternatives?
- How can development-time energy (generation, build, tests, proof) be estimated consistently?
- How should hardware embodied emissions be considered when reuse changes infrastructure needs?
- Which measurements can be collected locally without excessive instrumentation overhead?
- How can MACLE avoid rewarding reuse when the total lifecycle cost is worse?

### 11.6 Demonstrators

Potential staged experiments:

1. **Inventory-only discovery:** search a small curated set of packages and produce identity/version/license/dependency records from SPDX or CycloneDX.
2. **Contract-aware matching:** describe one narrow capability using interfaces and pre/postconditions; compare candidates and expose incompatibilities.
3. **Evidence-aware qualification:** attach tests, analyzer results, provenance, and one formal proof artifact to an exact component version.
4. **Adaptation experiment:** wrap or configure the component and document which claims remain valid and which require new checks.
5. **Composition experiment:** combine two components with explicit assumptions and guarantees; check a system-level property.
6. **Energy comparison:** compare reuse, adaptation, and a deliberately duplicated implementation under the same functional workload and measurement boundary.

The demonstrator should use a bounded, reproducible example. It must not claim general discovery completeness or universal proof reuse from a single case.

## 12. Provisional conclusions

The research supports making discovery and reuse a first-class MACLE capability, with assurance reuse as a central differentiator.

The project should pursue the following principles:

- **Search before generation:** new implementation is not the default response to a software need.
- **Capability before package popularity:** discover by behavior, contracts, and context, not only names or download counts.
- **Evidence before assurance claims:** record the method, scope, artifact, assumptions, and provenance behind every claim.
- **Reuse proofs conditionally:** preserve only those guarantees whose premises and dependency boundaries remain satisfied.
- **Composition is a verification problem:** component-level evidence does not automatically establish system-level properties.
- **Reuse is a means, not an absolute:** security, legal, lifecycle, and environmental trade-offs remain decisive.
- **Measure environmental impact:** claim savings only against a defined baseline and functional unit.
- **Keep uncertainty visible:** unknown, stale, conflicting, or out-of-scope evidence must not be silently promoted to assurance.
- **Interoperate before inventing:** reuse established inventory, provenance, assurance, and sustainability standards where they fit; extend only where a demonstrated gap remains.

The long-term ambition is a software ecosystem in which agents routinely discover and assemble existing capabilities, preserve the assurance already invested in them, and generate only what is genuinely missing. This can improve reliability while reducing duplicated engineering and avoidable resource consumption.

## 13. References

All links below were checked during preparation on 2026-12-03. Standards and project specifications evolve; implementations should pin the exact version used and re-check current status before adoption.

1. ISO, [ISO/IEC 5962 — Information technology — SPDX Specification V3.0](https://www.iso.org/standard/93810.html), edition 2 listed as under publication in December 2026. Consult the released specification and version status before claiming conformance.
2. SPDX Project, [SPDX Specification 3.0](https://spdx.github.io/spdx-spec/v3.0/), including its [scope](https://spdx.github.io/spdx-spec/v3.0/scope/) and [serialization model](https://spdx.github.io/spdx-spec/v3.0/serializations/).
3. ECMA International, [ECMA-424 — CycloneDX Bill of Materials Specification, 2nd edition, December 2025](https://ecma-tc54.github.io/ECMA-424/).
4. W3C, [PROV-DM: The PROV Data Model](https://www.w3.org/TR/prov-dm/), W3C Recommendation, 2013.
5. in-toto, [Attestation Framework](https://github.com/in-toto/attestation) and [vetted predicates](https://github.com/in-toto/attestation/tree/main/spec/predicates).
6. SLSA, [Build Provenance, specification v1.2](https://slsa.dev/spec/v1.2/provenance).
7. Object Management Group, [Structured Assurance Case Metamodel (SACM) 2.3](https://www.omg.org/spec/SACM/2.3), formal version, October 2023.
8. Object Management Group, [SACM 2.4 beta](https://www.omg.org/spec/SACM), listed as September 2026; beta status must be retained.
9. Green Software Foundation, [Software Carbon Intensity specification](https://greensoftware.foundation/standards/sci/), aligned with ISO/IEC 21031:2024; see also the [specification repository](https://github.com/Green-Software-Foundation/sci).
10. Chilton, C., Jonsson, B., and Kwiatkowska, M., [“Assume-Guarantee Reasoning for Safe Component Behaviours”](https://qav.cs.ox.ac.uk/papers/facs12.pdf), FACS 2012.
11. Green Software Foundation, [SCI specification repository and methodology](https://github.com/Green-Software-Foundation/sci), for versioned technical details and implementation references.

## 14. Relationship to existing MACLE documentation

This study complements, but does not replace:

- [Project map](../PROJECT-MAP.md), which distinguishes concepts, studies, decisions, requirements, and implementation;
- [Domain model](../02-DOMAIN-MODEL.md), especially its separation of observation, extraction, provenance, and evidence;
- [Adjacent tools and components study](ADJACENT-TOOLS.md), which surveys tools adjacent to the initial meeting-capture product;
- [Source traceability audit](SOURCE-TRACEABILITY-AUDIT.md), which addresses source/version traceability;
- [Open questions](../OPEN-QUESTIONS.md), where concrete unresolved project-level choices should eventually be registered.

This dossier does not change MACLE's initial product scope or assert that software discovery is already implemented. It records a strategic research direction and a basis for subsequent requirements and architecture decisions.


## 15. Beyond software components: a general taxonomy of sharing, pooling, and commons

The preceding sections focus on software components. That is too narrow for MACLE's longer-term ambition. Reusable assets may be technical, informational, organizational, procedural, social, or institutional. A shared asset may be a dataset, a method, a workflow, a team, a service, a physical facility, an infrastructure, a business process, or a body of experience.

The vocabulary is not fully standardized across disciplines. In particular, *sharing*, *pooling*, *mutualisation*, *cooperation*, *collaboration*, *commoning*, and *shared services* overlap but are not synonyms. MACLE should use them as typed relationships with explicit characteristics, not as interchangeable labels.

### 15.1 Taxonomy by object being shared

The following is a provisional, extensible classification. An asset may belong to more than one class.

| Family | Examples | What is actually made available or pooled? | Typical questions |
|---|---|---|---|
| Information | Documents, records, observations, alerts, measurements, directories | Access to information or its transmission | Accuracy, freshness, confidentiality, rights, completeness |
| Knowledge | Explanations, expertise, know-how, lessons learned, domain models | Explicit knowledge and/or tacit knowledge | Interpretability, context, transferability, source, learning |
| Data and collections | Datasets, corpora, registers, archives, training data | Data access, custody, stewardship, or a common collection | Quality, representativeness, lineage, privacy, permitted use |
| Intellectual and creative assets | Designs, plans, patterns, publications, teaching materials | Reusable intellectual work | Attribution, license, adaptation rights, provenance |
| Software and digital artefacts | Libraries, packages, models, APIs, source code, schemas, agents | Executable or machine-readable artefacts | Identity, compatibility, security, lifecycle, evidence |
| Methods and methodologies | Research methods, management methods, diagnostic methods, pedagogical methods | A repeatable approach or body of guidance | Intended purpose, rationale, evidence, applicability, adaptation |
| Practices and procedures | Operating procedures, professional practices, checklists, routines | A way of carrying out work | Skill, fidelity, local variation, outcomes, safety |
| Workflows and processes | End-to-end business workflows, orchestration, case handling | A sequence of coordinated activities and decisions | Roles, handoffs, exceptions, controls, performance |
| Functions and capabilities | Procurement, HR, accounting, security operations, translation, support | A function performed for or with several beneficiaries | Accountability, service boundaries, demand, capacity |
| Services | IT service desk, hosting, identity, legal support, shared analytics | A continuing service with a provider/consumer relationship | Service levels, continuity, access, cost allocation, liability |
| Human resources and expertise | Shared specialists, pooled teams, temporary expertise, mentoring | Time, skills, capacity, or availability of people | Consent, workload, allocation, responsibility, knowledge retention |
| Physical resources | Equipment, vehicles, laboratories, tools, rooms | Access to or joint use of tangible assets | Availability, scheduling, maintenance, custody, safety |
| Digital infrastructure | Compute, storage, networks, identity platforms, cloud platforms | Shared technical capacity or foundational services | Isolation, resilience, capacity, security, cost, dependency |
| Physical infrastructure | Buildings, energy networks, transport, facilities, industrial equipment | Shared facilities or network capacity | Access, investment, maintenance, governance, externalities |
| Financial resources | Pooled budgets, investment funds, purchasing power, insurance pools | Contributions to a common financial capacity | Contributions, allocation, risk, transparency, distribution |
| Institutional arrangements | Standards bodies, consortia, cooperatives, federations, joint authorities | Rules, decision rights, representation, or collective capacity | Legitimacy, accountability, membership, conflict resolution |
| Social and relational resources | Networks, communities of practice, peer support, trust relationships | Relationships that enable cooperation and learning | Inclusion, reciprocity, power, continuity, social capital |

The categories are not mutually exclusive. A shared cybersecurity function, for example, may combine a team (human expertise), a service (incident response), a workflow (escalation), software tools, data, and infrastructure. MACLE should represent this as a composite arrangement with explicit constituent assets and relationships.

### 15.2 Taxonomy by mode of sharing or pooling

The same object can be shared in very different ways. A useful classification describes the relationship, not merely the asset:

1. **Disclosure or publication** — an asset is made visible or downloadable, without a continuing service obligation.
2. **Access sharing** — several participants can access an asset while ownership or control remains elsewhere.
3. **Lending or temporary allocation** — access is granted for a bounded period or purpose.
4. **Common use of a resource** — participants use the same equipment, facility, dataset, platform, or capacity, possibly at different times.
5. **Resource pooling** — participants contribute resources to a common pool from which capacity is allocated.
6. **Joint acquisition or procurement** — participants coordinate demand and purchase or commission a shared asset.
7. **Delegation or provision by one participant** — one organization performs a function or service for others.
8. **Shared service organization** — a dedicated unit provides a function to multiple participants.
9. **Joint operation** — participants jointly operate and maintain an asset or service.
10. **Co-production** — providers and users jointly produce a service, knowledge, or outcome.
11. **Co-development** — participants jointly create or improve an asset.
12. **Collective stewardship** — participants maintain, curate, govern, and evolve a shared resource over time.
13. **Federation or interoperability** — autonomous participants retain their own systems or resources but connect them through common protocols, rules, or interfaces.
14. **Transfer or delegation of competence** — authority or responsibility for a function is transferred to a shared or higher-level entity.
15. **Merger or structural integration** — previously separate functions, teams, assets, or organizations are combined.

These modes can be combined and can evolve over time. Publication may lead to adoption; adoption may lead to co-development; co-development may lead to collective stewardship. A shared service may be federated technically but centrally governed operationally.

French public-sector work on mutualisation is especially useful here: it documents horizontal and vertical arrangements, different degrees of integration, and mechanisms ranging from coordinated action and service provision to shared units and transfers of competence. The categories are useful beyond local government, but their legal implementation must not be generalized without jurisdiction-specific analysis.

### 15.3 Taxonomy by governance and access regime

The mode of sharing does not tell us who may use the asset or who controls it. MACLE should separately describe:

- **Open/public access** — anyone may access under stated conditions.
- **Open licence / reciprocal licence** — use and redistribution are governed by a public licence, potentially with conditions such as attribution or share-alike.
- **Membership-based access** — access is limited to members of an association, cooperative, consortium, or community.
- **Bilateral or contractual sharing** — access is granted to named parties under an agreement.
- **Internal pooling** — resources are shared within one organization or group.
- **Federated access** — each participant retains control but grants access under common rules.
- **Restricted or confidential sharing** — access is purpose-limited and controlled.
- **Common-pool resource governance** — a community collectively defines access, use, contribution, monitoring, sanctions, and dispute resolution.
- **Commercial provision** — access is provided in exchange for payment or another contractual consideration.
- **Reciprocal exchange** — participants exchange resources, skills, time, or services, with or without monetary settlement.

A commons is not simply a resource that is free of charge or publicly accessible. Commons research treats it as a resource used or governed by a group through institutional arrangements. This makes governance, power, equity, participation, and rule enforcement first-class properties of a shared asset.

### 15.4 Taxonomy by organizational relationship

MACLE should also record the structure among participants:

- **Intra-organizational** — sharing between teams or units of one organization.
- **Inter-organizational horizontal** — autonomous organizations share with peers.
- **Vertical or hierarchical** — a central or higher-level organization provides or coordinates resources for subordinate entities, or the reverse.
- **Territorial or place-based** — actors in a territory share services, facilities, or capacity.
- **Sectoral** — organizations in the same sector pool resources or knowledge.
- **Cross-sectoral** — public, private, academic, non-profit, and community actors collaborate.
- **Networked or federated** — participants remain autonomous and connect through a network.
- **Community-led** — participants organize around a shared practice, identity, need, or resource.
- **Provider–consumer** — one actor supplies a service to another, possibly under an SLA.
- **Peer-to-peer or reciprocal** — participants exchange resources without a permanent central provider.

This axis matters because the same technical arrangement can produce very different power relationships. A shared platform controlled by one dominant provider is not institutionally equivalent to a collectively governed platform, even if the user interface is identical.

### 15.5 Taxonomy by lifecycle and contribution

A shared asset should be described over its lifecycle:

- contribution or deposit;
- discovery and description;
- qualification and acceptance;
- access, allocation, or provisioning;
- use and adaptation;
- maintenance and support;
- improvement and co-development;
- stewardship and governance;
- withdrawal, deprecation, migration, or archival.

For each stage, identify who contributes, who benefits, who pays, who decides, who operates, who bears risk, and who can withdraw. This exposes asymmetries: one organization may finance an asset while many others benefit; one expert may contribute knowledge while the community captures the value; a shared service may centralize power while reducing local autonomy.

The OECD's work on intergovernmental resource sharing highlights financial, human, and ICT resources, and the possibility that the organization investing in a shared solution is not the one that captures most of the benefits (the "sow-harvest" dilemma). This is a key design issue for MACLE's proposed reciprocal contribution and skill-pooling models.

### 15.6 Sharing is not automatically beneficial

The evaluation of a sharing arrangement should consider more than gross cost reduction:

- transaction and coordination costs;
- access inequality and exclusion;
- concentration of power and dependency;
- loss of local autonomy or contextual knowledge;
- free-riding and unequal contribution;
- fragility caused by a single shared provider;
- resilience gained through pooled capacity;
- knowledge spillovers and learning;
- economies of scale versus diseconomies of scale;
- distribution of benefits, costs, risks, and liabilities;
- reversibility and exit costs.

A common resource can be overused, under-maintained, captured by a powerful participant, or rendered inaccessible by poor governance. Conversely, pooling can make scarce expertise or expensive infrastructure available to participants who could not sustain it alone.

## 16. Taxonomy of evaluation and assurance regimes

A second taxonomy is required because the nature of the asset and the nature of the claim determine what counts as relevant evidence. A single scale from "unverified" to "proven" would be conceptually misleading.

### 16.1 First distinguish the question being asked

| Evaluation regime | Core question | Typical form of conclusion |
|---|---|---|
| Legal or regulatory conformity | Does the defined object satisfy applicable specified obligations? | Conformant / non-conformant, with scope, exceptions, findings, and status |
| Contractual conformity | Does it meet the obligations agreed between parties? | Meets / does not meet specified clauses, possibly with deviations |
| Standards conformance or interoperability | Does it satisfy a technical specification or interface profile? | Conformant to a named version/profile, or identified deviations |
| Algorithmic or mathematical correctness | Does the algorithm satisfy a formal property under stated assumptions? | Theorem/proof, counterexample, or unresolved obligation |
| Software verification and validation | Does the implementation meet its specification and intended use? | Test/analysis/proof results with explicit coverage and limitations |
| Safety and security assurance | Is risk acceptably controlled for a defined context and threat model? | Structured argument and evidence, residual risk, assumptions, acceptance authority |
| Empirical effectiveness | Does the intervention or method produce desired outcomes in observed settings? | Effect estimates, uncertainty, study limitations, external validity |
| Methodological quality | Is the method coherent, transparent, reproducible, and fit for its stated purpose? | Peer/expert assessment against declared criteria |
| Good-practice appraisal | Is this practice advisable in a particular context, given available evidence and values? | Recommendation with rationale, evidence strength, conditions, and dissent |
| Operational performance | Does the arrangement perform at the required level in practice? | Metrics, service levels, observed reliability, incident history |
| Maturity or capability assessment | How developed or institutionalized is a process or organization? | Profile against a maturity model, not proof of outcomes |
| User or stakeholder experience | How do affected people perceive and experience the asset or practice? | Qualitative/quantitative feedback, representativeness and context |
| Economic evaluation | Are costs and benefits justified and how are they distributed? | Cost-effectiveness, cost-benefit, total cost, distributional analysis |
| Environmental assessment | What are the lifecycle resource and environmental effects? | Measured or estimated impacts with boundary and uncertainty |
| Ethical or social acceptability | Is the arrangement acceptable under declared values, rights, and affected-party perspectives? | Reasoned assessment, trade-offs, unresolved disagreements |

These regimes can coexist. A service may be legally compliant but ineffective; a method may be effective on average but unsuitable for a particular population; an algorithm may be mathematically correct but embedded in a system that is unsafe; a mature process may consistently produce poor outcomes.

### 16.2 Conformity is relative to specified requirements

ISO/IEC 17000 defines conformity assessment as demonstration that specified requirements are fulfilled. Its functional approach separates selection, determination, and review/decision/attestation. The standard also distinguishes first-party, second-party, and third-party assessment activities.

For MACLE, a conformity record should identify:
- the object and its boundary;
- the exact normative or contractual requirements and version;
- applicability and jurisdiction;
- assessment criteria and methods;
- assessed clauses, evidence, findings, and exceptions;
- assessor identity and independence;
- decision authority and date;
- validity period, surveillance, change triggers, and withdrawal.

A binary conclusion may be appropriate for a particular requirement, but the assessment record must preserve partial coverage, exceptions, unresolved findings, and the fact that requirements may differ in applicability. A generic "80% compliant" score should not replace clause-level status unless a defined scheme explicitly justifies such aggregation.

Conformity assessment is also not a general ranking of quality. NIST explicitly notes that conformity assessment evaluates an object against specified criteria and is not intended to determine whether one conforming product is better than another.

### 16.3 Algorithmic proof is a different regime

A formal proof establishes a proposition within a formal system, relative to:
- a precisely stated proposition and formalization;
- definitions, axioms, and assumptions;
- the model or implementation to which the proposition refers;
- the proof checker and trusted computing base;
- any correspondence argument between the formal model and the deployed artifact.

It does not establish that the chosen specification is desirable, that assumptions hold in deployment, or that the system is ethically or operationally appropriate. A proof may be decisive for a narrow mathematical claim and irrelevant to a broader organizational recommendation.

### 16.4 Good practice is contextual and often defeasible

A "good practice" is not normally a universal property established by one binary test. It is a recommendation supported by some combination of:
- empirical evidence;
- professional or community experience;
- causal or theoretical rationale;
- expert consensus;
- feasibility and resource considerations;
- ethical and legal constraints;
- stakeholder preferences and values;
- contextual fit and known failure conditions.

The recommendation can be strong or tentative, and it can be contested. Evidence from one context may not transfer to another. MACLE should record the intended population, setting, purpose, implementation conditions, core components, adaptable elements, outcomes, and known contraindications.

The OECD's public-health guidebook explicitly discusses the balance between implementation fidelity and context-sensitive adaptation: core components may need to be preserved while delivery is adapted to local conditions. This is a useful general lesson, but it should not be overgeneralized from public health to every domain without validation.

### 16.5 Tests and proofs mean different things for different objects

The word "test" must be typed by its object, question, method, and interpretation.

| Object | Example of a test or assessment | What it may support | What it does not automatically support |
|---|---|---|---|
| Software implementation | Unit, integration, property-based, fuzz, acceptance tests | Observed behavior under defined inputs and environments | Universal correctness |
| Algorithm | Benchmark, oracle comparison, property test, formal verification | Performance or specified mathematical properties | Overall usefulness or fairness |
| Workflow | Scenario walkthrough, simulation, process mining, operational trace | Feasibility, bottlenecks, execution patterns, control operation | Universal effectiveness across organizations |
| Methodology | Replication, comparative study, expert review, field evaluation | Reproducibility, utility, validity within studied contexts | A theorem that it is always the best method |
| Professional practice | Case studies, peer review, observational evidence, outcome evaluation | Plausibility and observed benefit in specified settings | Causal effect without suitable design |
| Service | SLA measurement, user feedback, incident and availability data | Service performance over a period | Legal conformity or suitability for every user |
| Infrastructure | Load, resilience, safety, energy, and security tests | Capacity and behavior under tested conditions | Long-term sustainability without lifecycle evidence |
| Shared governance arrangement | Participation, equity, conflict, contribution, and outcome evaluation | How governance functions in a defined community | Neutrality or legitimacy for all stakeholders |

A "tested workflow" and a "tested software component" therefore do not carry the same epistemic meaning. Even within software, test coverage is not equivalent to correctness. The assessment method must be selected from the claim, not inferred from the asset's category alone.

### 16.6 Do not collapse evidence into a universal ladder

MACLE should not rank every form of evidence on one scale. Instead, it should record at least these independent dimensions:

- **Claim type:** legal, contractual, mathematical, behavioral, empirical, operational, ethical, economic, environmental, or normative.
- **Method:** inspection, measurement, test, experiment, survey, case study, expert review, simulation, model checking, proof, audit, certification, or operational monitoring.
- **Evidence quality:** validity, reliability, reproducibility, independence, sample/coverage, bias, uncertainty, and limitations, as relevant to the method.
- **Scope:** object, version, population, context, environment, time period, and conditions.
- **Authority:** self-asserted, peer-reviewed, independently assessed, accredited, regulator-issued, community-endorsed, or machine-checked.
- **Outcome:** supported, contradicted, inconclusive, partially assessed, not assessed, expired, or contested.
- **Transferability:** what must remain invariant for the result to apply elsewhere.

A maturity level, confidence judgment, or recommendation strength may be useful within a defined evaluation framework. It must not be treated as interchangeable with legal conformity, mathematical proof, or empirical effectiveness.

### 16.7 Publisher assessment and consumer acceptance remain distinct

A publisher can report evidence and its own interpretation. A consumer can assess the same evidence against different requirements, risk tolerance, values, legal obligations, and context. MACLE should preserve both views and the reasons for disagreement.

This applies especially to good practices: one organization may recommend a practice based on local evidence and values; another may reasonably reject it because the context, affected population, or consequences differ. The system should expose the basis for the recommendation rather than convert it into a universal badge.

## 17. A multidimensional MACLE description model

The two taxonomies above should be represented as orthogonal dimensions rather than one rigid hierarchy. A shared asset record should be able to express:

1. **Asset identity and type** — what exists, its versions, components, and lineage.
2. **Sharing relationship** — what is shared, with whom, how, under which access and governance regime.
3. **Participants and roles** — contributors, owners, stewards, operators, providers, beneficiaries, assessors, and consumers.
4. **Purpose and intended outcomes** — why the arrangement exists and which needs it addresses.
5. **Context and applicability** — domain, jurisdiction, organization, population, platform, and operating conditions.
6. **Claims and criteria** — what is asserted, recommended, required, or expected.
7. **Evaluation regime** — which kind of question is being answered and by which framework.
8. **Evidence and method** — what was observed, measured, tested, reviewed, audited, or proved.
9. **Coverage and limitations** — exactly which claims, clauses, cases, versions, and contexts are covered.
10. **Governance and lifecycle** — decision rights, contribution, allocation, maintenance, evolution, dispute, withdrawal, and exit.
11. **Costs, benefits, and externalities** — including who bears costs and who receives benefits.
12. **Consumer decision** — acceptance, rejection, conditional use, adaptation, or request for further evidence.

The model should permit multiple evaluation records for the same asset, including conflicting assessments. It should not overwrite a publisher's claim with a consumer's assessment, nor turn a local recommendation into a universal truth.

### 17.1 Relations that MACLE should be able to express

Examples include:
- shares / publishes / lends / grants access to;
- pools / contributes to / allocates from;
- provides service to / delegates to / jointly operates;
- co-develops / co-produces / maintains / stewards;
- derived from / adapts / forks / composes with;
- intended for / applicable in / excluded from;
- claims conformity with / assessed against;
- recommends / contests / supersedes;
- tested by / measured in / reviewed by / proved under;
- evidence supports / contradicts / qualifies a claim;
- accepted by / rejected by / conditionally accepted by a consumer.

Each relation needs defined semantics, provenance, time validity, and, where relevant, authority. A graph may represent these relations, but graph structure alone does not establish their meaning.

### 17.2 A compact example

Consider a shared incident-response capability:

- **Assets:** a documented method, a workflow, an on-call team, a ticketing integration, a detection library, and a shared service.
- **Sharing modes:** the method is openly published; the team is pooled across three organizations; the software is licensed; the service is provided under an SLA.
- **Governance:** participating organizations jointly fund the team, but one organization operates the platform.
- **Evaluation:** the library has software tests and a formal proof for one parser property; the workflow has simulation and operational exercise results; the method has case-study evidence and expert review; the service has SLA and incident metrics; legal obligations are assessed separately.
- **Consumer decisions:** one participant accepts the service for low-criticality systems; another requires independent audit and additional isolation before adoption.
- **Evolution:** a participant contributes a hardened workflow derivative, with provenance and explicit evidence about what changed.

It would be misleading to label this entire arrangement "proven" or "compliant". It has several objects, claims, evidence regimes, and consumer-specific acceptance decisions.

## 18. Additional research references

The following sources broaden the research beyond software engineering. They are complementary starting points, not a claim that one unified taxonomy is already accepted across all disciplines.

### Commons, collective action, and governance
- Agrawal, A., Erbaugh, J., and Pradhan, N. (2023), [The Commons](https://doi.org/10.1146/annurev-environ-112320-113509), *Annual Review of Environment and Resources*, 48, 531–558. Review of commons research, collective action, governance, heterogeneous users, power, and equity.
- Ostrom, E. (1990), *Governing the Commons: The Evolution of Institutions for Collective Action*. Foundational work on institutional arrangements for common-pool resources; the design principles should be treated as analytical guidance, not a universal checklist.
- OECD, [Mind the Gaps: Managing Mutual Dependence in Relations among Levels of Government](https://www.oecd-ilibrary.org/mind-the-gaps-managing-mutual-dependence-in-relations-among-levels-of-government_5ks9zsgrqjg2.pdf), discussion of resource sharing across financial, human, and ICT resources and distribution of benefits.

### French public-sector mutualisation
- Sénat (2010), [Un nouvel atout pour les collectivités territoriales : la mutualisation des moyens](https://www.senat.fr/rap/r09-495/r09-495_mono.html). Distinguishes objects, horizontal/vertical arrangements, levels of integration, and institutional instruments.
- Association des maires de France, [La mutualisation : avec qui ? de quoi ? comment ?](https://medias.amf.asso.fr/docs/DOCUMENTS/AMF_13410_GUIDE.pdf). Practical forms ranging from coordinated action and service provision to shared services and transfers.
- Communauté de communes de la Vallée d'Ossau (2025), [Schéma de mutualisation des services](https://cc-ossau.fr/wp-content/uploads/2025/06/DEL-2025-59-AFFAIRES-GENERALES-Adoption-du-schema-de-mutualisation-des-servi-1.pdf). Illustrates the broad practical use of mutualisation, including human, material, financial, competence, and experience sharing.

### Shared services and interorganizational collaboration
- Paagman, A., Tate, M., Furtmueller, E., and de Bloom, J. (2015), [An integrative literature review and empirical validation of motives for introducing shared services in government organizations](https://doi.org/10.1016/j.ijinfomgt.2014.10.006), *International Journal of Information Management*, 35(1), 110–123.
- [A taxonomy of management challenges for developing shared services arrangements](https://www.sciencedirect.com/science/article/pii/S0263237313000285), *European Management Journal*. Examines resource dependence, efficiency, population, and knowledge perspectives.
- McNamara, M. (2012), [Starting to Untangle the Web of Cooperation, Coordination, and Collaboration](https://doi.org/10.1080/01900692.2012.655527), *International Journal of Public Administration*, 35(6), 389–401. A framework for distinguishing forms of interorganizational interaction.

### Knowledge sharing and communities of practice
- Mahami-Oskouei, M. and Nemati-Anaraki, L. (2024), [Factors influencing knowledge sharing between scientific specialists in knowledge networks and communities of practice: A systematic literature review](https://pmc.ncbi.nlm.nih.gov/articles/PMC11114535/). Reviews individual, organizational, and structural factors.
- Nicolini, D., Pyrko, I., Omidvar, O., and Spanellis, A. (2022), [Understanding Communities of Practice: Taking Stock and Moving Forward](https://doi.org/10.5465/annals.2020.0330), *Academy of Management Annals*. Distinguishes learning/knowledge sharing, innovation, and control over expertise.
- Aljuwaiber, A. (2016), [Communities of practice as an initiative for knowledge sharing in business organisations: a literature review](https://doi.org/10.1108/JKM-12-2015-0494), *Journal of Knowledge Management*, 20(4), 731–748.

### Conformity, evidence, and context-sensitive practice
- ISO/IEC (2020), [ISO/IEC 17000:2020 — Conformity assessment: Vocabulary and general principles](https://www.iso.org/standard/73029.html). Defines the conformity-assessment vocabulary and functional approach.
- NIST, [Overview of Conformance Testing](https://www.nist.gov/itl/ai/applied-ai-research-group/overview-conformance-testing). Explicitly distinguishes conformity assessment from comparative quality ranking.
- OECD (2022), [Guidebook on Best Practices in Public Health](https://www.oecd.org/en/publications/guidebook-on-best-practices-in-public-health_4f4913dd-en/full-report/component-6.html). Discusses evidence, implementation fidelity, and context-sensitive adaptation.
- Software Engineering Institute, [Assurance Cases Overview](https://www.sei.cmu.edu/library/assurance-cases-overview/). Explains why merely claiming to use best practices is not enough: claims need evidence of application, coverage, and relevance to the released artifact.
- [Software Assurance Using Structured Assurance Case Models](https://pmc.ncbi.nlm.nih.gov/articles/PMC4548534/). Discusses structured claims, arguments, assumptions, and heterogeneous evidence.



## 19. Cross-domain conceptual model

The companion document [Sharing, mutualisation, and differentiated assurance conceptual model](SHARING-AND-ASSURANCE-CONCEPTUAL-MODEL.md) generalizes the software-specific analysis. It defines separate conceptual layers for:
- the reusable asset and its versions;
- the sharing offer or arrangement and its governance;
- claims, criteria, assessments, evidence, and provenance;
- context-specific consumer decisions;
- adaptation, composition, and lineage.

This separation prevents software-specific assumptions from being projected onto methods, workflows, services, infrastructures, or collectively governed resources. The software discovery mechanisms in this dossier should be treated as a specialized profile of the wider model, not as its universal foundation.
