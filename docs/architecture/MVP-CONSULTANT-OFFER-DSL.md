# MACLE — MVP de construction d'une offre professionnelle

**Date :** 2026-12-05  
**Statut :** première tranche du MVP consultant utilisable localement ; édition des capacités/réalisations, composition typée et parcours de dossier éprouvés par smoke test Chromium  
**Périmètre :** individu qui conçoit et exploite sa propre offre de conseil ; marketplace, catalogue public, réseau et collaboration multi-utilisateur exclus.

## 1. Résultat utilisateur attendu

Une personne doit pouvoir partir de sa pratique réelle et construire un espace de travail qui l'aide à délivrer une prestation : recevoir une demande, collecter des informations, conduire une analyse, appliquer une méthode, prendre ou préparer une décision, produire un livrable et suivre le dossier.

Elle ne doit pas commencer par choisir un moteur. Elle commence par décrire son offre et son vocabulaire. MACLE fait ensuite apparaître les capacités requises et permet d'associer une ou plusieurs réalisations techniques ou humaines.

## 2. Périmètre du MVP

### Inclus

- Une offre : public visé, problème traité, promesse, périmètre, livrables et limites.
- Un dictionnaire métier : objets, propriétés, états et relations.
- Un processus : déclencheur, étapes, acteurs, décisions, entrées et sorties.
- Un registre local de capacités abstraites requises.
- Plusieurs réalisations possibles par capacité ; sélection explicite d'une réalisation dans une composition.
- Une composition hétérogène : interface, stockage, calcul, règles, IA et intervention humaine.
- Ports et connexions typés ; contrats déclaratifs d'entrée/sortie, protocole, effets et contraintes.
- Adaptateurs séparés du DSL ; absence de secrets dans les fichiers de modèle.
- Validation structurelle et diagnostics de compatibilité, avec verdict « inconnu » lorsqu'une propriété n'est pas déclarée ou vérifiée.
- Une interface de conception, un aperçu, un export JSON versionné et un parcours de démonstration reproductible.
- Exécution locale d'un sous-ensemble sûr et déterministe ; adaptateurs externes d'abord simulés ou explicitement non connectés.

### Exclus

Marketplace, publication d'offres, recherche de prestataires, comptes multi-tenant, facturation, CRM généraliste, réseau social, coédition, moteur universel de workflow, exécution de code arbitraire fourni par un modèle, déploiement cloud managé, preuve formelle générale, recommandations automatiques de fournisseurs.

## 3. Modèle en couches

| Couche | Entités | Question |
|---|---|---|
| Offre | Offer, audience, promise, deliverable, boundary | Que vend et réalise le consultant ? |
| Domaine | Entity, Property, Relation, State, Event | De quoi parle son métier ? |
| Pratique | Process, Step, Decision, HumanRole | Comment travaille-t-il ? |
| Capacité | Capability, Requirement | Que faut-il savoir faire ? |
| Réalisation | Realization, Adapter, Contract, Permission | Quel composant concret réalise cette capacité ? |
| Composition | Node, Port, Connection, Binding | Comment les réalisations sont-elles branchées ? |
| Interface | View, UIComponent, Action, Context | Comment le consultant voit et manipule son travail ? |
| Assurance | Claim, Evidence, Assessment, Limitation | Qu'est-ce qui est établi, testé, supposé ou inconnu ? |

Une **Capability** exprime un besoin stable, indépendant d'une technologie. Une **Realization** est une option concrète : bibliothèque locale, moteur externe, API, base de données, service IA, procédure ou intervention humaine. Une composition sélectionne une réalisation par instance ; le catalogue peut en contenir plusieurs alternatives. Ne jamais confondre alternative disponible et composant effectivement branché.

## 4. DSL canonique initial

Le format canonique du MVP est un document JSON versionné et diffable. JSON Schema 2020-12 valide la forme ; un validateur sémantique vérifie les références et les relations entre éléments. Le JSON n'est pas présenté comme la syntaxe définitive du langage : il constitue son AST sérialisé. Une syntaxe textuelle lisible pourra être dérivée ultérieurement sans changer la sémantique.

Top-level :
- `dslVersion` : version du métamodèle sérialisé ;
- `workspace` : identité et langue ;
- `offer` : public visé, problème, promesse, périmètre, livrables et limites ;
- `domain` : entités, propriétés et relations ;
- `practice` : processus et étapes ;
- `capabilities` : capacités abstraites et critères ;
- `realizations` : réalisations concrètes et contrats ;
- `composition` : instances choisies, ports et connexions ;
- `interfaces` : vues et composants déclaratifs.

Le schéma ne contient ni mot de passe, ni clé API, ni jeton, ni code exécutable. Les secrets résident dans un coffre ou une configuration d'environnement locale, référencés par identifiant opaque.

## 5. Contrats et branchements

Chaque capacité déclare ses ports abstraits ; chaque réalisation expose un contrat d'implémentation qui doit les satisfaire. Elle déclare au minimum :
- la capacité qu'elle réalise ;
- son type d'adaptateur ;
- les ports nommés d'entrée et de sortie de son contrat d'implémentation, compatibles avec ceux de la capacité ;
- le type de données / schéma et le protocole de chaque port ;
- les effets (lecture, écriture, réseau, calcul, appel externe, interaction humaine) ;
- les contraintes (local/distant, disponibilité, latence, coût si connu, permissions) ;
- les propriétés connues, revendiquées, testées ou inconnues ;
- les paramètres non secrets et la référence éventuelle à un secret externe.

Une connexion est valide structurellement si ses nœuds et ports d'implémentation existent. Elle n'est compatible que si les types de média et modes de flux déclarés concordent. Le protocole d'invocation de l'adaptateur (par exemple SQL, HTTP ou appel local) est distinct du mode de flux des données entre ports et ne doit pas être comparé naïvement d'un nœud à l'autre. Une compatibilité comportementale reste un diagnostic distinct. L'absence de déclaration donne « inconnu », jamais « compatible ».

Les adaptateurs ne doivent pas être codés dans le DSL. Le DSL décrit une intention et un binding ; le runtime choisit un adaptateur installé et autorisé. Le premier registre d'adaptateurs peut contenir :
- `ui.form` / `ui.view` : présentation et saisie contrôlées ;
- `data.local` : stockage local de démonstration ;
- `compute.expression` : calcul déterministe sur expressions autorisées ;
- `rules.table` : règles déclaratives simples ;
- `human.task` : tâche/validation humaine ;
- `ai.provider` : contrat d'appel IA, simulé tant qu'aucune connexion explicite n'est configurée ;
- `data.sql` : contrat SQL abstrait, sans supposer de fournisseur ;
- `compute.service` : contrat de calcul distant.

Le MVP n'a pas à exécuter immédiatement tous les adaptateurs. Il doit en revanche les représenter correctement, signaler ceux qui ne sont pas disponibles et éviter toute fausse impression d'exécution.

## 6. Cas fil rouge

**Offre : diagnostic et plan d'action pour une petite organisation.**

1. Le client soumet une demande et un contexte.
2. Le consultant qualifie le besoin.
3. Le système enregistre le dossier.
4. Un moteur de règles vérifie la présence des informations obligatoires et applique des critères explicites.
5. Un calcul produit des indicateurs simples.
6. Une synthèse locale déterministe est produite ; une réalisation IA alternative peut être sélectionnée plus tard, mais elle reste ici non connectée et non nécessaire au parcours démonstrateur.
7. Le consultant examine les éléments, corrige et décide.
8. Le système produit un rapport structuré et conserve les liens vers les sources et décisions.

Le chemin heureux doit être démontrable localement sans compte fournisseur : stockage local, règles et calcul déterministes, étape humaine, rapport. Les réalisations SQL/IA distantes doivent être représentables et testables avec des adaptateurs simulés, sans prétendre qu'un service réel a été appelé. L'exemple conserve une réalisation IA alternative dans le catalogue, mais ne la sélectionne pas dans la composition.

## 7. Critères d'acceptation du MVP

- Un utilisateur peut créer une offre sans connaître LeanUI, BPMN, SQL ou MCP.
- Le modèle relie explicitement offre, domaine, pratique, capacités, réalisations, composition et interfaces.
- Le consultant peut remplacer une réalisation par une alternative de même capacité sans réécrire le domaine ou le processus.
- Les connexions invalides (port absent, type incompatible, protocole contradictoire, référence inconnue) sont bloquées ou signalées précisément.
- Les propriétés non déclarées ou non évaluées restent inconnues.
- Un export/import JSON conserve les identifiants et les relations.
- Le scénario fil rouge est exécuté localement sur les adaptateurs déterministes ; les appels externes simulés sont identifiés comme tels.
- Aucune donnée secrète ni exécution de code arbitraire n'est autorisée par le modèle.
- Tests positifs et négatifs automatisés ; smoke test navigateur sur le parcours principal.

## 8. Architecture technique recommandée à éprouver

- Le DSL MACLE est la source de vérité.
- Un validateur MACLE autonome réalise les vérifications sémantiques.
- Le graphe de composition MACLE est projetable vers LeanUI SpecGraph si et seulement si la projection conserve les distinctions requises ; les pertes sont rapportées.
- Le Studio reste l'éditeur et le renderer de vues, pas le moteur normatif.
- Un registre d'adaptateurs locaux fournit les réalisations exécutables.
- Des moteurs externes peuvent être branchés derrière des adaptateurs ; aucun n'est imposé.
- BPMN/DMN, OpenAPI, JSON Schema et autres formats deviennent des profils d'import/export spécialisés, pas le modèle canonique complet.

## 9. Séquence de livraison

1. Stabiliser le DSL, le schéma et les invariants — livré.
2. Implémenter le validateur sémantique et ses tests — livré.
3. Ajouter un Studio DSL-native pour l'offre, le domaine, la pratique, les capacités, les réalisations, la composition et les vues — première tranche livrée.
4. Éditer les capacités et les réalisations, dériver les contrats depuis les ports et signaler les adaptateurs indisponibles — livré.
5. Ajouter des nœuds et connexions typés ; bloquer les connexions incompatibles et les cycles — livré.
6. Générer les formulaires de dossier depuis les propriétés de l'objet métier sélectionné — livré.
7. Exécuter le scénario local déterministe, avec modèle de synthèse configurable, validation humaine et rapport — livré.
8. Persister offre, dossiers, validation en attente et rapports dans le navigateur ; import/export JSON et PWA hors ligne — livré via localStorage. IndexedDB, sauvegarde/restauration et gestion de versions restent à évaluer avant usage intensif.
9. Éditer les relations métier, lier les étapes de pratique aux nœuds de composition et définir plusieurs transitions par étape — livré. Éprouver une projection réelle vers LeanUI sans en faire une dépendance — expérience partielle livrée avec rapport de pertes.
10. Ajouter un planificateur de processus en lecture seule : ordre, références de composants, détection des cycles et des étapes inaccessibles ; choix explicite sur les branches multiples — livré. L'interpréteur qui exécute chaque étape du processus et reprend après interruption reste à construire.
11. Ajouter un interpréteur de processus reprenable : exécution des nœuds liés à l'étape courante, état sérialisable, pauses humaines, approbation/rejet et choix explicite des branches — livré.
12. Raccorder le parcours de dossier du Studio à cet interpréteur ; persister l'état en attente et reprendre après approbation ou choix de branche — livré.
13. Ajouter des gardes déclaratives aux transitions de processus, évaluées sur les sorties typées des composants et avec échec fermé en cas d'absence de correspondance — runtime et schéma livrés ; édition visuelle des gardes à réaliser.
12. Tester un adaptateur externe concret après définition des frontières de sécurité, permissions, secrets et assurance.

## 10. Décisions non prises

Aucune adoption de LeanUI, Langflow, Activepieces, Node-RED, Kestra, Temporal ou Camunda n'est décidée. Aucun moteur d'exécution général n'est sélectionné. La syntaxe textuelle, la collaboration et le partage public sont hors MVP.
