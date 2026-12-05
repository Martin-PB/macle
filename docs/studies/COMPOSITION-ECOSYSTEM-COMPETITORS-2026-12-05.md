# MACLE — Écosystème de composition : approches concurrentes

**Date :** 2026-12-05  
**Statut :** étude comparative, sans adoption externe décidée  
**Contexte :** suite de la PR #72 ; MVP centré sur l'offre d'un consultant individuel.

## 1. Question d'évaluation

MACLE ne cherche pas à devenir un clone de n8n, Langflow, Camunda ou un orchestrateur généraliste. Il doit permettre à une personne qui construit son offre professionnelle de décrire son domaine, ses méthodes, les capacités nécessaires, les réalisations techniques disponibles, puis de composer un outil de travail adapté.

La bonne unité de comparaison n'est donc pas « quel outil a le meilleur canvas ? », mais « quelle couche de MACLE doit posséder le modèle sémantique, la composition, l'exécution, les interfaces et l'assurance ? ».

## 2. Approches observées

| Approche | Force distinctive | Ce qu'elle apporte à MACLE | Limite si elle devient le cœur de MACLE |
|---|---|---|---|
| LeanUI | Graphe typé, ports, contrats, vérification, génération Lean | Candidat sérieux pour une représentation intermédiaire de composition et des analyses | Modèle de nœuds fermé et orienté ingénierie ; extension multi-domaines coûteuse ; vérification abstraite non équivalente à l'assurance des services réels |
| Langflow | Canvas de composants Python, prototypage d'applications IA, API et MCP | Bon benchmark pour l'expérience de composition, les composants personnalisés et les tests interactifs | Centré applications IA ; le modèle de flow n'est pas à lui seul un métamodèle métier neutre ; code personnalisé et sécurité d'exécution à traiter |
| Activepieces | Builder d'automatisations, pièces TypeScript, déclencheurs/actions | Référence pour connecteurs et composants d'intégration réutilisables | Centré automatisation applicative ; risque de confondre intégration et sémantique métier ; vérifier les périmètres de licence par répertoire |
| Node-RED | Flots événementiels, messages et nœuds légers | Référence de simplicité pour relier événements, services et fonctions | Modèle de flux de messages peu adapté à lui seul au domaine métier, aux contrats riches et aux garanties |
| Kestra | Orchestration déclarative YAML, plugins et tâches | Référence pour déclarer des workflows et déléguer l'exécution | Orchestration de tâches, pas modèle de l'offre, des concepts et des vues de travail |
| Temporal | Exécution durable, état, reprise, retries, signaux et activités | Candidat pour une future réalisation d'exécution longue et fiable | SDK/runtime d'exécution, pas éditeur de domaine ni DSL métier visuel ; plus lourd qu'un MVP local |
| Camunda BPMN/DMN | Standards de processus et de décision ; exécution de processus | Réutiliser BPMN/DMN comme profils ou formats d'échange pour processus/règles | Un modèle BPMN/DMN ne couvre pas à lui seul le catalogue de capacités, leurs réalisations, les vues et l'offre métier complète |
| JSON Schema | Langage standard de description/validation structurelle des données JSON | Base pragmatique pour le format sérialisé et les contrats de données | Ne valide pas à lui seul les relations sémantiques entre éléments ni les comportements |
| OpenAPI | Description standard des API HTTP | Décrire/importer les contrats d'une réalisation HTTP | Ne décrit pas l'offre métier ni les flux non-HTTP |
| AsyncAPI | Description des API événementielles et messages | Décrire/importer canaux, messages et protocoles asynchrones | Ne remplace pas le modèle métier ni le moteur d'exécution |
| MCP | Protocole d'exposition de tools, resources et prompts aux applications IA | Adaptateur pour invoquer des capacités externes sous autorisation | Ce n'est ni un DSL d'offre, ni un moteur de workflow, ni une garantie de sécurité par lui-même |
| A2UI | Protocole JSON de génération/rendu d'interfaces et catalogues de composants | Référence pour séparer message UI, catalogue autorisé et renderer | Ne modélise pas à lui seul les processus métier, contrats d'exécution et capacités globales |

## 3. Conclusions de la comparaison

### 3.1 Ne pas confondre cinq couches

1. **Métamodèle métier MACLE** : vocabulaire, offre, objets, processus, décisions, capacités, réalisations, interfaces et contraintes.
2. **DSL sérialisé** : représentation versionnée et diffable du modèle, indépendante d'un éditeur.
3. **Moteur de composition/analyse** : résolution des références, ports, contrats, dépendances, propriétés et diagnostics.
4. **Moteurs d'exécution** : systèmes spécialisés branchés derrière des adaptateurs (SQL, calcul, règles, IA, orchestration, tâches humaines).
5. **Workbench** : éditeur et aperçu, qui manipulent le modèle sans en devenir la source normative.

Le canvas n'est pas le DSL ; un moteur d'exécution n'est pas le métamodèle ; une intégration n'est pas une capacité métier.

### 3.2 Orientation recommandée

- Garder le modèle MACLE indépendant des moteurs.
- Garder LeanUI comme candidat d'IR/graph engine, mais ne pas lui déléguer le vocabulaire métier ni imposer ses types de nœuds comme format canonique.
- Prendre les idées de Langflow pour les composants configurables et l'expérience de test, sans adopter son runtime Python comme fondation.
- S'inspirer des contrats et pièces d'Activepieces / Node-RED pour les adaptateurs, sans importer leur modèle de flow comme DSL métier.
- Réserver Temporal/Kestra à des profils d'exécution lorsque le besoin de durabilité/orchestration le justifie.
- Réutiliser JSON Schema pour les données et contrats ; BPMN/DMN pour les processus/décisions lorsque l'interopérabilité l'exige, par projection explicite et avec pertes documentées.

### 3.3 Les standards de description sont des profils, pas le métamodèle MACLE

- **OpenAPI 3.2.1** décrit une interface HTTP de façon indépendante du langage. MACLE peut importer ses opérations, schémas et exigences de sécurité dans le contrat d'une réalisation HTTP.
- **AsyncAPI 3.1** décrit les API à messages et événements, leurs canaux, messages et protocoles. Il complète OpenAPI pour les interactions asynchrones.
- **MCP** normalise l'exposition de tools, resources et prompts. Il peut fournir un adaptateur d'invocation vers un service ou agent ; il ne définit pas la sémantique métier de la capacité ni l'autorité d'exécution. L'interface MACLE doit rendre visibles les outils accessibles et demander confirmation pour les opérations sensibles.
- **A2UI** sépare le protocole de génération d'interface du catalogue de composants et du renderer. C'est une référence sérieuse pour une future projection UI, à condition de conserver le catalogue MACLE contrôlé et de ne jamais laisser un modèle fournir du code arbitraire.

Ces formats doivent être importés ou exportés au niveau approprié : OpenAPI/AsyncAPI/MCP pour les frontières d'intégration, A2UI pour la projection de l'interface, JSON Schema pour les données, BPMN/DMN pour les processus et décisions. Aucun ne remplace le DSL canonique qui relie l'offre, le métier, les pratiques, les capacités et les réalisations.

### 3.4 Pourquoi une couche MACLE reste nécessaire

Un consultant ne pense pas d'abord en « nodes », « workers » ou « API calls ». Il pense à une offre, un client, un diagnostic, une méthode, des preuves, une décision et un livrable. MACLE doit préserver ce langage et le relier à des réalisations techniques. Un nœud SQL, un modèle IA et une étape humaine ne sont pas trois variantes interchangeables : ils portent des responsabilités, effets, risques et niveaux d'assurance différents.


### 3.5 Décision d'architecture confirmée par le premier MVP consultant

Le premier parcours fonctionnel confirme une séparation en quatre artefacts, sans adopter un moteur concurrent comme cœur normatif :

- **DSL MACLE** : AST JSON versionné qui porte l'offre, le domaine, la pratique, les capacités, les réalisations, les contrats de ports, la composition et les vues.
- **Studio** : éditeur du modèle ; il permet désormais d'ajouter des capacités/réalisations, de dériver leurs contrats des ports de capacité, de brancher des nœuds et de générer un formulaire de dossier depuis l'objet métier sélectionné.
- **Validateur et runtime MACLE minimal** : validation sémantique et exécution d'un petit ensemble d'adaptateurs locaux autorisés (stockage, règles, calcul, template, validation humaine, rapport). Les identifiants de ports sont lus depuis les contrats déclarés, pas supposés par le moteur.
- **Adaptateurs externes** : SQL, IA, HTTP, MCP ou moteur de workflow restent des réalisations déclarables mais indisponibles tant qu'un binding et une autorisation réels ne sont pas configurés. L'échec est fermé.

Cette expérience ne démontre pas qu'il faut réécrire tous les moteurs : elle montre seulement qu'un noyau MACLE réduit suffit pour le parcours individuel initial. LeanUI reste un candidat d'IR et d'analyse ; une projection doit être testée avec un rapport explicite des pertes sémantiques. BPMN/DMN restent des profils de processus/décision ; OpenAPI/AsyncAPI/MCP des profils de frontière ; A2UI une piste de projection d'interface. Aucun n'est promu au rang de DSL canonique.

### 3.6 Limites de l'évaluation à ce stade

- Le Studio expose maintenant l'édition des relations métier et les liens explicites entre étapes de pratique et nœuds de composition, avec plusieurs transitions possibles. La sémantique de garde/condition reste à préciser dans le DSL.
- La projection LeanUI ne conserve toujours pas nativement ces liens `uses` ; ils restent dans le sidecar et sont signalés comme perte.
- Le stockage de l'application est localStorage ; ce n'est pas une base durable multi-appareil. IndexedDB, sauvegarde/restauration et historique de versions restent à évaluer.
- Les adaptateurs SQL/IA/MCP ne sont pas des intégrations opérationnelles ; aucune connexion distante ni mesure de compatibilité comportementale n'est revendiquée.
- La génération de rapport est locale et déterministe ; elle n'établit pas la vérité métier du contenu.

## 4. Points d'attention juridiques et opérationnels

- Vérifier les licences et exceptions des répertoires avant toute incorporation ou redistribution. « Code visible » ne signifie pas automatiquement licence open source permissive.
- Un composant personnalisé peut exécuter du code avec les privilèges du runtime : le catalogue doit déclarer capacités, permissions, secrets et limites d'accès.
- Les identifiants de fournisseurs et les secrets ne doivent jamais être sérialisés dans le DSL exporté.
- Le modèle doit décrire les services distants sans présumer que l'utilisateur possède un compte, un droit d'accès ou une disponibilité.
- Un connecteur déclaré ne doit pas être présenté comme opérationnel tant qu'un binding concret et un test d'exécution ne l'ont pas démontré.

## 5. Sources primaires consultées

- LeanUI : https://github.com/wieslawsoltes/LeanUI (source et architecture inspectées dans l'étude liée à la PR #72).
- Langflow : https://docs.langflow.org/ ; https://docs.langflow.org/concepts-overview ; https://docs.langflow.org/next/deployment-block-custom-components.
- Activepieces : https://www.activepieces.com/docs/build-pieces/building-pieces/overview ; https://www.activepieces.com/docs/flows/building-flows ; https://www.activepieces.com/docs/install/architecture/overview.
- Node-RED : https://nodered.org/docs/ ; https://nodered.org/docs/user-guide/concepts.
- Kestra : https://kestra.io/docs/tutorial/fundamentals ; https://kestra.io/docs/workflow-components/flow ; https://kestra.io/docs/workflow-components/plugins.
- Temporal : https://docs.temporal.io/durable-execution ; https://docs.temporal.io/design-patterns.
- Camunda / OMG : https://docs.camunda.io/docs/8.9/components/concepts/bpmn-dmn-feel/ ; https://docs.camunda.io/docs/components/modeler/dmn/ ; https://www.omg.org/spec/BPMN/ ; https://www.omg.org/spec/DMN/.
- JSON Schema : https://json-schema.org/learn/getting-started-step-by-step ; https://json-schema.org/understanding-json-schema/about.
- OpenAPI : https://spec.openapis.org/oas/latest.html.
- AsyncAPI : https://www.asyncapi.com/docs ; https://www.asyncapi.com/docs/tools/generator/asyncapi-document.
- MCP : https://modelcontextprotocol.io/specification/2026-07-28/server/tools (tools) ; https://modelcontextprotocol.io/specification/2026-07-28/basic (protocol overview).
- A2UI : https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md.

Les sources comparatives secondaires servent uniquement à repérer des candidats ; les conclusions d'architecture doivent être confirmées sur les dépôts, licences et documentations officielles avant une décision d'adoption.

### 3.7 Résultat du test de projection LeanUI (PR72 → E7)

Le test épinglé sur `wieslawsoltes/LeanUI@f276569f98fcc63240d5b9de90d97e926d6ae97c` confirme une compatibilité structurelle partielle : les entités, contrats de service, classes, méthodes, machines à états, formulaires et rapports ont des nœuds candidats dans SpecGraph. Les arêtes projetées respectent le snapshot réel des ports.

Ce résultat ne justifie pas de remplacer MACLE par LeanUI. La projection doit convertir `application/json` en `List` ou en type primitif, alors que le modèle MACLE porte des objets JSON structurés ; les ports LeanUI n'ont pas la dimension `flow` de MACLE ; les contrats d'adaptateur, les effets, l'assurance et l'autorité humaine restent dans un sidecar ; le corps des méthodes projetées est vide. Le graphe renvoyé est donc explicitement non exécutable.

La répartition des responsabilités recommandée est désormais plus précise :

- **MACLE** : métamodèle, DSL canonique, contrats de capacités/réalisations, composition et assurance.
- **LeanUI** : projection visuelle/specificationnelle facultative, avec rapport de pertes ; pas moteur normatif ni runtime de remplacement.
- **BPMN/DMN** : profils d'échange ou projections pour processus et décisions lorsque leur sémantique apporte une valeur réelle.
- **OpenAPI/AsyncAPI** : contrats de frontière pour services HTTP et événements ; pas modèle métier global.
- **MCP** : protocole d'accès aux outils pour agents ; pas langage d'architecture de l'offre.
- **A2UI et outils de formulaires** : projections de l'expérience utilisateur ; pas source de vérité métier.

Reproduction et détail : [expérience de projection LeanUI](../../experiments/leanui-capability-spike/README.md) et [étude technique](LEANUI-COMPOSITION-ENGINE-ADAPTATION.md).


### 3.8 Adaptateurs, ressources et secrets : comparaison approfondie

L'étude complémentaire [Adaptateurs, ressources et secrets](ADAPTER-RESOURCE-AND-SECRET-MODEL-2026-12-05.md) confirme que le registre d'adaptateurs doit être complété par une abstraction de ressource. n8n et Node-RED séparent les credentials du flow exporté ; Windmill formalise les Resources par JSON Schema et chiffre les secrets ou conserve des références Vault ; Temporal sépare le workflow déterministe des Activities à effets externes, avec idempotence, timeout et retries ; LangGraph met l'accent sur l'état partagé, les checkpoints et les interruptions humaines.

Décision proposée : distinguer dans MACLE l'adaptateur (code de l'hôte), la réalisation (usage d'une capacité), la ressource (connexion/configuration réutilisable) et la référence de secret (identifiant opaque résolu par l'hôte). Le DSL ne contient ni code ni secret. L'ordre recommandé est : ressources typées, résolveur hôte/permissions, persistance locale durable, HTTP restreint, puis SQL distant et IA. Marketplace et partage multi-utilisateur restent hors MVP.
