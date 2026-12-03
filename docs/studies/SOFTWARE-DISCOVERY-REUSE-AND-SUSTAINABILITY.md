# MACLE Research — Software discovery, reuse, assurance reuse, and waste reduction

**Status:** Research dossier and architectural proposal; not an accepted implementation specification or technology decision.  
**Prepared:** 2026-12-03  
**Scope:** General software and digital components that MACLE-enabled agents may discover, qualify, compose, adapt, and reuse.  
**Primary concern:** Avoid unnecessary software reimplementation while improving reliability and reducing the lifecycle resources spent on software.

## 1. Executive summary

Generative software agents make it increasingly inexpensive to produce a new implementation of an idea. That apparent convenience creates a systemic risk: agents may repeatedly regenerate functionality that already exists in maintained libraries, components, services, tools, and open-source projects. The result can be duplicated engineering effort, additional code and dependencies to maintain, repeated testing and assurance work, avoidable execution and build costs, and a larger attack surface.

MACLE should help reverse this default. Before proposing a new implementation, an agent should be able to search for existing capabilities, compare them precisely with the need, inspect their constraints and evidence, and determine whether direct reuse, composition, or a small adaptation is preferable. New development remains appropriate when no acceptable candidate exists or when reuse would create greater total cost or risk.

The distinctive ambition is not merely a better package search engine. It is a **capability- and assurance-aware discovery process**:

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
