# MACLE — Infrastructures et moteurs de traitements computationnels

**Statut :** étude exploratoire comparative ; aucune technologie n'est adoptée par ce document.  
**Date de consultation :** 4 décembre 2026.  
**Périmètre :** bibliothèques et infrastructures existantes, leurs domaines de calcul, leurs contrats d'exécution et leurs possibilités d'interopérabilité.

## 1. Objet de l'étude

MACLE cherche à rendre découvrables et composables des capacités informatiques hétérogènes. Une telle capacité peut effectuer un calcul déterministe, transformer des données, interroger une base, recalculer un tableur, appliquer des règles, déduire des faits, estimer une distribution probabiliste, exécuter un modèle d'apprentissage, produire une réponse par LLM, résoudre un problème d'optimisation, simuler un système, vérifier une preuve ou orchestrer une intervention humaine.

Ces opérations ne relèvent pas d'un unique paradigme. Elles ne partagent pas nécessairement les mêmes notions de vérité, de résultat, d'erreur, de déterminisme, de coût ou de preuve.

La question n'est donc pas « quel moteur universel choisir ? », mais :

> Quelles infrastructures spécialisées existent, quelles opérations couvrent-elles réellement, quelles garanties et limites exposent-elles, et quels contrats communs permettraient de les découvrir, de les assembler et de les exécuter sans effacer leurs différences ?

Cette étude complète :
- [Ontologie des opérations computationnelles, composition logicielle et capitalisation des pratiques](../research/computational-ontology-and-composable-practices-2026-12-03.fr.md) ;
- [Composition sémantique de capacités computationnelles](../research/semantic-composition-of-computational-capabilities-2026-12-03.fr.md) ;
- [Adjacent tools and components](ADJACENT-TOOLS.md) ;
- [Percolation, discovery, and need–offer matching](PERCOLATION-AND-NEED-OFFER-MATCHING.md).

## 2. Diagnostic de la couverture actuelle de MACLE

### 2.1 Ce qui existe effectivement dans le dépôt

L'inspection de `main` montre une implémentation initiale volontairement étroite :

| Capacité | Implémentation observée | Statut réel |
|---|---|---|
| Capture média locale | Extension Chrome et prototype Android MediaProjection | Partielle ; Android est écran seulement, matrice réelle de compatibilité non validée |
| Acquisition de métadonnées Google Meet | Connecteur Python et API Meet REST | Implémentée sur le périmètre documenté |
| Normalisation | Adaptateur Python qui transforme les ressources Google en observations MACLE | Implémentée ; normalisation spécifique au connecteur |
| Transcription ASR | Adaptateur local `faster-whisper` | Implémenté en option ; transcription automatique, pas vérité de référence |
| Extraction d'images vidéo | Échantillonnage local via PyAV | Implémenté en option ; échantillonnage clairsemé |
| Rapport | Génération d'un rapport HTML local | Implémentée sur les observations existantes |
| Persistance | Stockage local et journal JSONL append-only dans le cœur Rust | Implémentation initiale |
| Contrats et validation | JSON Schema, types Rust, validation des manifestes et observations | Implémentés sur le contrat de capture |
| Intégrité | SHA-256 et empreintes d'artefacts | Implémentés |
| Temporalité | Horodatages d'observation/récupération et séquences par source | Partielle ; pas de moteur général de calcul temporel |
| Calcul tabulaire / tableur | Aucun moteur identifié | Absent |
| SQL / bases relationnelles / analytique | Aucun moteur intégré | Absent |
| Graphes / RDF / requêtes sémantiques | Aucun moteur intégré | Absent |
| Déduction logique / règles / Datalog | Aucun moteur intégré | Absent |
| Inférence statistique / probabiliste | Aucun moteur intégré ; ASR n'est pas une inférence probabiliste générale | Absent |
| Inférence ML générique / exécution de modèles | ASR seulement | Très partielle |
| Inférence LLM / agents | Aucune intégration de modèle dans le cœur ; explicitement laissée au système consommateur | Absente du runtime actuel |
| Optimisation / contraintes / planification | Aucun solveur | Absent |
| Algèbre symbolique | Aucun moteur | Absent |
| Simulation / calcul scientifique | Aucun moteur | Absent |
| Preuve formelle / vérification de preuves | Aucun assistant ou noyau de preuve intégré | Absent |
| Orchestration de workflows génériques | Scripts et séquences propres aux cas d'usage, pas de moteur générique | Absent |
| Streaming de données générique | Capture média, mais pas de runtime de flux de calcul général | Absent |
| Gestion de politiques / autorisations | Garde-fous propres au périmètre capture ; pas de moteur de politique générique | Partielle |

### 2.2 Une distinction importante : couverture conceptuelle contre couverture opérationnelle

Le dossier computationnel existant possède déjà une cartographie assez large des familles d'opérations : calcul et transformation, sélection et recherche, déduction et contraintes, statistique et apprentissage, optimisation et décision, génération et interaction, dynamique et temps, stockage et cycle de vie, composition et méta-opérations.

Cette couverture est **taxonomique et exploratoire**, pas opérationnelle. Elle ne signifie ni que MACLE sait exécuter ces opérations, ni qu'il possède déjà les contrats suffisants pour décrire leurs différences, ni que les bibliothèques correspondantes sont intégrées.

L'écart principal n'est donc pas seulement le nombre de moteurs manquants. Il manque surtout un modèle de capacité d'exécution permettant de décrire :
- le type d'opération et sa sémantique ;
- ses entrées, sorties et artefacts ;
- ses effets et accès externes ;
- son modèle d'exécution ;
- ses résultats et leur statut épistémique ;
- ses conditions de composition ;
- ses ressources et contraintes ;
- ses garanties, limites et preuves.

## 3. Effect : une infrastructure de programmation et d'exécution, pas un moteur universel

### 3.1 Ce qu'Effect apporte réellement

[Effect](https://effect.website/) est une bibliothèque TypeScript destinée à construire des applications robustes et composables. Son type central `Effect<A, E, R>` représente un programme comme une valeur décrivant :
- le type du résultat en cas de succès ;
- les erreurs typées possibles ;
- les services/dépendances requis pour exécuter le programme.

L'écosystème couvre notamment :
- composition de programmes et gestion des erreurs ;
- retries, scheduling, timeouts et interruption ;
- concurrence structurée, fibres, queues, sémaphores ;
- acquisition/libération de ressources ;
- services et couches de dépendances ;
- validation, décodage, encodage et transformations de schémas ;
- streams avec backpressure ;
- cache, batching, état et observabilité (logs, métriques, traces) ;
- HTTP, SQL, RPC, CLI ;
- interfaces pour modèles de langage, embeddings, outils et protocoles MCP ;
- workflows, clustering et journaux d'événements dans la branche v4.

La documentation consultée expose la version 4.2.0 de l'API au 4 décembre 2026. Plusieurs modules v4 — notamment certains modules d'AI, Workflow, Cluster et EventLog — sont explicitement signalés comme instables. Il faut donc distinguer la richesse fonctionnelle de la maturité/stabilité de chaque module et de chaque version. Les indications de stabilité doivent être vérifiées package par package au moment d'une éventuelle adoption.

### 3.2 Ce qu'Effect ne fournit pas

Effect ne remplace pas :
- un moteur SQL ou un moteur analytique ;
- un calculateur de formules de tableur ;
- un moteur de déduction Datalog/OWL ;
- un solveur SMT ou un assistant de preuve ;
- un moteur probabiliste bayésien ;
- un moteur de calcul scientifique ou d'optimisation ;
- un serveur d'inférence LLM spécialisé.

Effect peut orchestrer un appel à ces moteurs, typer ses dépendances et ses erreurs, gérer leur concurrence, leurs ressources et leur observabilité. Il ne définit pas la sémantique mathématique de leurs résultats.

### 3.3 Intérêt pour MACLE

Effect est particulièrement pertinent comme candidat pour la couche d'application TypeScript, les connecteurs, les appels à des moteurs externes, les flux et les intégrations IA. Son approche des schémas est aussi intéressante : un schéma est une valeur immuable pouvant être interprétée pour décoder, encoder, valider ou générer des données.

Son intégration au cœur actuel ne serait toutefois pas directe : MACLE possède un cœur Rust partagé avec hôtes WebAssembly et Android/JNI, tandis qu'Effect est TypeScript. On pourrait l'utiliser dans un hôte TypeScript (extension, serveur local, outil) et communiquer avec le cœur Rust via des contrats explicites, mais il ne faut pas faire d'Effect la sémantique normative du modèle MACLE ni imposer TypeScript à tous les moteurs.

**Conclusion sur Effect : candidat sérieux pour l'orchestration et l'ergonomie de programmation, pas pour le noyau sémantique ni pour unifier tous les paradigmes de calcul.**

## 4. Cartographie des infrastructures existantes

Les outils ci-dessous sont des implémentations réelles et documentées, non des choix MACLE. Les licences, capacités exactes, versions, limites, modes de déploiement et interfaces doivent être vérifiés avant toute sélection.

### 4.1 Bases de données, requêtes et calcul analytique

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [DuckDB](https://duckdb.org/) | SQL analytique embarqué, fichiers et formats analytiques | Très pertinent pour analyses locales, requêtes sur Parquet/CSV/JSON, traitement embarqué et WASM | Ce n'est pas un orchestrateur général ni un moteur de preuve |
| [Apache DataFusion](https://datafusion.apache.org/) | Moteur SQL/DataFrame extensible en Rust sur Arrow | Très intéressant pour MACLE : Rust, plans de requêtes, extensions, exécution vectorisée/parallèle/streaming, sources personnalisées | Couvre principalement le calcul relationnel/analytique ; pas la logique générale ou la preuve |
| [Polars](https://pola.rs/) | DataFrames, expressions et exécution paresseuse | Transformations tabulaires efficaces, plans optimisés, streaming, Python/Rust | Sémantique tabulaire, pas tableur interactif complet ni base transactionnelle |
| [Ibis](https://ibis-project.org/) | API commune de manipulation de données compilée vers plusieurs backends | Intéressant comme abstraction multi-moteur pour ne pas dépendre d'un seul backend SQL/DataFrame | Couverture et sémantique dépendent des backends ; abstraction à ne pas confondre avec un format universel de plan |
| [Apache Arrow](https://arrow.apache.org/) | Format mémoire colonnaire et échange inter-langages | Socle d'interopérabilité entre moteurs analytiques, Rust/Python/Java et processus | Représentation/transport de données, pas langage de calcul ou moteur à lui seul |
| [Substrait](https://substrait.io/) | Représentation interopérable de plans de calcul relationnel | Piste pour échanger des plans de requêtes entre producteurs et moteurs différents | Centré sur l'algèbre relationnelle ; ne prétend pas représenter tous les calculs |

**Observation :** Apache DataFusion mérite une étude approfondie en raison de son alignement avec le cœur Rust de MACLE. Arrow et Substrait pourraient constituer des éléments d'interopérabilité, à condition de limiter leurs rôles au domaine tabulaire/relationnel.

### 4.2 Tableurs et calcul de feuilles

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [HyperFormula](https://hyperformula.handsontable.com/) | Parseur et moteur de calcul de formules de tableur, graphe de dépendances, fonctions Excel/Sheets, fonctions personnalisées | Excellent candidat pour intégrer des calculs de tableur sans réimplémenter les sémantiques de cellules et recalculs | Licence commerciale ; compatibilité Excel/Sheets à vérifier formule par formule ; ce n'est pas une interface de tableur complète |
| [LibreOffice Calc](https://www.libreoffice.org/discover/calc/) | Application tableur complète et moteur de calcul | Référence d'interopérabilité de documents et de fonctions ; utile pour conversion et exécution de classeurs existants | Intégration headless/automation et fidélité des fonctions avancées à qualifier |
| [Gnumeric](https://www.gnumeric.org/) | Application et moteur de tableur | Autre implémentation à comparer pour calcul et import/export | Couverture et maintenance à auditer selon le besoin |

Le tableur mérite une catégorie à part entière. Une feuille de calcul n'est pas simplement un tableau de données : elle contient des cellules adressables, des expressions, des dépendances, des références relatives/absolues, des plages, des fonctions volatiles, des erreurs, parfois des cycles et des règles de recalcul. Un moteur tabulaire SQL ne remplace pas automatiquement ces sémantiques.

HyperFormula décrit explicitement un graphe de dépendances pour recalculer les cellules dans le bon ordre et propose plusieurs centaines de fonctions intégrées et des fonctions personnalisées. C'est une brique particulièrement intéressante pour des applications métier générées par MACLE, mais sa licence commerciale doit être prise en compte.

### 4.3 Règles, logique, déduction et raisonnement sur graphes

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [Apache Jena](https://jena.apache.org/) | RDF, SPARQL, RDFS/OWL et moteurs de règles | Intégration RDF et inférences configurables ; raisonneurs enfichables ; règles avant/arrière/hybrides | Support OWL partiel selon les reasoners ; ne pas prétendre à une complétude OWL générale |
| [Soufflé](https://souffle-lang.github.io/) | Datalog compilé, analyses relationnelles/logiques à grande échelle | Très pertinent pour déduction sur relations, dépendances, graphes, provenance calculatoire et analyses statiques | Domaine Datalog/Horn, pas assistant de preuve général ni moteur probabiliste |
| [Open Policy Agent](https://www.openpolicyagent.org/) | Évaluation de politiques déclaratives via Rego | Séparer décision de politique et application ; entrée JSON, sorties structurées, tests et APIs | Moteur de décision/politique, pas solveur général ni preuve mathématique |
| [RDFox](https://www.oxfordsemantic.tech/product) | Base RDF et raisonnement Datalog/OWL, traitement de graphes | À examiner pour le raisonnement incrémental et les grands graphes sémantiques | Produit avec conditions/licence à étudier ; vérifier profils et garanties exacts |
| [GraphDB](https://graphdb.ontotext.com/) | Base RDF, SPARQL et raisonnement sémantique | Plateforme intégrée pour graphes et inférences d'ontologies | Dépendance à un produit et à ses règles/profils ; ne pas assimiler à un moteur logique universel |

Jena est intéressant pour son architecture d'extension : les applications peuvent interroger un modèle d'inférence et récupérer séparément données brutes et déductions. La documentation précise aussi les limites de ses profils OWL et les compromis de performance. C'est un bon exemple de pourquoi le contrat d'un moteur doit exposer son fragment logique, sa complétude, sa stratégie d'inférence et ses possibilités de traçage.

Soufflé est une autre famille, plus proche du calcul Datalog compilé. Il transforme des spécifications déclaratives en programmes parallèles et cible notamment l'analyse statique et les relations complexes.

### 4.4 Contraintes, satisfaisabilité et optimisation

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [Z3](https://github.com/Z3Prover/z3) | Solveur SMT : arithmétique, bit-vectors, tableaux, logique, contraintes | Vérification de satisfaisabilité, recherche de modèles, contraintes symboliques, vérification de propriétés | Un résultat SAT/UNSAT dépend de la logique et des options ; UNSAT n'est pas automatiquement un certificat indépendant exploitable |
| [Google OR-Tools](https://developers.google.com/optimization) | Programmation linéaire/mixte, CP-SAT, routage, contraintes | Affectation, ordonnancement, planification, allocation de ressources | Les statuts FEASIBLE/OPTIMAL/INFEASIBLE/UNKNOWN ont des significations distinctes ; CP-SAT impose des contraintes entières |
| [OptaPlanner / Timefold](https://timefold.ai/) | Planification et optimisation de contraintes | Affectation, emplois du temps, planification de ressources métier | À comparer avec OR-Tools selon langage, licence, qualité de solution et explicabilité |

Cette famille est essentielle pour éviter que les LLM soient utilisés comme solveurs approximatifs lorsque le problème se prête à une formulation explicite de contraintes. Le LLM peut aider à traduire un besoin en variables et contraintes candidates ; le solveur effectue la recherche selon une sémantique précise.

### 4.5 Calcul probabiliste, statistique et inférence bayésienne

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [PyMC](https://www.pymc.io/) | Programmation probabiliste bayésienne en Python, MCMC, HMC/NUTS, VI selon les cas | Modèles probabilistes exprimés en code, estimation postérieure, diagnostics | Nécessite des compétences statistiques ; résultats sensibles au modèle, aux priors et aux diagnostics |
| [Stan](https://mc-stan.org/) | Langage de modèles probabilistes et inférence bayésienne | Écosystème mûr pour estimation, prédiction et analyse postérieure | Modèles et algorithmes spécifiques ; l'inférence statistique ne produit pas une preuve logique |
| [Pyro](https://pyro.ai/) | Programmation probabiliste construite sur PyTorch | Modèles probabilistes flexibles et intégration apprentissage profond | Complexité, choix d'algorithmes et dépendances à qualifier |
| [NumPyro](https://num.pyro.ai/) | Programmation probabiliste basée sur JAX | Calcul vectorisé/accéléré pour modèles probabilistes | Domaine statistique spécialisé |

Il faut distinguer :
- la **probabilité d'un événement** dans un modèle ;
- la **distribution postérieure** des paramètres ;
- une **estimation ponctuelle** ;
- un **intervalle crédible** ;
- un **score de modèle** ;
- une **confiance déclarée par un LLM**.

Ces objets ne sont pas interchangeables. Le descripteur MACLE devra préciser le modèle, les données, les hypothèses, les priors, les algorithmes, les diagnostics, les graines et les versions lorsque cela est pertinent.

### 4.6 Calcul symbolique et calcul numérique

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [SymPy](https://www.sympy.org/) | Algèbre symbolique, simplification, dérivation, intégration, équations | Calcul exact/symbolique et manipulation d'expressions | Ne remplace pas un solveur numérique spécialisé ni un assistant de preuve |
| [NumPy](https://numpy.org/) / [SciPy](https://scipy.org/) | Calcul numérique, algèbre linéaire, optimisation, statistiques, intégration | Socle scientifique Python très large | Plusieurs résultats sont numériques/approximatifs ; erreurs numériques et conditionnement à décrire |
| [JAX](https://docs.jax.dev/) | Transformation de programmes numériques, autodiff, compilation et accélération | Différentiation automatique, vectorisation, compilation accélérée | Pas un moteur sémantique universel ; effets et contrôle du programme soumis à contraintes |

La distinction symbolique/numérique doit être conservée : `x = sqrt(2)` en forme symbolique n'est pas la même chose qu'une approximation flottante de cette valeur.

### 4.7 Preuve formelle, vérification et analyse de programmes

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [Lean](https://lean-lang.org/) et [Mathlib](https://leanprover-community.github.io/) | Assistant de preuve et bibliothèque de mathématiques formalisées | Vérification de termes de preuve par noyau, formalisation de propriétés et mathématiques | Coût de formalisation ; une preuve porte sur les hypothèses et définitions encodées |
| [Rocq](https://rocq-prover.org/) | Assistant de preuve fondé sur calcul des constructions inductives | Vérification de preuves et développement de programmes certifiés | Écosystème et langages différents ; effort de preuve |
| [Isabelle](https://isabelle.in.tum.de/) | Assistant de preuve générique | Démonstrations formelles, vérification de systèmes et de programmes | Même nécessité de formaliser le modèle et les hypothèses |
| [Z3](https://github.com/Z3Prover/z3) | SMT et raisonnement automatique | Automatisation utile dans la vérification et la génération de contre-exemples | Ne pas assimiler un solveur SMT à un noyau de preuve interactif |

La couche MACLE doit séparer au minimum :
- exécution d'un test ;
- calcul d'un résultat ;
- déduction dans un système logique ;
- décision SAT/UNSAT d'un solveur ;
- production d'un certificat ;
- vérification indépendante d'un certificat ;
- preuve formelle vérifiée par un noyau.

Un moteur peut fournir un résultat sans fournir de preuve vérifiable. Un solveur peut être fiable dans un cadre donné sans que l'ensemble de la chaîne soit formellement vérifié.

### 4.8 Exécution de modèles ML et LLM

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [ONNX Runtime](https://onnxruntime.ai/) | Exécution portable de modèles ML ONNX sur différents matériels | Couche d'exécution multi-framework et multi-plateforme | Dépend de la conversion et des opérateurs pris en charge |
| [vLLM](https://docs.vllm.ai/) | Serving et exécution à haut débit de modèles génératifs | Déploiement de modèles open-weight, batching, parallélisme, quantification | Infrastructure serveur/GPU, pas raisonnement logique ou orchestration métier |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | Inférence locale de modèles de langage quantifiés | Exécution locale, CPU/GPU, embarquée | Modèles/architectures et performances variables |
| [Hugging Face Transformers](https://huggingface.co/docs/transformers/) | Chargement et exécution d'un vaste catalogue de modèles | Large écosystème de modèles et tâches | Dépendances lourdes, compatibilité/versionnement, exécution pas toujours optimisée |
| [Effect AI modules](https://effect.website/docs/v4/api/effect/ai/LanguageModel) | Interface applicative TypeScript vers fournisseurs de modèles et outils | Abstraction d'appel, streaming, structured output et composition avec Effect | Ce n'est pas le moteur d'inférence des modèles eux-mêmes |
| [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) | Orchestration d'agents et workflows LLM à états | Graphes de contrôle explicites, persistance, human-in-the-loop, exécution durable | Orchestration agentique, pas sémantique générale de tous les traitements |

Le terme « inférence » doit être typé : exécution d'un modèle ML, génération par LLM, inférence logique et inférence statistique sont des opérations distinctes.

Un appel LLM devrait notamment exposer modèle et version, fournisseur/runtime, prompt ou template, paramètres de génération, outils disponibles, données de contexte, streaming, tokens/coût, résultat brut, sorties structurées, erreurs, traces, et niveau de reproductibilité. Même avec température nulle, il ne faut pas promettre un déterminisme universel sans garanties du moteur, du matériel et de la chaîne.

### 4.9 Orchestration, pipelines, événements et exécution durable

| Implémentation | Domaine couvert | Apport potentiel | Limites / vigilance |
|---|---|---|---|
| [Effect](https://effect.website/) | Composition applicative TypeScript, effets, concurrence, erreurs, ressources, streams | Runtime de composants et services dans l'écosystème TypeScript | Pas un moteur universel de calcul |
| [Temporal](https://temporal.io/) | Exécution durable de workflows et activités, reprise après panne | Opérations longues, retries, signaux, tâches humaines, historique d'exécution | Service/runtime distribué ; le déterminisme du code workflow et l'idempotence des activités sont à respecter |
| [Apache Airflow](https://airflow.apache.org/) | Orchestration de pipelines batch et planifiés | ETL, ML, jobs périodiques et dépendances | Moins adapté aux interactions synchrones/ultra-réactives et aux fonctions très courtes |
| [Dagster](https://dagster.io/) | Orchestration orientée actifs de données, lineage, observabilité et tests | Gestion des tables, datasets, modèles et matérialisations | Plus orienté data platform que composition computationnelle universelle |
| [Apache Beam](https://beam.apache.org/) | Modèle unifié de pipelines batch et streaming, runners multiples | Transformations distribuées, fenêtres, collections bornées/non bornées | Centré sur data-parallel processing |
| [Apache Flink](https://flink.apache.org/) | Traitement de flux stateful, event time, fenêtres, checkpoints | Calcul continu et événementiel avec état | Infrastructure distribuée plus lourde |
| [Apache Kafka Streams](https://kafka.apache.org/documentation/streams/) | Traitement de flux et topologies stateful | Applications événementielles intégrées à Kafka | Dépendance à Kafka et sémantique stream spécifique |
| [Apache NiFi](https://nifi.apache.org/) | Flow-based programming, routage, transformation, provenance des flux | Intégration visuelle de systèmes et médiation de données | Moins approprié comme représentation sémantique universelle de calcul |

La différence entre un moteur d'orchestration et un moteur de traitement doit être explicite. Temporal peut relancer une activité qui appelle un solveur, une base ou un LLM ; il ne définit pas ce que signifie la solution du solveur ou la réponse du LLM. Beam/Flink exécutent des transformations sur des flux ; ils ne sont pas des assistants de preuve.

## 5. Les couches d'interopérabilité à ne pas confondre

Il n'existe pas un seul standard de description qui puisse raisonnablement représenter tous les calculs et leurs sémantiques. Il faut distinguer plusieurs niveaux :

| Niveau | Question | Standards / pistes |
|---|---|---|
| Représentation des données | Comment échanger les valeurs et structures ? | JSON, JSON Schema, Apache Arrow, Parquet, Avro, Protocol Buffers |
| Contrats d'API | Comment appeler un service ? | OpenAPI, AsyncAPI, gRPC/Protocol Buffers, MCP pour les outils d'agent |
| Plans de requêtes | Comment représenter un calcul relationnel portable ? | Substrait |
| Ontologies et graphes | Comment décrire les concepts et relations ? | RDF, RDFS, OWL, SKOS, SPARQL |
| Règles et politiques | Comment exprimer et évaluer des règles ? | Datalog, Rego/OPA, règles RDF/OWL |
| Workflows | Comment décrire l'ordre, les branches, les événements et les reprises ? | DAGs, BPMN, Temporal Workflow, Beam Pipeline, CloudEvents pour les événements |
| Provenance | Comment retracer les sources et transformations ? | W3C PROV-O, OpenLineage, in-toto selon le périmètre |
| Preuves | Comment produire et vérifier une démonstration ? | Termes Lean/Rocq/Isabelle, certificats SMT selon capacités |
| Déploiement/exécution | Où et sous quelles contraintes exécuter ? | OCI containers, WASM/WASI, environnements natifs, GPU runtimes |

Substrait ne doit pas être étendu artificiellement à la preuve ou aux agents. Arrow n'est pas un protocole d'appel. OpenAPI ne donne pas une sémantique mathématique à une opération. MCP décrit des interactions outil/modèle, pas une preuve de correction ni un plan de calcul universel.

Une représentation MACLE pourrait référencer ces formats spécialisés plutôt que les remplacer.

## 6. Modèle de description commun d'une capacité de traitement

Proposition de fiche conceptuelle minimale, à tester avant toute sérialisation canonique.

### 6.1 Identité et rôle
- identifiant de la capacité abstraite ;
- version du contrat ;
- famille et sous-famille d'opération ;
- objectif et description narrative ;
- implémentation(s) concrète(s) et versions ;
- fournisseur, mainteneur, provenance et licence.

### 6.2 Contrat d'entrée/sortie
- nombre et rôles des entrées/sorties ;
- schémas de données, types et unités ;
- cardinalité et dimensions ;
- contraintes de domaine ;
- sémantique des valeurs manquantes ;
- représentation des erreurs et résultats partiels ;
- artefacts produits et formats.

### 6.3 Sémantique de calcul
- déterministe / non déterministe / stochastique / génératif ;
- pur / avec état / avec effets externes ;
- exact / numérique approximatif / estimation / heuristique ;
- batch / streaming / interactif / réactif / durable ;
- monotone / non monotone lorsque pertinent ;
- modèle logique/statistique/physique employé ;
- conditions de reproductibilité.

### 6.4 Effets et dépendances
- lecture/écriture de données ;
- réseau, fichiers, base, périphériques ;
- appels à des services externes ;
- interaction humaine ;
- identité et permissions nécessaires ;
- dépendances logicielles et modèles ;
- transactions, compensation et idempotence ;
- ressources consommées : CPU, GPU, mémoire, stockage, tokens, énergie, quotas.

### 6.5 Résultat et statut épistémique
Ne pas utiliser un champ générique `confidence` pour tous les moteurs. Décrire le type de résultat :
- valeur calculée exacte ;
- valeur numérique approximative avec tolérance ;
- estimation et distribution ;
- prédiction et calibration ;
- échantillon ou simulation ;
- assertion générée par modèle ;
- fait déduit et règles utilisées ;
- décision de politique et politique évaluée ;
- modèle SAT/UNSAT et certificat éventuel ;
- preuve formelle et noyau vérificateur ;
- observation empirique ou jugement humain.

### 6.6 Composition
- ports compatibles ;
- conversions/adaptateurs nécessaires ;
- préconditions et postconditions ;
- effets et ressources ;
- protocoles d'interaction ;
- dépendances temporelles ;
- garanties conservées, affaiblies ou invalidées ;
- possibilités de parallélisme, fusion, branchement, boucle, compensation ;
- granularité et limites de composition.

### 6.7 Assurance et traçabilité
- tests, benchmarks, preuves, validations et attestations ;
- portée exacte de chaque résultat ;
- versions de l'implémentation, du modèle et des données ;
- environnement et matériel ;
- hypothèses et limites connues ;
- provenance de chaque sortie ;
- mécanisme de vérification indépendante lorsque disponible.

Cette fiche ne doit pas imposer à chaque composant tous les champs. Les propriétés non applicables doivent être distinguées des propriétés inconnues ou non renseignées.

## 7. Le résultat d'un traitement n'est pas toujours une simple valeur

Il faut distinguer au moins cinq couches dans le cycle d'exécution :

1. **Invocation** : demande d'exécution avec entrées, paramètres et contexte.
2. **Execution** : activité réelle, environnement, ressources, événements et effets.
3. **Outcome** : résultat de calcul, erreur, suspension, annulation, résultat partiel ou absence de résultat.
4. **Artifact** : fichier, dataset, table, modèle, preuve, rapport, graphe ou autre artefact persistant.
5. **Claim/Evidence** : ce que le résultat permet d'affirmer, pour quelle portée et avec quelles limites.

Un résultat `UNSAT`, un posterior bayésien, un tableau recalculé, une réponse LLM et un théorème prouvé sont des objets de nature différente. Les ramener à une chaîne ou à un JSON sans type épistémique détruirait une information essentielle.

## 8. Composition hétérogène : exemple

Besoin : analyser des données d'activité, identifier des anomalies, expliquer les causes probables, vérifier des contraintes et produire une décision argumentée.

Une composition candidate pourrait être :

1. **DuckDB/DataFusion** : requêter les données sources et construire un dataset analytique.
2. **Polars** : nettoyage, normalisation et transformations tabulaires.
3. **PyMC/Stan** : estimer un modèle statistique et produire des distributions/diagnostics.
4. **Soufflé/Jena** : appliquer des règles métier et dériver des faits logiques.
5. **Z3/OR-Tools** : vérifier satisfaisabilité et rechercher une allocation/solution sous contraintes.
6. **LLM** : proposer des explications en langage naturel, avec références vers les résultats structurés.
7. **Lean/Rocq** (si une propriété formelle précise est exigée) : vérifier une proposition formalisée, non l'ensemble de la décision empirique.
8. **Temporal/Effect** : orchestrer l'exécution, les reprises, les appels externes et les validations humaines.

Le graphe doit rendre visibles les conversions entre ces domaines. Par exemple, un LLM peut proposer des règles ou une formalisation ; ces propositions ne deviennent pas des règles exécutables ou des hypothèses prouvées avant validation. Une probabilité élevée ne devient pas une déduction. Une solution faisable n'est pas nécessairement optimale. Une preuve d'une propriété formelle n'établit pas l'adéquation métier de la spécification.

## 9. Pistes prioritaires pour MACLE

### Piste A — Formaliser les contrats avant de sélectionner un runtime
Définir une représentation indépendante des moteurs pour décrire opérations, ports, effets, temporalités, ressources, résultats et statuts épistémiques. Tester sur au moins dix familles de moteurs. Ne pas adopter immédiatement un format unique de plan d'exécution.

### Piste B — Explorer Arrow + DataFusion + Substrait
Cette combinaison est la piste d'intégration la plus cohérente avec le cœur Rust actuel pour le traitement relationnel et tabulaire. Elle mérite un spike autonome : lire CSV/Parquet, exécuter un plan, exposer les entrées/sorties, tracer la provenance et vérifier la compatibilité des types. Ce n'est pas une recommandation pour les autres familles.

### Piste C — Traiter le tableur comme un domaine autonome
Comparer HyperFormula, LibreOffice Calc et Gnumeric sur un corpus de classeurs de test : fonctions, plages, erreurs, références, feuilles multiples, fonctions personnalisées, cycles, compatibilité d'import/export, calcul headless, licence et intégration. HyperFormula est le premier candidat à étudier, pas encore à adopter.

### Piste D — Ajouter des moteurs de raisonnement spécialisés, pas un « moteur d'IA » unique
Comparer Soufflé, Jena, OPA, Z3 et un assistant de preuve. Leurs fonctions sont distinctes : Datalog, RDF/OWL, politiques, contraintes SMT, preuve formelle. Le descripteur doit déclarer les fragments et garanties réels.

### Piste E — Distinguer runtime applicatif et orchestration durable
Effect peut être essayé dans un hôte TypeScript. Temporal est un candidat pour des processus longs, interruptibles, reprenables et avec validation humaine. Dagster/Airflow/Beam/Flink répondent à des besoins différents de pipelines et flux de données. Éviter d'installer un orchestrateur distribué dans le cœur local sans besoin démontré.

### Piste F — Séparer le serving LLM de l'orchestration LLM
Effect AI, LangGraph et MCP peuvent aider à construire l'application ou les interactions. vLLM, llama.cpp, ONNX Runtime ou Transformers exécutent des modèles. Les deux couches ont des contrats et des besoins matériels distincts.

### Piste G — Construire un banc d'essai de composition
Utiliser un cas métier simple mais hétérogène pour faire coopérer un tableur, une requête SQL, un moteur de règles, un solveur de contraintes et un LLM. Vérifier la traçabilité, les conversions, les résultats partiels, les erreurs, les ressources et les garanties. L'objectif initial est de valider le modèle de contrat, pas la performance maximale.

## 10. Tests discriminants à construire

1. Une conversion JSON → table Arrow conserve types, unités et valeurs manquantes.
2. Un plan relationnel Substrait est accepté par deux moteurs compatibles ou son incompatibilité est explicitée.
3. Un moteur de tableur recalcule une dépendance transitive et propage une erreur de cellule selon sa sémantique.
4. Une règle Datalog dérive un fait avec trace des prémisses.
5. Une inférence RDF distingue triples explicites et triples déduits.
6. Une politique OPA retourne une décision structurée et la version de politique utilisée.
7. Un solveur distingue SAT, UNSAT, UNKNOWN, FEASIBLE et OPTIMAL selon son domaine.
8. Une estimation probabiliste expose distribution, hypothèses et diagnostics, et non seulement un score.
9. Un LLM produit une sortie structurée avec modèle, prompt, paramètres et provenance ; une réponse inventée ne devient pas un fait vérifié.
10. Un calcul symbolique conserve une expression exacte distincte de son approximation numérique.
11. Une preuve formelle est vérifiée par le noyau désigné ; le certificat et ses hypothèses sont conservés.
12. Un workflow reprend après interruption sans rejouer abusivement une activité externe non idempotente.
13. Un traitement streaming distingue event time, processing time et ingestion time.
14. Une composition de plusieurs moteurs expose les conversions et les pertes d'information.
15. Un moteur inconnu ou indisponible ne provoque pas de substitution silencieuse par une famille de calcul différente.

## 11. Risques et décisions à éviter

- Ne pas faire d'Effect le modèle sémantique universel : c'est un runtime/bibliothèque d'application TypeScript.
- Ne pas confondre orchestration, exécution, calcul et raisonnement.
- Ne pas réduire tous les résultats à `value + confidence`.
- Ne pas traiter les probabilités comme des preuves, ni les sorties LLM comme des déductions.
- Ne pas assimiler `UNSAT` à une preuve portable si aucun certificat vérifiable n'est fourni.
- Ne pas supposer qu'un même plan relationnel représente un workflow humain, un raisonnement probabiliste ou une preuve.
- Ne pas imposer une pile distribuée à une application locale/offline-first.
- Ne pas ignorer les licences (notamment HyperFormula), les contraintes matérielles et les coûts d'exploitation.
- Ne pas confondre support d'un format, compatibilité de l'API et équivalence sémantique.
- Ne pas faire dépendre la description canonique d'un langage de programmation ou d'un framework.

## 12. Références techniques consultées

### Effect
- [Effect — documentation v4](https://effect.website/docs/v4/getting-started)
- [Effect — onboarding](https://effect.website/docs/v4/onboarding)
- [Effect Schema](https://effect.website/docs/v4/schema/introduction)
- [Effect Schema transformations](https://effect.website/docs/v4/schema/transformations)
- [Effect SQL Statement](https://effect.website/docs/v4/api/effect/sql/Statement)
- [Effect AI LanguageModel API](https://effect.website/docs/v4/api/effect/ai/LanguageModel)
- [Effect Workflow API](https://effect.website/docs/v4/api/effect/workflow/Workflow)
- [Effect EventLog API](https://effect.website/docs/v4/api/effect/eventlog/EventLog)
- [Effect GitHub repository](https://github.com/Effect-TS/effect)

### Données, plans et pipelines
- [Apache DataFusion — introduction](https://datafusion.apache.org/user-guide/introduction.html)
- [Apache DataFusion — FAQ: Arrow, DataFusion, Ballista](https://datafusion.apache.org/user-guide/faq.html)
- [Apache Arrow — columnar format](https://arrow.apache.org/docs/format/Columnar.html)
- [Substrait specification](https://substrait.io/spec/specification/)
- [DuckDB documentation](https://duckdb.org/docs/)
- [Polars lazy API](https://docs.pola.rs/user-guide/concepts/lazy-api/)
- [Ibis project](https://ibis-project.org/)
- [Apache Beam programming guide](https://beam.apache.org/documentation/programming-guide/)
- [Apache Flink stateful stream processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/)
- [Apache NiFi user guide](https://nifi.apache.org/nifi-docs/user-guide.html)

### Tableurs
- [HyperFormula documentation](https://handsontable.com/docs/hyperformula/)
- [HyperFormula dependency graph](https://github.com/handsontable/hyperformula/blob/master/docs/guide/dependency-graph.md)
- [LibreOffice Calc](https://www.libreoffice.org/discover/calc/)
- [Gnumeric](https://www.gnumeric.org/)

### Logique, règles et politiques
- [Apache Jena inference support](https://jena.apache.org/documentation/inference/)
- [Soufflé documentation](https://souffle-lang.github.io/)
- [Soufflé Datalog](https://souffle-lang.github.io/docs/datalog/)
- [Open Policy Agent documentation](https://www.openpolicyagent.org/docs)
- [Open Policy Agent policy language](https://www.openpolicyagent.org/docs/policy-language)

### Solveurs et optimisation
- [Z3 API documentation](https://z3prover.github.io/api/html/)
- [Z3 GitHub repository](https://github.com/Z3Prover/z3)
- [Google OR-Tools CP-SAT](https://developers.google.com/optimization/cp/cp_solver)

### Probabiliste et calcul scientifique
- [PyMC overview](https://www.pymc.io/projects/docs/en/latest/learn/core_notebooks/pymc_overview.html)
- [Stan documentation](https://mc-stan.org/docs/)
- [Pyro](https://pyro.ai/)
- [NumPyro](https://num.pyro.ai/)
- [SymPy documentation](https://docs.sympy.org/)
- [NumPy](https://numpy.org/)
- [SciPy](https://scipy.org/)
- [JAX](https://docs.jax.dev/)

### ML, LLM et agents
- [ONNX Runtime](https://onnxruntime.ai/docs/)
- [vLLM documentation](https://docs.vllm.ai/en/stable/)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Hugging Face Transformers](https://huggingface.co/docs/transformers/)
- [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview)

### Preuve formelle
- [Lean documentation](https://lean-lang.org/learn/)
- [Lean language reference](https://lean-lang.org/doc/reference/latest/)
- [Mathlib documentation](https://leanprover-community.github.io/documentation.html)
- [Rocq documentation](https://rocq-prover.org/docs)
- [Isabelle](https://isabelle.in.tum.de/)

### Orchestration
- [Temporal durable execution](https://docs.temporal.io/durable-execution)
- [Temporal workflows](https://docs.temporal.io/workflows)
- [Dagster documentation](https://dagster.io/docs)
- [Apache Airflow documentation](https://airflow.apache.org/docs/apache-airflow/stable/)

## 13. Conclusion provisoire

MACLE possède déjà une taxonomie conceptuelle assez large des opérations computationnelles, mais son implémentation exécute aujourd'hui un sous-ensemble limité : capture, normalisation, ASR local, extraction d'images, stockage, validation de contrats, intégrité et rapports. Les autres familles restent des pistes de composition, pas des capacités disponibles.

Effect est un candidat utile pour une couche d'application TypeScript et l'orchestration locale de services, mais ne couvre pas les moteurs de calcul spécialisés. Pour la suite, les pistes les plus cohérentes avec les actifs existants sont :
1. Arrow + DataFusion + Substrait pour le calcul relationnel/tabulaire en Rust ;
2. un moteur de tableur dédié, avec HyperFormula comme premier candidat à comparer ;
3. des moteurs spécialisés et interopérables pour Datalog/RDF, politiques, SMT, probabilités, calcul symbolique, ML/LLM et preuve ;
4. un contrat MACLE indépendant des moteurs qui conserve leurs différences sémantiques ;
5. une orchestration choisie selon le cycle de vie réel (Effect pour une application TypeScript, Temporal pour des workflows durables, Beam/Flink pour des pipelines distribués).

La bonne abstraction n'est pas « tout est une fonction qui retourne un JSON ». C'est une capacité computationnelle explicitant son contrat, ses effets, son modèle d'exécution, son résultat et les garanties qu'on peut réellement en tirer.
