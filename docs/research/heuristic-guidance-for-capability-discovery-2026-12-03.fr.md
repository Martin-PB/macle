# MACLE — Heuristiques d'orientation et découverte de capacités métier

**Date :** 2026-12-03  
**Statut :** dossier de recherche complémentaire — hypothèses à éprouver, non normatif  
**Branche :** `research/composable-software-practices-2026-12-03`  
**Document associé :** [Composition sémantique de capacités computationnelles](semantic-composition-of-computational-capabilities-2026-12-03.fr.md)

## 1. Pourquoi une fonction d'orientation est nécessaire

La théorie de la composition et la propagation des propriétés répondent à une question : étant donné des capacités et une composition envisagée, que peut-on en déduire ?

MACLE doit aussi répondre à une question qui précède souvent la conception : **face à une situation de travail ou à un besoin métier, quelles capacités serait-il pertinent d'examiner, de mobiliser ou de combiner ?**

L'architecte métier ne connaît pas nécessairement le vocabulaire informatique, les familles d'algorithmes, les composants disponibles ni les formes de composition possibles. Il peut partir d'un problème formulé en langage courant, d'une pratique existante, d'un irritant, d'un objectif local, d'une contrainte organisationnelle ou d'un exemple de résultat attendu. Le système doit l'aider à explorer l'espace des possibles sans exiger qu'il fournisse d'emblée une spécification technique complète.

Cette fonction d'orientation n'est pas un simple moteur de recherche dans un catalogue. Elle doit relier :
- les situations, problèmes et pratiques décrits par les personnes ;
- les capacités abstraites susceptibles d'y contribuer ;
- leurs réalisations concrètes (logiciels, services, personnes, équipes, procédures, ressources) ;
- les conditions d'accès et d'usage ;
- les compositions envisageables ;
- les propriétés et limites qui résulteraient de ces compositions.

## 2. Deux fonctions complémentaires, deux régimes de justification

Il faut distinguer sans les isoler :

### 2.1 Analyse sémantique et dérivation

À partir de contrats, de modèles et d'une structure de composition, l'analyse cherche à établir des compatibilités et à dériver des propriétés. Ses conclusions doivent être justifiées par des règles explicites, des hypothèses et un statut épistémique identifiable.

### 2.2 Orientation heuristique et exploration

À partir d'une description incomplète du travail à accomplir, l'orientation propose des pistes : capacités candidates, questions à poser, réalisations à examiner, adaptations possibles, compositions alternatives ou personnes à solliciter.

Une heuristique peut être utile sans être une loi universelle. Elle peut provenir d'une régularité empirique, d'une pratique professionnelle, d'un retour d'expérience, d'une analogie, d'une préférence déclarée ou d'une règle de conception. Elle doit donc être présentée comme une raison d'explorer une piste, jamais comme une preuve de compatibilité ou une garantie de résultat.

Une recommandation peut être excellente pour ouvrir une exploration tout en restant insuffisante pour autoriser une exécution.

## 3. Ce que l'architecte métier doit pouvoir exprimer

L'entrée ne devrait pas être limitée à une liste de fonctions attendues. Plusieurs portes d'entrée doivent coexister :

- **Situation de travail** : « Nous recevons chaque semaine des dossiers incomplets provenant de plusieurs partenaires. »
- **Difficulté ou irritant** : « Les équipes ressaisissent les mêmes informations dans trois outils. »
- **Résultat recherché** : « Je voudrais disposer d'une vue consolidée avant la réunion de décision. »
- **Pratique existante** : description d'une séquence de travail, y compris les arbitrages et interventions humaines.
- **Ressource ou capacité connue** : « Nous avons déjà un ERP, un tableur et une personne experte de ce sujet. »
- **Contrainte** : budget, délai, confidentialité, localisation des données, compétence disponible, dépendance fournisseur.
- **Exemple ou contre-exemple** : un dossier traité avec succès, un résultat insatisfaisant, un cas qui ne doit pas être automatisé.

Le dialogue d'orientation aide à préciser progressivement le problème. Il ne doit pas supposer qu'une intention parfaitement formée existe avant l'échange : la compréhension du besoin peut évoluer au contact des capacités découvertes, des contraintes révélées et des désaccords entre parties prenantes.

## 4. Familles d'heuristiques candidates

Les familles ci-dessous sont des hypothèses de travail. Elles peuvent se combiner, se contredire et varier selon les domaines.

### 4.1 Heuristiques par analogie de pratique

Repérer des pratiques déjà rencontrées dans des contextes comparables : rapprochement, tri, contrôle, planification, coordination, synthèse, arbitrage, suivi, transmission, etc.

L'analogie doit porter sur les mécanismes réellement pertinents, pas seulement sur la ressemblance des mots. Deux organisations qui parlent de « validation » peuvent désigner des opérations et responsabilités très différentes.

### 4.2 Heuristiques par décomposition du travail

Aider à distinguer les opérations qui composent une situation : collecter, extraire, transformer, rapprocher, calculer, classer, prioriser, décider, notifier, archiver, expliquer, faire valider.

Cette décomposition est exploratoire et révisable. Elle ne doit pas imposer un workflow linéaire : certaines opérations sont parallèles, itératives, opportunistes ou déclenchées par des événements ; certaines sont des décisions humaines plutôt que des calculs.

### 4.3 Heuristiques par propriétés recherchées

Partir d'une propriété souhaitée ou redoutée :
- réduire les délais ;
- conserver une validation humaine ;
- éviter les doubles saisies ;
- assurer la traçabilité ;
- préserver la confidentialité ;
- obtenir une réponse reproductible ;
- tolérer les indisponibilités ;
- limiter les coûts ou les quotas ;
- rendre explicites les incertitudes.

Ces propriétés orientent vers des familles de capacités et permettent aussi d'écarter des solutions séduisantes mais inadaptées.

### 4.4 Heuristiques par contraintes et exclusions

Une contrainte forte peut être plus discriminante qu'une fonctionnalité recherchée : données interdites de sortie, absence de droit d'écriture, fonctionnement hors ligne, latence maximale, langue, accessibilité, licence, compétence de maintenance disponible.

L'orientation doit faire remonter les incompatibilités probables tôt, sans transformer une information manquante en exclusion certaine.

### 4.5 Heuristiques par complémentarité

Chercher des capacités qui comblent les lacunes d'une capacité déjà disponible : OCR avec validation humaine, extraction avec rapprochement référentiel, modèle probabiliste avec règle déterministe, calcul avec visualisation, outil numérique avec expertise métier.

La complémentarité ne garantit pas la composabilité. Les contrats et les propriétés de l'ensemble doivent ensuite être analysés.

### 4.6 Heuristiques par substitution et alternatives

Pour une capacité donnée, proposer des réalisations ou approches alternatives : service distant, logiciel installé, script local, procédure manuelle, prestation ponctuelle, ressource mutualisée, développement spécifique.

La comparaison doit rendre visibles les différences de coût, délai, contrôle, réversibilité, dépendance, confidentialité, qualité, maintenabilité et disponibilité.

### 4.7 Heuristiques par mutualisation et coopération

Identifier les situations dans lesquelles plusieurs personnes ou organisations pourraient partager une capacité, une expertise ou une ressource :
- compétence rare mobilisable ponctuellement ;
- fonction support mutualisée ;
- pool de spécialistes ;
- prêt ou échange temporaire de compétences ;
- capitalisation de pratiques entre organisations ;
- coopération récurrente ou ponctuelle.

L'orientation doit également considérer les conditions de réciprocité, de gouvernance, de rémunération ou d'échange, de responsabilité et de protection des informations. Elle ne doit pas présumer que toute capacité disponible est librement partageable.

### 4.8 Heuristiques par apprentissage issu des usages

Les compositions réellement utilisées, adaptées, abandonnées ou corrigées peuvent enrichir les recommandations. Mais un usage fréquent ne constitue pas en soi une preuve de qualité : les données d'usage sont biaisées par la visibilité, les habitudes, les coûts de changement et les rapports de pouvoir.

Les retours doivent être contextualisés et distinguer satisfaction, efficacité observée, conformité aux contraintes et qualité démontrée.

## 5. Une recommandation doit expliquer son raisonnement

Chaque suggestion devrait exposer, à un niveau compréhensible :
- **pourquoi** cette capacité est proposée ;
- **à quel aspect** de la situation elle pourrait répondre ;
- **sur quelle base** repose la suggestion (contrat, analogie, retour d'expérience, règle experte, usage observé, similarité descriptive) ;
- **quelles informations manquent** ;
- **quelles hypothèses** sont nécessaires ;
- **quels risques ou incompatibilités** sont déjà visibles ;
- **quelles alternatives** méritent comparaison ;
- **quelle prochaine question ou expérimentation** permettrait de progresser.

Éviter le score unique opaque. Un classement peut aider à prioriser, mais les dimensions doivent rester inspectables : adéquation fonctionnelle, compatibilité sémantique, contraintes, coût, disponibilité, confiance dans les informations, proximité avec les pratiques existantes, potentiel de réutilisation.

Une recommandation doit pouvoir être contestée, corrigée et enrichie par l'architecte métier.

## 6. Heuristiques, règles, preuves : ne pas confondre les statuts

Proposition de typologie :

| Type | Exemple | Force de justification |
|---|---|---|
| Règle formelle | Une interface ne satisfait pas le protocole requis | Déduction dans un modèle explicite |
| Garantie contractuelle | La réalisation garantit une borne sous conditions | Engagement ou preuve associée au contrat |
| Heuristique experte | Pour ce type de rapprochement, examiner d'abord les référentiels existants | Expérience contextualisée |
| Régularité empirique | Dans des cas comparables, cette combinaison a souvent réduit la ressaisie | Observation documentée, portée limitée |
| Analogie | Cette pratique ressemble à un cas déjà résolu | Similarité à examiner |
| Préférence | L'équipe préfère une solution locale | Choix humain contextualisé |
| Hypothèse exploratoire | Une mutualisation pourrait être viable entre ces structures | Proposition à tester |

Le système doit préserver la provenance, la date, le contexte, l'auteur ou la source, le domaine de validité et le niveau de confiance associé à chaque heuristique. Une heuristique peut devenir obsolète ou être contredite par un cas nouveau.

Les heuristiques ne doivent jamais affaiblir silencieusement une contrainte formelle, une interdiction ou une exigence de sécurité.

## 7. Un processus d'orientation non linéaire

Un parcours possible, sans en faire un pipeline obligatoire :

1. Accueillir une description libre d'une situation.
2. Reformuler les éléments compris et signaler les ambiguïtés.
3. Identifier plusieurs interprétations possibles plutôt que figer trop tôt le besoin.
4. Explorer des pratiques, opérations et capacités candidates.
5. Faire apparaître les ressources déjà disponibles dans l'environnement de travail.
6. Comparer les réalisations et leurs contrats.
7. Proposer des compositions candidates et des adaptations explicites.
8. Analyser les propriétés résultantes et les risques connus.
9. Soumettre les choix structurants à l'architecte métier et aux personnes concernées.
10. Enregistrer les décisions, essais, retours et évolutions de la spécification.

Le parcours peut revenir à n'importe quelle étape. La découverte d'une capacité peut transformer la manière de décrire le problème ; une contrainte peut faire émerger une autre pratique ; un essai peut invalider l'hypothèse initiale.

## 8. Exemple : réduire la ressaisie de factures fournisseurs

Une personne décrit : « Nous recevons des factures par courriel, puis plusieurs collaborateurs recopient les informations dans l'ERP et vérifient les écarts. »

L'orientation pourrait proposer plusieurs pistes, sans imposer une solution :

- extraction documentaire/OCR pour transformer les pièces en données structurées ;
- rapprochement avec les commandes et référentiels existants ;
- détection d'anomalies ou de doublons ;
- intégration ERP, si les droits et interfaces le permettent ;
- file de validation humaine pour les cas incertains ;
- tableau de suivi des exceptions et des délais.

Elle devrait aussi demander si les factures arrivent dans des formats stables, si les commandes sont accessibles, quelles erreurs sont les plus coûteuses, qui a autorité pour valider, et si les données peuvent être transmises à un service externe.

Elle pourrait comparer :
- une solution entièrement locale ;
- un service spécialisé distant ;
- une combinaison de briques existantes ;
- une prestation humaine ou mutualisée pour les volumes faibles ou irréguliers.

La composition candidate serait ensuite soumise à l'analyse sémantique : propagation de la stochasticité de l'extraction, traitement des erreurs, idempotence des écritures ERP, traçabilité des transformations, confidentialité des documents, coûts et temps de validation. L'heuristique a guidé la découverte ; elle n'a pas certifié le système.

## 9. Architecture conceptuelle à explorer

Sans figer une architecture technique, on peut distinguer les objets suivants :

- **description de situation** : récit, problème, objectif local, contraintes et exemples ;
- **interprétations candidates** : différentes lectures de la situation, conservant leurs désaccords ;
- **heuristique** : proposition d'orientation avec provenance et domaine de validité ;
- **capacité candidate** : aptitude abstraite pertinente ;
- **réalisation candidate** : logiciel, service, personne, équipe, procédure ou ressource ;
- **composition candidate** : assemblage possible, éventuellement avec adaptateurs ;
- **analyse** : compatibilités, propriétés dérivées, inconnues et risques ;
- **décision et retour** : choix humain, essai, résultat, correction ou abandon.

Il faudra étudier si les heuristiques peuvent être représentées comme des règles conditionnelles, des requêtes de découverte, des exemples indexés, des modèles de classement, des graphes de relations ou une combinaison de ces formes. Aucun format unique n'est présupposé.

## 10. Questions de recherche et critères d'évaluation

Questions ouvertes :

1. Comment orienter à partir d'un récit métier sans le réduire prématurément à une taxonomie ?
2. Comment représenter des interprétations concurrentes d'une même situation ?
3. Comment combiner heuristiques symboliques, analogies, recherche sémantique et retours d'expérience ?
4. Comment expliquer une recommandation et rendre ses fondements contestables ?
5. Comment éviter que les capacités les plus visibles ou les plus commercialisées soient systématiquement favorisées ?
6. Comment intégrer les capacités humaines, les pratiques et les ressources organisationnelles au même espace de découverte que les logiciels, sans les confondre ?
7. Comment tenir compte des contraintes de partage, de souveraineté, de responsabilité et de réciprocité ?
8. Comment mesurer la pertinence des recommandations sans réduire la qualité à un taux de clic ou à une fréquence d'usage ?

Critères d'évaluation possibles :
- pertinence des capacités candidates pour le problème réellement traité ;
- diversité utile des alternatives proposées ;
- capacité à faire émerger une contrainte oubliée ;
- taux de recommandations invalidées par l'analyse formelle ;
- qualité de l'explication et de la provenance ;
- capacité de l'utilisateur à corriger le système ;
- réutilisation effective et transfert entre contextes ;
- absence de dégradation des exigences de sécurité et de confidentialité.

## 11. Hypothèse structurante complémentaire

La colonne vertébrale de MACLE doit donc articuler deux opérations complémentaires :

**A. Orienter la découverte et la conception** : à partir de situations, de pratiques et de contraintes, proposer des capacités, réalisations et compositions candidates au moyen d'heuristiques explicables et révisables.

**B. Analyser les compositions** : à partir de contrats, de modèles sémantiques et de structures d'interconnexion, déterminer les compatibilités et dériver de manière sûre les propriétés des systèmes composés.

La première fonction est exploratoire et abductive au sens large : elle propose des explications et des pistes plausibles à examiner. La seconde est analytique et déductive dans la mesure permise par les modèles. Elles doivent échanger des informations, mais leurs statuts de justification doivent rester distincts.

**Thèse complémentaire : MACLE ne doit pas seulement savoir composer des capacités ; il doit aider les acteurs métier à découvrir quelles capacités valent la peine d'être composées, pourquoi, dans quelles conditions et avec quelles limites.**
