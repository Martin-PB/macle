# MACLE — Adaptateurs, ressources et secrets : comparaison et décision d'architecture

**Date :** 2026-12-05  
**Statut :** décision d'architecture proposée pour le MVP consultant  
**Périmètre :** DSL, runtime, branchement de moteurs et composants ; marketplace exclue.

## 1. Question

Le registre d'adaptateurs MACLE distingue maintenant le code d'exécution fourni par l'hôte du modèle DSL, et les API asynchrones savent attendre, expirer et annuler un adaptateur. Il manque toutefois une abstraction explicite pour représenter une connexion réutilisable (base de données, service HTTP, fournisseur IA) sans placer de secret dans le modèle exporté.

Il faut distinguer quatre objets :

1. **Capability** : ce que le consultant veut accomplir dans son offre.
2. **Realization / adapter** : l'implémentation technique sélectionnée et le contrat de ports.
3. **Resource** : une instance de connexion/configuration réutilisable (serveur, base, tenant, modèle, paramètres non secrets).
4. **Secret reference** : un identifiant opaque résolu uniquement par l'hôte au moment de l'exécution.

Le DSL doit déclarer les relations entre ces objets, mais ne doit jamais contenir du code exécutable ni la valeur d'un secret.

## 2. Approches concurrentes

### 2.1 n8n — nœuds installables et credentials séparés

n8n traite les intégrations comme des nodes : entrée, traitement ou sortie d'un service ; il permet les nodes intégrés, communautaires et privés, les nodes personnalisés et une intégration HTTP générique. Les credentials sont gérés séparément des paramètres d'opération et réutilisés par les nodes.

Sources :
- [Nodes et intégrations](https://docs.n8n.io/integrations/)
- [Création de nodes personnalisés](https://docs.n8n.io/integrations/creating-nodes/overview/)
- [Credentials](https://docs.n8n.io/credentials/)

**À retenir pour MACLE :** une intégration doit avoir un contrat de composant, des opérations et une configuration de connexion réutilisable. Ne pas confondre l'installation d'un adaptateur et l'instance de connexion de l'utilisateur. MACLE ne reprend pas la marketplace de nodes pour le MVP.

### 2.2 Windmill — Resources typées et secrets contrôlés

Windmill sérialise ses flows sous forme de JSON (OpenFlow), avec des étapes qui référencent des scripts, des branches, des exécutions parallèles et des étapes d'approbation/suspension. Les Resources sont des objets JSON typés par JSON Schema et représentent des connexions à des systèmes tiers. Les secrets sont chiffrés ou représentés par une référence Vault ; leur accès est contrôlé et audité.

Sources :
- [Architecture et échanges de données des flows](https://www.windmill.dev/docs/flows/architecture)
- [Resources et types](https://www.windmill.dev/docs/core_concepts/resources_and_types)
- [Variables et secrets](https://www.windmill.dev/docs/core_concepts/variables_and_secrets)

**À retenir pour MACLE :** formaliser une ressource comme objet de première classe avec un type et un schéma ; séparer les valeurs non secrètes et les références de secrets ; prévoir un accès auditable. Les expressions JavaScript de flow de Windmill sont volontairement écartées du DSL MACLE : les gardes restent un langage de prédicats restreint.

### 2.3 Temporal — Activités enregistrées auprès d'un Worker

Temporal sépare les Workflow Definitions déterministes des Activities qui réalisent les effets externes. Une Activity est une fonction enregistrée par nom auprès d'un Worker ; elle peut appeler des services, bases ou modèles IA. Les Activities doivent être idempotentes, ont des timeouts et des Retry Policies, et peuvent être reprises après échec. Les appels non déterministes doivent rester hors du chemin de replay du workflow.

Sources :
- [Activities](https://docs.temporal.io/activities)
- [Retry Policies](https://docs.temporal.io/encyclopedia/retry-policies)
- [Déterminisme des workflows](https://docs.temporal.io/workflow-definition)

**À retenir pour MACLE :** l'adaptateur est une activité technique enregistrée par l'hôte ; le processus métier doit rester déclaratif et déterministe ; les effets externes demandent idempotence, timeout, retries et trace d'exécution. Temporal est une réalisation possible plus tard, pas une dépendance du DSL.

### 2.4 Node-RED — Nodes installés et credentials non exportés

Node-RED étend son runtime par des nodes packagés, souvent en modules npm. Les credentials sont stockés séparément du fichier de flow exporté. Les configuration nodes représentent une connexion partagée (par exemple un broker MQTT) et peuvent avoir un périmètre de partage.

Sources :
- [Créer des nodes](https://nodered.org/docs/creating-nodes/)
- [Credentials des nodes](https://nodered.org/docs/creating-nodes/credentials)
- [Configuration nodes](https://nodered.org/docs/creating-nodes/config-nodes)

**À retenir pour MACLE :** les credentials ne doivent jamais être sérialisés dans le fichier de modèle ; les connexions partagées doivent être explicites et réutilisables. Les nodes Node-RED restent trop centrés messages/événements pour servir de métamodèle métier MACLE.

### 2.5 LangGraph — État, checkpoints et interruptions humaines

LangGraph distingue les nœuds de calcul, les transitions, l'état partagé et le mécanisme de checkpoint. Les appels externes, erreurs transitoires, interventions humaines et reprises sont modélisés comme des responsabilités distinctes.

Source :
- [Thinking in LangGraph](https://docs.langchain.com/oss/javascript/langgraph/thinking-in-langgraph)

**À retenir pour MACLE :** conserver un état de processus sérialisable, des frontières de reprise explicites et des interruptions humaines de première classe. MACLE conserve cependant ses propres types métier, capacités, réalisations et contrats.

## 3. Comparaison synthétique

| Dimension | n8n | Windmill | Temporal | Node-RED | MACLE cible |
|---|---|---|---|---|---|
| Unité d'intégration | Node | Script/module + Resource | Activity | Node | Adapter + realization |
| Connexion réutilisable | Credential | Resource typée | Configuration du Worker/Activity | Configuration node | Resource MACLE typée |
| Secret | Credentials | Secret chiffré/Vault ref | Secret fourni à l'Activity | Fichier credentials séparé | Secret reference résolue par l'hôte |
| Workflow | Graphe de nodes | Flow JSON avec branches et parallélisme | Workflow déterministe | Flow de messages | Processus métier MACLE |
| Exécution externe | Nodes et HTTP Request | Workers multi-langages | Activities | Nodes asynchrones | Adaptateurs hôtes sync/async |
| Reprise | Exécution/état selon node | Suspensions et état de flow | Durable execution | Contexte selon stockage | État de processus sérialisable ; persistance durable à compléter |
| Assurance métier | Principalement opérationnelle | Principalement opérationnelle | Fiabilité d'exécution | Opérationnelle | Contrats, preuve/évidence, autorité et risques |

## 4. Décision proposée pour MACLE

### 4.1 Ajouter une ressource de première classe au DSL

Forme conceptuelle proposée (non encore intégrée au schéma) :

```json
{
  "resources": [
    {
      "id": "customer-database",
      "type": "sql.postgresql",
      "label": "Base dossiers",
      "config": {
        "host": "db.example.net",
        "database": "consulting",
        "sslMode": "verify-full"
      },
      "secretRefs": {
        "username": "secret://consultant/db-user",
        "password": "secret://consultant/db-password"
      }
    }
  ]
}
```

La réalisation référence la ressource sans copier ses paramètres :

```json
{
  "adapter": "sql.postgresql.query",
  "config": {
    "resourceRef": "customer-database",
    "queryId": "find-customer"
  }
}
```

Règles :
- `resources[].id` est stable et unique.
- `type` est un identifiant de type de ressource enregistré par l'hôte.
- `config` contient uniquement des paramètres non secrets.
- `secretRefs` contient uniquement des identifiants opaques, jamais des valeurs.
- Une réalisation ne peut référencer qu'une ressource déclarée.
- Le schéma du type de ressource valide les paramètres non secrets.
- L'hôte décide quelles ressources et quels secrets sont réellement disponibles.

### 4.2 Garder l'adaptateur sous contrôle de l'hôte

Le registre d'adaptateurs introduit par PR #92 et les API asynchrones de PR #93 constituent le bon point d'extension. Le modèle sélectionne un identifiant d'adaptateur ; seul l'hôte installe son code. Le registre ne doit pas télécharger ou évaluer de code à partir du DSL.

Un adaptateur reçoit :
- les entrées issues des ports ;
- la configuration non secrète de la réalisation ;
- la ressource résolue par l'hôte ;
- un accès explicite aux secrets autorisés ;
- un `AbortSignal` ;
- le contexte d'exécution et les métadonnées de traçabilité.

### 4.3 Ne pas confondre Resource et adapter

Un même adaptateur PostgreSQL peut utiliser plusieurs ressources (production, test, client A, client B). Une même ressource peut être utilisée par plusieurs réalisations autorisées. Les identifiants de ressource doivent donc être séparés des identifiants d'adaptateur.

### 4.4 Politique de secrets

- Aucun secret dans le DSL, les exports, les rapports ou les logs.
- Les références ne donnent pas accès au secret par elles-mêmes.
- L'hôte applique les permissions et résout le secret juste avant l'appel.
- Les logs enregistrent l'identifiant de référence et le résultat d'autorisation, jamais la valeur.
- L'interface montre seulement qu'un secret est configuré, pas sa valeur.
- Les ressources et secrets restent locaux au projet/consultant pour le MVP ; pas de partage multi-utilisateur ni marketplace.

## 5. Conséquences pour le MVP consultant

Le MVP a maintenant :
- un DSL métier et un processus de travail ;
- des capacités et réalisations reliées par des contrats de ports ;
- un registre d'adaptateurs de confiance ;
- des exécutions synchrones et asynchrones avec timeout/annulation ;
- des gardes de branchement et des validations humaines ;
- un Studio qui édite les transitions.

Il manque encore la configuration réutilisable des connexions. La prochaine séquence recommandée est :

1. Ajouter `resources` et `secretRefs` au schéma DSL, au validateur et à l'éditeur.
2. Ajouter un résolveur de ressources/secrets fourni par l'hôte, avec tests d'absence et d'autorisation.
3. Livrer un premier adaptateur de persistance locale durable (IndexedDB dans le PWA, ou SQLite côté hôte) afin de sortir les dossiers du seul localStorage.
4. Livrer ensuite un adaptateur HTTP JSON restreint par allowlist d'origines, HTTPS, absence de redirections et secrets référencés — un adaptateur hôte de référence opt-in est maintenant livré dans `examples/adapters/http-json.mjs`.
5. Ajouter SQL distant et IA après avoir défini idempotence, retries, permissions, audit et niveau d'assurance.

Cette séquence est préférable à l'ajout immédiat d'un catalogue de connecteurs : elle valide d'abord la séparation modèle/connexion/secret/exécution, sans introduire une marketplace ni un serveur central.

## 6. Limites de l'étude

- Les capacités, licences, éditions et modes de déploiement des concurrents peuvent évoluer ; cette étude compare les concepts d'architecture, pas leurs tarifs ou une matrice exhaustive de fonctionnalités.
- L'API asynchrone MACLE n'apporte pas encore les retries durables de Temporal.
- Le registre hôte n'est pas encore un système de permissions de ressources ; il faut ajouter le résolveur avant tout secret réel.
- Aucun connecteur SQL/HTTP/IA de production n'est inclus dans cette étude.
