# MACLE Research — Test cases for the sharing and differentiated-assurance model

**Status:** Proposed conceptual test cases; not implementation fixtures or accepted requirements.  
**Prepared:** 2026-12-03  
**Related model:** [Sharing, mutualisation, and differentiated assurance conceptual model](SHARING-AND-ASSURANCE-CONCEPTUAL-MODEL.md)

## 1. Purpose

A taxonomy can look coherent in prose while collapsing important distinctions when applied. These cases are intended to test whether the proposed MACLE model can describe materially different assets, sharing relationships, claims, evidence, and consumer decisions without forcing them into one category or assurance scale.

They are deliberately heterogeneous. The same case may contain multiple asset types and assessment regimes.

## 2. Case catalogue

### TC-01 — Reusable software library with a narrow formal proof

**Situation:** An agent needs a parser. A published library exposes a matching API. Its release has unit tests, fuzzing results, dependency metadata, build provenance, and a machine-checked proof of one memory-safety property under explicit assumptions.

**Must represent:**
- software asset, exact release, artifact digest, interfaces, dependencies, licence, and provenance;
- capability and consumer need, with functional and semantic constraints;
- separate claims for API behavior, parser correctness, memory-safety property, maintenance, and licence;
- proof, tests, fuzzing, and provenance as distinct evidence types;
- consumer decision scoped to its platform, threat model, configuration, and requirements.

**Must not infer:**
- that one proof proves the whole library correct;
- that passing tests establish all possible behaviors;
- that provenance proves the code is secure;
- that a consumer's acceptance applies to all consumers.

### TC-02 — Regulatory conformity of an organizational process

**Situation:** An organization wants to use a shared document-retention and access-management procedure. The relevant legal obligations depend on jurisdiction, data category, retention purpose, and organizational role.

**Must represent:**
- a procedure/method asset and its implementation in a specific organization;
- the legal requirements and their applicable versions;
- a conformity assessment with clause-level coverage, evidence, findings, exceptions, assessor, decision authority, and validity;
- context and applicability, including jurisdiction and data categories;
- operational evidence separately from legal conformity.

**Must not infer:**
- that a procedure is compliant merely because its text mentions a regulation;
- that a process compliant in one jurisdiction is compliant everywhere;
- that conformity establishes that the procedure is efficient, user-friendly, or a good practice;
- that an algorithm's correctness is a substitute for organizational conformity.

### TC-03 — A professional good practice supported by mixed evidence

**Situation:** Several organizations recommend a structured retrospective method. It has case studies, practitioner experience, expert endorsement, and some comparative studies, but no universal evidence that it is optimal in every organization.

**Must represent:**
- a method and its variants, intended purpose, target settings, and implementation conditions;
- recommendation claims, supporting and contradicting evidence, and appraisal criteria;
- evidence quality, study limitations, conflicts, and transferability;
- contextual strength of recommendation and known situations where it may be unsuitable;
- consumer decision and rationale.

**Must not infer:**
- binary compliance/non-compliance from a recommendation;
- that popularity or expert endorsement proves effectiveness;
- that absence of a randomized trial means the practice has no value;
- that evidence from one organization automatically transfers to another.

### TC-04 — Mutualised specialist team and shared service

**Situation:** Four small organizations jointly finance a specialist security team. One member employs the team and operates the ticketing platform. The others have service entitlements, escalation rules, and agreed contribution formulas.

**Must represent:**
- human resources, expertise, operational function, service, workflow, and software as distinct but related assets;
- pooling, shared-service provision, joint governance, and provider–consumer roles;
- contributions, cost-allocation rules, capacity allocation, service levels, accountability, and exit conditions;
- performance, continuity, satisfaction, and security claims as separate claims;
- governance asymmetry where one member controls employment and platform operations.

**Must not infer:**
- that equal financial contributions imply equal benefits or equal control;
- that a shared service removes each organization's legal responsibilities;
- that SLA compliance establishes overall security or user satisfaction;
- that the arrangement is collaborative merely because it is called a partnership.

### TC-05 — Shared compute infrastructure

**Situation:** A research consortium pools compute capacity. Participants receive quotas, priority classes, and isolation guarantees. Peak demand can cause contention.

**Must represent:**
- digital infrastructure and compute capability;
- pooling, access policy, allocation, quotas, priority, and operational governance;
- capacity, availability, isolation, resilience, energy, cost, and security claims;
- load tests, incident history, monitoring, and independent assessments;
- resource rivalry, congestion, and cost/benefit distribution.

**Must not infer:**
- that a technically shared platform is a collectively governed common;
- that more utilization necessarily means better environmental performance;
- that a benchmark under one workload guarantees capacity for another;
- that the provider's assurance is sufficient for every participant's threat model.

### TC-06 — Time bank and reciprocal skills exchange

**Situation:** Members of a local network contribute tutoring, translation, repairs, transport, or digital assistance. They receive time credits that can be redeemed from other members; exchanges need not be bilateral or immediate.

**Must represent:**
- people, skills, service offers, contributions, claims, and redemptions;
- a multilateral reciprocal exchange arrangement;
- the accounting unit, valuation rule, credit balance, transferability, expiry, negative balances, and dispute process;
- participant consent, safeguarding, availability, and quality expectations;
- social outcomes and participant experience as evidence, not proof of universal effectiveness.

**Must not infer:**
- that one hour of every skill has identical economic or social value;
- that a time credit is legal tender or equivalent to money;
- that reciprocal exchange necessarily balances for each pair of members;
- that metadata alone transfers tacit competence or guarantees service quality.

### TC-07 — Adapted methodology with inherited evidence

**Situation:** Organization B adopts a method developed and evaluated by Organization A. B changes the training format and schedule but retains the method's core decision steps. B then publishes its adapted version for other organizations.

**Must represent:**
- source method, source version, local adaptation, and published derivative as distinct assets/versions;
- adaptation activity, agent, rationale, changed elements, retained core, and context;
- source evidence and the exact claims it supports;
- claim-by-claim transfer status: preserved, conditionally preserved, requires revalidation, invalidated, or unknown;
- new local evaluation and derivative provenance.

**Must not infer:**
- that all source evidence transfers unchanged;
- that any modification invalidates every prior claim;
- that fidelity means literal replication of every delivery detail;
- that the adapted method inherits the source publisher's endorsement as a universal guarantee.

### TC-08 — Composite operational capability

**Situation:** A group of organizations shares an incident-response capability composed of a published method, pooled on-call staff, an escalation workflow, a licensed detection library, and a hosted platform.

**Must represent:**
- each constituent asset and the composite capability/arrangement;
- multiple sharing modes, rights, governance roles, and operational dependencies;
- component claims and evidence, plus new end-to-end claims;
- integration and composition risks, including data flows, handoffs, accountability, and single-provider dependency;
- different consumer decisions based on criticality and threat model.

**Must not infer:**
- that assurance of each component proves the end-to-end service;
- that the composite has one meaningful universal assurance level;
- that shared ownership or access exists merely because components are used together;
- that a component's licence permits every intended use of the composite.

## 3. Cross-case acceptance criteria

A future machine-readable model should pass these conceptual tests:

1. It can describe assets independently of offers and sharing arrangements.
2. It can represent one arrangement containing multiple asset types and sharing modes.
3. It distinguishes access rights, ownership/control, contribution, allocation, operation, and governance.
4. It represents multiple claims of different types about the same asset.
5. It distinguishes normative requirements, conformity, mathematical correctness, software behavior, empirical effectiveness, methodological quality, and recommendations.
6. It attaches assessments to explicit claims, criteria, contexts, and subjects.
7. It records evidence provenance, coverage, assumptions, uncertainty, limitations, and validity.
8. It preserves conflicting assessments and consumer-specific decisions.
9. It supports adaptations and compositions without automatic inheritance of assurance.
10. It exposes scarcity, rivalry, congestion, cost allocation, externalities, and distribution of benefits and risks.
11. It distinguishes unknown, not assessed, inconclusive, contradicted, contested, expired, and revoked.
12. It can represent tacit knowledge and human expertise without claiming they are fully reducible to documents or metadata.

## 4. Deliberate negative tests

The model should reject or flag these invalid shortcuts:

- assigning one global proof or trust score to a composite asset;
- marking an organization compliant solely because it uses a tool whose algorithm is formally verified;
- describing a recommended practice as a binding normative requirement without an applicable authority;
- treating a successful pilot as universal evidence of effectiveness;
- assuming public availability grants reuse rights;
- treating a shared service as a common-pool resource without examining rivalry and excludability;
- assuming that a derivative inherits every upstream assessment;
- treating the absence of evidence as a positive finding;
- treating a publisher's self-assessment as independent certification;
- interpreting a time credit as money without an explicit legal and accounting basis.

## 5. What these cases do not establish

These are model-design probes, not empirical evaluations of the example arrangements. They do not establish the legality of any specific exchange scheme, the effectiveness of any named method, or the security of any software component. Domain-specific legal and professional review remains necessary where applicable.

## 6. Next formalization step

Once the vocabulary and test cases have been reviewed, derive:
- a minimal machine-readable core model;
- specialized profiles for software, methods/practices, shared services, infrastructure, and reciprocal exchanges;
- positive and negative validation fixtures for structural constraints;
- mappings to external vocabularies, with documented semantic gaps.

Do not generate a universal schema by flattening these cases into one generic object with dozens of optional fields. Use shared identity, provenance, claim, assessment, context, and decision primitives, then typed profiles for domain-specific semantics.
