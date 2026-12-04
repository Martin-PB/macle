# MACLE comme environnement de composition cognitive : architecture et infrastructures

**Type :** dossier de recherche et d'orientation architecturale  
**Date :** 4 décembre 2026  
**Statut :** étude exploratoire — propositions à valider par prototypes et décisions d'architecture  
**Périmètre :** pivot produit décrit dans les issues #40 à #46 ; infrastructures logicielles concrètes, protocoles, moteurs de calcul, composition et propagation des propriétés.

> Ce dossier capture et structure l'analyse produite après relecture du pivot majeur de MACLE. Il corrige le cadrage antérieur centré sur l'ancien prototype de capture de réunions. La capture demeure une capacité possible parmi d'autres, mais elle ne définit plus le produit.

## 1. Synthèse : le nouveau centre de gravité de MACLE

MACLE ne doit pas être compris comme un outil de capture de réunions, un super-agent, un super-workflow ou un moteur universel de calcul. L'ambition qui ressort des issues du pivot est celle d'un **environnement de travail cognitif et de composition** permettant aux personnes et aux collectifs de découvrir, comprendre, assembler, concrétiser, adapter et partager des capacités hétérogènes.

Ces capacités peuvent être logicielles, humaines, organisationnelles ou infrastructurelles. Elles peuvent fournir des interfaces, des données, des traitements, des raisonnements, des décisions, des observations, des ressources ou des compétences.

MACLE doit permettre de partir d'une situation professionnelle, d'un besoin, d'une idée ou d'une pratique, puis de :
- découvrir des capacités existantes, internes ou externes ;
- comprendre leurs fonctions, leurs interfaces, leurs contraintes et leurs garanties ;
- les assembler avec d'autres capacités ;
- produire une interface et un dispositif de travail adaptés ;
- expérimenter, faire évoluer et éventuellement partager le résultat ;
- permettre à d'autres équipes de reprendre la pratique, de la contextualiser et de l'adapter à leurs propres technologies.

La métaphore de la macla — l'association orientée de cristaux distincts — est pertinente : MACLE ne cherche pas à fabriquer un cristal unique qui absorberait tout, mais à rendre possible l'assemblage cohérent de systèmes hétérogènes.

Trois axes structurants émergent du pivot :

| Axe | Objets composables |
|---|---|
| Interface | Documents, tableaux, graphes, cartes mentales, formulaires, tableaux de bord, éditeurs, interactions conversationnelles |
| Inférence et calcul | LLM, transcription, recherche, moteurs sémantiques, règles, solveurs, model checkers, assistants de preuve, logiciels conventionnels |
| Collaboration et contexte | Individus, équipes, organisations, partenaires, espaces privés et collectifs, autorités et droits |

L'issue #42 apporte deux exigences fondamentales : MACLE doit permettre aux organisations d'inventer leurs propres méthodes de travail, et non leur imposer une méthode universelle de collaboration ou de délibération ; les pratiques doivent pouvoir être expliquées, partagées, adaptées et réutilisées entre équipes, même lorsque leurs technologies diffèrent. L'orientation vers les capacités pertinentes doit être hybride, explicable et révisable : une recommandation heuristique n'est ni une règle formelle ni une garantie.

Références de cadrage : [issue #40](https://github.com/Martin-PB/macle/issues/40), [issue #41](https://github.com/Martin-PB/macle/issues/41), [issue #42](https://github.com/Martin-PB/macle/issues/42), [issue #43](https://github.com/Martin-PB/macle/issues/43), [issue #44](https://github.com/Martin-PB/macle/issues/44), [issue #45](https://github.com/Martin-PB/macle/issues/45), [issue #46](https://github.com/Martin-PB/macle/issues/46).

## 2. Effect : infrastructure d'implémentation, pas modèle conceptuel

[Effect](https://effect.website/) est un écosystème TypeScript intéressant pour organiser les services, les dépendances, les erreurs, la concurrence structurée, les ressources, les flux, les schémas, les traitements planifiés et l'observabilité.

Effect 4 et les évolutions de son écosystème renforcent son intérêt comme couche de composition applicative. **Effect UI** mérite une attention particulière : il propose un modèle de composants avec état, messages, mise à jour et commandes/abonnements, rendu au moyen d'hôtes différents. Cela mérite un prototype pour des interfaces MACLE. L'API UI étant encore déclarée instable dans la documentation consultée, elle ne doit pas devenir une dépendance architecturale irréversible avant évaluation.

| Besoin MACLE | Apport possible d'Effect |
|---|---|
| Services et dépendances | Abstraire moteurs, connecteurs et fournisseurs |
| Gestion des erreurs | Modéliser échecs et résultats partiels |
| Concurrence | Faire travailler plusieurs capacités simultanément |
| Flux | Gérer traitements progressifs et événements |
| Schémas | Valider entrées, sorties et échanges structurés |
| Interface | Expérimenter avec Effect UI |
| Observabilité | Tracer opérations et dépendances |
| Workflows | Construire certaines séquences |

Effect ne fournit pas à lui seul une ontologie des capacités, un langage universel de composition, une théorie de compatibilité sémantique, un système général de propagation des propriétés, un modèle de partage de pratiques entre organisations ou une infrastructure complète de découverte des capacités humaines et logicielles.

**Position recommandée :** considérer Effect comme une infrastructure d'implémentation potentielle pour certaines couches, sans confondre sa puissance de bibliothèque avec la résolution du problème architectural de MACLE. Évaluer la maturité des modules et distinguer les générations v3/v4 avant adoption.

## 3. Interfaces génératives et protocoles d'interaction

La Generative UI est une famille essentielle que l'analyse initiale avait insuffisamment identifiée. MACLE doit permettre à un agent de proposer une interface adaptée au travail en cours, tout en laissant à l'application hôte le contrôle du rendu, des composants autorisés, de l'état et des interactions.

### 3.1 A2UI

[A2UI](https://github.com/google/A2UI) est un protocole ouvert de Generative UI. Il permet à un agent de décrire une interface à partir d'un catalogue de composants autorisés, tandis que le client conserve la responsabilité du rendu. Cette séparation est intéressante :
- l'agent décrit ce qu'il souhaite présenter ;
- MACLE connaît les composants autorisés ;
- le client valide la structure ;
- le renderer produit l'interface adaptée à l'environnement.

Cette approche permet d'éviter de laisser un LLM fabriquer librement du code exécutable pour chaque vue.

### 3.2 OpenUI Lang

[OpenUI Lang](https://github.com/thesysdev/openui) propose un langage compact destiné à être généré par des LLM. Il décrit des composants et leurs propriétés, et peut être interprété progressivement par des renderers pour plusieurs frameworks web.

Comparaison à mener avec A2UI : qualité du streaming, robustesse des structures partielles, facilité de génération par les modèles, expressivité des composants, portabilité entre plateformes, conservation de l'état et des interactions. Ne pas choisir entre A2UI et OpenUI sans prototype comparatif.

### 3.3 AG-UI

[AG-UI](https://github.com/ag-ui-protocol/ag-ui) est un protocole événementiel bidirectionnel entre un agent et une application. Il traite notamment les événements de cycle de vie, appels d'outils, mises à jour d'état, messages et activités de sous-agents. Il est complémentaire d'A2UI et ne le remplace pas.

### 3.4 MCP Apps

[MCP Apps](https://apps.extensions.modelcontextprotocol.io/api/index.html) permet à un outil MCP de déclarer une interface interactive affichée dans un environnement hôte, avec communication bidirectionnelle. Cette approche pourrait faciliter l'intégration d'applications spécialisées dans l'espace de travail MACLE.

| Technologie | Fonction principale |
|---|---|
| A2UI | Décrire une interface générée |
| OpenUI Lang | Langage de génération d'interfaces |
| AG-UI | Transporter les événements et synchroniser agent et interface |
| Effect UI | Modèle de composants et de rendu |
| MCP Apps | Intégrer des interfaces interactives fournies par des outils |

**Première recommandation :** étudier A2UI + AG-UI comme combinaison prioritaire pour un prototype GenUI, en conservant OpenUI comme candidat comparatif et MCP Apps pour l'intégration de composants applicatifs spécialisés.

## 4. Moteurs de calcul et capacités spécialisées

MACLE ne doit pas chercher un moteur unique qui ferait tout. Les moteurs existants sont des réalisations concrètes de capacités spécialisées, avec leurs propres sémantiques, contrats, limites et modèles de résultats.

### 4.1 Données, bases de données et calcul analytique

| Projet | Fonction | Intérêt possible |
|---|---|---|
| [DuckDB](https://duckdb.org/) | Base analytique embarquée | Analyse locale de données |
| [Apache DataFusion](https://datafusion.apache.org/) | Moteur SQL/DataFrame en Rust | Intégration dans des traitements Rust |
| [Polars](https://pola.rs/) | Traitement de données tabulaires | Transformation et analyse |
| [Apache Arrow](https://arrow.apache.org/) | Format de données colonnaire | Échange efficace entre moteurs |
| [Substrait](https://substrait.io/) | Représentation portable de plans relationnels | Interopérabilité entre moteurs SQL |

DataFusion est intéressant parce qu'il est écrit en Rust, utilise Apache Arrow et expose des interfaces SQL et DataFrame. Arrow standardise la représentation et le transport des données tabulaires ; Substrait cherche à standardiser la description des opérations relationnelles. Substrait reste spécialisé dans ce domaine : il ne doit pas devenir le langage général de composition de MACLE.

### 4.2 Tableurs et feuilles de calcul

| Projet | Fonction |
|---|---|
| [HyperFormula](https://hyperformula.handsontable.com/) | Moteur de calcul de feuilles de calcul en JavaScript/TypeScript |
| [LibreOffice Calc](https://www.libreoffice.org/discover/calc/) | Tableur complet |
| [Gnumeric](https://gnumeric.org/) | Tableur et moteur de calcul |

HyperFormula est intéressant pour une intégration web : il construit des arbres syntaxiques pour les formules, un graphe de dépendances entre cellules et un mécanisme d'évaluation. Il permet de réutiliser les sémantiques de calcul des tableurs sans construire un tableur complet. À vérifier avant adoption : compatibilité des fonctions, comportements particuliers des fichiers Excel, import/export, performances et conditions de licence.

### 4.3 Logique, règles et ontologies

| Projet | Paradigme | Usage |
|---|---|---|
| [Apache Jena](https://jena.apache.org/) | RDF, RDFS, OWL et règles | Inférence sur graphes de connaissances |
| [Soufflé](https://souffle-lang.github.io/) | Datalog | Déduction relationnelle |
| [Open Policy Agent](https://www.openpolicyagent.org/) | Rego | Évaluation de politiques |
| [RDFox](https://www.oxfordsemantic.tech/rdfox) | Raisonnement sur graphes RDF | Ontologies et règles |
| [GraphDB](https://graphdb.ontotext.com/) | RDF et raisonnement sémantique | Gestion de graphes de connaissances |

Ces moteurs ne sont pas interchangeables. Jena permet notamment des raisonnements RDFS/OWL et des moteurs de règles avec différents modes d'inférence ; il faut examiner les profils pris en charge et les limites de complétude. OPA évalue des politiques sur des données structurées : il ne doit pas être confondu avec un moteur d'ontologie ou un démonstrateur de théorèmes.

### 4.4 Contraintes, satisfaisabilité et optimisation

| Projet | Fonction |
|---|---|
| [Z3](https://github.com/Z3Prover/z3) | Solveur SMT |
| [Google OR-Tools](https://developers.google.com/optimization) | Optimisation et programmation par contraintes |
| [Timefold](https://timefold.ai/) | Optimisation de planification et d'affectation |

Ces moteurs pourraient servir à l'affectation de ressources, la planification, la compatibilité de capacités, l'allocation de compétences et l'organisation de processus.

Les statuts d'un solveur doivent être conservés et interprétés. Par exemple, OR-Tools CP-SAT distingue notamment **OPTIMAL**, **FEASIBLE**, **INFEASIBLE**, **MODEL_INVALID** et **UNKNOWN**. Une solution trouvée n'est pas nécessairement optimale ; une absence de solution ne doit pas être interprétée sans tenir compte du statut du solveur.

### 4.5 Calcul probabiliste et statistique

| Projet | Fonction |
|---|---|
| [Stan](https://mc-stan.org/) | Programmation probabiliste et inférence bayésienne |
| [PyMC](https://www.pymc.io/) | Modélisation bayésienne |
| [Pyro](https://pyro.ai/) | Programmation probabiliste |
| [NumPyro](https://num.pyro.ai/) | Programmation probabiliste sur JAX |

Ces moteurs produisent des distributions, des estimations et des résultats dépendant d'hypothèses statistiques. Ils ne produisent pas le même type de résultat qu'un calcul exact ou qu'une déduction logique. Il faut distinguer la définition du modèle, l'algorithme d'inférence, les diagnostics et l'interprétation de la distribution résultante.

### 4.6 Modèles ML et LLM

| Projet | Fonction | Positionnement |
|---|---|---|
| [ONNX Runtime](https://onnxruntime.ai/) | Exécution de modèles ONNX | Interopérabilité et exécution locale/multiplateforme |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | Inférence LLM/MLLM | Exécution locale CPU/GPU |
| [vLLM](https://docs.vllm.ai/) | Service d'inférence LLM | Serveurs GPU et inférence à grande échelle |
| [Hugging Face Transformers](https://huggingface.co/docs/transformers/) | Écosystème de modèles ML | Modèles et exécution |

ONNX Runtime dispose de plusieurs fournisseurs d'exécution adaptés à différentes plateformes matérielles. llama.cpp est intéressant pour les usages locaux et expose un serveur avec des API et sorties structurées. vLLM est davantage pertinent pour une infrastructure de service d'inférence GPU, éventuellement déjà disponible dans une organisation. Il ne doit pas être obligatoire dans un profil local-first.

### 4.7 Démonstration formelle et vérification

| Projet | Fonction |
|---|---|
| [Lean](https://lean-lang.org/) | Assistant de preuve |
| [Rocq](https://rocq-prover.org/) | Assistant de preuve |
| [Isabelle](https://isabelle.in.tum.de/) | Assistant de preuve |
| [TLA+](https://lamport.azurewebsites.net/tla/tla.html) | Spécification et vérification de systèmes |

Lean est intéressant pour les travaux formels sur le métamodèle MACLE. Son noyau vérifie les termes de preuve ; les tactiques et automatismes construisent des preuves ensuite contrôlées par ce noyau.

MACLE ne doit cependant pas imposer que tout soit prouvé formellement. Une composition peut être utile sans preuve complète ; elle ne doit simplement pas revendiquer des garanties qu'elle ne possède pas. Il faut aussi distinguer solveur SMT, model checker, assistant de preuve et preuve vérifiée par un noyau.

## 5. Orchestration : distinguer exécution et composition sémantique

Un moteur de workflow peut exécuter une séquence de tâches, reprendre après une panne, gérer des délais et attendre une intervention humaine. Il ne sait pas nécessairement déterminer si les propriétés des composants sont compatibles ou si les garanties de l'ensemble sont valides.

| Infrastructure | Intérêt | Limite pour MACLE |
|---|---|---|
| Effect | Composition applicative et concurrence structurée | Pas un moteur universel de workflows durables |
| Temporal | Exécution durable et reprise après panne | Nécessite une infrastructure de service |
| Camunda 8 | BPMN, DMN, tâches humaines, agents et processus | Modèle davantage orienté processus métier gouverné |
| Dapr Workflow | Workflows durables et interopérabilité de services | Infrastructure supplémentaire |

Temporal conserve l'état et l'historique d'exécution pour reprendre des workflows après des interruptions. Camunda 8 associe BPMN, DMN, tâches humaines et agents dans un environnement d'orchestration. Ces technologies peuvent être intégrées comme capacités spécialisées, mais ne remplacent pas le modèle sémantique MACLE.

Autres infrastructures de flux et de données à garder dans le paysage selon les besoins : [Apache Airflow](https://airflow.apache.org/), [Dagster](https://dagster.io/), [Apache Beam](https://beam.apache.org/) et [Apache Flink](https://flink.apache.org/). Leur pertinence dépendra des besoins réels de traitement batch, de streaming, de pipelines et de calcul distribué ; elles ne sont pas des dépendances initiales obligatoires.

## 6. La composition comme objet de premier rang

La question n'est pas seulement de connaître les capacités des composants. Il faut décrire ce qui se passe lorsqu'on les assemble.

Exemple : une organisation veut traiter des demandes entrantes. Une composition pourrait inclure un connecteur de messagerie, un moteur d'extraction, un LLM chargé de proposer une interprétation, un moteur de règles, un solveur de contraintes, une interface de validation humaine, un connecteur d'écriture dans un système métier et un mécanisme de capitalisation de la pratique.

La composition ne se réduit pas à un workflow. Il faut décrire :
- les données circulant entre composants ;
- la compatibilité structurelle des interfaces ;
- la compatibilité sémantique des données ;
- les effets externes possibles ;
- les autorisations nécessaires ;
- les modes d'échec ;
- les étapes probabilistes ;
- les propriétés propagées à l'ensemble ;
- les informations inconnues ;
- la nature des résultats : observation, estimation, décision, calcul ou preuve.

### 6.1 Objets du métamodèle à distinguer

| Objet | Signification |
|---|---|
| Opération abstraite | Ce qui est réalisé sur le plan computationnel |
| Capacité | Ce qu'un composant ou une personne peut fournir |
| Réalisation | Une implémentation concrète de cette capacité |
| Port | Une interface d'entrée ou de sortie |
| Contrat | Conditions et propriétés associées à la capacité |
| Adaptateur | Transformation explicite entre deux interfaces |
| Composition | Assemblage de capacités et de connexions |
| Exécution | Occurrence concrète de cette composition |
| Résultat | Ce que l'exécution a effectivement produit |
| Pratique | Manière contextualisée de mobiliser les capacités |
| Environnement | Ressources, droits, services et contraintes d'usage |

Une capacité abstraite peut avoir plusieurs réalisations. Une pratique peut être décrite indépendamment de son exécution actuelle.

### 6.2 Familles de résultats à ne pas confondre

Les résultats doivent conserver leur nature épistémique et opérationnelle :
- valeur exacte ;
- valeur numérique approximative ;
- données transformées ;
- déduction logique ;
- décision de politique ;
- solution calculée ;
- estimation probabiliste ;
- prédiction ML ;
- assertion LLM ;
- certificat ;
- preuve formelle ;
- observation empirique.

Ne pas réduire ces résultats à un couple générique « valeur + confiance ».

## 7. Propagation des propriétés : noyau différenciant

Considérons une brique A qui produit un résultat probabiliste et une brique B qui transforme ce résultat de façon déterministe.

On ne peut pas déclarer automatiquement que l'ensemble est déterministe parce que B est déterministe. Mais il ne suffit pas non plus de propager mécaniquement une étiquette « probabiliste » à toute la composition : si B masque complètement les variations de A, la sortie observable peut être déterministe.

Il faut analyser la sémantique de la composition et préciser le niveau auquel la propriété est affirmée : composant, sortie, exécution, environnement ou observation.

### 7.1 Familles de propriétés

| Domaine | Exemples |
|---|---|
| Déterminisme | déterministe, non déterministe, probabiliste |
| Effets | lecture, écriture, réseau, notification, intervention humaine |
| État | pur, local, partagé, persistant |
| Échec | erreur, résultat partiel, timeout, reprise |
| Ressources | temps, mémoire, énergie, coût |
| Concurrence | séquentiel, parallèle, concurrent |
| Idempotence | idempotent, non idempotent, conditionnel |
| Sécurité | confidentialité, intégrité, isolation |
| Autorisations | droits nécessaires, délégation, expiration |
| Qualité | précision, rappel, calibration, taux d'erreur |
| Provenance | sources, transformations, versions |
| Épistémique | calculé, estimé, prédit, observé, prouvé |
| Temporalité | latence, ordre, fraîcheur, échéance |

### 7.2 Fondements formels possibles

Plusieurs structures mathématiques complémentaires méritent étude :
- opérades et diagrammes de câblage pour décrire les assemblages ;
- catégories monoïdales pour les lois de composition ;
- théories des effets pour les comportements computationnels ;
- types de sessions pour les protocoles d'interaction ;
- catégories de Markov pour certains traitements probabilistes ;
- interprétation abstraite pour dériver des propriétés conservatrices.

L'interprétation abstraite paraît particulièrement prometteuse : elle permet de calculer des résumés de propriétés sans connaître exhaustivement tous les comportements possibles des composants.

Règle de sûreté : **une propriété dérivée ne doit jamais être plus forte que ce que justifient les contrats, les hypothèses et la sémantique des composants.** Une propriété inconnue ne doit pas être silencieusement transformée en propriété satisfaite.

## 8. Architecture d'ensemble à étudier

| Couche | Fonction | Infrastructures candidates |
|---|---|---|
| 1. Espace de travail | Navigation, projets, contextes, artefacts | PWA MACLE |
| 2. Interface générative | Description et rendu des vues | A2UI, OpenUI, Effect UI |
| 3. Interaction agent/interface | Événements, état, appels d'outils | AG-UI |
| 4. Découverte des agents | Découverte et coopération entre agents | A2A, MCP |
| 5. Catalogue de capacités | Description, recherche, disponibilité, autorisation | Modèle propre à MACLE |
| 6. Contrats et composition | Ports, effets, protocoles, dépendances, propriétés | Modèle propre à MACLE |
| 7. Analyse sémantique | Compatibilité et propagation des propriétés | Analyseurs spécialisés, interprétation abstraite |
| 8. Exécution | SQL, règles, tableurs, solveurs, LLM, preuves | Moteurs spécialisés |
| 9. Orchestration | Séquences, événements, reprise, interventions humaines | Effect, Temporal, Camunda |
| 10. Pratiques et partage | Documentation, variantes, adaptation, provenance | Modèle propre à MACLE |
| 11. Contextes et gouvernance | Droits, organisations, confidentialité, partage | Connecteurs et politiques |

A2A concerne l'interaction entre agents ; MCP expose des outils et ressources ; OpenAPI décrit des interfaces HTTP. Aucun de ces protocoles ne décrit à lui seul la sémantique complète d'une capacité MACLE. Ils sont des adaptateurs et protocoles d'interopérabilité, non des substituts au modèle de composition.

MACLE doit conserver son modèle de travail et de composition indépendamment des moteurs concrets. Une organisation devrait pouvoir remplacer un moteur LLM, une base de données ou une plateforme collaborative sans réécrire toute sa pratique.

## 9. Priorités proposées

### Priorité 1 — Contrat sémantique d'une capacité

Définir un modèle minimal décrivant entrées et sorties, ports et protocoles, effets, préconditions et postconditions, dépendances, autorisations, ressources, comportement temporel, propriétés déclarées/observées/garanties et conditions d'utilisation. Distinguer explicitement absent, inconnu, inapplicable et contradictoire.

### Priorité 2 — Modèle de composition

Décrire connexions, adaptateurs, compositions hiérarchiques, branches, parallélismes et interventions humaines. Le modèle doit permettre plusieurs niveaux de granularité et la réutilisation d'une composition comme nouvelle capacité.

### Priorité 3 — Calcul des propriétés composées

Commencer avec un ensemble limité : déterminisme, effets, échecs, état, autorisations et provenance. Tester les règles avec des cas exécutables et des contre-exemples, puis formaliser celles qui se prêtent à une démonstration.

### Priorité 4 — Prototype GenUI

Comparer A2UI et OpenUI sur une même situation de travail, avec AG-UI pour l'interaction agent/interface. Le prototype devrait pouvoir passer d'une représentation conversationnelle à un tableau éditable, puis à une vue graphique, sans perdre les données et leur provenance.

### Priorité 5 — Démonstrateur de composition hétérogène

Choisir cinq familles : SQL/traitement tabulaire, tableur, déduction logique, résolution de contraintes et LLM. Ajouter une validation humaine comme sixième élément transversal.

Le démonstrateur ne doit pas seulement exécuter ces composants. Il doit expliquer pourquoi leur composition est admissible, conditionnelle ou indéterminée.

### Priorité 6 — Portabilité et partage des pratiques

Construire une pratique réutilisable dans deux environnements différents : équipe A avec Teams, SharePoint et un fournisseur LLM ; équipe B avec Slack, une autre base de données et un autre fournisseur LLM. Le résultat doit conserver l'intention et la logique de la pratique, tout en permettant de remplacer les implémentations concrètes.

## 10. Conséquences sur l'étude antérieure et la documentation

L'étude antérieure des moteurs reste utile comme inventaire des familles SQL, tableurs, moteurs logiques, solveurs, moteurs probabilistes, LLM et outils de preuve. Son défaut est son point de départ : elle audite surtout ce que l'ancien MACLE de capture implémente et ce qui lui manque.

Elle doit être repositionnée comme une étude des infrastructures concrètes permettant de construire l'environnement de composition MACLE : GenUI et protocoles d'interaction ; description et découverte de capacités ; moteurs spécialisés ; composition et orchestration ; propagation des propriétés ; portabilité des pratiques ; partage entre individus, équipes et organisations.

La documentation générale du dépôt doit également être alignée sur le pivot. Les descriptions centrées sur la perception et l'articulation des observations, avec la réunion comme domaine initial, ne doivent plus être présentées comme définition générale du produit. La capture peut rester une capacité et un cas d'usage, pas l'identité de MACLE.

## 11. Conclusion

MACLE ne doit pas chercher à devenir un super-agent, un super-workflow ou un super-moteur de calcul. Il doit devenir un environnement permettant de découvrir, comprendre, composer, concrétiser et partager des capacités hétérogènes au service du travail humain et collectif.

Les moteurs existants constituent les briques d'exécution. Les protocoles GenUI constituent les briques d'interaction. Les connecteurs donnent accès aux infrastructures existantes. Les modèles de pratiques permettent la transmission et l'adaptation.

La pièce qui relie véritablement tout cela reste à construire : **un modèle sémantique de capacités et de compositions, accompagné de mécanismes permettant de déterminer quelles propriétés sont préservées, transformées, perdues ou inconnues lorsqu'on assemble les composants.**

C'est ce noyau qui pourrait donner à MACLE sa cohérence et sa singularité.

---

# Références et sources

Les références ci-dessous sont les sources primaires ou documentations officielles mobilisées pour l'analyse. Date de consultation de référence : 4 décembre 2026. Les affirmations sur la maturité, les versions et les licences doivent être revérifiées au moment d'une décision d'adoption.

## A. Issues MACLE — pivot et contexte produit
- [Issue #40 — Pivot produit et environnement de travail universel](https://github.com/Martin-PB/macle/issues/40)
- [Issue #41 — Modèle de composition et propriétés](https://github.com/Martin-PB/macle/issues/41)
- [Issue #42 — Découverte, pratiques partagées et autonomie organisationnelle](https://github.com/Martin-PB/macle/issues/42)
- [Issue #43 — Portabilité et partage des pratiques](https://github.com/Martin-PB/macle/issues/43)
- [Issue #44 — Capacités computationnelles et infrastructures](https://github.com/Martin-PB/macle/issues/44)
- [Issue #45 — Étude associée aux capacités et à leur composition](https://github.com/Martin-PB/macle/issues/45)
- [Issue #46 — Découverte heuristique des capacités](https://github.com/Martin-PB/macle/issues/46)

## B. Effect et architecture applicative
- [Effect — site officiel](https://effect.website/)
- [Effect — documentation et onboarding](https://effect.website/docs/)
- [Effect — API Effect UI Renderer](https://effect.website/docs/v4/api/effect/ui/Renderer)
- [Effect — Schema](https://effect.website/docs/schema/introduction/)
- [Effect — Workflow](https://effect.website/docs/workflow/)
- [Effect — EventLog](https://effect.website/docs/platform/EventLog/)
- [Effect — documentation AI v3](https://effect.website/docs/v3/ai/introduction)
- [Effect — dépôt GitHub](https://github.com/Effect-TS/effect)

## C. GenUI et protocoles d'interaction
- [Google A2UI — dépôt et spécification](https://github.com/google/A2UI)
- [Google Developers Blog — A2UI 1.0](https://developers.googleblog.com/en/a2ui-10-build-delightful-fast-reliable-agentic-experiences/)
- [OpenUI Lang — dépôt](https://github.com/thesysdev/openui)
- [AG-UI — dépôt et documentation](https://github.com/ag-ui-protocol/ag-ui)
- [MCP Apps — API documentation](https://apps.extensions.modelcontextprotocol.io/api/index.html)
- [Model Context Protocol — documentation](https://modelcontextprotocol.io/)
- [A2A — spécification](https://github.com/a2aproject/A2A/blob/main/docs/specification.md)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)

## D. Données, SQL et calcul analytique
- [DuckDB — documentation](https://duckdb.org/docs/)
- [Apache DataFusion — guide utilisateur](https://datafusion.apache.org/user-guide/introduction.html)
- [Apache DataFusion — dépôt](https://github.com/apache/datafusion)
- [Polars — documentation](https://docs.pola.rs/)
- [Apache Arrow — documentation](https://arrow.apache.org/docs/)
- [Substrait — site et documentation](https://substrait.io/)
- [Ibis — documentation](https://ibis-project.org/)

## E. Tableurs
- [HyperFormula — documentation](https://hyperformula.handsontable.com/docs/)
- [HyperFormula — concepts et graphe de dépendances](https://hyperformula.handsontable.com/docs/guide/key-concepts.html)
- [LibreOffice Calc](https://www.libreoffice.org/discover/calc/)
- [Gnumeric](https://gnumeric.org/)

## F. Logique, règles, politiques et graphes
- [Apache Jena — documentation inference](https://jena.apache.org/documentation/inference/)
- [Soufflé — documentation](https://souffle-lang.github.io/)
- [Open Policy Agent — documentation](https://www.openpolicyagent.org/docs/)
- [RDFox](https://www.oxfordsemantic.tech/rdfox)
- [GraphDB — documentation](https://graphdb.ontotext.com/documentation/)

## G. Solveurs, contraintes et optimisation
- [Z3 — dépôt et documentation](https://github.com/Z3Prover/z3)
- [Google OR-Tools — documentation](https://developers.google.com/optimization)
- [OR-Tools CP-SAT — guide du solveur](https://developers.google.com/optimization/cp/cp_solver)
- [Timefold](https://timefold.ai/)

## H. Probabilités et calcul scientifique
- [Stan — manuel de référence](https://mc-stan.org/docs/reference-manual/)
- [PyMC — documentation](https://www.pymc.io/projects/docs/en/stable/)
- [Pyro — documentation](https://pyro.ai/)
- [NumPyro — documentation](https://num.pyro.ai/)
- [SymPy — documentation](https://docs.sympy.org/latest/index.html)
- [NumPy — documentation](https://numpy.org/doc/)
- [SciPy — documentation](https://docs.scipy.org/doc/scipy/)

## I. ML et inférence LLM
- [ONNX Runtime — documentation](https://onnxruntime.ai/docs/)
- [ONNX Runtime — execution providers](https://onnxruntime.ai/docs/execution-providers/)
- [llama.cpp — dépôt](https://github.com/ggml-org/llama.cpp)
- [vLLM — documentation](https://docs.vllm.ai/)
- [Hugging Face Transformers — documentation](https://huggingface.co/docs/transformers/)

## J. Preuve formelle et vérification
- [Lean — site officiel](https://lean-lang.org/)
- [Lean — référence du langage](https://lean-lang.org/doc/reference/latest/)
- [Mathlib — documentation](https://leanprover-community.github.io/mathlib4_docs/)
- [Rocq — site et documentation](https://rocq-prover.org/)
- [Isabelle — site officiel](https://isabelle.in.tum.de/)
- [TLA+ — site de Leslie Lamport](https://lamport.azurewebsites.net/tla/tla.html)

## K. Orchestration, workflows et flux
- [Temporal — documentation](https://docs.temporal.io/)
- [Temporal — durable execution](https://docs.temporal.io/durable-execution)
- [Camunda 8 — concepts](https://docs.camunda.io/docs/components/concepts/concepts-overview/)
- [Apache Airflow — documentation](https://airflow.apache.org/docs/)
- [Dagster — documentation](https://docs.dagster.io/)
- [Apache Beam — documentation](https://beam.apache.org/documentation/)
- [Apache Flink — site et documentation](https://flink.apache.org/)

## L. Interprétation et limites des sources
1. Les documentations officielles établissent les fonctionnalités annoncées par les projets, mais ne constituent pas une évaluation indépendante de leur qualité, sécurité, performance ou adéquation à MACLE.
2. Les comparaisons de maturité, de licences, de coûts et de compatibilité doivent faire l'objet d'une vérification dédiée avant adoption.
3. Les sources de protocoles décrivent des mécanismes d'interopérabilité ; elles ne démontrent pas qu'un protocole couvre le métamodèle de capacités et de compositions de MACLE.
4. Les assistants de preuve, solveurs SMT, model checkers, moteurs de règles, moteurs probabilistes et LLM produisent des résultats de natures différentes. Leur juxtaposition dans un même environnement ne doit pas effacer ces différences.
5. Les recommandations de ce dossier sont des hypothèses d'architecture à tester. Elles ne valent ni décision d'adoption ni garantie de compatibilité.
