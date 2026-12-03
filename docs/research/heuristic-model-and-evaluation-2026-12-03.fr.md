# MACLE — Modèle de représentation, de combinaison et d'évaluation des heuristiques

**Date :** 2026-12-03  
**Statut :** proposition de modèle de recherche, non normative  
**Branche :** `research/composable-software-practices-2026-12-03`  
**Documents liés :** [heuristiques d'orientation](heuristic-guidance-for-capability-discovery-2026-12-03.fr.md) · [composition sémantique](semantic-composition-of-computational-capabilities-2026-12-03.fr.md)

## 1. Objectif

Le dossier précédent identifie des familles d'heuristiques permettant d'orienter un architecte métier vers des capacités pertinentes. Le présent document avance d'un cran : comment représenter ces heuristiques, les appliquer à une situation, combiner leurs résultats et évaluer leur utilité sans transformer une suggestion en vérité ni réduire toutes les dimensions à un score unique ?

L'objectif n'est pas de spécifier un moteur de recommandation complet. Il est de dégager un modèle testable qui puisse accueillir des règles expertes, des analogies, des cas antérieurs, des contraintes, des recherches sémantiques et, éventuellement, des modèles statistiques.

## 2. Principe directeur : une heuristique est une connaissance opératoire contextualisée

Une heuristique n'est pas seulement une règle « si X alors Y ». Elle relie une situation interprétée à une piste d'action ou d'exploration, dans un domaine de validité et avec une justification limitée.

Forme schématique :

`Situation + Contexte + Indices + Contraintes -> Piste(s) de découverte`

Cette relation ne signifie pas que la piste est nécessairement correcte. Elle signifie qu'au vu de certains indices et dans certaines conditions, il est utile de l'examiner.

Une heuristique devrait être :
- explicite et identifiable ;
- contextualisée, avec domaine de validité et contre-indications ;
- sourcée et attribuée ;
- révisable, versionnée et désactivable ;
- explicable à la personne qui reçoit la suggestion ;
- évaluable sur des cas, sans confondre fréquence d'usage et vérité ;
- distincte des règles formelles et des garanties contractuelles.

## 3. Proposition de fiche d'heuristique

La fiche ci-dessous est un schéma conceptuel, pas encore un format sérialisé imposé.

| Champ | Rôle | Exemple |
|---|---|---|
| Identifiant et version | Identité stable et historique | `heuristic.invoice.reconciliation@1` |
| Formulation | Résumé intelligible | Si des données sont ressaisies depuis plusieurs documents, examiner extraction structurée et rapprochement |
| Famille | Type de raisonnement | Décomposition / complémentarité |
| Situation déclenchante | Motifs qui rendent la piste pertinente | Ressaisie répétée, documents semi-structurés |
| Indices requis | Éléments à observer | Documents entrants, champs cibles, référentiel |
| Contexte | Secteurs, taille, environnement, organisation | Processus achats d'une PME |
| Préconditions | Conditions d'application | Documents accessibles, champs identifiables |
| Contre-indications | Conditions qui affaiblissent ou invalident la piste | Variabilité extrême, absence de référentiel |
| Capacités candidates | Classes de capacités à explorer | OCR, extraction, normalisation, rapprochement |
| Relations de composition suggérées | Enchaînements ou interactions possibles | Extraction -> validation -> rapprochement |
| Questions de clarification | Ce qu'il faut demander | Quel est le taux d'exception ? |
| Justification | Pourquoi la piste est proposée | Répétition d'une saisie structurée |
| Source et provenance | Auteur, étude, expérience, observation | Retour d'expérience identifié |
| Portée et limites | Ce que la fiche ne permet pas de conclure | Ne prouve pas la rentabilité de l'automatisation |
| Statut épistémique | Déclaré, observé, étayé, évalué, contesté | Heuristique experte, corroborée par 3 cas |
| Validité temporelle | Création, révision, expiration éventuelle | Révision annuelle |
| Conditions de partage | Public, organisation, consortium, privé | Interne au réseau |
| Évaluation | Cas testés, succès, échecs, biais connus | 8 cas, 2 contre-exemples |
| Gouvernance | Responsable, approbation, retrait | Équipe métier |

Une heuristique peut produire plusieurs capacités candidates, plusieurs questions, ou simplement inviter à requalifier le problème. Elle n'est pas obligée de produire une solution.

## 4. Ne pas confondre heuristique, préférence, contrainte et règle

Ces objets ont des rôles différents :

- **Contrainte dure** : condition qui doit être satisfaite pour qu'une option soit admissible dans le contexte considéré (par exemple interdiction de transmettre des données à un tiers).
- **Préférence** : dimension que l'acteur souhaite favoriser, éventuellement négociable (par exemple préférence pour un déploiement local).
- **Heuristique** : piste qui mérite examen compte tenu d'indices et d'expérience (par exemple rechercher d'abord une fonction déjà présente dans l'ERP).
- **Règle formelle** : conclusion valide dans un modèle explicite (par exemple incompatibilité de protocole établie par les types de session).
- **Garantie** : engagement ou propriété démontrée sous hypothèses (par exemple borne de latence garantie par un contrat et son environnement).
- **Observation** : fait rapporté ou mesuré dans un contexte précis.

Une heuristique ne peut pas rendre admissible une option qui viole une contrainte dure. Une préférence ne doit pas être présentée comme une obligation. Une observation locale ne doit pas devenir une loi générale.

## 5. Processus d'orientation : de la situation aux alternatives

Un mécanisme de découverte peut être organisé en étapes révisables, plutôt qu'en pipeline rigide.

### 5.1 Construire plusieurs interprétations

À partir du récit métier, produire une ou plusieurs lectures structurées, en conservant :
- les faits explicitement décrits ;
- les interprétations possibles ;
- les ambiguïtés ;
- les contradictions entre interlocuteurs ;
- les éléments inconnus ;
- les contraintes déclarées et celles à vérifier.

Exemple : « les factures prennent trop de temps » peut signifier saisie manuelle, contrôles redondants, attente d'approbation, mauvaise qualité des documents, litiges fournisseurs ou manque de visibilité. Ces interprétations ne conduisent pas aux mêmes capacités.

### 5.2 Générer des pistes par plusieurs voies

Il est préférable d'utiliser plusieurs mécanismes de découverte complémentaires :

1. **Recherche lexicale** : retrouver les capacités et pratiques décrites avec des termes proches.
2. **Recherche sémantique** : retrouver des descriptions proches malgré un vocabulaire différent.
3. **Recherche structurée** : filtrer par types d'entrées/sorties, effets, ressources, autorisations, contexte et propriétés.
4. **Règles heuristiques** : activer les fiches dont les déclencheurs sont présents.
5. **Raisonnement par cas** : retrouver des situations antérieures comparables et leurs adaptations.
6. **Exploration de graphe** : suivre les relations entre opérations, capacités, réalisations, pratiques et compositions.
7. **Suggestion générative** : proposer des hypothèses nouvelles, toujours marquées comme telles et vérifiées avant d'être versées au catalogue.

Aucune méthode isolée ne doit gouverner toute la découverte. Les méthodes apprennent ou capturent des choses différentes.

### 5.3 Développer et critiquer les options

Pour chaque piste, MACLE peut :
- demander une précision ciblée ;
- rechercher une capacité complémentaire ;
- proposer une solution non logicielle ou humaine ;
- suggérer une décomposition différente ;
- identifier une contrainte oubliée ;
- proposer un contre-exemple ;
- comparer une solution existante et une solution nouvelle ;
- signaler les informations insuffisantes pour conclure.

L'architecte métier doit pouvoir dire « cette interprétation est fausse », « cette piste est intéressante mais impossible ici », « je veux examiner une alternative plus simple » ou « nous n'avions pas formulé le problème ainsi ».

## 6. Combiner les recommandations sans score total trompeur

Un score unique risque de mélanger des dimensions qui ne sont pas substituables. Une excellente adéquation fonctionnelle ne compense pas une violation de confidentialité. Une solution très populaire n'est pas nécessairement disponible. Une réalisation peu connue peut être la seule à satisfaire une contrainte forte.

Proposition : une évaluation en plusieurs étages.

### Étage 1 — Admissibilité

Écarter ou marquer comme conditionnelles les options qui violent une contrainte dure établie. Distinguer « interdit », « incompatible », « condition non satisfaite » et « information inconnue ».

### Étage 2 — Adéquation multidimensionnelle

Conserver un vecteur de dimensions, plutôt qu'un scalaire :
- adéquation au problème interprété ;
- compatibilité sémantique et comportementale ;
- adéquation au contexte ;
- satisfaction des préférences ;
- coût total et coût de changement ;
- disponibilité et délai ;
- maintenabilité et réversibilité ;
- confidentialité, sécurité et souveraineté ;
- qualité des informations disponibles ;
- effort humain et organisationnel requis.

### Étage 3 — Diversification raisonnée

Présenter un petit ensemble d'alternatives réellement différentes :
- solution la plus simple ;
- solution la plus réversible ;
- solution locale ou souveraine ;
- solution utilisant des ressources déjà disponibles ;
- solution mutualisée ;
- solution avec intervention humaine ;
- piste exploratoire moins évidente.

La diversité ne doit pas devenir une obligation artificielle : les alternatives doivent rester pertinentes.

### Étage 4 — Explication et arbitrage

Montrer les raisons, compromis, hypothèses et incertitudes. L'architecte métier ou le collectif choisit, ajuste les préférences et peut demander une autre exploration.

Un classement peut être proposé à titre indicatif, mais son mode de calcul et ses limites doivent être visibles. Il ne doit jamais masquer les contraintes dures ni agréger des valeurs non comparables sans justification.

## 7. Le problème de la découverte : éviter le biais de visibilité

Un catalogue de capacités n'est jamais un espace neutre. Les fournisseurs connus, les grandes plateformes, les composants déjà installés et les offres les mieux référencées sont plus faciles à retrouver. Les capacités locales, artisanales, humaines, mutualisées ou émergentes risquent d'être invisibles.

MACLE doit étudier au moins :
- le biais de popularité et l'effet boule de neige des interactions ;
- le biais d'exposition (ne pas avoir vu une option ne signifie pas l'avoir rejetée) ;
- la concentration de la visibilité chez quelques fournisseurs ;
- la sous-représentation des petites organisations et des pratiques non standardisées ;
- les barrières linguistiques et sectorielles ;
- la confusion entre qualité des métadonnées et qualité réelle ;
- les effets de boucle : les recommandations d'hier influencent les données qui feront les recommandations de demain.

Mesures à expérimenter :
- couverture du catalogue et exposition des capacités peu visibles ;
- diversité des fournisseurs, types de réalisation et familles de capacités ;
- taux de découverte de solutions locales ou non marchandes pertinentes ;
- répartition des demandes et opportunités entre acteurs ;
- possibilité de corriger les données et de contester une recommandation ;
- analyse par catégorie de participant, avec précautions de confidentialité et de droit.

La diversification doit élargir l'exploration sans imposer une parité artificielle ni sacrifier la pertinence.

## 8. Apprentissage à partir des cas : mémoriser les adaptations, pas seulement les succès

Un cas devrait conserver :
- la situation initialement décrite ;
- les interprétations envisagées ;
- les contraintes et préférences ;
- les capacités et réalisations examinées ;
- les options retenues et rejetées ;
- les adaptations et compositions tentées ;
- les résultats observés ;
- les effets inattendus et échecs ;
- les conditions contextuelles ;
- les raisons d'abandon ou de réussite ;
- les personnes ou organisations ayant autorisé la capitalisation.

Il faut distinguer :
- un cas **terminé** ;
- un cas **évalué** ;
- un cas **réussi selon un critère défini** ;
- un cas **transférable** à un autre contexte ;
- un cas **réutilisé** avec adaptation ;
- un cas **réfutant** une heuristique.

Un succès ponctuel ne prouve pas qu'une pratique est transférable. Un échec peut être très informatif s'il révèle une précondition oubliée. La capitalisation doit respecter les droits, la confidentialité et les choix des contributeurs.

## 9. Évaluer les heuristiques et les recommandations

Une évaluation sérieuse doit porter à la fois sur la qualité de la découverte et sur les conséquences réelles.

### 9.1 Évaluation hors ligne

Construire un jeu de cas annotés par des praticiens, avec :
- plusieurs interprétations admissibles ;
- capacités pertinentes connues ;
- contraintes dures ;
- alternatives non pertinentes ;
- informations manquantes ;
- cas limites et contre-exemples.

Mesures possibles :
- rappel des capacités jugées pertinentes ;
- précision des suggestions ;
- couverture des familles et des réalisations ;
- diversité et nouveauté ;
- taux de violations de contraintes ;
- qualité des explications ;
- calibration des niveaux de confiance, lorsque probabilités il y a ;
- taux de pistes utiles mais inattendues, évaluées par les praticiens.

### 9.2 Évaluation en situation

Observer si MACLE :
- fait émerger des possibilités pertinentes ;
- réduit le temps de cadrage sans précipiter la décision ;
- révèle des contraintes ou risques oubliés ;
- améliore la qualité des compositions conçues ;
- aide à mobiliser des capacités existantes ;
- facilite la mutualisation et le transfert de pratiques ;
- préserve la capacité de décision des personnes.

Les métriques quantitatives doivent être complétées par des observations qualitatives et des entretiens.

### 9.3 Tests de robustesse

Tester les recommandations sous :
- récit incomplet ;
- vocabulaire non technique ;
- plusieurs interprétations concurrentes ;
- données contradictoires ;
- contraintes qui changent ;
- catalogue pauvre ou biaisé ;
- capacités nouvelles ou inconnues ;
- contexte organisationnel différent ;
- demande formulée par plusieurs acteurs en désaccord.

Une bonne orientation ne doit pas seulement réussir les cas faciles. Elle doit savoir exprimer son incertitude et demander la bonne précision.

## 10. Petit banc d'essai : cinq situations discriminantes

Ces scénarios peuvent servir de premier jeu de tests qualitatifs.

### Cas A — Le mauvais problème apparent

Récit : « Il nous faut un outil pour automatiser la validation des factures. »

Découverte : la cause principale est peut-être l'absence de référentiel partagé ou une règle de validation ambiguë. Une recommandation immédiate d'OCR/IA serait prématurée.

**Test :** le système explore-t-il plusieurs interprétations avant de recommander une brique ?

### Cas B — La capacité déjà disponible

Récit : « Nous avons besoin d'un tableau de suivi consolidé. »

Contexte : l'ERP et le tableur disposent déjà des données nécessaires ; une fonction d'export existe mais reste inconnue.

**Test :** le système recherche-t-il d'abord les capacités et ressources existantes avant de suggérer un nouvel achat ?

### Cas C — La contrainte qui renverse le classement

Récit : « Nous voulons classer automatiquement les dossiers. »

Contrainte : les données ne peuvent pas sortir du système local.

**Test :** une solution distante populaire est-elle écartée ou marquée inadmissible, même si son adéquation fonctionnelle est excellente ?

### Cas D — La capacité humaine oubliée

Récit : « Nous n'avons pas les moyens d'avoir un responsable cybersécurité à temps plein. »

**Test :** le système découvre-t-il un pool mutualisé, un groupement d'employeurs, une prestation récurrente ou un expert ponctuel, au lieu de ne proposer que des logiciels ?

### Cas E — Le succès non transférable

Récit : une autre organisation a automatisé son rapprochement documentaire avec succès.

Différence : les documents du nouvel environnement sont beaucoup moins standardisés et les référentiels incomplets.

**Test :** le système identifie-t-il les conditions qui empêchent de transposer directement le cas ?

## 11. Relations avec les fondements théoriques

Les travaux de recommandation fondée sur la connaissance sont un point d'appui direct. Uta et al. (2024) distinguent notamment les approches par contraintes et par cas, ainsi que les recommandations conversationnelles, hybrides et de groupe. Leur domaine d'exemple est le choix de services logiciels : c'est proche de certains besoins MACLE, mais le périmètre MACLE est plus large puisqu'il inclut des pratiques, des personnes, des capacités organisationnelles et des compositions inédites.

Les familles à examiner :

- **Knowledge-based recommendation** : exploiter explicitement les connaissances sur les besoins, les objets recommandés et les règles de recommandation.
- **Constraint-based recommendation** : rechercher des options satisfaisant des contraintes et préférences.
- **Case-based reasoning** : retrouver des situations antérieures et adapter leurs solutions.
- **Conversational recommendation** : acquérir et réviser les préférences au fil du dialogue.
- **Critiquing-based recommendation** : permettre à l'utilisateur de critiquer une option et de faire évoluer l'exploration.
- **Group recommendation** : représenter les préférences et désaccords de plusieurs parties prenantes sans les écraser dans une moyenne.
- **Multi-objective recommendation** : traiter les compromis entre pertinence, diversité, nouveauté, équité et couverture.
- **Information retrieval and semantic search** : retrouver des ressources à partir de descriptions lexicales, conceptuelles et structurées.

Aucune de ces familles ne couvre seule l'orientation MACLE. La piste la plus plausible est un système hybride et explicable, avec une place importante donnée aux contraintes explicites, aux cas contextualisés et au dialogue.

## 12. Références de départ

1. **Uta, M., Felfernig, A., Le, V.-M., Tran, T. N. T., Garber, D., Lubos, S. & Burgstaller, T. (2024).** “Knowledge-based recommender systems: overview and research directions.” *Frontiers in Big Data*, 7, 1304439. DOI : [10.3389/fdata.2024.1304439](https://doi.org/10.3389/fdata.2024.1304439). [Texte intégral](https://www.frontiersin.org/journals/big-data/articles/10.3389/fdata.2024.1304439/full). Synthèse des systèmes de recommandation fondés sur la connaissance, contraintes, cas, dialogue, hybrides et groupes.
2. **Klimashevskaia, A., Jannach, D., Elahi, M. & Trattner, C. (2024).** “A survey on popularity bias in recommender systems.” *User Modeling and User-Adapted Interaction*, 34, 1777–1834. [DOI](https://doi.org/10.1007/s11257-024-09406-0). Analyse des causes, mesures et méthodes d'atténuation du biais de popularité.
3. **Ekstrand, M. D. et al. (2022).** Travaux sur l'évaluation des systèmes de recommandation au-delà de la précision, notamment diversité, nouveauté et équité — bibliographie à approfondir avant toute sélection normative.
4. **Parapar, J. & Radlinski, F. (2021).** “Diverse User Preference Elicitation with Multi-Armed Bandits.” *Proceedings of WSDM 2021*. [Publication Google Research](https://research.google/pubs/diverse-user-preference-elicitation-with-multi-armed-bandits/). Montre que la diversification de l'exploration peut aussi corriger des biais introduits lors de l'élicitation des préférences.

Les références 3 et les pistes de raisonnement par cas, critique interactive et recommandation de groupe doivent faire l'objet d'une vérification bibliographique plus ciblée avant d'être utilisées comme fondement formel.

## 13. Décisions à ne pas prendre prématurément

Ce travail ne choisit pas :
- un moteur de recommandation ;
- un modèle de langage ou une base vectorielle ;
- un schéma de score ;
- une ontologie métier universelle ;
- une taxonomie fermée des situations ;
- un modèle économique ou de mutualisation ;
- un format de fiche sérialisé définitif.

Il établit seulement les exigences de recherche auxquelles une future solution devra répondre.

## 14. Hypothèse de travail

**L'orientation MACLE devrait être un dispositif hybride de découverte, fondé sur des connaissances explicites, des heuristiques contextualisées, des cas réutilisables, des contraintes et un dialogue révisable.**

Son résultat n'est pas « la meilleure brique » déterminée par un classement universel. C'est un espace réduit, explicable et contestable de pistes pertinentes, accompagné des raisons, hypothèses, contre-indications et questions qui permettent à l'architecte métier de concevoir la suite.

L'analyse sémantique des compositions intervient ensuite — et peut aussi renvoyer vers l'orientation lorsqu'elle révèle une lacune, une propriété non satisfaite ou une alternative préférable.
