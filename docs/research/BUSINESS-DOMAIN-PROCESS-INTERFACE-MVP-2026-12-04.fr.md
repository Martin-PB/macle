# MACLE — Modèle métier, processus et interfaces : cadrage du MVP

Date : 4 décembre 2026. Statut : proposition exploratoire à valider avec des experts métier.

## 1. Problème

Un expert doit pouvoir expliciter son langage professionnel sans devenir développeur ni adopter une méthode d'organisation universelle. Il décrit les objets métier, leurs propriétés et relations, les activités humaines et techniques, les décisions et responsabilités, les représentations utiles et les messages échangés entre acteurs.

Ces descriptions ne doivent pas être indépendantes : un champ d'interface référence une propriété métier ; une étape manipule un objet ou un événement ; une décision expose son contexte ; un message renvoie à l'objet, l'étape ou le fil concerné.

## 2. Trois niveaux reliés

### Domaine — le quoi
Le dictionnaire décrit les types d'objets, propriétés typées, états, relations cardinalisées, contraintes, règles, événements, termes locaux et synonymes. Chaque espace définit son propre vocabulaire. Il n'existe pas d'ontologie métier universelle imposée.

### Processus — comment le travail se déroule
Un processus possède une finalité, un déclencheur et des étapes. Une étape peut être un événement, une tâche humaine, une décision, un message, une opération logicielle ou une fin. Elle précise l'acteur, les objets lus/créés/modifiés, les événements émis et les gardes éventuelles. Les interactions ne sont donc pas réduites à un libellé libre : le modèle distingue lecture, création, mise à jour et émission d'événement. Les transitions peuvent être conditionnelles. BPMN/DMN sont des profils et formats d'échange possibles, pas des langages obligatoires.

### Interface — comment rendre le travail perceptible et manipulable
Une vue possède une finalité et une audience. Elle assemble des composants autorisés, leurs bindings vers objets/propriétés/processus, leur ordre, leur visibilité et leurs interactions. Un champ n'est pas seulement une boîte de saisie : il est relié à une propriété métier et au contexte de la tâche. L'interface doit présenter ensemble les informations utiles à une décision, sans supposer qu'un schéma suffit à déterminer le bon moment.

## 3. Modèle conceptuel minimal

- Workspace : espace de conception, langue, contexte.
- BusinessObjectType : identifiant stable, libellé, description, propriétés, états et tags.
- Property : type, cardinalité, obligation, vocabulaire de valeurs, référence éventuelle.
- Relation : source, cible, cardinalité, sémantique métier.
- Process : finalité, déclencheur, acteurs, étapes, transitions et exceptions.
- Step : événement, tâche, décision, échange, opération, validation humaine.
- Decision : question, critères, alternatives, éléments examinés, autorité responsable.
- View : finalité, audience, contexte d'usage, disposition et composants.
- Component : type de catalogue, configuration, binding, visibilité, interaction, accessibilité.
- Message : expéditeur, destinataires, sujet, contenu, contexte, visibilité, date, fil et réponse.
- Command/Event : intention demandée et fait résultant, distincts de l'affichage.

## 4. Invariants vérifiables

1. Les identifiants sont uniques dans leur espace de noms.
2. Chaque propriété possède un type explicite.
3. Chaque référence de propriété cible un objet déclaré.
4. Chaque relation relie deux objets déclarés.
5. Chaque transition cible une étape existante dans le même processus. Chaque objet lu, créé ou modifié par une étape doit être déclaré dans le dictionnaire métier.
6. Chaque étape déclare sa nature et son acteur.
7. Chaque composant appartient au catalogue autorisé.
8. Chaque binding cible une entité ou propriété déclarée.
9. Une action d'interface exprime une intention typée ; le rendu seul ne déclenche aucun effet.
10. Chaque message porte une visibilité et un contexte explicites.
11. Une donnée absente, inconnue, périmée ou contradictoire ne devient pas une valeur affirmative.
12. La validité structurelle ne prouve ni la qualité métier, ni l'ergonomie, ni la légalité, ni la sécurité.

Les tests du prototype cherchent des contre-exemples : relation orpheline, transition inconnue, composant arbitraire, binding invalide, référence non résolue. La validation structurelle est une preuve limitée sur les données et le validateur testés, pas une preuve de qualité de la pratique.

## 5. Moment décisionnel et ergonomie

Chaque composant devrait pouvoir déclarer sa finalité, audience, liens métier, processus/étape, conditions de visibilité, fraîcheur/provenance, actions autorisées et contrat d'accessibilité. Le MVP offre un aperçu assemblé ; il ne prétend pas calculer le moment optimal. Cela demande scénarios, observation du travail réel, tests utilisateurs et mesures de charge cognitive, compréhension, erreurs et délais de décision.

## 6. Messages et coopération

La collaboration temps réel complète peut attendre, mais le modèle de message doit exister dès le départ. Un message métier comprend identifiant/type/version, expéditeur, destinataires, sujet/contenu, références de contexte, visibilité (privé, équipe, organisation, externe), date, fil/réponse, provenance et statut de transport.

Le prototype décrit ces contrats mais ne fournit pas encore de transport inter-utilisateur. L'export/import du modèle n'est pas une messagerie. La prochaine tranche doit connecter un service déjà autorisé ou un mécanisme de partage contrôlé. Yjs et les CRDT peuvent aider à la coédition et à l'offline, mais ne règlent pas l'autorité, les permissions ou la gouvernance des espaces partagés.

## 7. Choix d'interopérabilité

- JSON Schema 2020-12 pour la validation structurelle et les annotations.
- A2UI comme source d'inspiration pour les catalogues de composants natifs, les bindings et actions contrôlées ; pas d'obligation de reprendre le protocole.
- BPMN/DMN pour exporter/importer certains profils de processus et décisions, sans universaliser ces notations.
- OpenAPI/JSON Schema pour les contrats de connecteurs.
- Yjs à évaluer plus tard pour la coédition hors ligne, avec une analyse préalable des droits et conflits.

Sources primaires :
- https://json-schema.org/draft/2020-12
- https://json-schema.org/draft/2020-12/json-schema-validation
- https://a2ui.org/concepts/components/
- https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md
- https://docs.yjs.dev/getting-started/working-with-shared-types
- https://docs.yjs.dev/getting-started/allowing-offline-editing

## 8. Périmètre MVP

Inclus : dictionnaire métier, propriétés et relations ; processus et étapes/acteurs/décisions ; composition de vues avec catalogue limité ; bindings ; aperçu ; validation structurelle ; persistance locale ; import/export ; contrats de messages contextualisés.

Différé : moteur générique d'exécution de processus, moteur de règles complet, génération LLM en production, coédition temps réel, transport universel de messages, gestion complète des droits multi-organisations, marketplace, preuve formelle de la qualité métier ou ergonomique.

## 9. Cas démonstrateur

Le domaine de la mutualisation d'expertise relie Organisations, Besoins, Offres et Messages. Un parcours reçoit une demande, clarifie le contexte, explore les offres, prend une décision humaine, échange une proposition puis capitalise le résultat. Ce fil rouge vérifie que le dictionnaire, le processus et l'interface restent connectés.

## 10. Évaluation

Un expert doit définir un premier dictionnaire sans code, exprimer un parcours réel, assembler une vue utile, comprendre/corriger les références incohérentes et transmettre son modèle à un collègue. Mesurer temps de modélisation, erreurs de compréhension, fidélité au travail réel, corrections, ergonomie et capacité de reprise par une autre personne.

Le prototype est un éditeur déclaratif local, pas un moteur d'exécution ni une plateforme collaborative. Ses contrôles vérifient un ensemble limité d'invariants ; ils ne prouvent pas la complétude du dictionnaire, la justesse du processus, la pertinence d'une décision ni la qualité ergonomique.
