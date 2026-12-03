# MACLE Research — Conceptual model for sharing, mutualisation, and differentiated assurance

**Status:** Proposed conceptual model for research and review; not an accepted implementation specification.  
**Prepared:** 2026-12-03  
**Related study:** [Software discovery, reuse, assurance reuse, and waste reduction](SOFTWARE-DISCOVERY-REUSE-AND-SUSTAINABILITY.md)

## 1. Purpose and governing principle

This document turns the cross-disciplinary taxonomy into a conceptual model for discoverable assets, sharing arrangements, claims, evaluations, evidence, and consumer decisions.

The model is deliberately broader than software. It must describe a library, dataset, professional method, workflow, shared team, public service, compute platform, physical facility, or collectively governed resource without pretending that they are the same kind of thing.

> **Do not attach a universal trust or proof level to an asset. Describe the asset, the sharing arrangement, the claims, the evaluation process, the evidence, the context, and each consumer's decision separately.**

The class names below are MACLE vocabulary candidates, not claims that a standard ontology already defines exactly this model.

## 2. Four layers that must not be conflated

1. **Asset — what exists:** a method, software artifact, dataset, service capability, infrastructure, process, or body of knowledge.
2. **Sharing arrangement — what relationship is proposed:** publication, access, lending, pooling, service provision, co-production, federation, or collective stewardship, under stated rights and obligations.
3. **Assessment — what is claimed and what supports the claim:** conformity, correctness, effectiveness, suitability, maturity, performance, sustainability, or another typed property, with criteria, method, evidence, scope, and limitations.
4. **Consumer decision — what a particular recipient decides:** accept, reject, accept conditionally, adapt, compose, pilot, or request more evidence, relative to their own context and requirements.

These layers have independent identities and lifecycles. A new assessment does not create a new asset. A new offer does not prove the asset's quality. A consumer's acceptance does not certify it for all consumers.

## 3. Core conceptual entities

| Candidate concept | Meaning | Important attributes / relations |
|---|---|---|
| Asset | A thing or body of work that can be described, used, shared, assessed, or transformed | Identity, type, version, state, owner/steward, lifecycle |
| AssetVersion | A particular identifiable state of an asset | Version identifier, digest where applicable, validity period, supersedes |
| AssetComponent | A constituent part of a composite asset | Part-of relation, interface, dependency, role |
| AssetType | Classification of the asset's nature | Software, data, knowledge, method, practice, workflow, function, service, infrastructure |
| Capability | An ability to achieve an outcome, potentially realized by several assets | Intended outcome, inputs, outputs, constraints, conditions |
| Need | A consumer's expressed problem, desired outcome, or requirement | Purpose, constraints, context, priorities, non-goals |
| SharingArrangement | A relationship through which participants make assets, capacity, or knowledge available | Mode, participants, rights, obligations, governance, duration |
| SharingOffer | A published or negotiated proposal to participate in an arrangement | Provider, beneficiaries, availability, terms, service conditions |
| Participant | An individual or organization involved in an arrangement | Identity, jurisdiction, role, authority |
| ParticipationRole | A role played by a participant in an arrangement | Contributor, owner, steward, operator, provider, beneficiary, funder, assessor, consumer |
| AccessPolicy | Rules determining who may access or use an asset and under what conditions | Eligibility, purpose, scope, duration, restrictions |
| Contribution | A resource, effort, expertise, data, money, or other input supplied by a participant | Contributor, type, valuation, conditions, time |
| Allocation | Distribution of shared capacity or resources to participants | Basis, quota, priority, period, decision authority |
| GovernanceArrangement | Decision rights and rules for maintaining and changing a shared arrangement | Membership, voting, accountability, dispute, sanctions, exit |
| Claim | A proposition asserted, required, recommended, or expected about an asset or arrangement | Claim type, subject, predicate, modality, source, validity |
| Criterion | A rule or benchmark against which a claim or object is assessed | Source, version, applicability, interpretation |
| Assessment | A bounded activity evaluating claims against criteria | Assessor, method, scope, date, result, independence |
| EvidenceItem | An artifact or observation used to support or challenge a claim | Type, origin, method, scope, quality attributes, limitations |
| Argument | A structured rationale connecting claims, assumptions, and evidence | Premises, inference, rebuttals, defeaters, conclusion |
| Context | Circumstances relevant to applicability or interpretation | Domain, jurisdiction, organization, population, environment, time |
| ConsumerDecision | A recipient's decision about an asset or arrangement | Decision, requirements, context, rationale, conditions, authority |
| Adaptation | An intentional transformation to improve fit to a new context or need | Changes, rationale, retained core, changed assumptions, new assessment |
| Composition | A new arrangement or asset assembled from multiple assets | Components, interfaces, interactions, emergent obligations |
| LineageRelation | A relation connecting an asset to sources, versions, adaptations, or compositions | Relation type, activity, agent, time, provenance |
| LifecycleEvent | An event changing status or context | Publication, release, update, audit, incident, revocation, deprecation |

An Asset may be abstract or concrete. A method can be an abstract intellectual asset; a manual or training package is a representation or delivery artifact of it. A service is not merely a document describing a capability: it includes an operational commitment, provider, consumers, and service conditions.

## 4. Independent classification axes

Avoid encoding several dimensions into one taxonomy node. The same asset can have one type, several sharing modes, a governance model, multiple claims, and different consumer decisions.

### 4.1 Asset nature

- Information and records
- Knowledge and expertise
- Data and collections
- Intellectual and creative works
- Software and executable artefacts
- Models, schemas, ontologies, and specifications
- Methods and methodologies
- Practices, procedures, and protocols
- Workflows and business processes
- Functions and organizational capabilities
- Services and service capabilities
- Human resources, teams, and time
- Physical resources and equipment
- Digital and physical infrastructure
- Financial resources and risk pools
- Institutions, networks, and collective arrangements

Use multiple classifications for composites; do not force a complex arrangement into one leaf category.

### 4.2 Sharing mode

Candidate controlled vocabulary:
- publication;
- disclosure;
- access grant;
- lending / temporary use;
- common use;
- pooling;
- joint acquisition / procurement;
- delegated provision;
- shared service;
- joint operation;
- co-production;
- co-development;
- collective stewardship;
- federation / interoperability;
- competence transfer;
- structural integration.

A SharingArrangement can have more than one mode, and modes can change over time.

### 4.3 Access and rights regime

Describe separately:
- public/open access;
- open licence, with exact licence and version;
- reciprocal or copyleft terms;
- membership-based access;
- bilateral or multi-party contract;
- internal organizational access;
- federated access;
- purpose-limited / confidential access;
- commercial provision;
- reciprocal exchange;
- common-pool governance.

“Free”, “open”, “shared”, and “common” are not synonyms. Zero price does not imply unrestricted rights; public visibility does not imply permission to reuse; a common resource is not necessarily ownerless.

### 4.4 Organizational topology

- intra-organizational;
- inter-organizational horizontal;
- vertical / hierarchical;
- territorial / place-based;
- sectoral;
- cross-sectoral;
- networked / federated;
- community-led;
- provider–consumer;
- peer-to-peer / reciprocal.

### 4.5 Governance and economic arrangement

Record explicitly:
- who owns or controls the asset;
- who can access, modify, redistribute, or withdraw it;
- who contributes money, time, expertise, data, or infrastructure;
- who pays direct and indirect costs;
- how benefits and risks are distributed;
- who operates and maintains the asset;
- who decides changes and resolves disputes;
- who is liable when things fail;
- how participants can exit and migrate.

A sharing arrangement can lower total cost while distributing benefits unfairly, increasing dependency, or reducing local autonomy. MACLE should expose distributional consequences rather than label mutualisation inherently efficient.

## 5. Claims and evaluation regimes

### 5.1 Claim types are not a single ordered scale

Candidate claim families:
- **Normative requirement:** an obligation imposed by law, regulation, contract, policy, or specification.
- **Conformity claim:** a defined object fulfils specified requirements within a declared scope.
- **Technical conformance claim:** an implementation follows a standard, protocol, schema, or profile.
- **Mathematical claim:** a formal proposition follows from declared definitions and assumptions.
- **Behavioral claim:** an object behaves in a stated way under defined conditions.
- **Safety/security claim:** risks are controlled to a stated level for a threat model and operating context.
- **Empirical effectiveness claim:** an intervention or method has produced stated outcomes in studied settings.
- **Methodological-quality claim:** a method is coherent, transparent, reproducible, or meets declared quality criteria.
- **Good-practice recommendation:** a practice is advisable for a stated purpose and context, with reasons and limitations.
- **Operational-performance claim:** a service or process achieved observed performance levels over a period.
- **Maturity/capability claim:** a process or organization exhibits specified institutional capabilities.
- **Experience claim:** participants report specified perceptions or experiences.
- **Economic/environmental claim:** an arrangement has specified costs, benefits, or lifecycle impacts.
- **Ethical/social claim:** an arrangement is justified or acceptable under stated values, rights, and stakeholder perspectives.

An asset may have claims from several families. A regulatory conformity assessment cannot establish that a method is effective. A formal proof of an algorithm cannot establish that its specification is desirable. A good-practice recommendation cannot be converted into a legal obligation merely because it is widely followed.

### 5.2 Conformity

A conformity assessment requires specified requirements. The record should identify:
- exact requirement source and version;
- jurisdiction and applicability;
- object and boundary assessed;
- assessment criteria and interpretation;
- evidence and determination method;
- findings, nonconformities, exceptions, and unresolved matters;
- assessor, independence, competence, and authority;
- review and decision;
- validity period, surveillance, change triggers, and withdrawal.

A binary result may be appropriate for an individual requirement. The overall record must retain clause-level coverage and exceptions. Avoid generic percentage scores unless a defined scheme explicitly justifies their semantics.

ISO's functional approach distinguishes selection, determination, and review/decision/attestation. It is a useful process pattern, not a universal template for every evaluation regime.

### 5.3 Algorithmic and software correctness

A proof or test record must state what proposition or behavior is addressed, the formalization or oracle, assumptions, exact artifact/model, environment, tools, coverage, and trusted base. A proof establishes a proposition under formal assumptions; tests establish observations for selected executions. Neither automatically establishes fitness for purpose, fairness, legality, or safety of the larger socio-technical system.

### 5.4 Methods, practices, and workflows

A method or good practice usually needs a contextual and often defeasible appraisal. Relevant support may include:
- empirical studies and replication;
- comparative evaluations;
- case studies and implementation reports;
- professional experience;
- theoretical or causal rationale;
- expert review and consensus;
- stakeholder experience;
- cost, feasibility, and ethical analysis.

Record population, setting, purpose, delivery conditions, core components, adaptable elements, measured outcomes, negative effects, and known contraindications. State whether a recommendation is strong, conditional, tentative, contested, or unsupported under the declared appraisal framework. Such labels must not masquerade as universal truth.

For workflows, tests may include scenario walkthroughs, simulation, process mining, operational exercises, exception handling, and observed outcomes. These are not equivalent to software unit tests.

### 5.5 Service and infrastructure assurance

Service claims may be supported by SLAs, incident records, continuity exercises, availability metrics, user feedback, and independent audits. Infrastructure claims may require capacity, safety, resilience, energy, security, and lifecycle evidence. An SLA does not itself prove regulatory conformity or suitability for every consumer.

## 6. Assessment model: a claim-centred record

An Assessment should be attached to one or more explicit Claims, not merely to an asset as a whole.

Minimum conceptual record:

| Field | Meaning |
|---|---|
| subject | Exact asset, version, arrangement, or population assessed |
| claim | The precise proposition being evaluated |
| claim_type | The epistemic/normative family of the proposition |
| criteria | Requirements, specification, benchmark, or appraisal framework |
| context | Conditions under which the claim is assessed |
| method | Audit, test, experiment, proof, review, measurement, survey, etc. |
| evidence | Evidence items and their provenance |
| coverage | What was and was not examined |
| assumptions | Conditions taken as given |
| result | Supported, contradicted, inconclusive, partial, not assessed, expired, contested |
| limitations | Uncertainty, bias, external validity, tool limits, missing evidence |
| assessor | Person or organization, role, competence, independence |
| authority | Self-asserted, peer-reviewed, independent, accredited, regulator, community, machine-checked |
| time | Assessment time, validity interval, review trigger |
| decision | Any formal decision or attestation, kept distinct from raw findings |

Do not treat unknown, not assessed, inconclusive, and contradicted as equivalent. Do not treat absence of evidence as evidence of failure; for safety-critical decisions, missing evidence may nevertheless be a reason to block adoption.

### 6.1 Evidence dimensions

Evidence should be characterized on relevant dimensions, not ranked on one universal ladder:
- validity for the claim;
- reliability and reproducibility;
- independence and conflicts of interest;
- coverage / sample / tested conditions;
- uncertainty and statistical power where applicable;
- bias and representativeness;
- provenance and integrity;
- freshness and change sensitivity;
- transferability to the consumer's context;
- known limitations and counter-evidence.

A proof can have very high deductive force for a narrow formal proposition but low relevance to a different claim. A qualitative case study can be highly informative about implementation barriers without establishing a universal causal effect.

## 7. Context, transferability, and adaptation

A claim's applicability is not a free-floating property. Model context explicitly:
- legal jurisdiction and regulatory regime;
- sector and domain;
- organization size, structure, and capabilities;
- population and affected stakeholders;
- technical environment and dependencies;
- operational conditions and threat model;
- cultural, economic, political, and ethical circumstances;
- time period.

When transferring an asset or intervention:
1. compare source and target contexts;
2. identify which assumptions remain true;
3. distinguish core functions/components from adaptable forms;
4. record every intentional adaptation;
5. assess whether prior evidence still applies, applies conditionally, requires revalidation, is invalidated, or is unknown;
6. create new evidence for changed claims and contexts;
7. preserve lineage to the source asset and assessments.

This is not limited to public-health interventions. The ADAPT guidance is a useful example of context-sensitive transfer and transparent adaptation, but its domain-specific recommendations should not be assumed universal.

## 8. Composition and emergent obligations

A composite arrangement inherits neither the full assurance nor the suitability of all its parts automatically.

Composition may introduce:
- interface and semantic mismatches;
- conflicting assumptions or policies;
- workflow deadlocks and handoff failures;
- data protection and information-flow issues;
- resource contention and performance effects;
- systemic security and safety hazards;
- governance conflicts and unclear accountability;
- emergent costs and environmental impacts.

For each composition, identify component claims that remain applicable, claims that need revalidation, and new end-to-end claims. Keep component evidence and system-level evidence distinct.

## 9. Provenance and lineage

Use provenance concepts to represent entities, activities, and agents:
- an asset version is an identifiable entity;
- publishing, adapting, testing, composing, or assessing are activities;
- contributors, publishers, assessors, and consumers are agents;
- activities use existing entities and generate new entities;
- derived assets retain explicit links to their sources and transformation history.

W3C PROV-O is a candidate interoperability foundation for provenance, not a complete domain ontology for MACLE. It can describe derivation and responsibility while MACLE defines its own typed semantics for claims, sharing, assessments, and decisions.

## 10. Candidate relation vocabulary

| Relation | Domain → range | Meaning |
|---|---|---|
| hasComponent | Asset → Asset | Constituent part |
| realizesCapability | Asset → Capability | Asset provides an ability |
| addressesNeed | Capability/Asset → Need | Claimed fit to a need |
| offersSharing | Participant → SharingOffer | Participant publishes an offer |
| participatesIn | Participant → SharingArrangement | Participant takes part |
| sharesAsset | SharingArrangement → Asset | Asset is in scope of arrangement |
| grantsAccessTo | AccessPolicy → Participant/Role | Policy authorizes access |
| contributesTo | Contribution → SharingArrangement/Asset | Contribution supports arrangement or asset |
| allocates | SharingArrangement → Participant/Resource | Capacity assigned to participant |
| governedBy | Asset/Arrangement → GovernanceArrangement | Governance rules apply |
| assertsClaim | Agent → Claim | Agent makes a proposition |
| about | Claim → Asset/Arrangement/Context | Claim subject |
| evaluatedBy | Claim → Assessment | Claim has an assessment |
| usesCriterion | Assessment → Criterion | Assessment applies criterion |
| supportedBy | Claim/Argument → EvidenceItem | Evidence supports a proposition |
| challenges | EvidenceItem/Argument → Claim | Counter-evidence or rebuttal |
| conductedBy | Assessment → Agent | Assessor |
| appliesIn | Claim/Assessment → Context | Scope of applicability |
| accepts / rejects | ConsumerDecision → Asset/Offer/Claim | Consumer's decision |
| adapts | Adaptation → Asset | Transformation subject |
| derivedFrom | Asset → Asset | Lineage relation |
| composedOf | Asset/Arrangement → Asset | Constituents |
| supersedes | AssetVersion/Claim → AssetVersion/Claim | Explicit replacement relation |
| withdraws | Agent → Offer/Claim/AssetVersion | Withdrawal event/authority |

These are candidate relation names. Before machine use, define domain/range, direction, inverse, cardinality, temporal semantics, authority, and whether a relation is asserted or inferred.

## 11. Illustrative example: a shared incident-response capability

This is a composite arrangement, not a single resource:

- **Assets:** an incident-response method, an escalation workflow, a pooled on-call team, a ticketing integration, a detection library, and a shared hosting platform.
- **Sharing modes:** the method is published; the team is pooled; the software is licensed; the platform is operated by one member; the service is delivered under an SLA.
- **Claims:** the detection library has tests and a proof for a parser property; the workflow has simulation and exercise evidence; the method has case studies and expert review; the service has SLA and incident metrics; legal obligations are assessed separately.
- **Governance:** members jointly fund the team, but one member controls the hosting platform; this creates a governance and dependency risk.
- **Consumer decisions:** one participant accepts the service for low-criticality systems; another requires independent audit and stronger isolation.
- **Adaptation:** a participant hardens the workflow and shares a derivative with lineage and new evidence.

It would be false or unhelpful to call the whole arrangement proven, compliant, or trusted. Each claim must be scoped to its subject and evidence.

## 12. Competency questions for the model

The model should eventually answer:
1. What assets or capabilities could satisfy this need?
2. Which assets are directly reusable, adaptable, composable, or unsuitable?
3. What exactly is being shared: information, expertise, capacity, a function, a service, or infrastructure?
4. Who can access, modify, redistribute, govern, or withdraw it?
5. Who contributes resources, who benefits, and who bears costs and risks?
6. Which claims exist about this asset, and who asserted them?
7. Which requirements are legally or contractually applicable to this consumer?
8. Which algorithmic or software properties have actually been proved or tested?
9. What evidence supports a method's effectiveness, and in which contexts?
10. Which elements of a practice are core and which may be adapted?
11. Which evidence remains applicable after adaptation or composition?
12. What is unknown, disputed, expired, or contradicted?
13. Why did a particular consumer accept or reject the asset?
14. What derivative assets have been produced, and what assurance was added or invalidated?
15. What are the lifecycle costs, externalities, and distributional effects of sharing versus rebuilding?

## 13. Candidate standards and conceptual foundations

These are candidates for mapping and reuse, not a mandate to adopt any one vocabulary wholesale:

- **W3C PROV-O / PROV-DM:** provenance through entities, activities, and agents; useful for lineage, responsibility, and transformations.
- **SKOS:** controlled vocabularies and concept schemes; potentially useful for taxonomies of asset types, sharing modes, and evaluation regimes without prematurely treating them as a formal logical ontology.
- **Dublin Core / DCMI Metadata Terms:** basic descriptive metadata for discoverable resources; insufficient alone for claims and assurance.
- **ISO/IEC 17000:** conformity-assessment vocabulary and functional approach for specified requirements.
- **ISO/IEC 17029:** validation and verification bodies and claims; relevant only where its scope and programme apply.
- **OMG SACM:** structured assurance cases and evidence relationships; candidate for assurance argument exchange, not a universal evidence ontology.
- **SPDX and CycloneDX:** software licensing, component identity, and supply-chain metadata; useful for software-specific profiles.
- **in-toto and SLSA:** software supply-chain attestations and build provenance; not general-purpose assurance for methods or services.
- **ADAPT guidance:** context-sensitive transfer and adaptation of evidence-informed interventions; a useful domain example, not universal doctrine.
- **Ostrom's commons research:** collective-action and governance analysis; not a ready-made technical schema.

MACLE should preserve mappings to source vocabularies and standards, with version and semantic notes. It should not claim conformance merely because it reuses some terms.

## 14. Open design questions

- Is the top-level discoverable unit an Asset, Capability, Offering, or a bundle of these?
- How should an abstract method relate to its manuals, training, implementation, and local variants?
- How should rights, obligations, and governance be represented for reciprocal exchanges and time/skill banks?
- How can tacit expertise be discoverable without pretending it can be fully captured in metadata?
- Which relation vocabulary should be shared with external ontologies, and which needs MACLE-specific definitions?
- Which parts need formal constraints (e.g. SHACL), and which need logical or temporal semantics?
- How should disagreement between assessors be represented without selecting a single canonical verdict?
- How can a consumer's local risk policy remain private while still allowing explainable compatibility decisions?
- How should social and environmental externalities be compared without false precision?
- How should the model represent assets that are intentionally non-replicable, scarce, relational, or dependent on human judgment?

## 15. Sources

- W3C, [PROV-O: The PROV Ontology](https://www.w3.org/TR/prov-o/).
- W3C, [PROV Model Primer](https://www.w3.org/TR/prov-primer/).
- W3C, [SKOS Simple Knowledge Organization System Reference](https://www.w3.org/TR/skos-reference/).
- ISO/IEC, [ISO/IEC 17000:2020 — Conformity assessment: Vocabulary and general principles](https://www.iso.org/standard/73029.html).
- ISO, [Functional approach to conformity assessment](https://committee.iso.org/basic-concepts.html).
- Moore et al. (2021), [Adapting interventions to new contexts — the ADAPT guidance](https://doi.org/10.1136/bmj.n1679), BMJ 374:n1679.
- OECD (2022), [Guidebook on Best Practices in Public Health](https://www.oecd.org/en/publications/guidebook-on-best-practices-in-public-health_4f4913dd-en/full-report/component-6.html).
- Nicolini et al. (2022), [Understanding Communities of Practice: Taking Stock and Moving Forward](https://doi.org/10.5465/annals.2020.0330), Academy of Management Annals.
- Pyrko, Dörfler & Eden (2017), [Thinking together: What makes Communities of Practice work?](https://doi.org/10.1177/0018726716661040), Human Relations.
- OECD (2025), [How to Make Inter-Municipal Co-operation Work](https://www.oecd.org/en/publications/how-to-make-inter-municipal-co-operation-work_44d03db6-en.html).
- Ostrom, E. (1990), Governing the Commons: The Evolution of Institutions for Collective Action.

## 16. Relationship to the software reuse dossier

The companion dossier develops software discovery, component qualification, reuse of software assurance, composition, adaptation, and sustainability in more depth. This model provides the wider conceptual frame in which those mechanisms fit.

The two documents should evolve together. Software-specific metadata and assurance must remain specialized profiles; they should not define the universal semantics for every asset or sharing arrangement.


### 4.6 Distinguish cooperation, coordination, collaboration, and mutualisation

These words are used differently across disciplines and jurisdictions. A systematic review of management literature found substantial definitional overlap and cautioned against assuming that cooperation, coordination, and collaboration have stable, universally agreed meanings. MACLE should therefore treat the table below as an operational vocabulary proposal, preserve the source framework when importing a classification, and describe observable features (joint goals, interdependence, pooled resources, decision rights, autonomy, and lifecycle stage) rather than relying on labels alone. See [McNamara (2012)](https://doi.org/10.1080/01900692.2012.655527) and [Castañer & Oliveira (2020)](https://doi.org/10.1177/0149206320901565). It should nevertheless distinguish the operational patterns that the words often point to:

| Pattern | Minimum relationship | What participants retain | Typical shared object |
|---|---|---|---|
| Information exchange | One party transmits information to another | Separate objectives and operations | Information, observations, alerts |
| Cooperation | Parties assist one another toward compatible goals | Mostly separate activities and authority | Expertise, referrals, occasional resources |
| Coordination | Parties align plans, timing, interfaces, or decisions to avoid conflict | Separate organizations and delivery responsibility | Schedules, procedures, interfaces, capacity |
| Collaboration | Parties jointly work on a problem or outcome and make at least some decisions together | Some autonomy, but shared work and negotiated decisions | Knowledge, design, project, method, service |
| Co-production | Providers and users jointly contribute to producing a service or outcome | Distinct roles, interdependent contributions | Service, public outcome, knowledge |
| Co-development | Parties jointly create or evolve an asset | Shared contribution and negotiated intellectual/control rights | Software, method, standard, infrastructure |
| Mutualisation / pooling | Participants place resources or capacity into a common arrangement for shared or allocated use | May retain ownership, but accept common allocation/governance rules | Staff time, expertise, equipment, finance, infrastructure, function |
| Shared service | A provider or jointly governed unit continuously performs a function for several consumers | Consumers may retain accountability for their own use and outcomes | Operational function or service |
| Federation | Autonomous entities interoperate under common rules or protocols | Local control and operational autonomy | Identity, data, services, infrastructure |
| Integration / merger | Previously separate capabilities or units are structurally combined | Some former autonomy is relinquished | Teams, systems, services, organizations |

These are analytical patterns, not necessarily mutually exclusive categories. A consortium may collaborate to co-develop a method, pool specialist staff, and procure a shared service. A federated platform can support coordinated data exchange without creating a common data pool.

For MACLE, classify the actual rights, contributions, decision processes, and operational dependencies rather than inferring them from a label such as “collaborative” or “mutualised”.

### 4.7 Distinguish the resource from the relationship and its economic logic

A shared resource can be:
- **non-rival or approximately non-rival:** one person's use does not materially reduce availability to others, as with many documents or software copies;
- **rival or capacity-constrained:** use by one participant reduces availability to others, as with staff time, compute capacity, vehicles, rooms, or laboratory equipment;
- **club-like:** access is restricted to members, while use may be largely non-rival until congestion occurs;
- **common-pool:** exclusion is difficult or costly and use is subtractable, creating collective-action and overuse risks.

This is an analytical economic classification, not a rights or governance classification. A common-pool resource may be privately owned, publicly owned, or collectively governed; a public resource may still be congestible or costly to maintain. The standard two-axis framing (rivalry/subtractability and excludability) is summarized in the [Stanford Encyclopedia of Philosophy entry on public goods](https://plato.stanford.edu/entries/public-goods/index.html) and is discussed for data governance by [Data as an economic good, data as a commons, and data governance](https://doi.org/10.1080/17579961.2023.2265270).

MACLE should separately capture:
- scarcity and capacity constraints;
- rivalry / subtractability;
- exclusion mechanisms and access costs;
- congestion and degradation;
- contribution and replenishment;
- maintenance responsibility;
- monitoring and conflict resolution.

The economic logic affects the sharing model. Publishing a reusable document, pooling scarce expert time, and jointly operating a compute cluster require different allocation, incentive, and sustainability mechanisms.

### 4.8 Reciprocity, exchange, and time/skill banks

Not all mutualisation is centralized or funded through a common budget. Some arrangements operate through reciprocal exchange:
- direct bilateral exchange;
- multilateral exchange, where A contributes to B and receives from C;
- time banking, where time units record contributions and claims on future services;
- skill or competence exchange;
- credit-based or contribution-based allocation;
- solidarity pools, where contributions and benefits are deliberately not equivalent for each participant.

A MACLE description should not assume that one hour of every kind of work has the same value, that a credit is equivalent to money, or that reciprocity is always immediate or exactly balanced. Time banking is often a form of generalized rather than bilateral exchange: a member contributes a service, receives a time credit, and may redeem it with another member. See [Whitham & Clarke (2016)](https://doi.org/10.1111/soc4.12343) and [Seyfang (2002)](https://doi.org/10.15133/j.ijccr.2002.002). Record the accounting unit, valuation rule, expiry, transferability, negative balances, governance, dispute handling, and any legal/tax implications that apply. These are governance choices, not implementation details.

The same principle applies to knowledge sharing: some knowledge is explicit and can be copied; some is tacit and depends on interaction, mentoring, practice, and trust. A catalogue can make expertise discoverable, but it cannot assume that metadata transfers the expertise itself.


### Additional references for sharing forms and resource economics

- McNamara, M. (2012), [Starting to Untangle the Web of Cooperation, Coordination, and Collaboration](https://doi.org/10.1080/01900692.2012.655527), *International Journal of Public Administration*, 35(6), 389–401.
- Castañer, X. and Oliveira, N. (2020), [Collaboration, Coordination, and Cooperation Among Organizations: Establishing the Distinctive Meanings of These Terms Through a Systematic Literature Review](https://doi.org/10.1177/0149206320901565), *Journal of Management*.
- [Public Goods](https://plato.stanford.edu/entries/public-goods/index.html), Stanford Encyclopedia of Philosophy; explains rivalry and excludability as distinct dimensions.
- [Data as an economic good, data as a commons, and data governance](https://doi.org/10.1080/17579961.2023.2265270), discussion of the economic classification of goods and data governance.
- Whitham, M. M. and Clarke, H. (2016), [Getting is Giving: Time Banking as Formalized Generalized Exchange](https://doi.org/10.1111/soc4.12343).
- Seyfang, G. (2002), [Tackling social exclusion with community currencies: learning from LETS to Time Banks](https://doi.org/10.15133/j.ijccr.2002.002).


## 18. Proposed semantic invariants

The following are candidate integrity rules for a future machine-readable model. They are stronger than descriptive conventions, but remain proposals until reviewed and adopted.

1. **Identity separation:** an Asset, AssetVersion, SharingOffer, SharingArrangement, Claim, Assessment, EvidenceItem, and ConsumerDecision are distinct identifiable records. One must not be used as a substitute for another.
2. **Claim subject:** every Assessment evaluates at least one explicit Claim; every Claim identifies its subject and, where needed, the relevant version, arrangement, population, or context.
3. **Criteria typing:** a conformity Assessment identifies specified requirements and their applicable version. An effectiveness or good-practice appraisal identifies its evaluation framework and context. A mathematical proof identifies its proposition and formal assumptions.
4. **Evidence provenance:** every EvidenceItem used in an Assessment has an origin or an explicit declaration that its origin is unknown. Its method, date, scope, and limitations are recorded when applicable.
5. **No unsupported inheritance:** a derivative, adaptation, or composition does not automatically inherit every Claim or Assessment attached to its source assets.
6. **Explicit transfer status:** when evidence is reused for a derivative, each relevant claim receives a transfer status: preserved, preserved conditionally, requires revalidation, invalidated, or unknown, with rationale.
7. **No global consumer verdict:** a ConsumerDecision is made by or for a specific consumer, against identified requirements and context. It cannot be silently promoted to universal certification.
8. **No universal assurance scalar:** the model does not infer a single trust score from heterogeneous evidence. Any aggregate rating must identify its framework, inputs, weighting, intended use, and limitations.
9. **Temporal validity:** claims, offers, assessments, access rights, and decisions may have validity intervals or change triggers. Expired or superseded records remain in provenance history but must not be represented as current.
10. **Governance accountability:** a SharingArrangement identifies accountable roles for access decisions, operation, maintenance, incident handling, dispute resolution, and withdrawal, or explicitly marks them as unassigned.
11. **Rights are not inferred from access:** the fact that an asset is visible, downloadable, or technically accessible does not imply a licence or legal right to reuse, modify, redistribute, or commercialize it.
12. **Composite scope:** a composite Asset or service identifies its constituent assets and the new claims introduced by their interaction. Component assessments do not substitute for end-to-end assessment.
13. **Uncertainty is explicit:** unknown, not assessed, inconclusive, contested, contradicted, expired, and revoked are distinct states; missing data must not be silently interpreted as a positive or negative result.
14. **Context changes trigger review:** a material change to jurisdiction, population, threat model, dependencies, operating environment, method, or asset version can trigger reassessment of affected claims.
15. **No equivalence by label:** two assets sharing the same category, maturity label, certification family, or good-practice name are not presumed equivalent without explicit comparison of their relevant properties and context.

### 18.1 Candidate formalization path

A staged formalization could be:
1. define the vocabulary and definitions in a human-readable glossary;
2. represent controlled taxonomies with SKOS where appropriate;
3. represent identities, typed relations, provenance, and version lineage in a graph model;
4. express structural constraints (required fields, cardinalities, permitted relation domains/ranges, mutually exclusive states) using SHACL or an equivalent validation language;
5. reserve formal logic, temporal logic, or model checking for claims whose semantics genuinely require them;
6. create conformance fixtures and negative examples for each adopted constraint;
7. publish mappings to external vocabularies with explicit semantic-loss notes.

Do not choose RDF, JSON-LD, SHACL, or a particular graph database solely because they can represent a graph. The format and validation technology should follow the competency questions, interoperability requirements, operational constraints, and governance needs.
