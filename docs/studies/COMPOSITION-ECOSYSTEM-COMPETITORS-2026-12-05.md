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

### 3.3 Pourquoi une couche MACLE reste nécessaire

Un consultant ne pense pas d'abord en « nodes », « workers » ou « API calls ». Il pense à une offre, un client, un diagnostic, une méthode, des preuves, une décision et un livrable. MACLE doit préserver ce langage et le relier à des réalisations techniques. Un nœud SQL, un modèle IA et une étape humaine ne sont pas trois variantes interchangeables : ils portent des responsabilités, effets, risques et niveaux d'assurance différents.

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

Les sources comparatives secondaires servent uniquement à repérer des candidats ; les conclusions d'architecture doivent être confirmées sur les dépôts, licences et documentations officielles avant une décision d'adoption.
