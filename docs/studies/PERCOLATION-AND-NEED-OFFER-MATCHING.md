# Percolation, discovery, and matching between needs and offers

**Status:** research dossier; conceptual proposals, not adopted architecture or implemented functionality.

## 1. Purpose

MACLE should increase the probability that a real need encounters a relevant existing offer: a software component, data set, method, professional practice, workflow, service, infrastructure, pool of resources, organization, or person with a capability. This is broader than keyword search and broader than a software package registry.

The central problem is one of **discoverability under semantic, informational, organizational, and contextual distance**. A need and an offer may be compatible even when their authors use different words, conceptual schemes, levels of abstraction, or professional languages. Conversely, similar words may conceal incompatible capabilities, rights, constraints, or contexts.

This dossier connects four bodies of work that should remain distinct:

1. **Percolation and diffusion in networks:** how information, awareness, practices, or innovations can spread through connected populations, sometimes with threshold effects.
2. **Economic search and matching:** why compatible parties fail to meet, how search frictions and information asymmetries shape matches, and how intermediaries and matching mechanisms can help.
3. **Sociology of networks and knowledge brokering:** how weak ties, brokers, boundary spanners, communities of practice, and boundary objects connect otherwise separated domains.
4. **Knowledge organization and semantic matching:** how formal ontologies, taxonomies, vocabularies, tags, folksonomies, textual retrieval, and learned representations can make heterogeneous descriptions interoperable.

These are complementary lenses, not synonyms. In particular, a network percolation model does not itself solve the semantic compatibility problem, and a semantic similarity score does not establish that an exchange is feasible or desirable.

## 2. What “percolation” contributes—and what it does not

In its original mathematical sense, percolation studies whether a connected path exists through a medium whose sites or links are available according to some process. In network applications, it can model the emergence or spread of connectivity, adoption, information, or a state change. A threshold can separate a regime in which diffusion remains local from one in which it reaches a large connected component.

Social and economic applications are especially relevant to MACLE:

- **Social percolation and innovation diffusion:** adoption or awareness spreads through social relations when individual conditions (for example, reservation prices or willingness to adopt) permit transmission. Zeppini and Frenken model consumer demand and diffusion through social networks and show that network topology and clustering affect whether and how widely an innovation spreads.
- **Network topology and diffusion efficiency:** connectivity, path length, clustering, degree distribution, and the distribution of preferences can affect diffusion. Dense local clusters may accelerate circulation inside a group while producing redundant information and leaving other groups unreached.
- **Knowledge diffusion:** the transfer of knowledge through networks depends not only on connectivity but also on the nature of exchange, the scarcity of knowledge, and whether actors give or require reciprocity. Cowan and Jonard model how network structure and exchange behavior shape diffusion.
- **Permeable boundaries:** knowledge does not flow freely between every organizational or professional group. Boundaries can protect specialized practices and identities while also impeding learning; their permeability can be selective and negotiated.

For MACLE, this suggests a useful question: **what makes an offer or need reachable from the other side of a network of people, organizations, repositories, vocabularies, and intermediaries?**

However, avoid importing the physical metaphor too literally. MACLE is not necessarily a lattice with binary occupied/unoccupied sites, and a match is not simply a fluid passing through pores. A match requires at least:
- a discoverable offer and/or an expressible need;
- a plausible semantic or functional relation;
- compatible constraints and context;
- a feasible access or exchange arrangement;
- willingness and authority to proceed.

Percolation is therefore most useful for studying the **reachability and propagation of awareness or opportunity**, while matching theory and semantic retrieval address the **qualification of a particular relation**.

### 2.1 Distinguish several diffusion processes

A future model should not collapse all propagation into one edge or one probability:

| Process | What propagates | Example | MACLE relevance |
|---|---|---|---|
| Awareness diffusion | Knowledge that an offer or need exists | An organization learns that a specialist team is available | Discovery reach |
| Semantic diffusion | Terms, mappings, interpretations | A local tag becomes associated with a domain concept | Vocabulary alignment |
| Knowledge diffusion | Explanations, know-how, experience | A practitioner transfers a method to another team | Capability transfer |
| Adoption diffusion | A decision or practice | Several organizations adopt a shared procedure | Uptake, not mere visibility |
| Resource flow | A resource or service | Compute capacity is allocated to a project | Actual provision |
| Relationship formation | A durable connection or agreement | Two organizations establish a mutualisation arrangement | Match realization |

Each process has different prerequisites, barriers, evidence, and ethical implications. A person seeing an offer is not evidence that they understood it; understanding is not acceptance; acceptance is not execution; execution is not successful outcome.

### 2.2 Network structure: reach versus redundancy

Research on social-network structure shows why the architecture should not optimize a single network statistic.

- **Short paths** can accelerate access to distant groups.
- **Weak ties** may bridge otherwise disconnected circles and expose actors to non-redundant information, but their value depends on whether actors can and do use those ties.
- **Strong ties and cohesive groups** can support trust, interpretation, transfer of tacit knowledge, and coordinated action.
- **Structural holes** can create brokerage opportunities and access to novel ideas, but bridging a gap is not the same as integrating or implementing what crosses it.
- **High clustering** can create trust and reinforcement locally while also causing redundant circulation and poor global reach.

A promising pattern is therefore not “maximize connectivity” indiscriminately, but combine:
1. locally cohesive communities where rich interpretation and trust can develop;
2. cross-community bridges that expose non-redundant needs and offers;
3. accountable brokers or boundary-spanning roles that translate, qualify, and negotiate;
4. open discovery paths that do not depend entirely on existing social proximity.

This must not become a popularity-based system. New, peripheral, minority-language, or weakly connected contributors must not be made invisible merely because their offers have fewer prior interactions.

## 3. Economic search and matching: why compatible parties do not meet

Search-and-matching economics studies markets in which finding a counterpart is costly, delayed, uncertain, or constrained by incomplete information. Real markets are not frictionless: buyers and sellers can coexist while failing to meet, and matches may be delayed or systematically poor.

Relevant frictions for MACLE include:

- **Discovery costs:** an actor does not know where to search or which catalogue contains the relevant offer.
- **Description costs:** an offer is described in provider-specific language; a need is expressed in a different vocabulary.
- **Information asymmetry:** the provider knows more about the real capabilities, limitations, or availability than the requester.
- **Quality uncertainty:** a description may be incomplete, outdated, promotional, or unverified.
- **Contextual mismatch:** an offer works in one jurisdiction, environment, scale, organization, or risk context but not another.
- **Access and transaction costs:** licensing, procurement, onboarding, integration, coordination, travel, security review, or contractual negotiation.
- **Timing and capacity frictions:** a capability exists but is not available at the time or scale required.
- **Coordination costs:** a match requires several contributors, complementary resources, or a shared governance arrangement.

The search-and-matching literature is useful because it makes the meeting process itself an object of analysis. It asks how candidates are generated, how agents direct their search, how preferences and constraints affect selection, and how the rules of the market or intermediary affect the outcome.

### 3.1 Implications for MACLE

MACLE should not assume that one side always submits a complete query and the other side has a ready-made catalogue entry. Discovery can begin from either side:

- **Need-led:** a requester describes a problem, outcome, constraint, or missing capability; the system searches for offers.
- **Offer-led:** a provider describes an asset or capability; the system identifies potential uses, unmet needs, or adjacent communities.
- **Broker-led:** an intermediary recognizes a possible connection between two descriptions that neither party would have found directly.
- **Collective-led:** several actors reveal complementary needs and resources that can form a shared service or pooled arrangement.
- **Exploratory:** the system proposes adjacent possibilities, analogies, or combinations while clearly marking them as hypotheses.

The result should not be a binary “match/no match”. It should distinguish:
- exact or near-exact fit;
- fit by specialization or subsumption;
- partial fit requiring adaptation;
- composable fit requiring additional components;
- analogous candidate worth human exploration;
- infeasible candidate with a clear blocking reason;
- unknown because the descriptions or evidence are insufficient.

A candidate can be semantically relevant but operationally infeasible. A candidate can be technically feasible but legally inaccessible. A candidate can be available but not acceptable to a particular consumer.

### 3.2 Matching is not necessarily one-to-one

MACLE must support:
- one need served by one offer;
- one need requiring several complementary offers;
- one offer serving several needs;
- several organizations pooling resources to satisfy one need;
- one shared capability allocated across multiple consumers;
- reciprocal or multilateral exchange;
- a service chain in which one provider depends on another;
- a capability assembled dynamically from human and technical elements.

Consequently, a future matching model may need hyperedges, bundles, allocation constraints, or workflow composition—not only pairs of nodes. The economic literature on matching with frictions can inform this, but MACLE should not assume a market with prices or transferable utility in every case. Some arrangements involve public-interest obligations, reciprocity, professional duty, commons governance, or non-monetary exchange.

## 4. Sociology: brokerage, weak ties, boundary objects, and tacit knowledge

### 4.1 Weak ties and structural holes

Granovetter's weak-tie thesis directs attention to relationships that connect people across otherwise separated circles. Burt's work on structural holes develops the role of brokerage between disconnected groups: brokers can encounter alternatives and information unavailable inside a closed cluster.

For MACLE, these ideas support:
- cross-domain discovery rather than only within-domain search;
- surfacing offers from organizations outside a requester's established network;
- identifying people or organizations that can translate between domains;
- monitoring concentration of discovery through a small number of gatekeepers;
- avoiding a ranking system that rewards only already popular offers.

But the weak-tie thesis has qualifications: ties are not automatically bridges, and a bridge is not automatically an effective knowledge channel. Kim and Fernandez review these limits and emphasize agency and how ties are used. MACLE should measure useful introductions and successful transfers, not merely graph centrality.

### 4.2 Knowledge brokers and boundary spanners

Knowledge brokers, boundary spanners, and boundary organizations help connect groups that have different vocabularies, incentives, standards, and practices. They may:
- search across domains;
- identify a potentially relevant external capability;
- translate a need into language understood by a provider;
- explain a provider's offer in terms meaningful to a requester;
- negotiate the conditions of transfer;
- preserve differences rather than falsely claiming equivalence;
- coordinate a trial, adaptation, or joint work.

This role is important because some needs are not well specified at the outset. A generative model may help formulate candidate interpretations, but it should not be treated as a substitute for accountable human brokerage where stakes, tacit knowledge, or negotiation require it.

### 4.3 Boundary objects

Star and Griesemer's boundary-object concept is relevant: an artefact can be sufficiently stable to be recognized across communities while remaining adaptable to local interpretations and uses.

For MACLE, a structured offer/need description can act as a boundary object:
- a shared minimal core makes comparison possible;
- domain-specific extensions preserve local detail;
- mappings explain how local concepts relate to shared concepts;
- unresolved differences remain visible;
- each community can keep its own vocabulary and practices.

This argues against imposing one universal ontology as the only accepted language. Interoperability can be achieved through explicit mappings and translation layers while preserving the original description.

### 4.4 Tacit knowledge and situated practice

Not every capability can be adequately represented by a document or a tag. A professional method may depend on embodied skill, judgment, trust, organizational memory, or experience with exceptional cases. A service description should therefore indicate whether the offer is:
- fully self-service and machine-consumable;
- documented but requiring onboarding;
- delivered by a person or team;
- transferable only through apprenticeship or joint practice;
- dependent on a relationship or local institutional context.

A catalogue should be able to say “this cannot be transferred by download alone”. This is a feature, not a defect.

## 5. Ontologies and folksonomies: formal structure without vocabulary tyranny

### 5.1 Complementary strengths

Ontologies and controlled vocabularies provide explicit concepts and relations, support validation and reasoning, and help align independently authored descriptions. Their limitations include the cost of engineering, domain specificity, slow evolution, and the risk of imposing a classification that contributors do not naturally use.

Folksonomies arise from user-generated tags. They are adaptive, low-friction, community-grounded, and often reveal emerging language before a formal vocabulary exists. Their weaknesses include ambiguity, synonymy, spelling variation, polysemy, inconsistent granularity, and weak explicit relations.

The literature on linking folksonomies and ontologies documents several bridging strategies:
- mapping tags to existing ontology concepts;
- suggesting ontology concepts while retaining user tags;
- discovering synonymy and semantic relatedness among tags;
- clustering tags and resources;
- deriving candidate taxonomies or domain ontologies from recurring tagging patterns;
- allowing explicit user assertions to confirm or reject machine-suggested mappings.

MACLE should preserve both the original folksonomic expression and any inferred or curated semantic alignment. A tag must not silently become an authoritative ontology concept.

### 5.2 A layered descriptive model

A candidate model should allow multiple, linked representations for the same asset or need:

1. **Natural-language narrative:** what the provider says it does, or what the requester is trying to achieve.
2. **Free tags / folksonomy:** terms chosen by contributors, users, communities, or domain specialists.
3. **Controlled vocabulary references:** concepts from SKOS vocabularies, taxonomies, thesauri, or domain catalogues.
4. **Ontology-level assertions:** typed relations such as capability, input, output, dependency, specialization, precondition, constraint, and context.
5. **Structured operational fields:** interface, format, capacity, availability, geographic scope, license, price or exchange terms, service levels, dependencies, and contact route.
6. **Evidence and provenance:** who asserted each statement, on what basis, for which version, and when.
7. **Learned representations:** embeddings or model-generated candidate concepts, explicitly marked as machine-derived and revisable.

The layers should not overwrite one another. A free tag can coexist with several possible ontology mappings. A narrative can remain the authoritative provider statement while the system adds a normalized interpretation.

### 5.3 Provenance and confidence for semantic mappings

Every mapping or inferred relation should carry at least:
- source expression and language;
- target concept or candidate concepts;
- relation type (exact equivalence, close match, broader, narrower, related, analogy, uncertain);
- provenance (provider, consumer, curator, imported vocabulary, model suggestion);
- method and model/version when machine-generated;
- confidence or uncertainty representation;
- supporting context or examples;
- review state and date;
- dissenting or alternative mappings.

Do not equate embedding similarity with semantic equivalence. Similarity is a retrieval signal; equivalence is a much stronger claim. A model should be allowed to propose “possibly related to” without upgrading that to “same as”.

## 6. A hybrid discovery and matchmaking pipeline

The following is a candidate process, not a selected implementation architecture.

### Stage A — Capture the need or offer without forcing premature formalization

Accept free text, documents, forms, existing metadata, tags, conversation, or imported service descriptions. Preserve the source. Ask clarifying questions only when a missing distinction blocks meaningful matching.

For a need, distinguish:
- desired outcome;
- task or capability sought;
- inputs and expected outputs;
- mandatory constraints;
- preferences and trade-offs;
- context and intended users;
- timing, scale, capacity, and location;
- risk and assurance expectations;
- budget, reciprocal contribution, or other exchange conditions;
- what can be adapted or substituted.

For an offer, distinguish:
- purpose and demonstrated capabilities;
- inputs, outputs, interfaces, and dependencies;
- limitations and failure modes;
- operating context and prerequisites;
- capacity, availability, and lifecycle status;
- rights, access, licensing, and exchange conditions;
- provider commitments and support;
- evidence, provenance, and known gaps;
- degree of human involvement and transferability.

### Stage B — Enrich without erasing the original

Use NLP and generative AI to propose:
- candidate tags and synonyms;
- language detection and translation;
- possible domain concepts;
- entities, capabilities, inputs, outputs, constraints, and contexts;
- likely relations to known taxonomies or ontologies;
- missing information and ambiguity questions;
- adjacent terms used by other communities.

All generated enrichments remain attributed suggestions until accepted or otherwise validated under an explicit policy. The original source and contributor wording remain retrievable.

### Stage C — Generate a broad candidate set

Use several retrieval channels in parallel:
- exact and fuzzy lexical search;
- multilingual synonym and terminology expansion;
- controlled vocabulary and ontology traversal;
- graph traversal across capabilities, dependencies, contexts, and organizations;
- semantic vector retrieval;
- tag co-occurrence and community folksonomy;
- known service/component registries and external catalogues;
- referrals and broker-mediated introductions;
- prior successful or unsuccessful matches, with safeguards against popularity bias.

This stage should optimize recall: retrieve plausible candidates without pretending they are already qualified.

### Stage D — Qualify semantic and functional compatibility

Compare candidate offers and needs across independent dimensions:

| Dimension | Questions |
|---|---|
| Outcome | Does the offer contribute to the requested result? |
| Function/capability | Can it perform the required operation? |
| Inputs/outputs | Are required inputs available and outputs usable? |
| Interface/protocol | Can the parties connect or exchange information? |
| Constraints | Are mandatory constraints satisfied? |
| Context | Does the offer work in the relevant environment and jurisdiction? |
| Capacity/time | Is it available at the required scale and time? |
| Rights/access | Can the requester lawfully and practically use it? |
| Assurance | Does the evidence support the claims relevant to this consumer? |
| Adaptability | What changes, integration, or additional skills are needed? |
| Exchange/governance | Are the terms and decision rights acceptable? |
| Lifecycle | Is it maintained, supported, and viable for the required period? |

Hard constraints should be treated as gates, not hidden inside a weighted average. Soft preferences can support ranking or Pareto comparison. Unknown values must remain unknown; they must not be silently treated as satisfied.

### Stage E — Explain, compare, and negotiate

Each candidate should show:
- why it was retrieved;
- which need elements it appears to satisfy;
- which requirements are not met or not known;
- which mappings were inferred;
- what evidence supports relevant claims;
- required adaptation, composition, or human work;
- access, cost, timing, and governance constraints;
- alternative candidates and trade-offs.

The system should make it easy to ask the provider a targeted question or invite a broker to review a cross-domain match.

### Stage F — Record the outcome and learn carefully

Record whether the candidate was:
- ignored or not relevant;
- relevant but infeasible;
- rejected for a stated reason;
- accepted for evaluation;
- piloted;
- adapted or composed;
- adopted and used;
- discontinued;
- reused successfully in a new context.

Record reasons and context, not only clicks or acceptance. A failed match can reveal missing constraints, vocabulary gaps, or misleading descriptions. A successful match does not prove universal suitability.

Feedback should update candidate mappings and retrieval models only under transparent rules. Contributors should be able to challenge inferred tags or mappings and correct their own offers.

## 7. Ranking without collapsing unlike criteria

A single similarity score is attractive for a user interface but dangerous as the underlying model. It can hide hard failures, trade-offs, uncertainty, and different consumer priorities.

A safer approach is staged:

1. **Eligibility filtering:** remove candidates that violate explicit mandatory constraints or access rules.
2. **Compatibility classification:** exact, specialization, partial, composable, analogous, or unknown.
3. **Evidence and context review:** show what is supported, what is asserted, and what remains uncertain.
4. **Multi-criteria comparison:** show dimensions separately; optionally provide user-configurable weights for preferences.
5. **Pareto or shortlist presentation:** retain candidates that are not dominated across the chosen dimensions rather than forcing one universal winner.
6. **Consumer decision:** the requester chooses whether to proceed, ask questions, pilot, adapt, or reject.

If a convenience score is shown, expose its components, assumptions, and uncertainty. Never label it as trust, assurance, correctness, or quality.

## 8. Description patterns for effective offers and services

A description should be useful both to people and to machines. It should not be a marketing paragraph alone, nor a rigid form that only specialists can complete.

### 8.1 Capability-oriented description

Describe what can be done, under which conditions, with which inputs and outputs. Prefer observable verbs and outcomes over broad labels such as “AI solution”, “consulting”, “data platform”, or “innovation service”.

A useful capability statement has the form:

> Given [inputs and context], this offer can [action/capability] to produce [observable output or outcome], subject to [preconditions, limits, and constraints].

This is a prompt for description, not a mandatory sentence template.

### 8.2 Separate capability from implementation

An offer may be:
- a capability (what can be done);
- an asset that realizes it (software, dataset, method, equipment);
- a service through which it is delivered;
- a provider that operates or maintains it;
- an arrangement that grants access or allocates resources.

These must be linked, not conflated. The same capability may have several implementations and providers; the same software asset may support several capabilities.

### 8.3 Describe non-functionals and limits explicitly

Include performance, scale, availability, accessibility, portability, energy/resource consumption, security, privacy, regulatory context, maintenance, support, dependencies, and failure modes when relevant. “Not supported” and “not known” are valuable metadata.

### 8.4 Provide multiple entry points

Different users search differently. A single offer should be discoverable by:
- its name and common aliases;
- the problem it addresses;
- the outcomes it enables;
- the capabilities it provides;
- its inputs and outputs;
- the professions or domains that use it;
- its interfaces and dependencies;
- examples and use cases;
- tags supplied by its communities;
- adjacent capabilities and possible compositions.

## 9. Generative AI: translator, elicitor, and broker assistant

Generative AI can lower the cost of describing and discovering offers and needs, especially where users do not know the right technical vocabulary.

Potential roles:
- turn an unstructured problem statement into a draft need profile;
- interview a provider to elicit missing capability details;
- propose several interpretations rather than prematurely choosing one;
- translate between professional, technical, organizational, and local vocabularies;
- suggest synonyms, tags, ontology mappings, and adjacent concepts;
- explain why an offer may satisfy part of a need;
- identify missing constraints or contradictions;
- propose compositions of several assets or services;
- suggest a human expert or community that may bridge the gap;
- summarize why prior matches succeeded or failed.

Safeguards:
- preserve source text and attribution;
- label generated assertions and mappings;
- distinguish inference from verified fact;
- cite evidence and exact description versions;
- avoid inventing availability, performance, certification, or rights;
- ask for human confirmation before publishing material changes;
- expose alternative interpretations and uncertainty;
- avoid training or ranking feedback loops that entrench popularity and dominant vocabularies;
- protect sensitive needs, unpublished offers, and organizational relationship data.

The model should not autonomously publish a capability claim or commit an organization to a service arrangement unless an authorized actor explicitly approves it.

## 10. Measuring whether percolation and matching improve

Do not optimize only clicks, views, number of tags, or number of connections. These are activity indicators, not proof of useful matching.

Candidate measures include:

### Discovery reach
- proportion of relevant offers found outside the requester's existing network;
- number and diversity of domains, languages, and organizations reached;
- time and effort to discover a viable candidate;
- share of offers with no views or no qualified discovery;
- proportion of discovery mediated by a small number of gatekeepers.

### Match quality
- precision among shortlisted candidates;
- recall of relevant offers in curated test cases;
- rate of false positives and false negatives;
- proportion of mandatory constraints correctly identified;
- number of candidates requiring adaptation or composition;
- time from need expression to qualified introduction.

### Realized outcomes
- rate of introductions that lead to evaluation, pilot, adoption, or exchange;
- time and cost saved compared with rebuilding or searching independently;
- successful transfer across organizational or domain boundaries;
- reuse durability, maintenance, and continued fit;
- user-reported relevance and reasons for rejection.

### Equity and ecosystem health
- exposure of new and peripheral providers;
- diversity of vocabulary and language coverage;
- concentration of referrals and brokerage power;
- visibility of small organizations and less formal offers;
- distribution of benefits and burdens;
- ability to challenge and correct descriptions.

### Sustainability
- avoided duplication and lifecycle impacts;
- additional integration, adaptation, operation, and maintenance costs;
- resource use of the discovery and AI infrastructure itself;
- whether the reused solution actually displaces a more resource-intensive alternative.

Evaluate with representative benchmark cases, including intentionally difficult and negative examples. Measure both false positives and false negatives; a system that returns many candidates but misses the right one is not successful.

## 11. Proposed conceptual entities and relations

These are candidate additions to the sharing conceptual model, not yet a formal schema.

### Entities
- **NeedProfile:** an expression of a desired outcome, problem, or missing capability.
- **OfferProfile:** a description of an asset, capability, service, or resource made discoverable.
- **Capability:** an action or result that an actor or asset can realize under stated conditions.
- **SearchEpisode:** a bounded discovery activity with a requester, context, query, and outcome.
- **CandidateMatch:** a proposed relation between a need and an offer, with compatibility classification and explanation.
- **SemanticMapping:** a sourced relation between two terms, tags, concepts, or schemas.
- **TagAssertion:** a tag applied to a resource by an identified actor or process.
- **BrokerageEvent:** an introduction, translation, referral, or negotiation across a boundary.
- **MatchEvaluation:** an assessment of candidate compatibility against a specific need and context.
- **MatchOutcome:** what happened after a candidate was considered.
- **DiscoveryFeedback:** a correction, relevance judgment, or outcome signal.
- **VocabularyCommunity:** a community whose language and tagging practices provide context for interpretation.

### Relations
- NeedProfile **seeks** Capability.
- OfferProfile **provides/realizes** Capability.
- OfferProfile **implementedBy** Asset or **deliveredThrough** Service.
- NeedProfile **constrainedBy** Context, Criterion, or Requirement.
- CandidateMatch **relates** NeedProfile and OfferProfile.
- CandidateMatch **supportedBy** SemanticMapping, EvidenceItem, and Provenance.
- SemanticMapping **maps** source expression to target concept using a typed relation.
- TagAssertion **appliesTag** to a resource and **assertedBy** an actor.
- BrokerageEvent **connects** actors, communities, needs, and offers.
- MatchOutcome **records** a consumer decision and realized result.
- DiscoveryFeedback **qualifies/corrects** a prior mapping or candidate result.

The model should distinguish a relation proposed by an algorithm from one accepted by the provider, consumer, or curator.

## 12. Candidate semantic invariants

1. A NeedProfile and an OfferProfile are not the same kind of entity.
2. A Capability is not identical to the asset or service that realizes it.
3. A candidate match is not an accepted agreement or successful outcome.
4. Semantic similarity does not imply functional compatibility.
5. Functional compatibility does not imply access rights or availability.
6. A hard constraint cannot be compensated by a high soft-preference score.
7. Missing information is not evidence of satisfaction.
8. An ontology mapping must preserve its relation type; “related” is not “equivalent”.
9. Folksonomy tags retain author, context, and time.
10. Machine-generated mappings remain identifiable as such.
11. Provider assertions, independent evidence, and consumer judgments remain distinct.
12. A match is evaluated against a particular need version and context.
13. One-to-many, many-to-one, and bundle matches are permitted.
14. Human brokerage and tacit transfer requirements can be explicit.
15. Discovery exposure is not adoption, and adoption is not proof of effectiveness.
16. Ranking must not silently privilege popularity, centrality, or historical exposure.
17. A successful match in one context does not establish universal suitability.

## 13. Research references and why they matter

### Percolation, innovation diffusion, and network structure
- Zeppini, P. & Frenken, K. (2018), “Networks, Percolation, and Consumer Demand”, *Journal of Artificial Societies and Social Simulation*, 21(3). [Article](https://www.jasss.org/21/3/1.html), DOI: [10.18564/jasss.3658](https://doi.org/10.18564/jasss.3658). Models innovation diffusion in social networks and relates network structure to consumer demand and welfare.
- Zeppini, P., Frenken, K. & Izquierdo, L. R. (2013), “Innovation diffusion in networks: the microeconomics of percolation”. [Working paper](https://purehost.bath.ac.uk/ws/portalfiles/portal/97885368/Frenken_Izquierdo_ZeppiniECIS2013.pdf). Examines network topology, diffusion size, and diffusion time.
- Solomon, S. et al. (2000), “Social Percolation”, *Physica A* 277. Foundational social-percolation model referenced by later work; bibliographic details should be verified before formal adoption.
- Jackson, M. O., Rogers, B. W. & Zenou, Y. (2017), “The Economic Consequences of Social-Network Structure”, *Journal of Economic Literature*, 55(1), 49–95. [AEA article](https://www.aeaweb.org/articles?id=10.1257/jel.20150694). Broad survey of network effects on learning, diffusion, decisions, and behavior.
- Cowan, R. & Jonard, N. (2007), “Structural holes, innovation and the distribution of ideas”, *Journal of Economic Interaction and Coordination*, 2, 93–110. [Open article](https://link.springer.com/article/10.1007/s11403-007-0024-0). Models knowledge diffusion, network structure, scarcity, and reciprocity.
- Kim, M. & Fernandez, R. M. (2023), “What Makes Weak Ties Strong?”, *Annual Review of Sociology*, 49, 177–193. [Article](https://www.annualreviews.org/content/journals/10.1146/annurev-soc-030921-034152). Reviews limits and conditions of the weak-tie thesis.

### Search and matching economics
- Chade, H., Eeckhout, J. & Smith, L. (2017), “Sorting through Search and Matching Models in Economics”, *Journal of Economic Literature*, 55(2), 493–544. [AEA article](https://www.aeaweb.org/articles?id=10.1257/jel.20150777). Survey of matching paradigms, search frictions, and informational frictions.
- Smith, L. (2011), “Frictional Matching Models”, *Annual Review of Economics*, 3, 319–338. [Article](https://doi.org/10.1146/annurev-economics-111809-125046). Reviews how search frictions affect matching and sorting.
- Lauermann, S. & Nöldeke, G. (2025), “Matching with frictions”, *Handbook of the Economics of Matching*, vol. 2, pp. 579–642. [Chapter](https://doi.org/10.1016/bs.hesmat.2025.10.007). Recent review of equilibrium matching under search frictions.
- “Frictions in product markets” (2021), *Handbook of Industrial Organization*, vol. 4. [Chapter](https://doi.org/10.1016/bs.hesind.2021.11.006). Discusses search costs, information asymmetry, intermediaries, and market power.

### Brokerage, boundaries, and knowledge sharing
- “Bridges, brokers and boundary spanners in collaborative networks: a systematic review”. [Open review](https://pmc.ncbi.nlm.nih.gov/articles/PMC3648408/). Reviews brokerage and boundary-spanning mechanisms, including tensions between idea generation and implementation.
- “Selective permeability of boundaries in a knowledge brokering team”. [Open article](https://pmc.ncbi.nlm.nih.gov/articles/PMC6360461/). Discusses dynamic, composite boundaries and knowledge brokering.
- “Communities of practice in life sciences and the need for brokering”. [Open article](https://pmc.ncbi.nlm.nih.gov/articles/PMC4792202/). Explains brokering and boundary objects as mechanisms connecting communities of practice.
- Star, S. L. & Griesemer, J. R. (1989), “Institutional Ecology, ‘Translations’ and Boundary Objects”. Foundational reference; bibliographic record should be added to the central source register before formal adoption.
- Burt, R. S. (2004), “Structural Holes and Good Ideas”, *American Journal of Sociology*, 110(2), 349–399. [JSTOR](https://www.jstor.org/stable/10.1086/421787). Explains brokerage and access to non-redundant ideas.

### Folksonomies, ontologies, and semantic matching
- Limpens, F., Gandon, F. & Buffa, M. (2009), “Linking Folksonomies and Ontologies for Supporting Knowledge Sharing: a State of the Art”. [Report PDF](https://isicil.inria.fr/v2/res/docs/livrables/ISICIL-ANR-EA01-FolksonomiesOntologies-0906.pdf). Surveys approaches to relate social tags to formal semantic structures.
- García-Silva, A., Corcho, O., Alani, H. & Gómez-Pérez, A. (2012), “Review of the state of the art: discovering and associating semantics to tags in folksonomies”, *The Knowledge Engineering Review*, 27(1), 57–85. [DOI](https://doi.org/10.1017/S026988891100018X). Reviews methods for associating explicit semantics with tags.
- Dotsika, F. (2009), “Uniting formal and informal descriptive power: Reconciling ontologies with folksonomies”, *International Journal of Information Management*. [DOI](https://doi.org/10.1016/j.ijinfomgt.2009.02.002). Explores the complementary strengths and quality challenges of ontologies and folksonomies.
- Lezcano, L., García-Barriocanal, E. & Sicilia, M.-A. (2012), “Bridging informal tagging and formal semantics via hybrid navigation”. [DOI](https://doi.org/10.1177/0165551511435882). Describes mapping tags to ontology elements and hybrid navigation.
- Portisch, J., Hladik, M. & Paulheim, H. (2022), “Background knowledge in ontology matching: A survey”. [DOI](https://doi.org/10.3233/SW-223085). Surveys background knowledge for ontology matching under semantic heterogeneity.
- Li, L. & Horrocks, I. (2004), “A Software Framework for Matchmaking Based on Semantic Web Technology”, *International Journal of Electronic Commerce*, 8(4), 39–60. [DOI](https://doi.org/10.1080/10864415.2004.11044307). Early semantic-web service advertisement and discovery using ontology-based matchmaking.
- “A Comprehensive Review on IoT Marketplace Matchmaking: Approaches, Opportunities and Challenges” (2025). [DOI](https://doi.org/10.1145/3715904). Recent review distinguishing syntactic, semantic, context-aware, and hybrid matchmaking.

## 14. Open questions and research tasks

1. Which percolation processes are genuinely useful to model in MACLE: awareness, semantic mapping propagation, knowledge transfer, adoption, or resource flow?
2. Which network data can be collected ethically and with consent, and which should remain private?
3. How can MACLE discover across communities without making social centrality or popularity a proxy for relevance?
4. How should the system represent a match that requires several offers, contributors, or resources?
5. What is the minimum common description core that enables discovery without forcing all domains into one ontology?
6. Which mapping relations and uncertainty semantics are needed for tags, vocabularies, ontologies, and embeddings?
7. How should a broker's contribution, accountability, conflicts of interest, and compensation be represented?
8. How can tacit and situated capabilities be discoverable without pretending they are fully machine-describable?
9. How should feedback distinguish poor retrieval, poor description, unavailable capacity, failed negotiation, and unsuccessful delivery?
10. Which benchmark cases can test cross-language, cross-domain, partial, compositional, and deliberately misleading matches?
11. How can the system support reciprocal exchange, time banks, pooled capacity, and commons-based arrangements without forcing monetary-market assumptions?
12. How can lifecycle and environmental impacts be compared fairly when reuse requires adaptation, integration, or ongoing operation?

## 15. Preliminary direction

The strongest direction is a **federated, layered, human-correctable discovery fabric**:

- retain provider and requester descriptions in their original form;
- use a small shared conceptual core plus domain-specific profiles;
- connect local vocabularies, folksonomies, and ontologies through sourced, typed mappings;
- use lexical, graph, semantic, and social/brokerage signals together for candidate generation;
- qualify candidates against explicit constraints, context, rights, capacity, and claim-specific evidence;
- present explanations and uncertainty rather than an opaque global score;
- allow humans and communities to correct mappings and negotiate ambiguous matches;
- record actual outcomes to improve descriptions and discovery;
- keep percolation/network analysis as a distinct layer concerned with reach, diffusion, and structural gaps.

This direction should be tested against the existing MACLE cases for software components, methods, services, shared teams, infrastructure, reciprocal exchanges, and cross-organizational capability pooling before any technology or canonical schema is selected.
