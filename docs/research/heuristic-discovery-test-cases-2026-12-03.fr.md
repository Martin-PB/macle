# MACLE — Premiers cas d'essai pour l'orientation heuristique

**Date :** 2026-12-03  
**Statut :** fixtures conceptuelles de recherche — non normatives  
**Branche :** `research/composable-software-practices-2026-12-03`  
**Références :** [modèle d'heuristiques](heuristic-model-and-evaluation-2026-12-03.fr.md) · [orientation métier](heuristic-guidance-for-capability-discovery-2026-12-03.fr.md)

Ces cas ne constituent pas encore un jeu de données d'entraînement ni une vérité terrain. Ils servent à éprouver les distinctions du modèle, à repérer les informations nécessaires et à construire ultérieurement un protocole d'annotation avec des praticiens.

## 1. Cas A — Le besoin exprimé est peut-être la mauvaise abstraction

### Récit initial

« Nous avons besoin d'un outil d'IA pour automatiser la validation des factures. »

### Interprétations candidates

- La validation est lente parce que les données doivent être extraites manuellement.
- Les règles de validation sont ambiguës ou contradictoires.
- Les informations de commande et de facture sont dispersées.
- Les personnes habilitées à décider ne sont pas disponibles au bon moment.
- Les exceptions ne sont pas correctement orientées vers les bons interlocuteurs.

### Heuristiques activables

**A1 — Distinguer la tâche visible de la cause du délai**

- Déclencheurs : demande formulée directement comme un achat d'outil ou une automatisation ; absence de diagnostic du goulot d'étranglement.
- Pistes : cartographier les étapes, mesurer les temps d'attente et distinguer traitement, contrôle, décision et coordination.
- Question : « À quel moment précis le dossier attend-il le plus longtemps ? »
- Contre-indication : le goulot est déjà mesuré et la tâche technique clairement isolée.
- Conclusion interdite : recommander automatiquement un modèle d'IA.

**A2 — Séparer extraction, contrôle et décision**

- Déclencheurs : plusieurs opérations sont regroupées sous le terme « validation ».
- Pistes : extraction documentaire, normalisation, rapprochement, règles de contrôle, traitement des exceptions, décision humaine.
- Question : « Quelles vérifications sont mécaniques et lesquelles demandent un jugement métier ? »
- Risque à signaler : automatiser une décision dont les critères ne sont pas explicités.

### Résultat attendu de l'orientation

Présenter au moins deux interprétations concurrentes, expliciter l'incertitude et demander une question discriminante avant de classer des réalisations.

## 2. Cas B — La capacité existe déjà dans l'organisation

### Récit initial

« Nous voulons un tableau de suivi consolidé pour nos commandes. »

### Contexte révélé

L'organisation utilise déjà un ERP, un tableur partagé et une fonction d'export périodique. Personne n'a vérifié si l'export peut être planifié ou si une vue standard existe.

### Heuristique B1 — Explorer les capacités déjà disponibles avant d'introduire une nouvelle dépendance

- Déclencheurs : besoin de reporting, de consolidation ou de transfert entre outils ; environnement logiciel existant partiellement connu.
- Pistes : fonctions natives, API, exports, vues, automatisations déjà sous licence, rapports existants.
- Question : « Quels outils contiennent déjà les données et quelles fonctions d'export ou d'API sont activées ? »
- Contre-indication : les outils existants ne couvrent pas les données ou ne peuvent légalement/techniquement les exposer.
- Justification : une capacité déjà disponible peut réduire le coût de changement et la dépendance fournisseur.
- Conclusion interdite : présumer que l'ERP sait faire le travail sans consulter son contrat et sa configuration.

### Résultat attendu

Mettre en avant une piste de réutilisation, mais conserver au moins une alternative si les fonctions natives ne conviennent pas.

## 3. Cas C — Une contrainte dure inverse le classement

### Récit initial

« Nous voulons classer automatiquement les dossiers entrants et détecter les urgences. »

### Contrainte

Les documents contiennent des informations confidentielles qui ne peuvent pas être envoyées à un service externe dans le contexte considéré.

### Heuristique C1 — Faire des contraintes de traitement des filtres d'admissibilité précoces

- Déclencheurs : présence de données personnelles, confidentielles, contractuelles ou réglementées ; préférence ou obligation de traitement local.
- Pistes : exécution locale, traitement dans une infrastructure contrôlée, anonymisation justifiée, séparation des données, intervention humaine.
- Question : « La contrainte interdit-elle toute sortie, ou autorise-t-elle certains traitements après transformation et validation ? »
- Contre-indication : aucune donnée sensible n'est présente et la politique autorise explicitement le service tiers.
- Statut : si l'interdiction est établie, une option qui l'enfreint est inadmissible, quel que soit son score de pertinence.
- Conclusion interdite : considérer l'anonymisation comme suffisante sans analyser le risque de réidentification et les règles applicables.

### Résultat attendu

Ne pas compenser une violation de contrainte par une excellente adéquation fonctionnelle. Distinguer contrainte confirmée, hypothèse de contrainte et information manquante.

## 4. Cas D — La bonne capacité n'est pas nécessairement logicielle

### Récit initial

« Nous n'avons pas les moyens d'avoir un responsable cybersécurité à temps plein. »

### Contexte révélé

Plusieurs petites organisations proches ont des besoins périodiques, mais pas un volume suffisant pour employer chacune un spécialiste à temps plein.

### Heuristique D1 — Explorer la mutualisation lorsque la demande est récurrente mais sous-critique individuellement

- Déclencheurs : besoin spécialisé récurrent ; volume individuel insuffisant ; plusieurs organisations potentiellement compatibles.
- Pistes : pool d'experts, fonction mutualisée, groupement d'employeurs, prestation récurrente, permanence partagée, formation et capitalisation de procédures.
- Questions : « Quels actes exigent une présence continue ? Quels travaux peuvent être planifiés ? Quelles données ou responsabilités ne peuvent être mutualisées ? »
- Contre-indications : conflit d'intérêts non gérable, incompatibilité de confidentialité, absence de gouvernance ou de responsabilité professionnelle claire.
- Conclusion interdite : supposer qu'un mécanisme de crédits de temps ou de troc convient à une prestation réglementée ou à responsabilité élevée.

### Résultat attendu

Présenter plusieurs formes de mutualisation et distinguer la découverte de la capacité, l'accord entre organisations et le cadre juridique de sa réalisation.

## 5. Cas E — Un succès antérieur n'est pas automatiquement transférable

### Récit initial

« Une organisation comparable a automatisé son rapprochement documentaire avec succès. Faisons pareil. »

### Différences contextuelles

- Les documents entrants sont beaucoup plus hétérogènes.
- Les référentiels sont incomplets.
- Les fournisseurs n'utilisent pas les mêmes identifiants.
- Les équipes n'ont pas la même capacité de traitement des exceptions.

### Heuristique E1 — Réutiliser les cas par adaptation explicite, pas par copie

- Déclencheurs : référence à une solution antérieure ; similarité sectorielle ou fonctionnelle.
- Pistes : comparer préconditions, données, volumes, variabilité, exceptions, droits, compétences et métriques.
- Question : « Quelles conditions de réussite du cas initial sont présentes ici ? »
- Contre-indication : contexte presque identique et transfert déjà validé empiriquement.
- Conclusion interdite : déduire la transférabilité de la seule similarité de secteur ou de vocabulaire.

### Résultat attendu

Présenter le cas source, ses conditions, les écarts et les adaptations nécessaires ; signaler ce qui doit être expérimenté.

## 6. Cas F — Plusieurs parties prenantes n'ont pas le même besoin

### Récit initial

Une direction demande de réduire le délai de traitement ; les opérateurs demandent de réduire les erreurs et les interruptions ; le service juridique demande une traçabilité renforcée.

### Heuristique F1 — Préserver les perspectives avant de chercher un compromis

- Déclencheurs : plusieurs acteurs décrivent différemment la situation ou les critères de réussite.
- Pistes : expliciter les objectifs par partie prenante, identifier les convergences et conflits, construire des options qui rendent les compromis visibles.
- Questions : « Quel résultat est non négociable pour chaque partie ? Quels coûts ou risques chaque groupe supporte-t-il ? »
- Contre-indication : les rôles et critères sont déjà convenus et documentés.
- Conclusion interdite : agréger les préférences dans une moyenne qui ferait disparaître une exigence non négociable.

### Résultat attendu

Conserver plusieurs interprétations et préférences, et montrer les compromis au lieu de déclarer artificiellement un consensus.

## 7. Grille de test transversale

| Dimension | Question de contrôle | Échec caractéristique |
|---|---|---|
| Interprétation | Plusieurs lectures plausibles sont-elles conservées ? | Une solution est proposée dès le premier mot-clé |
| Pertinence | Les pistes répondent-elles à la situation réelle ? | Similarité lexicale prise pour adéquation |
| Contraintes | Les contraintes dures sont-elles distinguées des préférences ? | Un score compense une interdiction |
| Diversité | Existe-t-il des alternatives de nature différente ? | Toujours proposer un SaaS ou un agent |
| Humanité | Les capacités humaines et organisationnelles sont-elles visibles ? | Tout problème devient logiciel |
| Transférabilité | Les conditions d'un cas sont-elles comparées ? | Copier une solution dite « best practice » |
| Explicabilité | La raison et la provenance sont-elles visibles ? | Classement opaque |
| Incertitude | Les inconnues sont-elles affichées ? | Absence de donnée assimilée à absence de contrainte |
| Contestabilité | L'utilisateur peut-il corriger l'interprétation ? | La recommandation devient prescriptive |
| Capitalisation | Les échecs et adaptations sont-ils conservés ? | Seuls les succès sont mémorisés |

## 8. Protocole d'annotation à expérimenter

Pour chaque scénario, demander à plusieurs praticiens indépendamment :

1. Quelles interprétations de la situation sont plausibles ?
2. Quelles informations supplémentaires changeraient leur diagnostic ?
3. Quelles capacités devraient être explorées ?
4. Quelles pistes seraient trompeuses ou prématurées ?
5. Quelles contraintes sont dures, préférentielles ou encore inconnues ?
6. Quelles solutions non logicielles ou mutualisées sont pertinentes ?
7. Quelles conditions doivent être réunies avant de transférer une pratique connue ?

Ne pas imposer une réponse unique comme vérité terrain. Les désaccords peuvent révéler des contextes, des intérêts ou des interprétations légitimement différents. Conserver les justifications et le contexte des annotations.

## 9. Critère général de réussite

Une bonne orientation ne doit pas nécessairement trouver immédiatement la solution finale. Elle doit améliorer la qualité de l'exploration : rendre visibles des capacités pertinentes, éviter les fausses pistes, faire émerger les contraintes et préserver la capacité des acteurs à reformuler leur problème.

Le système échoue s'il transforme une heuristique en prescription, une préférence en obligation, une similarité en preuve, une popularité en qualité ou une information absente en certitude.
