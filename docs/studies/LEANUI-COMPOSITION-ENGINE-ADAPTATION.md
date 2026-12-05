# Étude — LeanUI comme moteur de composition généralisable pour MACLE

**Date de consultation :** 2026-12-04  
**Statut :** étude architecturale et prototype exploratoire ; aucune adoption technologique décidée  
**Dépôt étudié :** https://github.com/wieslawsoltes/LeanUI  
**Branche observée :** main — commit f276569f98fcc63240d5b9de90d97e926d6ae97c  
**Licence observée :** MIT

> **Hypothèse révisée.** LeanUI ne doit pas être considéré principalement comme un catalogue de composants graphiques à réutiliser. Son moteur de graphes typés, ses ports, son système de composition, son vérificateur et ses générateurs constituent un candidat sérieux pour le socle technique de composition de MACLE. La recherche porte sur la possibilité de généraliser ce moteur afin qu'il représente et compose des capacités hétérogènes, leurs réalisations, leurs contrats et les garanties de leurs assemblages.

Cette hypothèse est à éprouver. Ce document ne décide ni d'une dépendance à LeanUI, ni d'un fork, ni d'une fusion des deux projets.

## 1. Question et périmètre

La question n'est pas « peut-on intégrer l'éditeur de LeanUI dans MACLE ? », mais :

**Peut-on étendre le modèle et le moteur de composition de LeanUI pour construire, analyser, vérifier et faire évoluer des systèmes associant interfaces, logiciels, bases de données, moteurs de calcul, services d'IA, règles, agents, pratiques et interventions humaines ?**

Les éléments suivants sont exclus comme définition du produit MACLE : capture multimodale de réunions, attribution audio-vidéo, chronologie d'événements de réunion et interprétation du contexte humain en réunion. Les anciens prototypes de capture restent des travaux techniques séparés et d'éventuelles sources de données.

Le périmètre retenu suit le pivot des issues #40 et suivantes : environnement de travail composable, autonomie des pratiques, découverte de capacités, composition métier/domaines/processus/interfaces, réutilisation de logiciels existants, analyse des propriétés et assurance différenciée.

## 2. Résultat exécutif

**LeanUI est plus proche du cœur technique envisagé pour MACLE que ne le laissait entendre notre première analyse.** Il fournit déjà une infrastructure de composition logicielle substantielle :

- représentation de graphes structurés (SpecGraph) ;
- nœuds catégorisés et typés ;
- ports d'entrée/sortie et compatibilité déclarative ;
- connexions explicites, sous-programmes et modules ;
- moteur de vérification statique et bornée ;
- génération de spécifications Lean 4 pour certaines propriétés ;
- vérification des preuves par le noyau Lean ;
- plusieurs générateurs de code et interfaces destinées aux agents.

Il serait incohérent de traiter LeanUI comme un simple composant visuel ou de reconstruire immédiatement un second moteur de composition dans MACLE.

Mais LeanUI n'est pas encore le moteur général de capacités que MACLE recherche. Son modèle reste largement orienté vers la conception d'applications et de systèmes d'ingénierie. Ses contrats de services et ses types de ports ne décrivent pas encore, de manière générale, les conditions d'exécution, les effets, les protocoles, l'incertitude, les hypothèses, les garanties, la provenance, les droits et les limites des capacités hétérogènes.

**Orientation recommandée :** préserver l'indépendance du modèle sémantique MACLE, mais tester une extension du moteur de composition LeanUI comme infrastructure candidate. Construire une couche d'adaptation et d'analyse plutôt que remplacer son graphe.

## 3. Ce que LeanUI possède déjà

### 3.1 Une représentation intermédiaire de composition

Le noyau expose un SpecGraph comportant un titre, des nœuds et des arêtes. Les arêtes relient des ports nommés de nœuds identifiés. Chaque nœud peut exposer des ports définis par identifiant, libellé, type et liste de types acceptés.

Cette structure fournit une base concrète pour représenter les composants et leurs frontières, les entrées et sorties, les dépendances et connexions, les sous-graphes réutilisables et les compositions hiérarchiques. Le graphe est utilisé par plusieurs couches du projet : édition, vérification, exécution de certains modèles et génération. Cette continuité est une propriété stratégique à préserver.

Sources : [types.ts](https://github.com/wieslawsoltes/LeanUI/blob/main/packages/core/src/types.ts), [ports.ts](https://github.com/wieslawsoltes/LeanUI/blob/main/packages/core/src/graph/ports.ts), [moteur de graphe](https://github.com/wieslawsoltes/LeanUI/blob/main/docs/how-it-works/03-atomic-graph-engine-and-cow.md).

### 3.2 Une couverture de domaines déjà large

Le catalogue observé inclut notamment logique Lean, états et invariants, machines à états, entités de domaine, mappings de données, contrats et méthodes de services, injection de dépendances, sources de données et requêtes, composants et événements d'interface, documents, formulaires, rapports, médias, mathématiques, matrices, calcul GPU, systèmes dynamiques et contrôle industriel.

La liste des ports comprend entre autres Service, ServiceContract, DomainModel, DataSchema, Effect, Event, Resource, ComputeKernel et NumericWorkspace. Le projet est donc déjà multi-domaines. Cela ne signifie toutefois pas que tous ces domaines disposent d'une sémantique commune et formellement composable.

Source : [catalogue de types](https://github.com/wieslawsoltes/LeanUI/blob/main/packages/core/src/types.ts).

### 3.3 Une chaîne de vérification à plusieurs niveaux

Les documents et le code distinguent :
1. vérifications statiques et bornées dans le vérificateur TypeScript ;
2. génération d'une spécification Lean 4 pour certaines propriétés ;
3. vérification de cette spécification par le noyau Lean, via WASM ou un environnement natif.

La documentation annonce 128 règles diagnostiques réparties en 42 familles. Ces nombres décrivent le vérificateur statique/borné, et non 128 théorèmes Lean. Les preuves générées portent sur les propriétés effectivement encodées dans la spécification produite ; elles ne certifient pas automatiquement le comportement réel d'un service externe ni la pertinence métier d'une composition.

Sources : [verifier.ts](https://github.com/wieslawsoltes/LeanUI/blob/main/packages/verifier/src/verifier.ts), [pipeline Lean 4](https://github.com/wieslawsoltes/LeanUI/blob/main/docs/how-it-works/04-formal-verification-and-lean4-pipeline.md), [formal verification and proofs](https://github.com/wieslawsoltes/LeanUI/blob/main/docs/03-formal-verification-and-proofs.md).

### 3.4 Une architecture de packages réutilisable en principe

Au moment de la consultation :
- @leanui/core est en version déclarée 0.1.0, sous licence MIT, avec zéro dépendance npm d'exécution déclarée dans son manifeste ;
- @leanui/verifier dépend de @leanui/core ;
- @leanui/codegen-lean dépend du cœur et des utilitaires de génération ;
- @leanui/mcp-server dépend du cœur, du vérificateur, du codegen et du pont Lean serveur.

Cette séparation suggère une voie d'intégration graduelle : étudier d'abord le cœur et le vérificateur, sans adopter l'IDE complet ni le serveur MCP. Les manifestes ne suffisent cependant pas à prouver l'absence de dépendances indirectes ou de contraintes d'intégration ; cela doit être vérifié par installation, build et tests reproductibles.

Sources : [core package](https://github.com/wieslawsoltes/LeanUI/blob/main/packages/core/package.json), [verifier package](https://github.com/wieslawsoltes/LeanUI/blob/main/packages/verifier/package.json), [Lean codegen package](https://github.com/wieslawsoltes/LeanUI/blob/main/packages/codegen-lean/package.json), [MCP package](https://github.com/wieslawsoltes/LeanUI/blob/main/packages/mcp-server/package.json), [architecture du monorepo](https://github.com/wieslawsoltes/LeanUI/blob/main/docs/how-it-works/02-monorepo-and-package-architecture.md).

## 4. Limites observées et extensions nécessaires

### 4.1 Le modèle de nœuds est riche, mais spécialisé

Les catégories et types de nœuds sont nombreux, mais le modèle est fortement orienté vers les domaines logiciels et d'ingénierie déjà couverts par LeanUI. MACLE doit pouvoir décrire des capacités dont les réalisations sont des bibliothèques, services distants, moteurs spécialisés, modèles, agents, procédures, personnes ou collectifs.

Il faut distinguer :
- **Capability** : capacité abstraite recherchée ou offerte ;
- **Realization** : réalisation concrète de cette capacité ;
- **Component** : élément du graphe qui participe à une composition ;
- **Execution binding** : mécanisme concret permettant d'invoquer une réalisation ;
- **Composition** : assemblage explicite de composants et de connexions.

Une capacité peut avoir plusieurs réalisations candidates, avec des garanties, coûts, contraintes et contextes différents. Cette distinction ne doit pas être effacée en identifiant la capacité à un service ou à une classe.

### 4.2 Les ports typés ne suffisent pas à établir la compatibilité

La compatibilité de types de ports est utile mais limitée. Deux ports de type JSON peuvent être incompatibles en raison de schémas, protocoles, temporalités, droits, effets, hypothèses ou sémantiques différentes.

Les contrats actuels de services constituent un point de départ utile. Dans le code inspecté, ServiceMethodNode comporte notamment params, returnType, bodyExpr, un postcondition facultatif, un indicateur asynchrone et une indication de latence. Le type de retour est limité à Nat, Int, String, Bool ou List. ServiceContractNode décrit une interface et ses méthodes. Ce modèle ne constitue pas encore un contrat général de capacités externes et hétérogènes.

Extensions à étudier :
- schémas d'entrée/sortie et versions ;
- préconditions, postconditions et invariants ;
- protocole d'interaction et temporalité ;
- effets et ressources ;
- état, idempotence, reprise et erreurs ;
- déterminisme, probabilités et incertitude ;
- sécurité, confidentialité, résidence et autorisations ;
- hypothèses d'environnement ;
- provenance, version, licence et conditions d'utilisation ;
- revendications d'assurance et preuves associées.

### 4.3 La composition structurelle n'est pas une composition sémantique

Un graphe sans erreur structurelle n'est pas nécessairement exécutable. Des ports compatibles ne garantissent pas la compatibilité des protocoles. Des contrats locaux satisfaits ne garantissent pas automatiquement une propriété globale. Une preuve portant sur un modèle abstrait ne certifie pas l'implémentation réelle si le lien entre modèle et réalisation n'est pas établi.

MACLE doit donc conserver des verdicts distincts : compatibilité structurelle ; compatibilité de types et schémas ; compatibilité contractuelle ; compatibilité comportementale/protocolaire ; faisabilité d'exécution ; propriétés dérivées de la composition ; assurance par test, observation, analyse, model checking ou preuve.

Un résultat inconnu ou non analysé ne doit pas être présenté comme compatible.

### 4.4 Les composants externes sont le test décisif

Un moteur SQL, un serveur de calcul, un service d'IA ou une API ne doit pas être réimplémenté dans le graphe. Il faut représenter une interface vérifiable et un binding d'exécution explicite.

Le graphe devrait pouvoir référencer une réalisation externe tout en distinguant la description déclarée par son fournisseur, les propriétés observées ou testées par MACLE, les garanties contractuelles, les hypothèses non vérifiées, les propriétés formellement démontrées et les conditions de déploiement et d'accès.

Les adaptateurs doivent être séparés du modèle abstrait. Le moteur de composition ne doit pas dépendre d'un protocole particulier (HTTP, MCP, SQL, RPC, message bus, appel local, intervention humaine).

### 4.5 Audit concret de l'extensibilité du métamodèle

L'inspection supplémentaire du code confirme que le modèle est fortement typé et centralisé, mais pas conçu comme un registre générique de plugins de nœuds.

L'ajout d'un nouveau type de nœud implique au minimum plusieurs points de cohérence :

| Point d'extension | Fichier observé | Conséquence |
|---|---|---|
| Famille et catégorie de nœuds | packages/core/src/types.ts | Ajouter le discriminant et l'interface du nœud. |
| Union des nœuds | packages/core/src/types.ts | Étendre NodeKind, GraphNode et NodeByKindMap. |
| Instanciation par défaut | packages/core/src/graph/operations.ts | Ajouter un cas dans createDefaultNode. |
| Ports | packages/core/src/graph/ports.ts | Définir les ports et leur compatibilité. |
| Vérification | packages/verifier/src/verifier.ts | Ajouter explicitement les contrôles nécessaires ; le vérificateur collecte actuellement de nombreux types de nœuds par famille. |
| Génération Lean | packages/codegen-lean/src/lean-generator.ts et packages/codegen-common | Ajouter une traduction si le nœud a une sémantique à formaliser. |
| Édition et présentation | apps/studio/src/main.ts et apps/studio/src/ui/* | Vérifier palette, inspector, canvas, drag-and-drop, aperçu et rendu. |
| Modules et agents | packages/core/src/solution/* et packages/mcp-server/* | Vérifier sérialisation, composition multi-module et opérations d'agents concernées. |
| Assurance de non-régression | packages/core/test/*, packages/verifier/test/* et suites Studio | Ajouter les tests et la documentation attendus par les règles du projet. |

Les indices directs sont :
- NodeKind est une union TypeScript fermée de familles ;
- GraphNode est une union discriminée fermée ;
- NodeByKindMap énumère explicitement les types ;
- createDefaultNode utilise un switch exhaustif par kind ;
- getNodePorts utilise un switch par kind ;
- isPortCompatible compare un type de sortie à la liste accepts du port d'entrée, avec quelques exceptions codées explicitement ;
- le vérificateur et le générateur Lean possèdent des traitements spécifiques par familles de nœuds.

**Conclusion d'extensibilité :** ajouter un nouveau domaine de nœuds dans LeanUI est possible dans son architecture actuelle, mais il s'agit d'une extension transversale du cœur, pas de l'enregistrement isolé d'un plugin. Il faut donc éviter de créer un nœud distinct pour chaque fournisseur ou service. Une abstraction générique de capacité/réalisation et des métadonnées/contrats extensibles limiteraient la prolifération de NodeKind.

Un prototype d'extension plus convaincant devrait comparer deux stratégies :
1. **Nœuds MACLE génériques** (Capability, Realization, Binding, Contract) avec des sous-types ou métadonnées déclaratives.
2. **Extension du modèle de ports et de contrats existant**, en conservant les nœuds spécialisés LeanUI pour leurs domaines propres.

Il faudra aussi examiner si le cœur accepte une couche de registre/extension sans compromettre la vérification exhaustive et la sécurité de type. Aucune telle API générique n'a été identifiée dans les fichiers inspectés ; cela ne prouve pas qu'aucun mécanisme partiel n'existe ailleurs dans le dépôt.

## 5. Architecture candidate à éprouver

L'hypothèse de travail comporte cinq couches, sans présumer qu'elles doivent devenir cinq packages distincts.

1. **Découverte MACLE** : interprétations de situations, contraintes, préférences, heuristiques, recherche sémantique, catalogues et comparaison de réalisations.
2. **Métamodèle des capacités** : capacités, réalisations, contrats, hypothèses, propriétés, provenance, conditions d'usage et revendications d'assurance.
3. **Moteur de composition LeanUI candidat** : graphes, ports, connexions, sous-compositions, édition et visualisation.
4. **Analyse et assurance** : compatibilité, effets, propagation de propriétés, analyse de protocoles, model checking et génération de preuves lorsque justifiée.
5. **Bindings et adaptateurs d'exécution** : bibliothèques, SQL, services distants, IA, calcul, applications et capacités humaines.

La frontière essentielle : MACLE peut fournir la découverte et le métamodèle de capacités, tandis que LeanUI fournit potentiellement la représentation opérationnelle et le moteur de composition. Cette séparation doit rester réversible tant que les prototypes ne l'ont pas justifiée.

## 6. Programme d'investigation et résultats de la première tranche

| Expérience | Question | Résultat de cette tranche | Limite |
|---|---|---|---|
| E1 — Extensibilité du métamodèle | Capability et Realization peuvent-ils être représentés sans réécrire le graphe ? | Prototype indépendant MACLE créé ; modèle minimal validé par tests. | Pas encore intégré ni compilé dans LeanUI ; extensibilité interne complète non prouvée. |
| E2 — Composition hétérogène | Peut-on relier UI, SQL, calcul, IA et règles ? | Graphe expérimental JSON créé avec cinq réalisations et cinq connexions. | Adaptateurs simulés/déclaratifs ; aucun service réel invoqué. |
| E3 — Contrats enrichis | Peut-on distinguer les garanties des réalisations ? | Contrats illustratifs décrivent entrées/sorties, effets, déterminisme et revendications d'assurance. | Contrat incomplet ; pas de langage de contrat universel. |
| E4 — Propagation des propriétés | Peut-on déduire certaines propriétés globales ? | Fonction expérimentale conservatrice agrège déterminisme et effets déclarés. Tests négatifs inclus. | Règles démonstratives seulement ; pas une sémantique générale ni une preuve. |
| E5 — Lean 4 et assurance | Quelles propriétés peuvent être prouvées ? | Frontière épistémique documentée ; aucune preuve Lean revendiquée pour le prototype. | Il reste à réaliser une traduction fidèle et à exécuter le noyau Lean. |
| E6 — Découverte | MACLE peut-il proposer des compositions candidates ? | Raccord conceptuel défini avec les travaux heuristiques existants et le modèle de réalisation. | Pas encore de moteur de découverte ni de classement implémenté. |

### 6.1 Prototype reproductible

Le prototype est dans experiments/leanui-capability-spike/ :
- model.json : cinq capacités, cinq réalisations hétérogènes et un graphe UI → SQL → calcul → IA → règles → interface ;
- model.mjs : validation structurelle et résumé conservateur de certaines propriétés ;
- model.test.mjs : tests positifs et négatifs.

Le prototype ne dépend pas de LeanUI et ne prétend pas implémenter son moteur. Il sert à éprouver la forme minimale du métamodèle MACLE et à préparer un adaptateur vers SpecGraph. Cette indépendance évite de confondre la validité d'une hypothèse de modèle avec la faisabilité de l'intégration.

### 6.2 Résultats que le prototype peut réellement affirmer

- Chaque réalisation référence une capacité abstraite.
- Chaque connexion relie un port de sortie à un port d'entrée.
- La compatibilité de type est vérifiée exactement dans ce prototype.
- Les effets déclarés sont réunis par union.
- Le déterminisme de la chaîne n'est déclaré que si toutes les réalisations le déclarent déterministe ; une réalisation probabiliste ou inconnue empêche cette conclusion.

Ces règles sont volontairement simples et conservatrices. Elles ne couvrent pas les protocoles, les transformations de données, les dépendances temporelles, les erreurs, les effets compensables, les interactions concurrentes ou les hypothèses d'environnement. L'union des effets déclarés ne prouve pas l'absence d'effets non déclarés.

## 7. Correspondance avec le modèle MACLE existant

Le workbench actuel de MACLE relie déjà domaine métier, processus et interfaces. Son modèle et son validateur sont volontairement légers : validation de références, transitions, liaisons et catalogue de composants ; le prototype n'exécute pas encore les processus comme workflows.

Le graphe de capacités ne doit pas remplacer ces trois descriptions. Il doit pouvoir les relier :
- une étape de processus peut mobiliser une capacité ;
- une capacité peut être réalisée par plusieurs services ou personnes ;
- une réalisation peut lire ou modifier des objets métier ;
- une interface peut présenter et déclencher une capacité ;
- une décision humaine peut être un port ou une étape d'interaction, sans être réduite à un service logiciel.

Le graphe de composition doit donc se relier au modèle métier/processus/interface, et non l'absorber dans un catalogue de nœuds logiciels.

## 8. Risques et garde-fous

1. **Adoption prématurée du SpecGraph comme métamodèle canonique.** Préserver une couche de traduction et un rapport de pertes.
2. **Dépendance à LeanUI.** Ne pas rendre les identifiants, contrats ou ontologies MACLE dépendants des types propriétaires du projet.
3. **Confusion entre capacité et réalisation.** Une capacité abstraite peut avoir plusieurs réalisations, aucune réalisation, ou une réalisation humaine.
4. **Confusion entre type et compatibilité.** Le typage est nécessaire mais insuffisant.
5. **Survente de la preuve.** Chaque résultat doit préciser l'objet vérifié, les hypothèses, le niveau de confiance et le périmètre.
6. **Exécution implicite.** Décrire un binding n'autorise pas son invocation ; permissions, consentement et environnement doivent être explicites.
7. **Verrouillage par domaine.** MACLE doit rester ouvert à des capacités non prévues dans le catalogue initial.
8. **Confusion entre recommandation et garantie.** Les heuristiques de découverte ne certifient pas les compositions proposées.

## 9. Décisions non prises

Cette étude ne décide pas d'adopter LeanUI comme dépendance ou de le forker, de rendre SpecGraph canonique pour MACLE, d'adopter MCP comme protocole universel d'exécution, de considérer les 128 règles documentées comme des preuves formelles, de définir un contrat universel complet dès maintenant, de fusionner le workbench métier MACLE avec LeanUI Studio ou de déployer les cinq services du prototype.

## 10. Étapes suivantes discriminantes

Priorité 1 — **Audit d'extensibilité en profondeur** : suivre le cycle complet d'un nouveau NodeKind et d'un nouveau PortType dans types, ports, opérations de graphe, sérialisation, éditeur, vérificateur et générateurs. Identifier les endroits où l'extension nécessite des modifications du cœur.

Priorité 2 — **Adaptateur SpecGraph minimal** : traduire le graphe du prototype vers une représentation SpecGraph (ou un sous-ensemble isolé), puis produire un rapport explicite des informations perdues ou non représentables.

Priorité 3 — **Contrat comportemental** : ajouter un protocole asynchrone et une précondition, puis démontrer un cas où les ports sont typés mais le protocole incompatible.

Priorité 4 — **Propriétés et assurance** : formaliser une règle de composition pour déterminisme et effets, puis un invariant de sécurité simple. Établir exactement quelles hypothèses relient les contrats aux implémentations.

Priorité 5 — **Exécution réelle encadrée** : connecter un moteur SQL local et un service de calcul local via adaptateurs, sans accès réseau par défaut ; tester erreurs, délais, idempotence et autorisations.

Priorité 6 — **Découverte** : partir des cas de test de l'issue #46, générer au moins deux compositions alternatives et les faire analyser par le moteur de composition, sans transformer un score heuristique en verdict de compatibilité.

Priorité 7 — **Vérification indépendante** : cloner LeanUI à un commit identifié, installer les dépendances, exécuter les tests du cœur et du vérificateur, puis consigner versions, commandes, résultats et limites. L'audit de cette tranche est une inspection de sources distantes ; aucun build ni test LeanUI n'a été exécuté ici.

## 11. Conclusion provisoire

LeanUI pourrait être le moteur de composition de MACLE, sous réserve d'une extension substantielle de son métamodèle et de sa sémantique. La bonne stratégie n'est ni de le réduire à son Studio, ni de remplacer son moteur, ni de le déclarer universel sur la base de son catalogue actuel.

La stratégie la plus rationnelle est de **conserver son moteur de composition comme candidat central, éprouver son extensibilité par des prototypes et construire les concepts de capacités, réalisations, contrats et assurance dans une couche MACLE indépendante**. L'adoption ne sera justifiée que si l'intégration démontre qu'elle préserve les propriétés recherchées sans imposer de dépendance sémantique excessive.

## 12. Sources primaires et traçabilité

Sources consultées le 2026-12-04 ; branche LeanUI main au commit f276569f98fcc63240d5b9de90d97e926d6ae97c. Les documents du dépôt peuvent évoluer après cette consultation.

- https://github.com/wieslawsoltes/LeanUI
- https://github.com/wieslawsoltes/LeanUI/blob/main/packages/core/src/types.ts
- https://github.com/wieslawsoltes/LeanUI/blob/main/packages/core/src/graph/ports.ts
- https://github.com/wieslawsoltes/LeanUI/blob/main/packages/verifier/src/verifier.ts
- https://github.com/wieslawsoltes/LeanUI/blob/main/docs/how-it-works/02-monorepo-and-package-architecture.md
- https://github.com/wieslawsoltes/LeanUI/blob/main/docs/how-it-works/04-formal-verification-and-lean4-pipeline.md
- https://github.com/wieslawsoltes/LeanUI/blob/main/docs/how-it-works/07-capabilities-and-real-world-domains.md
- https://github.com/wieslawsoltes/LeanUI/blob/main/docs/14-domain-di-service-contracts-reference.md
- https://github.com/wieslawsoltes/LeanUI/blob/main/packages/core/package.json
- https://github.com/wieslawsoltes/LeanUI/blob/main/packages/verifier/package.json
- https://github.com/wieslawsoltes/LeanUI/blob/main/packages/codegen-lean/package.json
- https://github.com/wieslawsoltes/LeanUI/blob/main/packages/mcp-server/package.json

## 13. Journal de réalisation

- 2026-12-04 — Inspection distante du dépôt MACLE, des issues #40–#50, du workbench et des dossiers de recherche existants.
- 2026-12-04 — Inspection de l'arbre LeanUI, des types, ports, contrats de services, vérificateur, architecture de packages, instanciation des nœuds, générateur Lean, vérification multi-module et points d'extension Studio.
- 2026-12-04 — Création d'un prototype MACLE indépendant pour les expériences E1–E4.
- 2026-12-04 — Le workflow GitHub Actions dédié a réussi sur la PR #72 : syntaxe JavaScript, cinq tests Node et parsing JSON.
- 2026-12-04 — Aucun test, build ou exécution de LeanUI n'est revendiqué dans cette tranche.

## 14. Complément d'audit et projection vers SpecGraph — 2026-12-04

### 14.1 État documentaire plus récent et précautions de version

Une seconde lecture du portail documentaire public et du README du dépôt LeanUI a révélé une évolution importante de sa documentation depuis le commit source épinglé dans l'audit initial. Le portail présente désormais un catalogue annoncé à 208 types de nœuds, tandis que certaines pages internes continuent d'afficher 184, 196 ou d'autres totaux. Le README public affiche lui-même des nombres différents selon les sections. Ces chiffres ne doivent donc pas servir de base à une décision d'architecture sans checkout et inventaire reproductibles.

Le catalogue public confirme notamment :
- datasource et data_query pour les connecteurs et requêtes de données ;
- service_contract, service_class, service_method, di_binding, di_container et di_module pour les services et leur composition ;
- predicate, validator, action, state_machine, invariant et proof_rule pour la logique et certaines propriétés ;
- des atomes d'interface tels que container, input, button, text, table et list ;
- des mécanismes de composition hiérarchique, sous-programmes et conversion bidirectionnelle de certains sous-graphes.

La documentation décrit aussi un DataSourceRegistry pour les pilotes de sources de données. C'est un mécanisme d'extension réel mais spécialisé : il ne prouve pas l'existence d'un registre universel de nouveaux NodeKind. Les règles de contribution imposent la cohérence entre types, ports, factory, vérificateur, cinq cibles de génération, Studio, tests et documentation. La conclusion précédente est donc précisée : LeanUI possède des points d'extension ciblés et des mécanismes de composition puissants, mais l'extension d'un nouveau domaine de nœuds reste transversale.

Les pages consultées ne sont pas toutes cohérentes sur leur inventaire ni rattachées ici à un nouveau SHA de commit. Elles sont utilisées comme indices de capacités et non comme preuve d'un schéma TypeScript exact. Le checkout LeanUI épinglé reste requis avant toute génération SpecGraph.

Sources documentaires :
- https://wieslawsoltes.github.io/LeanUI/docs/02-graph-editor-and-nodes.html
- https://wieslawsoltes.github.io/LeanUI/docs/14-di-domain-orm-reference.html
- https://wieslawsoltes.github.io/LeanUI/docs/contributing-mandatory-rules.html
- https://github.com/wieslawsoltes/LeanUI

### 14.2 Expérience E2 — plan de projection avec pertes

Un adaptateur exploratoire a été ajouté dans experiments/leanui-capability-spike/specgraph-projection.mjs. Il produit projection-plan.json, un plan de correspondance et non un SpecGraph.

| Réalisation MACLE | Nœuds LeanUI candidats | Ce que cela couvre | Ce qui reste hors projection |
|---|---|---|---|
| Interface | container, input, button, text, table | Surface et contrôles visuels | Capacité abstraite, contexte métier, contrats d'interaction et obligations contextuelles MACLE |
| SQL | datasource, data_query | Connecteur et requête structurée | Autorisations, transaction, isolation, politique de données, binding réel et garanties fournisseur |
| Calcul | service_contract, service_class, service_method | Interface de service et méthode | Ressources, déterminisme, limites d'exécution, reproductibilité et garanties du moteur |
| IA | service_contract, service_class, service_method | Façade d'invocation | Identité/version du modèle, stochasticité, qualité mesurée, politique fournisseur, transfert et résidence |
| Règles | service_contract, service_class, service_method | Moteur externe appelé comme service | Complétude du corpus de règles, provenance, priorité normative et interprétation métier |

Les nœuds predicate, validator et action sont des alternatives possibles lorsque les règles sont explicitement représentées dans le graphe LeanUI. Ils ne constituent pas une projection fidèle d'un moteur externe opaque.

Le plan conserve la relation Capability/Realization dans le modèle MACLE. Il ne rabat pas une capacité abstraite sur une classe de service ou un composant visuel. Il ne génère pas non plus de connexions : les types MACLE Query, Records, Features, Classification et Decision ne sont pas présumés équivalents à des PortType LeanUI. Les ports exacts, leurs directions, les règles de compatibilité et les transformations nécessaires doivent être lus dans le checkout épinglé.

### 14.3 Pertes et dimensions conservées par MACLE

Le plan signale explicitement comme non projetés :
- identité de capacité et relation plusieurs-à-plusieurs entre capacités et réalisations ;
- préconditions et postconditions structurées générales ;
- protocoles, temporalité et sémantique d'interaction ;
- effets et budgets de ressources composables ;
- déterminisme et incertitude probabiliste ;
- hypothèses et contraintes d'environnement ;
- sécurité, confidentialité, autorisation et résidence des données ;
- provenance, licence et cycle de version ;
- revendications d'assurance, preuves, périmètre et confiance.

Ces dimensions doivent rester dans le métamodèle MACLE ou dans une extension formellement définie, puis être reliées aux objets LeanUI par identifiants stables et références de provenance. Un champ descriptif libre dans un nœud ne suffit pas à lui donner une sémantique vérifiée.

### 14.4 Verdict de l'expérience

E2 progresse de graphe MACLE abstrait à plan de projection documenté et testable. Il ne devient pas pour autant une intégration SpecGraph : aucun graphe LeanUI valide, aucun appel de vérificateur LeanUI, aucun build LeanUI et aucune exécution réelle ne sont revendiqués.

Le résultat actuel est utile précisément parce qu'il rend visibles les pertes et les blocages. La prochaine étape discriminante est de cloner LeanUI à un SHA explicite, lire les interfaces TypeScript actuelles, construire un minuscule SpecGraph conforme aux types réels, puis exécuter les validations du cœur et du vérificateur. Si cette étape exige de réimplémenter des contrats MACLE dans des champs opaques, ce sera un signal contre une projection directe et en faveur d'une couche d'extension dédiée.

### 14.5 Tests ajoutés

Le nouveau jeu tests/leanui-specgraph-projection.test.mjs vérifie que :
- chaque réalisation reçoit une correspondance partielle documentée ;
- les capacités abstraites restent hors de la projection ;
- aucune arête SpecGraph n'est fabriquée à partir de simples étiquettes de types ;
- les dimensions contractuelles non projetées sont conservées ;
- un type de réalisation inconnu est bloqué plutôt que deviné.

Ces tests valident le comportement du plan MACLE, pas la compatibilité avec LeanUI lui-même.


> **Mise à jour E7 (2026-12-05) :** le constat ci-dessus décrit l'état au 2026-12-04. Une projection structurelle du DSL consultant vers un SpecGraph conforme aux types LeanUI épinglés a depuis été construite et testée. Elle ne lance toujours pas le vérificateur LeanUI et ne revendique aucune équivalence d'exécution ; voir la section 18.

## 15. Journal complémentaire

- 2026-12-04 — Relecture des documents publics LeanUI ; constat d'écarts de comptage du catalogue entre pages et README.
- 2026-12-04 — Identification d'extensions spécialisées (DataSourceRegistry) et distinction avec un registre universel de nœuds, non établi.
- 2026-12-04 — Ajout d'un plan de projection MACLE → LeanUI avec pertes explicites ; aucun SpecGraph n'est fabriqué.
- 2026-12-04 — Ajout de tests négatifs sur la non-projection, la conservation des dimensions MACLE et le blocage des types inconnus.
## 16. Expérience E3 — compatibilité de protocole distincte du typage

Le prototype distingue désormais la compatibilité des types de données de celle des protocoles d'interaction. La fonction analyzeConnectionCompatibility examine les deux ports d'une connexion :
- si les types de données déclarés diffèrent, le résultat est incompatible ;
- si les types correspondent mais qu'au moins un protocole manque, le résultat est unknown ;
- si les dimensions pattern, cardinality, ordering et delivery sont en conflit, le résultat est incompatible ;
- si une dimension requise n'est pas déclarée aux deux extrémités, le résultat reste unknown ;
- uniquement lorsque les quatre dimensions sont présentes et identiques, le résultat est limité à compatible-at-declared-protocol-level et ne prouve ni la sémantique métier ni le comportement d'exécution.

Un test négatif démontre un cas important : deux ports Features peuvent avoir le même type, mais rester incompatibles si l'un émet un flux de plusieurs valeurs et que l'autre attend une réponse unique. Le test vérifie que le type seul n'autorise pas la connexion.

Dans le modèle initial, les protocoles ne sont pas déclarés ; les cinq connexions reçoivent donc un statut unknown. C'est volontaire : l'absence de description n'est pas interprétée comme une compatibilité par défaut.

Cette expérience ne définit pas encore un langage complet de protocoles. Elle fournit un contre-exemple testable et une première séparation des verdicts. Les prochains travaux devront traiter les protocoles conversationnels, la temporalité, les erreurs, les reprises, l'idempotence, les annulations et les flux partiels.

Tests ajoutés : même type sans protocole déclaré → unknown ; même type avec pattern/cardinality incompatibles → incompatible.
- 2026-12-04 — Le workflow GitHub Actions dédié a réussi sur le HEAD courant de la PR #72 (run 12) : syntaxe, treize tests Node, régénération déterministe du plan, comparaison du fichier généré et parsing JSON.

## 17. Expérience E6 — distinguer catalogue de réalisations et composition sélectionnée

Le modèle expérimental contient maintenant deux réalisations de la même capacité abstraite « calculer des caractéristiques » :
- compute.features : réalisation locale sélectionnée dans la composition courante ;
- compute.features.remote : réalisation distante candidate, disponible pour comparaison mais non sélectionnée.

Le modèle distingue désormais explicitement le catalogue des réalisations (realizations) et la composition choisie (composition.realizationIds). Les connexions ne peuvent référencer que des réalisations sélectionnées. Le validateur rejette une connexion qui utiliserait une réalisation candidate non sélectionnée.

La fonction listRealizationCandidates expose les alternatives d'une capacité avec leur mode d'exécution, déterminisme déclaré, effets, statut de sélection et revendications d'assurance. La fonction summarizeDeclaredProperties agrège uniquement les réalisations sélectionnées. Cela évite une erreur conceptuelle du prototype précédent : les effets et garanties d'une option disponible ne doivent pas contaminer les propriétés de la composition tant que cette option n'a pas été choisie.

Le test négatif montre notamment que l'effet remote-execution de la réalisation distante n'apparaît pas dans le résumé de la composition locale. Le plan de projection vers LeanUI conserve aussi le booléen selected pour ne pas confondre un candidat avec un composant effectivement présent dans le graphe.

Cette expérience ne réalise pas encore un moteur de découverte ou de classement. Elle pose une frontière de données indispensable : un catalogue d'offres et un assemblage sélectionné sont deux objets différents. Les critères de sélection (qualité, coût, latence, souveraineté, licence, sécurité, assurance, disponibilité, contexte d'usage) doivent pouvoir être comparés sans être transformés en verdicts automatiques non justifiés.

Tests ajoutés : plusieurs réalisations pour une capacité ; sélection explicite d'une seule réalisation ; exclusion des effets d'une alternative non sélectionnée ; rejet d'une arête vers une réalisation non sélectionnée.
- 2026-12-04 — Après ajout des réalisations alternatives et de la sélection explicite, le workflow LeanUI capability composition spike run 17 a réussi : syntaxe, dix-sept tests Node, génération du plan, comparaison déterministe et parsing JSON.

## 18. Expérience E7 — projection structurelle du DSL consultant vers SpecGraph (2026-12-05)

### 18.1 Révision source et méthode

La projection a été confrontée aux sources réelles de LeanUI, et non à une reconstruction supposée de ses types. La révision utilisée est `wieslawsoltes/LeanUI@f276569f98fcc63240d5b9de90d97e926d6ae97c`, vérifiée identique à `main` au moment de l'expérience. Les contrats de ports utilisés sont extraits de :

- [`packages/core/src/types.ts`](https://github.com/wieslawsoltes/LeanUI/blob/f276569f98fcc63240d5b9de90d97e926d6ae97c/packages/core/src/types.ts) — blob `dfaab07863755702ef33a74e58315643d825265a` ;
- [`packages/core/src/graph/ports.ts`](https://github.com/wieslawsoltes/LeanUI/blob/f276569f98fcc63240d5b9de90d97e926d6ae97c/packages/core/src/graph/ports.ts) — blob `34c2e9a58fc5def604013b405136a50ae7c3a2df`.

Le snapshot exact est conservé dans `experiments/leanui-capability-spike/leanui-port-contracts.json`. Le nouveau module `consultant-offer-projection.mjs` produit un objet `SpecGraph` et un sidecar de correspondances/pertes. Le test vérifie les identifiants de ports, les types source/cible et les contrats acceptés pour chaque arête projetée.

### 18.2 Correspondances structurelles possibles

- Entités/propriétés MACLE → `domain_entity` / `domain_field`.
- Capacités/réalisations → `service_contract` / `service_class` / `service_method`.
- Graphe de composition → chaîne de ports `service_method.result → service_method.data` lorsque les ports MACLE sont les premiers ports et que le type projeté est accepté.
- Processus et validation humaine → `state_machine`.
- Formulaire du dossier → `form_builder` / `form_field`.
- Rapport → `report_document` / `report_band` / `report_field`.

Le SpecGraph produit est structurellement compatible avec le snapshot des ports retenus. Cette affirmation est volontairement plus faible que « valide par le vérificateur LeanUI » : aucun package LeanUI n'est installé, aucun vérificateur LeanUI n'est exécuté et aucun code généré n'est compilé.

### 18.3 Pertes qui empêchent une substitution du runtime

1. **Objets JSON.** Le `ServiceMethodParamDef` et le `ServiceMethodNode.returnType` n'offrent que `Nat`, `Int`, `String`, `Bool` ou `List`. Le `AnyValue` du port `service_method.data` accepte explicitement une liste de types primitifs et `List` ; il ne signifie pas « objet JSON arbitraire ». La projection convertit donc `application/json` en `List`, ce qui perd la forme de l'objet, ses champs et ses contraintes.
2. **Protocoles et flux.** Le `PortDefinition` LeanUI expose `id`, `label`, `portType`, `accepts` et `color`, mais pas les dimensions MACLE `mediaType` et `flow`. Le flux `single/stream/event` ne peut pas être conservé dans le graphe cible.
3. **Capacité/réalisation.** `service_contract` et `service_class` offrent une approximation utile, mais pas la sémantique MACLE de sélection d'une réalisation, de protocole, d'effets, de configuration et d'assurance. Ces données restent dans le sidecar.
4. **Processus et autorité.** `state_machine` représente les états et transitions, mais les références `step.uses` vers les nœuds de composition, l'acteur, l'autorité d'approbation, la provenance et la révocation ne sont pas préservés comme sémantique native.
5. **Formulaires et rapports.** Les champs et placeholders sont projetables, mais la génération dynamique MACLE, les expressions de template et le contrat de rapport Markdown ne sont pas reproduits par cette projection.
6. **Exécution.** Les corps des `service_method` sont volontairement vides. Les classes décrivent des adaptateurs, elles ne les exécutent pas. La projection renvoie explicitement `executable: false`.

Chaque perte est enregistrée avec un code, une gravité, un chemin source et une explication dans `lossReport`. Les connexions impossibles à représenter avec le seul port `data`/ `result` sont signalées dans `unprojectedConnections` au lieu d'être inventées.

### 18.4 Verdict

LeanUI possède des structures pertinentes pour représenter une partie du domaine, des contrats de service, des processus, des formulaires et des rapports. Il peut donc servir de **projection visuelle/specificationnelle partielle**. En revanche, ses ports et types actuels ne préservent pas le modèle d'objets JSON, les protocoles/flux, l'assurance et l'autorité de MACLE. Il n'est donc pas un remplacement direct du DSL ou du runtime MACLE pour l'offre consultant.

Décision provisoire : garder le DSL MACLE comme source sémantique canonique ; conserver le runtime local comme exécuteur de référence minimal ; garder LeanUI comme cible optionnelle de projection, à condition d'afficher les pertes et de ne jamais présenter le graphe projeté comme équivalent ou exécutable.

### 18.5 Reproduction

Depuis la racine du dépôt, avec Node.js 22 :

```sh
node --test experiments/leanui-capability-spike/consultant-offer-projection.test.mjs
```

Le test confirme la révision LeanUI épinglée, la compatibilité structurelle des arêtes projetées, la déterminisme de la projection et la présence des pertes majeures (JSON, flux, autorité humaine, assurance, liens processus/composition et rendu des rapports).

