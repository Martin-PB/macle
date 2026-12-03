# Recherche — Ontologie des opérations computationnelles, composition logicielle et capitalisation des pratiques

**Date :** 2026-12-03  
**Statut :** dossier exploratoire de recherche, non normatif  
**Projet :** MACLE  
**Finalité :** comprendre comment décrire, découvrir, assembler, concrétiser, adapter et partager des briques logicielles et des pratiques professionnelles afin que des experts puissent construire des logiciels adaptés à leurs activités sans devoir repartir de zéro ni dépendre exclusivement d'une équipe centrale de développement.

> Ce dossier rassemble les pistes théoriques évoquées dans les échanges de recherche et les réoriente vers le problème propre à MACLE. Il ne constitue ni une architecture arrêtée, ni une ontologie déjà validée, ni une sélection de technologies. Les familles et relations proposées sont des hypothèses à éprouver.

---

## 1. Le problème MACLE auquel cette recherche doit contribuer

MACLE explore un environnement de travail composable dans lequel des personnes et des organisations peuvent découvrir des capacités, les mobiliser et les assembler pour accomplir leur travail. Le logiciel n'est pas nécessairement conçu comme un produit monolithique livré par une équipe d'ingénieurs. Il peut émerger de la composition de ressources hétérogènes :

- composants logiciels réutilisables ;
- services, API, connecteurs et outils ;
- sources de données et moteurs de traitement ;
- modèles, règles, ontologies et référentiels ;
- interfaces, vues et composants d'interface générative ;
- workflows, procédures et séquences d'opérations ;
- agents spécialisés et capacités d'automatisation ;
- pratiques professionnelles documentées ;
- savoir-faire tacites progressivement explicités ;
- contributions d'experts, de collectifs et d'organisations.

L'enjeu est de permettre à un expert métier de partir d'un problème ou d'une pratique de travail, de découvrir les ressources disponibles, de les comprendre, de les combiner, de les adapter et d'obtenir une capacité logicielle utilisable. Cette construction peut être appelée **composition**, **assemblage** ou **concrétisation** : une pratique et un ensemble de ressources deviennent un dispositif logiciel opérant dans un contexte donné.

La brique n'est pas uniquement un morceau de code. Elle peut être une capacité encapsulée, un service, une règle, un modèle, une interface, un workflow, une procédure ou une combinaison de ces éléments. Il faut donc étudier ce qui rend une brique identifiable, compréhensible, découvrable, composable, adaptable et partageable.

La finalité sociale et organisationnelle est tout aussi importante : une bonne pratique ou une capacité développée par un expert ou une équipe devrait pouvoir circuler, être reprise, contextualisée et améliorée par d'autres, avec attribution et respect des conditions de partage. MACLE pourrait ainsi soutenir une forme de capitalisation et de mutualisation de l'intelligence professionnelle.

### 1.1 Ce que le projet ne cherche pas à faire dans ce chantier

Ce dossier ne vise pas à faire de MACLE un système de contrôle de conformité entre spécification et implémentation. Les notions de fiabilité, de provenance, de sécurité, de qualité et de confiance sont pertinentes, mais comme propriétés utiles à la découverte, à la composition et à l'usage des briques — pas comme finalité dominante de la recherche.

Il ne faut pas non plus réduire le problème à :
- un catalogue de fonctions ou de packages ;
- un magasin de plugins ;
- un orchestrateur d'agents ;
- un moteur de workflow isolé ;
- une plateforme de freelances ou une place de marché ;
- un simple dépôt de code source.

MACLE doit explorer les relations entre ces objets et les conditions qui permettent de les composer en capacités de travail concrètes.

---

## 2. Question scientifique centrale

**Comment décrire un univers ouvert d'opérations de traitement de l'information, de ressources logicielles et de pratiques professionnelles de manière à pouvoir découvrir, composer, concrétiser, adapter et partager des capacités logicielles dans des contextes variés ?**

Cette question se décompose en questions de recherche :

1. Quelles sont les formes d'opérations que les systèmes informatiques automatisent ?
2. Comment décrire les entrées, sorties, effets, états, ressources, contraintes et sémantiques de ces opérations ?
3. Quelles structures mathématiques permettent de représenter leur composition, leur orchestration, leur parallélisme, leurs flux et leurs dépendances ?
4. Qu'est-ce qu'une brique logicielle au-delà de son implémentation particulière ?
5. Comment caractériser les interfaces et contrats nécessaires pour composer des briques hétérogènes ?
6. Comment relier une pratique professionnelle à des opérations, des ressources, des outils, des décisions et des rôles humains ?
7. Comment passer d'une pratique décrite à une capacité logicielle concrète sans supposer que le savoir-faire est déjà entièrement explicite ?
8. Comment découvrir une brique pertinente dans un catalogue ouvert, comprendre ses conditions d'emploi et évaluer son adéquation à une situation ?
9. Comment partager une pratique ou une composition sans imposer à tous les réutilisateurs le contexte organisationnel d'origine ?
10. Comment permettre à une composition d'évoluer, de se spécialiser, de se substituer ou de se décomposer ?
11. Comment faire circuler les contributions et les savoir-faire entre individus, équipes et organisations ?
12. Comment préserver l'attribution, la provenance, les licences, la confidentialité et l'autonomie des contributeurs ?

---

## 3. Clarification du vocabulaire : « traitement », « calcul » et « inférence »

Le mot *inférence* possède des usages techniques différents selon les disciplines. Il ne faut pas en conclure que les opérations sont confondues dans la pratique : le même mot est employé dans plusieurs champs pour désigner des opérations différentes.

Exemples :
- **Exécution d'un modèle d'apprentissage automatique** : calcul d'une sortie à partir d'un modèle entraîné et d'une entrée (souvent appelé *inference* en ML).
- **Inférence logique** : application de règles de déduction dans un système logique ou un moteur d'ontologie.
- **Inférence statistique** : estimation ou conclusion relative à une population ou un processus à partir d'observations et d'un modèle statistique.
- **Calcul numérique** : évaluation d'expressions et résolution de problèmes numériques.
- **Transformation de données** : conversion, normalisation, enrichissement, projection ou restructuration.
- **Requête** : sélection et extraction d'informations dans une source structurée ou non structurée.
- **Optimisation** : recherche d'une solution selon un objectif et des contraintes.
- **Simulation** : calcul de l'évolution possible d'un système selon un modèle.

La recherche doit donc porter sur les **opérations computationnelles elles-mêmes**, plutôt que sur une catégorie générique de « raisonnement ». Le vocabulaire doit conserver les distinctions disciplinaires tout en permettant de comparer les opérations et de les composer.

---

## 4. Cartographie provisoire des familles d'opérations

La liste suivante sert de corpus initial pour la recherche. Elle n'est ni exhaustive ni une partition : des familles peuvent se recouvrir, une opération concrète peut combiner plusieurs mécanismes et le niveau de granularité dépend du contexte.

### 4.1 Calcul et transformation
- arithmétique et calcul numérique ;
- algèbre symbolique ;
- conversion et encodage ;
- normalisation et canonicalisation ;
- transformation de formats et de structures ;
- enrichissement, annotation et extraction ;
- compression et décompression ;
- chiffrement et déchiffrement.

### 4.2 Sélection, recherche et organisation
- filtrage ;
- tri et classement ;
- agrégation et regroupement ;
- recherche exacte ou approximative ;
- indexation ;
- rapprochement (*matching*) ;
- déduplication ;
- jointure et fusion ;
- partitionnement.

### 4.3 Déduction, règles et contraintes
- application de règles ;
- déduction logique ;
- réécriture ;
- classification fondée sur une ontologie ;
- propagation de contraintes ;
- résolution SAT/SMT ;
- vérification de satisfaisabilité ;
- calcul de conséquences.

### 4.4 Statistique, apprentissage et estimation
- estimation statistique ;
- régression ;
- classification statistique ;
- apprentissage supervisé ou non supervisé ;
- prédiction ;
- calcul de score ;
- ranking ;
- calibration ;
- détection d'anomalies ;
- apprentissage et adaptation de modèles.

### 4.5 Recherche de solution et décision
- optimisation ;
- planification ;
- ordonnancement ;
- allocation de ressources ;
- sélection multicritère ;
- recommandation ;
- décision sous contraintes ;
- exploration d'espaces de solutions.

### 4.6 Génération et interaction
- génération de texte, code, image ou autre contenu ;
- synthèse ;
- traduction ;
- génération d'interfaces ;
- génération de workflows ;
- dialogue et interaction ;
- interprétation de commandes ;
- transformation d'une demande en structure exploitable.

### 4.7 Dynamique, temps et systèmes
- simulation ;
- intégration numérique ;
- traitement événementiel ;
- contrôle ;
- synchronisation ;
- orchestration ;
- coordination distribuée ;
- gestion d'état ;
- traitement en flux ;
- communication et transmission.

### 4.8 Stockage, persistance et cycle de vie
- persistance ;
- lecture et écriture ;
- versionnement ;
- réplication ;
- synchronisation ;
- migration ;
- sauvegarde et restauration ;
- journalisation ;
- archivage.

### 4.9 Composition et méta-opérations
- séquencement ;
- branchement ;
- parallélisation ;
- boucle et rétroaction ;
- orchestration ;
- encapsulation ;
- adaptation d'interface ;
- composition de services ;
- instanciation de modèles ;
- spécialisation et paramétrage.

Ces dernières opérations sont particulièrement importantes pour MACLE : elles permettent de construire une capacité de niveau supérieur à partir de capacités existantes.

---

## 5. Décrire une opération computationnelle

Une opération devrait pouvoir être décrite sans dépendre de son implémentation ou de son fournisseur. Une fiche descriptive pourrait comporter les dimensions suivantes, à formaliser et à tester :

| Dimension | Question |
|---|---|
| Identité | Quelle opération est proposée ? |
| Finalité opérationnelle | Quel type de transformation ou d'effet produit-elle ? |
| Entrées | Quelles données, structures, événements ou ressources consomme-t-elle ? |
| Sorties | Quels résultats ou artefacts produit-elle ? |
| Types et schémas | Quelles formes sont acceptées et produites ? |
| Préconditions | Dans quelles conditions peut-elle être exécutée ? |
| Mécanisme | Quel paradigme ou famille de calcul utilise-t-elle ? |
| Effets | Modifie-t-elle un état, écrit-elle, communique-t-elle, déclenche-t-elle une action ? |
| Déterminisme | Est-elle déterministe, non déterministe, probabiliste ou dépendante d'un environnement ? |
| Temporalité | Est-elle ponctuelle, continue, événementielle, réactive ou persistante ? |
| Ressources | Quels coûts, quotas, matériels, modèles ou services exige-t-elle ? |
| Erreurs | Quels échecs et résultats partiels peut-elle produire ? |
| Composition | Avec quelles autres opérations peut-elle être reliée ? |
| Paramétrage | Quels paramètres modifient son comportement ? |
| Contexte | Dans quelles situations est-elle pertinente ou inadaptée ? |
| Implémentations | Quelles réalisations concrètes existent ? |
| Provenance | Qui l'a créée, adaptée, publiée ou maintenue ? |
| Réutilisation | Quelles licences, conditions et limites s'appliquent ? |

Il faut distinguer :
- **l'opération abstraite** : le rôle sémantique décrit ;
- **l'algorithme** : une méthode pour réaliser cette opération ;
- **l'implémentation** : un artefact logiciel concret ;
- **le service** : une capacité exposée par une interface ;
- **l'exécution** : une occurrence située dans le temps et dans un environnement ;
- **la pratique** : une manière contextualisée de mobiliser des opérations et des ressources pour accomplir un travail.

Ces distinctions sont centrales pour éviter que le catalogue MACLE ne devienne un inventaire de dépôts de code sans sémantique commune.

---

## 6. Fondements mathématiques et théoriques à étudier

Aucune structure mathématique ne doit être déclarée universelle avant examen. Le candidat le plus prometteur est un ensemble de structures complémentaires, chacune adaptée à certaines formes de composition ou de sémantique.

### 6.1 Théorie des catégories

Étudier :
- objets et morphismes ;
- composition et identité ;
- foncteurs ;
- transformations naturelles ;
- catégories monoïdales et symétriques ;
- catégories fermées ;
- produits, coproduits et limites/colimites ;
- adjonctions.

Pistes d'application :
- représenter des types de données ou de capacités comme objets ;
- représenter des transformations comme morphismes ;
- décrire la composition de capacités ;
- comparer des représentations et leurs transformations ;
- étudier les mappings entre catalogues, schémas ou systèmes de composants.

**Question critique :** quelle est la sémantique des objets et morphismes retenus ? Une analogie graphique entre « brique » et « morphisme » ne suffit pas. Les règles de composition doivent être définies et justifiées.

### 6.2 Monades et effets computationnels

Référence majeure : Eugenio Moggi, *Notions of Computation and Monads* (1991).

L'idée fondamentale est de distinguer la valeur produite du calcul qui peut avoir des effets. Une forme schématique est :

[
A ightarrow T(B)
]

où (A) est le type d'entrée, (B) le type de résultat et (T) représente une structure d'effets ou de calcul.

Effets à comparer :
- état mutable ;
- exceptions et erreurs ;
- non-déterminisme ;
- calcul probabiliste ;
- entrées/sorties ;
- interaction et continuation ;
- asynchronisme et concurrence.

Intérêt MACLE : une brique n'est pas seulement une fonction qui transforme une entrée en sortie. Elle peut écrire dans un système externe, consulter un service, produire plusieurs résultats possibles, attendre un événement ou modifier un état partagé. Les effets conditionnent fortement la possibilité de composition.

### 6.3 Théories algébriques des effets

Étudier les travaux de Gordon Plotkin et John Power sur les opérations algébriques et les effets génériques.

Questions :
- Comment décrire des effets par des opérations et des équations ?
- Comment séparer le langage d'un effet de son interprétation concrète ?
- Comment composer des effets hétérogènes ?
- Comment caractériser les interactions entre effets ?

Cette approche pourrait aider à définir des contrats sémantiques communs pour des briques qui utilisent des moteurs différents.

### 6.4 Opérades et diagrammes de câblage

Référence : David Spivak, *The Operad of Wiring Diagrams* (2013).

Les opérades et diagrammes de câblage permettent de représenter des compositions à plusieurs entrées et sorties, des réseaux de composants, des compositions parallèles et certaines formes de rétroaction.

Intérêt MACLE :
- représenter visuellement des assemblages ;
- composer des composants sans les réduire à une chaîne linéaire ;
- expliciter les connexions entre ports ;
- décrire des sous-systèmes réutilisables ;
- étudier les compositions hiérarchiques et les boucles.

À approfondir : opérades colorées, PROPs, catégories monoïdales, wiring diagrams, feedback et systèmes ouverts.

### 6.5 Catégories de Markov et calcul probabiliste

Référence à explorer : Tobias Fritz, travaux sur les *Markov categories*.

Ces structures visent à raisonner abstraitement sur les processus probabilistes, les noyaux stochastiques et certaines notions d'indépendance conditionnelle.

Intérêt MACLE :
- intégrer des capacités probabilistes et statistiques ;
- distinguer transformation déterministe et processus stochastique ;
- décrire les dépendances probabilistes ;
- connecter des composants de traitement incertain.

Il faudra préciser les limites : une catégorie de Markov n'est pas une ontologie générale des opérations logicielles et ne couvre pas à elle seule les effets, ressources et interactions opérationnelles.

### 6.6 Coalgèbres, systèmes de transitions et sémantique opérationnelle

Étudier les systèmes de transitions étiquetées, les coalgèbres, les traces et la bisimulation.

Intérêt :
- décrire les comportements dans le temps ;
- représenter les systèmes interactifs et réactifs ;
- comparer des composants par leurs comportements observables ;
- comprendre la compatibilité comportementale de services ;
- représenter événements, états et transitions.

Ces outils pourraient être utiles pour décrire non seulement ce qu'une brique calcule, mais comment elle se comporte au cours d'une interaction.

### 6.7 Treillis et interprétation abstraite

Référence : Patrick et Radhia Cousot, *Abstract Interpretation: A Unified Lattice Model for Static Analysis of Programs by Construction or Approximation of Fixpoints* (POPL 1977).

L'interprétation abstraite formalise des approximations de comportements de programmes à l'aide de domaines ordonnés, de fonctions abstraites et de points fixes.

Pour MACLE, cette théorie peut être pertinente pour :
- résumer des propriétés de capacités ;
- analyser des flux de données ;
- approximer des comportements ;
- identifier des incompatibilités ;
- construire des descriptions abstraites réutilisables.

Ce n'est pas une méthode de composition universelle : elle constitue une théorie spécialisée de l'analyse et de l'approximation.

### 6.8 Théorie des bases de données et migration de schémas

Référence : David Spivak, *Functorial Data Migration* (2012).

Étudier la représentation des schémas comme catégories et des instances comme foncteurs, ainsi que les migrations associées aux foncteurs adjoints (Sigma_F), (Delta_F), (Pi_F).

Intérêt MACLE :
- interopérabilité entre composants ;
- adaptation des données ;
- correspondances entre schémas ;
- réutilisation de connecteurs ;
- transformations structurées et traçables.

À compléter par les travaux sur l'intégration algébrique des données, notamment AQL et *Algebraic Data Integration*.

---

## 7. CSLib et Lean : rôle possible dans la recherche

Références à examiner :
- [CSLib — dépôt officiel](https://github.com/leanprover/cslib)
- [CSLib — site](https://www.cslib.io/)
- [CSLib: The Lean Computer Science Library](https://arxiv.org/abs/2602.04846)
- [Computer Science as Infrastructure: The Spine of CSLib](https://arxiv.org/abs/2602.15078)

CSLib est une bibliothèque Lean consacrée à la formalisation de concepts de l'informatique. Les domaines annoncés incluent notamment les systèmes de réduction, systèmes de transitions étiquetées, bisimulation, équivalence de traces, lambda-calcul, System F, CCS, logique linéaire, logique temporelle, logique de Hoare, automates et machines de Turing.

**CSLib n'est pas une ontologie générale de toutes les opérations de traitement de l'information.** Son intérêt est de fournir des abstractions et des infrastructures formelles pour certains concepts de l'informatique.

Programme de recherche :
1. examiner les modules réellement disponibles, leurs API, leur documentation et leur maturité ;
2. identifier les concepts réutilisables pour représenter opérations, comportements, transitions et compositions ;
3. comparer avec Mathlib et les formalismes qui ne seraient pas couverts ;
4. définir une petite signature formelle d'opération typée ;
5. formaliser des exemples de composition hétérogène ;
6. tester les propriétés qui peuvent effectivement être démontrées ;
7. identifier les limites des abstractions retenues.

Lean peut servir à préciser le sens mathématique d'un modèle et à vérifier des preuves encodées. Il ne faut pas confondre l'existence d'une formalisation avec la pertinence métier d'une capacité, ni une preuve mathématique avec une validation empirique de l'utilité d'une pratique.

---

## 8. De l'opération à la brique logicielle

Une opération computationnelle isolée n'est pas nécessairement une brique directement réutilisable. La brique logicielle ajoute une frontière, une interface, une responsabilité et des conditions d'emploi.

### 8.1 Candidat de modèle de brique

Une brique pourrait être décrite par :
- identité et version ;
- capacité annoncée ;
- description intelligible pour un expert métier ;
- entrées et sorties typées ;
- ports et interfaces ;
- paramètres ;
- effets et dépendances ;
- contraintes d'exécution ;
- événements et états ;
- comportement en cas d'erreur ;
- niveau de granularité ;
- composants internes éventuels ;
- modalités de composition ;
- contexte d'origine ;
- exemples d'usage ;
- limites et anti-usages ;
- mainteneur et contributeurs ;
- licence et conditions de partage ;
- historique, variantes et dérivations.

### 8.2 Niveaux possibles de granularité

À étudier :
1. opération élémentaire ;
2. fonction ou méthode ;
3. composant logiciel ;
4. service ou API ;
5. connecteur vers un système externe ;
6. workflow ;
7. agent ou capacité spécialisée ;
8. pratique professionnelle instrumentée ;
9. solution métier composée ;
10. environnement de travail ou système de systèmes.

Une brique peut elle-même être une composition de briques. La granularité est donc relative et hiérarchique.

### 8.3 Composition et compatibilité

La compatibilité ne se réduit pas à l'égalité des types d'entrée et de sortie. Elle peut dépendre de :
- sémantique des données ;
- unités et conventions ;
- cardinalité ;
- temporalité ;
- état et effets ;
- authentification et autorisation ;
- disponibilité ;
- latence ;
- coûts ;
- licences ;
- confidentialité ;
- contexte métier ;
- attentes humaines ;
- niveau de confiance requis.

Il faut distinguer :
- compatibilité structurelle ;
- compatibilité sémantique ;
- compatibilité comportementale ;
- compatibilité opérationnelle ;
- compatibilité organisationnelle ;
- compatibilité juridique et de partage.

### 8.4 Adaptateurs et transformations

Une composition peut nécessiter un adaptateur :
- conversion de format ;
- mapping de schéma ;
- changement d'unité ;
- enrichissement ;
- médiation de protocole ;
- traduction d'événements ;
- adaptation de temporalité ;
- transformation d'une interface.

Un adaptateur peut lui-même être une brique réutilisable. La recherche doit étudier comment décrire les adaptations, leur coût et leurs effets sur la sémantique.

---

## 9. De la pratique professionnelle à la capacité logicielle

C'est un point central pour MACLE et un sujet distinct de la seule théorie des composants.

Une pratique professionnelle est une manière située d'accomplir une activité. Elle combine potentiellement :
- une situation déclenchante ;
- un objectif de travail ;
- des rôles et responsabilités ;
- des connaissances ;
- des décisions ;
- des ressources ;
- des outils ;
- des opérations ;
- des interactions ;
- des exceptions ;
- des critères d'appréciation ;
- un contexte institutionnel ou organisationnel.

Une pratique n'est pas nécessairement entièrement explicite. Une part du savoir-faire peut être tacite, acquise par expérience ou ajustée au contexte. MACLE ne doit donc pas supposer qu'un expert sait d'emblée décrire formellement toute son activité.

### 9.1 Processus de concrétisation à étudier

Hypothèse de travail, non pipeline imposé :

1. **Faire émerger une pratique** à partir d'un récit, d'une observation, d'un exemple, d'un artefact ou d'une situation de travail.
2. **Explorer les variantes** : exceptions, choix, alternatives, dépendances au contexte et désaccords entre praticiens.
3. **Identifier les capacités mobilisées** : opérations humaines, logiciels, services, connaissances, décisions et ressources.
4. **Découvrir les briques existantes** qui pourraient prendre en charge certaines opérations.
5. **Identifier les lacunes** : opérations non couvertes, intégrations manquantes, décisions restant humaines.
6. **Composer une première solution** en assemblant briques, interfaces, règles, vues et séquences de travail.
7. **Adapter au contexte** de l'équipe ou de l'organisation sans perdre la traçabilité de l'origine.
8. **Mettre à l'épreuve en situation** et recueillir les retours des praticiens.
9. **Faire évoluer la composition** et expliciter ses limites.
10. **Capitaliser et partager** une version réutilisable, avec les conditions de réemploi et les éléments qui doivent rester contextualisés.

Le processus peut être itératif et revenir à toutes les étapes. Il ne faut pas réduire l'expertise à une extraction ponctuelle de besoins.

### 9.2 Objets à distinguer

- **Pratique** : manière située d'agir.
- **Procédure** : description plus explicite d'une séquence ou d'un mode opératoire.
- **Workflow** : représentation structurée d'un enchaînement d'activités.
- **Capacité** : aptitude à produire un effet ou un résultat.
- **Brique** : ressource composable qui porte une capacité.
- **Composition** : assemblage de ressources et de relations.
- **Solution** : composition mobilisée dans un contexte pour accomplir un travail.
- **Patron de pratique** : forme réutilisable décrivant une solution et ses conditions d'adaptation.

Ces notions peuvent se recouvrir dans les usages ; le modèle devra préciser leurs relations plutôt que figer prématurément des définitions universelles.

---

## 10. Ontologie de la composition et du partage des pratiques

Le modèle global pourrait comporter plusieurs domaines reliés, sans les confondre :

### A. Ontologie des opérations computationnelles
Objets : information, données, représentations, types, opérations, algorithmes, processus, états, événements, effets, ressources, systèmes, environnements.

### B. Ontologie des briques et capacités logicielles
Objets : composants, services, API, ports, contrats d'interface, paramètres, dépendances, adaptateurs, versions, compositions, configurations, déploiements.

### C. Ontologie des pratiques professionnelles
Objets : activité, situation, rôle, expertise, décision, procédure, méthode, exception, contexte, résultat attendu, artefact de travail.

### D. Ontologie de la découverte et de la réutilisation
Objets : catalogue, description de capacité, requête de découverte, correspondance, recommandation, prérequis, adéquation, adaptation, réemploi, dérivation.

### E. Ontologie de la contribution et du commun
Objets : auteur, contributeur, organisation, contribution, attribution, licence, droit d'usage, partage, adaptation, fork, maintenance, gouvernance, retrait, redistribution.

### F. Ontologie de l'environnement de travail composable
Objets : espace de travail, tâche, projet, vue, interface, interaction, agent, outil, source, artefact, événement, contexte personnel, contexte partagé.

La question est de savoir si ces domaines doivent former une ontologie intégrée ou des ontologies liées par des mappings explicites. Une architecture modulaire paraît préférable tant que les relations ne sont pas démontrées.

---

## 11. Découverte, recommandation et adéquation

Un catalogue de briques n'est utile que si un expert peut découvrir ce qui lui convient sans connaître à l'avance le vocabulaire technique exact.

Dimensions à étudier :
- recherche lexicale ;
- recherche sémantique ;
- recherche par exemples ;
- découverte par capacités ;
- découverte par contraintes ;
- recherche par composition existante ;
- recommandation par contexte ;
- découverte de dépendances ;
- découverte de variantes ;
- découverte de contributeurs et de communautés.

Une recommandation doit pouvoir expliquer :
- quelle capacité semble correspondre au besoin ;
- quelles hypothèses ont été faites ;
- quels prérequis sont nécessaires ;
- ce qui ne correspond pas ;
- quelles alternatives existent ;
- quels éléments restent à décider par l'expert.

Il faut éviter de confondre similarité sémantique et compatibilité réelle. Une description proche peut masquer des différences de sémantique, de licence, de coût, de sécurité ou de contexte.

---

## 12. Partage, mutualisation et capitalisation collective

Les discussions MACLE du 2 décembre ont fait émerger un axe organisationnel : les capacités et pratiques ne doivent pas seulement être publiées, elles peuvent circuler entre personnes, équipes et organisations.

Pistes :
- catalogue partagé de capacités ;
- partage d'interfaces, de workflows et de pratiques ;
- communautés de pratique ;
- contributions réciproques ;
- mutualisation de pôles métier ;
- prêts ponctuels de compétences ;
- partage de capacités professionnelles entre entreprises ;
- capitalisation de méthodes et retours d'expérience ;
- communs logiciels et professionnels ;
- modèles de gouvernance des contributions.

L'issue MACLE #42 traite de la découverte des capacités, des pratiques partagées et de l'autodétermination organisationnelle. L'issue #43 explore l'échange réciproque de compétences, les pôles professionnels mutualisés et les communs interentreprises. Le présent dossier doit s'articuler avec ces chantiers sans les absorber.

### 12.1 Principes à examiner

- partage volontaire ;
- attribution et provenance ;
- possibilité de dériver et d'améliorer ;
- explicitation des conditions de réutilisation ;
- distinction entre contribution publique, réservée à un consortium, interne ou confidentielle ;
- protection des données personnelles et secrets d'affaires ;
- gouvernance des communs ;
- droit de retrait et gestion des dépendances ;
- reconnaissance des contributions non logicielles : documentation, formation, maintenance, expertise, accompagnement.

Une pratique partagée n'est pas nécessairement un logiciel libre ; une brique libre n'implique pas que les données ou le contexte d'origine soient partageables.

---

## 13. Épistémologie computationnelle : un axe distinct mais connecté

Les opérations informatiques produisent des résultats de natures différentes. Pour qu'un expert puisse choisir et composer des capacités, MACLE doit pouvoir rendre compréhensible le statut de leurs résultats.

Distinguer notamment :
- valeur calculée ;
- donnée observée ;
- donnée extraite ;
- résultat de règle ;
- estimation statistique ;
- score heuristique ;
- prédiction ;
- hypothèse générée ;
- conclusion logique ;
- résultat d'un solveur ;
- propriété explorée par model checking ;
- preuve formelle ;
- appréciation humaine ;
- décision organisationnelle.

Ces résultats ne sont pas interchangeables et ne doivent pas être ramenés à un score unique de « confiance ».

L'épistémologie computationnelle peut étudier :
- provenance des informations ;
- incertitude ;
- probabilités ;
- hypothèses ;
- validité contextuelle ;
- dépendance à un modèle ;
- limites de généralisation ;
- reproductibilité ;
- degré de justification ;
- confiance accordée par un utilisateur ou une organisation.

Pour MACLE, l'intérêt est pratique : permettre à l'utilisateur de savoir ce qu'une brique fait réellement et quelle interprétation donner à ses sorties. Il ne s'agit pas de faire de l'épistémologie un système de certification des composants.

---

## 14. Espace d'interprétation et transindividuation des spécifications

Ce chantier doit rester distinct de la taxonomie des opérations et de la composition logicielle, tout en pouvant contribuer à la manière dont MACLE aide les experts à construire des solutions.

### 14.1 Une spécification n'est pas nécessairement formelle

Une spécification peut être formulée :
- en langage naturel ;
- sous forme de récit de situation ;
- comme exemple ou contre-exemple ;
- sous forme de spécification fonctionnelle ;
- dans un cahier des charges technique ;
- par schéma ou modèle ;
- dans un langage mathématique ;
- dans un langage formel exécutable ou vérifiable.

Ces formes appartiennent toutes au champ de la spécification, avec des degrés, des styles et des contraintes de formalisation différents. Le langage naturel n'est pas une « intention » extérieure à la spécification : il peut être lui-même une formulation spécifiante.

### 14.2 Pas d'intention formalisée en amont

Le modèle ne doit pas introduire un objet « intention » supposé entièrement constitué, puis une relation de traduction de l'intention vers la spécification.

Le travail porte sur les spécifications plurielles, leurs interprétations, leurs confrontations, leurs ambiguïtés, leurs conflits, leurs transformations et leurs enrichissements. Leur confrontation peut révéler plus finement ce qui est recherché, sans prétendre capturer une intention préexistante et totalement déterminée.

### 14.3 Transindividuation

Étudier la manière dont des spécifications se constituent et se transforment collectivement, par la confrontation des points de vue, des situations, des pratiques et des contraintes.

Questions :
- Comment préserver plusieurs formulations sans les fusionner trop tôt ?
- Comment rendre visibles les incompatibilités et les présupposés ?
- Comment enregistrer les transformations et leurs raisons ?
- Comment distinguer une synthèse acceptée d'un désaccord persistant ?
- Comment une spécification peut-elle être enrichie par des exemples, des prototypes et des usages ?
- Comment les outils et les artefacts logiciels participent-ils à cette transformation collective ?

Pistes théoriques :
- Gilbert Simondon et la transindividuation ;
- Peter Gärdenfors et les espaces conceptuels ;
- théorie des institutions et sémantique catégorique ;
- évolution des exigences (*requirements evolution*) ;
- ingénierie des exigences conflictuelles ;
- systèmes multi-acteurs et négociation.

Ce chantier n'est ni une étape obligatoire en amont des autres ni une tentative de réduire le processus collectif à un workflow de recueil du besoin.

---

## 15. Assurance et qualité : dimensions au service de la composition, non finalité du chantier

La qualité des briques et des compositions compte, mais la recherche ne doit pas être structurée comme un projet de conformité spécification/implémentation.

Pour la découverte et la composition, des informations utiles peuvent inclure :
- tests disponibles et résultats ;
- exemples d'exécution ;
- compatibilité connue ;
- historique des versions ;
- mainteneur et activité ;
- provenance ;
- limites et incidents connus ;
- garanties de disponibilité ;
- permissions nécessaires ;
- pratiques de sécurité ;
- conditions de licence ;
- retours d'expérience contextualisés.

Il faut distinguer :
- test et observation empirique ;
- analyse statique ;
- model checking ;
- preuve formelle ;
- certification externe ;
- appréciation d'un expert ;
- retour d'expérience d'un utilisateur.

Ces éléments peuvent informer une décision de réutilisation. Aucun ne doit être présenté comme une garantie universelle sans préciser son périmètre et ses hypothèses.

---

## 16. Cas d'étude pour éprouver le modèle

Le métamodèle doit être testé sur des situations hétérogènes et concrètes. Premiers cas proposés :

1. **Tableur métier** : formules, références, filtres, agrégations, macros, données externes et visualisations.
2. **Moteur d'ontologie** : représentation sémantique, règles, requêtes, déduction et explication.
3. **Pipeline statistique** : préparation de données, estimation, scoring, calibration et restitution.
4. **LLM outillé** : interprétation d'une demande, appel d'outils, génération d'une interface et orchestration.
5. **Workflow métier** : événements, décisions humaines, branches, délais, exceptions et intégrations.
6. **Automatisation inter-applications** : déclencheurs, connecteurs, transformations, permissions et effets.
7. **Capacité de recherche documentaire** : ingestion, indexation, récupération, classement, synthèse et citations.
8. **Pratique de gestion d'incident** : expertise humaine, procédures, données, outils, communication et décisions.
9. **Pôle professionnel mutualisé** : découverte d'une expertise, prise en charge d'une demande, coordination et capitalisation.
10. **Composition interorganisationnelle** : plusieurs briques fournies par des acteurs différents, avec contrats, licences et gouvernance distincts.

Pour chaque cas, documenter :
- la pratique ou situation de travail ;
- les opérations impliquées ;
- les briques candidates ;
- les interfaces ;
- les dépendances ;
- les transformations/adaptateurs ;
- les décisions humaines ;
- les possibilités de réemploi ;
- les limites du modèle.

---

## 17. Programme de recherche proposé

### Chantier 1 — Cartographie scientifique des opérations
- Construire une bibliographie annotée et vérifiée.
- Recenser les taxonomies existantes et leurs périmètres.
- Comparer les modèles de calcul et les sémantiques.
- Construire un corpus d'exemples et de contre-exemples.
- Identifier ce qui relève d'une opération, d'une composition ou d'un effet.

### Chantier 2 — Structures catégoriques et mathématiques
- Étudier catégories, foncteurs, transformations naturelles et adjonctions.
- Étudier catégories monoïdales et opérades.
- Étudier monades et théories algébriques des effets.
- Étudier catégories de Markov.
- Étudier coalgèbres, transitions, traces et bisimulation.
- Étudier treillis et interprétation abstraite.
- Étudier les structures de schémas et migrations de données.
- Établir une matrice des domaines de validité et limites.

### Chantier 3 — CSLib et formalisation Lean
- Inspecter CSLib en profondeur.
- Cartographier ses abstractions pertinentes.
- Prototyper des types d'opérations et des compositions.
- Formaliser quelques exemples hétérogènes.
- Déterminer ce qui mérite une preuve et ce qui relève d'une validation empirique.

### Chantier 4 — Métamodèle des briques et capacités
- Définir les concepts de brique, capacité, interface, port, effet, dépendance, adaptateur et composition.
- Décrire les différentes granularités.
- Formaliser les formes de compatibilité.
- Décrire la spécialisation, la substitution et la dérivation.
- Tester la réutilisation inter-domaines.

### Chantier 5 — Pratiques professionnelles et concrétisation
- Étudier l'explicitation des pratiques et du savoir-faire tacite.
- Définir des méthodes d'exploration avec les experts.
- Relier pratiques, opérations, ressources, rôles et décisions.
- Prototyper le passage d'une pratique à une composition logicielle.
- Préserver les variantes et la contextualisation.

### Chantier 6 — Découverte, catalogue et recommandation
- Étudier les modèles de description de capacités.
- Comparer recherche lexicale, sémantique et par contraintes.
- Concevoir des descriptions compréhensibles par les experts.
- Définir les critères d'adéquation et les explications.
- Étudier la découverte de dépendances et d'adaptateurs.

### Chantier 7 — Partage, mutualisation et communs
- Articuler le modèle avec MACLE #42 et #43.
- Étudier les modèles de partage de pratiques et de composants.
- Étudier licences, attribution, dérivation, maintenance et gouvernance.
- Examiner les échanges réciproques et la mutualisation de capacités.
- Définir les limites de partage entre contextes personnels, équipes, organisations et communs.

### Chantier 8 — Épistémologie des résultats computationnels
- Construire une typologie des sorties et de leur statut.
- Étudier incertitude, provenance et dépendance aux modèles.
- Distinguer preuves, scores, observations et décisions.
- Définir comment MACLE rend ces différences lisibles à l'utilisateur.

### Chantier 9 — Interprétation et transindividuation des spécifications
- Approfondir Simondon, Gärdenfors et les travaux sur les spécifications évolutives.
- Étudier les confrontations entre spécifications plurielles.
- Formaliser les transformations et désaccords sans les effacer.
- Relier ce travail à l'accompagnement des experts dans MACLE.

### Chantier 10 — Prototypes et évaluation
- Construire des prototypes de composition à plusieurs niveaux.
- Comparer au moins deux modèles de description/composition.
- Mesurer la facilité de découverte et de compréhension par des experts.
- Évaluer le temps nécessaire pour concrétiser une pratique.
- Mesurer la réutilisation, l'adaptation, la maintenabilité et la qualité perçue.
- Tester le partage et la dérivation entre équipes/organisations.

---

## 18. Premières hypothèses architecturales à tester

Ces hypothèses ne sont pas des décisions :

1. Un **catalogue de capacités** devrait être distinct d'un catalogue de packages ou de dépôts de code.
2. Une **brique** devrait exposer une description sémantique et une interface exploitable, avec une ou plusieurs implémentations possibles.
3. Les **compositions** devraient être des objets de première classe, versionnables, documentables et partageables.
4. Une composition devrait pouvoir contenir des briques logicielles, des services distants, des opérations humaines et des décisions.
5. Le système devrait séparer la représentation abstraite d'une capacité de ses adaptateurs et déploiements concrets.
6. La description d'une pratique devrait conserver son contexte, ses variantes et les décisions qui ne sont pas automatisables.
7. Les experts devraient pouvoir contribuer à la description et à l'évolution des capacités sans nécessairement écrire du code.
8. Les agents peuvent assister la découverte, la proposition de composition et l'adaptation, mais leurs propositions doivent rester inspectables et éditables.
9. Le partage devrait permettre la dérivation et la spécialisation sans effacer l'origine ni imposer un modèle économique unique.
10. Les structures mathématiques devraient être sélectionnées selon les phénomènes à représenter, et non par préférence abstraite pour une théorie.

---

## 19. Critères de réussite de la recherche

Le chantier aura produit des résultats solides lorsque :

- les grandes familles d'opérations auront été recensées avec un vocabulaire précis et des limites explicites ;
- les structures mathématiques auront été comparées selon leur adéquation à des phénomènes précis ;
- un métamodèle de capacités et de compositions aura été défini ;
- plusieurs cas hétérogènes auront montré que le modèle ne dépend pas d'un seul paradigme ;
- des experts métier auront pu décrire ou explorer une pratique et contribuer à sa concrétisation ;
- une composition aura pu être découverte, comprise, adaptée et réutilisée par une autre équipe ;
- les dépendances, effets, contraintes et conditions de partage auront été rendus explicites ;
- des prototypes auront démontré le passage de ressources dispersées à une capacité de travail cohérente ;
- le partage aura préservé attribution, contexte et autonomie ;
- les résultats et leurs limites auront été documentés sans confondre preuve formelle, test, score et expérience.

---

## 20. Bibliographie initiale et ressources à approfondir

Les références ci-dessous constituent un point de départ. Elles devront être vérifiées, annotées et complétées dans le catalogue de références du dépôt MACLE. Les titres et liens sont indiqués pour faciliter la recherche ; leur présence ne signifie pas que leur pertinence pour le modèle MACLE est déjà démontrée.

### Catégories et calcul
- Eugenio Moggi, **Notions of Computation and Monads** (1991). Sémantique des calculs et effets computationnels.
- Gordon Plotkin & John Power, travaux sur **algebraic operations and generic effects**. Description algébrique des effets.
- David Spivak, **The Operad of Wiring Diagrams** (2013). Composition de systèmes par diagrammes de câblage.
- David Spivak, **Functorial Data Migration** (2012). Schémas, foncteurs et migration de données.
- David I. Spivak et Ryan Wisnesky, **Algebraic Data Integration** (2017). Intégration de données et AQL.
- Tobias Fritz, travaux sur les **Markov categories**. Structures catégoriques pour les probabilités.
- Patrick & Radhia Cousot, **Abstract Interpretation: A Unified Lattice Model for Static Analysis of Programs by Construction or Approximation of Fixpoints** (1977). Treillis et approximation des comportements.

### Informatique formelle et CSLib
- [CSLib — repository](https://github.com/leanprover/cslib).
- [CSLib — documentation/site](https://www.cslib.io/).
- [CSLib: The Lean Computer Science Library](https://arxiv.org/abs/2602.04846).
- [Computer Science as Infrastructure: The Spine of CSLib](https://arxiv.org/abs/2602.15078).
- Lean et son noyau de vérification : à étudier pour formaliser les propriétés du métamodèle et de ses compositions.

### Ontologies et données
- **Software Ontology (SWO)** : à examiner comme vocabulaire descriptif du logiciel et des outils, sans lui attribuer une sémantique universelle des opérations.
- Travaux sur ontologies de services, descriptions de capacités, schémas de données, interopérabilité et intégration sémantique.
- Travaux sur les modèles de composants, architectures orientées services, systèmes de plugins et composition de workflows.

### Pratiques, cognition et spécifications
- Gilbert Simondon : individuation et transindividuation, notamment pour la dimension collective de constitution des pratiques et des significations.
- Peter Gärdenfors : *Conceptual Spaces* et modèles géométriques des concepts.
- Travaux sur l'ingénierie des exigences, les exigences contradictoires, l'évolution des spécifications et la co-construction des systèmes.
- Travaux sur les communautés de pratique, les communs de connaissance, la capitalisation et le partage des savoir-faire.

### Sources MACLE internes à articuler
- [Issue #40 — MACLE comme interface de travail universelle et Generative UI](https://github.com/Martin-PB/macle/issues/40).
- [Issue #42 — Découverte des capacités, pratiques partagées et autodétermination organisationnelle](https://github.com/Martin-PB/macle/issues/42).
- [Issue #43 — Échange réciproque de compétences, pôles professionnels mutualisés et communs interentreprises](https://github.com/Martin-PB/macle/issues/43).

---

## 21. Précautions méthodologiques

- Ne pas présenter la liste d'opérations comme exhaustive avant comparaison avec les taxonomies et modèles de calcul existants.
- Ne pas confondre structure mathématique, ontologie conceptuelle, format de sérialisation et architecture logicielle.
- Ne pas supposer qu'une catégorie, monade ou opérade est automatiquement la bonne abstraction pour toute composition.
- Ne pas confondre capacité déclarée et capacité effectivement disponible dans un contexte.
- Ne pas réduire une pratique à un workflow prescrit.
- Ne pas supposer que toute expertise peut être formalisée complètement.
- Ne pas assimiler similarité sémantique, compatibilité technique et adéquation métier.
- Ne pas réduire la qualité à un score ou à une preuve.
- Ne pas publier automatiquement les traces de travail, données ou livrables issus d'une contribution.
- Ne pas imposer une monnaie, un marché ou une forme de mutualisation unique.
- Distinguer les hypothèses, les résultats empiriques, les formalismes et les décisions produit.
- Ajouter les sources vérifiées au catalogue de références du dépôt lorsqu'il sera décidé de les intégrer.

## 22. Conclusion provisoire

La question centrale pour MACLE n'est pas seulement de savoir comment exécuter des opérations informatiques. Elle est de comprendre comment des opérations hétérogènes deviennent des capacités composables, comment ces capacités peuvent être mobilisées pour concrétiser des pratiques professionnelles, et comment les compositions ainsi obtenues peuvent circuler entre personnes et organisations comme des savoir-faire partageables.

La théorie des catégories, les monades, les opérades, les catégories de Markov, les coalgèbres et les treillis offrent des outils potentiellement complémentaires pour comprendre différents aspects de ce problème. CSLib et Lean peuvent aider à préciser certains concepts et à formaliser des propriétés. Les théories des pratiques, des espaces conceptuels, des communs et de la transindividuation apportent d'autres dimensions indispensables.

L'objectif n'est donc pas de trouver une taxonomie abstraite qui résoudrait tout, mais de construire progressivement un langage commun et un métamodèle suffisamment rigoureux pour permettre la découverte, l'assemblage, l'adaptation et le partage de capacités logicielles au service du travail réel.


---

## 23. Bibliographie détaillée — références identifiées et vérifiées

Cette section transforme les pistes bibliographiques dispersées dans le dossier en références retrouvables. Les dates distinguent, lorsque nécessaire, la mise en ligne d'un préprint, la publication en ligne et la parution dans un volume. Le DOI est l'identifiant bibliographique prioritaire ; le lien éditeur ou l'archive ouverte permet d'accéder à la notice et, lorsque disponible, au texte intégral.

### 23.1 Calcul, sémantique et effets computationnels

1. **Eugenio Moggi (1991), “Notions of Computation and Monads”.** *Information and Computation*, vol. 93, no. 1, juillet 1991, p. 55–92. DOI : [10.1016/0890-5401(91)90052-4](https://doi.org/10.1016/0890-5401(91)90052-4). [Notice et texte éditeur (ScienceDirect)](https://www.sciencedirect.com/science/article/pii/0890540191900524). Article fondateur pour la sémantique catégorique des notions de calcul et la distinction entre valeurs et calculs avec effets.

2. **Gordon Plotkin & John Power (2003), “Algebraic Operations and Generic Effects”.** *Applied Categorical Structures*, vol. 11, no. 1, p. 69–94. DOI : [10.1023/A:1023064908962](https://doi.org/10.1023/A:1023064908962). [Notice bibliographique, University of Bath](https://researchportal.bath.ac.uk/en/publications/algebraic-operations-and-generic-effects/). Étudie la description algébrique des opérations et des effets génériques.

3. **Gordon Plotkin & John Power (2004), “Computational Effects and Operations: An Overview”.** *Electronic Notes in Theoretical Computer Science*, vol. 73, p. 149–163. DOI : [10.1016/j.entcs.2004.08.008](https://doi.org/10.1016/j.entcs.2004.08.008). [Notice bibliographique](https://www.pls-lab.org/Algebraic_effects). Vue d'ensemble utile pour replacer les effets computationnels dans le programme de recherche de Plotkin et Power.

4. **Gordon Plotkin & John Power (2002), “Notions of Computation Determine Monads”.** In *Foundations of Software Science and Computation Structures (FoSSaCS 2002)*, Lecture Notes in Computer Science, vol. 2303, p. 342–356. DOI : [10.1007/3-540-45931-6_24](https://doi.org/10.1007/3-540-45931-6_24). [Notice et référence](https://www.pls-lab.org/Algebraic_effects). À lire en complément de Moggi et de l'article de 2003.

### 23.2 Composition, opérades et diagrammes de câblage

5. **David I. Spivak (2013), “The Operad of Wiring Diagrams: Formalizing a Graphical Language for Databases, Recursion, and Plug-and-Play Circuits”.** Prépublication arXiv, déposée le 1er mai 2013, arXiv:1305.0297. DOI de l'archive : [10.48550/arXiv.1305.0297](https://doi.org/10.48550/arXiv.1305.0297). [Texte intégral arXiv](https://arxiv.org/abs/1305.0297). Référence pour la composition hiérarchique de systèmes à l'aide de diagrammes de câblage et d'opérades. Il s'agit d'une prépublication arXiv, et non d'un article de revue à présenter comme tel.

6. **Dmitry Vagner, David I. Spivak & Eugene Lerman (2015), “Algebras of Open Dynamical Systems on the Operad of Wiring Diagrams”.** *Theory and Applications of Categories*, vol. 30, no. 51, p. 1793–1822. Publication : 3 décembre 2015. [PDF de l'article](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/TAC/volumes/30/51/30-51.pdf). Étudie l'assemblage de systèmes dynamiques ouverts à partir de composants, en explicitant les règles algébriques de leurs interconnexions.

7. **Donald Yau (2018), *Operads of Wiring Diagrams*.** Lecture Notes in Mathematics, vol. 2192. Springer, 2018. DOI : [10.1007/978-3-319-95001-3](https://doi.org/10.1007/978-3-319-95001-3). [Notice Springer](https://link.springer.com/book/10.1007/978-3-319-95001-3). Monographie de référence pour les opérades de diagrammes de câblage, leurs algèbres et leurs présentations.

8. **Evan Patterson, David I. Spivak & Dmitry Vagner (2021), “Wiring Diagrams as Normal Forms for Computing in Symmetric Monoidal Categories”.** In *Applied Category Theory 2020*, Electronic Proceedings in Theoretical Computer Science, vol. 333, p. 49–64. DOI : [10.4204/EPTCS.333.4](https://doi.org/10.4204/EPTCS.333.4). [PDF de l'article](https://operad.ai/documents/wiring-diagrams-symmetric-monoidal-categories.pdf). Étudie les diagrammes de câblage comme représentation canonique et calculable de compositions dans les catégories monoïdales symétriques, avec un lien vers Catlab.

### 23.3 Probabilités, statistiques et catégories de Markov

9. **Tobias Fritz (2019, prépublication ; 2020, publication en revue), “A Synthetic Approach to Markov Kernels, Conditional Independence and Theorems on Sufficient Statistics”.** Prépublication déposée sur arXiv le 19 août 2019, arXiv:1908.07021 ; publiée dans *Advances in Mathematics*, vol. 370, article 107239, le 26 août 2020. DOI : [10.1016/j.aim.2020.107239](https://doi.org/10.1016/j.aim.2020.107239). [Texte intégral arXiv](https://arxiv.org/abs/1908.07021) · [Notice ScienceDirect](https://www.sciencedirect.com/science/article/pii/S0001870820302656). C'est la référence centrale correspondant à la piste « Probability / Markov kernels » évoquée dans nos échanges : elle développe les catégories de Markov comme cadre synthétique pour les probabilités et les statistiques, notamment le conditionnement, l'indépendance conditionnelle et les statistiques suffisantes.

10. **Tobias Fritz (2020), “Markov Categories: Probability and Statistics as a Theory of Information Flow”.** Manuscrit de synthèse daté de novembre 2020. [PDF de l'auteur](https://tobiasfritz.science/2020/markov_cats.pdf). À distinguer de l'article de recherche précédent : ce document est une présentation introductive/synthétique des catégories de Markov, pas la notice éditoriale de l'article paru dans *Advances in Mathematics*.

11. **Tobias Fritz et al. (2023), “Representable Markov Categories and Comparison of Statistical Experiments in Categorical Probability”.** *Theoretical Computer Science*, vol. 961, 15 juin 2023. [Notice bibliographique ScienceDirect](https://www.sciencedirect.com/author/36237497500/tobias-fritz). Prolonge la théorie des catégories de Markov vers la comparaison d'expériences statistiques et les catégories de Markov représentables. Les métadonnées détaillées et le DOI devront être confirmés à partir de la notice de l'article avant citation formelle.

### 23.4 Ontologies logicielles, ontologies et gestion des données

12. **James Malone, Andy Brown, Allyson L. Lister, Jon Ison, Duncan Hull, Helen Parkinson & Robert Stevens (2014), “The Software Ontology (SWO): A Resource for Reproducibility in Biomedical Data Analysis, Curation and Digital Preservation”.** *Journal of Biomedical Semantics*, vol. 5, article 25. Publication en ligne : 2 juin 2014. DOI : [10.1186/2041-1480-5-25](https://doi.org/10.1186/2041-1480-5-25). [Texte et notice éditeur](https://link.springer.com/article/10.1186/2041-1480-5-25) · [Notice PubMed](https://pubmed.ncbi.nlm.nih.gov/25068035/) · [Ontologie SWO dans BioPortal](https://bioportal.bioontology.org/ontologies/SWO). Décrit les logiciels utilisés en recherche, notamment leur type, licence, fabricant, données d'entrée et de sortie et objectifs d'utilisation. Pertinent pour MACLE comme ressource descriptive à examiner, mais son périmètre biomédical ne doit pas être confondu avec une ontologie générale des capacités logicielles.

13. **Thomas Schneider & Mantas Šimkus (2020), “Ontologies and Data Management: A Brief Survey”.** *KI – Künstliche Intelligenz*, vol. 34, p. 329–353. Publication en ligne : 13 août 2020 ; numéro daté de septembre 2020. DOI : [10.1007/s13218-020-00686-3](https://doi.org/10.1007/s13218-020-00686-3). [Notice éditeur et texte intégral](https://link.springer.com/article/10.1007/s13218-020-00686-3) · [Version PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC7497697/). C'est la revue de littérature correspondant à la piste « Ontology and Data Management » : elle examine l'utilisation des ontologies pour accéder à des données hétérogènes ou incomplètes, notamment via les logiques de description.

14. **David I. Spivak (2012), “Functorial Data Migration”.** *Information and Computation*, vol. 217, août 2012, p. 31–51. DOI : [10.1016/j.ic.2012.05.001](https://doi.org/10.1016/j.ic.2012.05.001). [Notice ScienceDirect](https://www.sciencedirect.com/science/article/pii/S0890540112001010). Formalise les schémas de bases de données comme catégories et leurs instances comme foncteurs, puis décrit trois foncteurs de migration de données induits par les morphismes de schémas.

15. **Patrick Schultz & Ryan Wisnesky (2017), “Algebraic Data Integration”.** *Journal of Functional Programming*, vol. 27, article e24. Publication en ligne : 2 novembre 2017. DOI : [10.1017/S0956796817000168](https://doi.org/10.1017/S0956796817000168). [Notice éditeur](https://www.cambridge.org/core/journals/journal-of-functional-programming/article/algebraic-data-integration/AC36B1C39D4C76A18CB54F75B0D26796) · [PDF éditeur](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/AC36B1C39D4C76A18CB54F75B0D26796/S0956796817000168a.pdf/algebraic_data_integration.pdf). Présente une approche algébrique de l'intégration de données, les migrations adjointes et le langage AQL. **Correction bibliographique :** les auteurs sont Patrick Schultz et Ryan Wisnesky ; David Spivak n'est pas coauteur de cet article.

16. **Kristopher S. Brown, David I. Spivak & Ryan Wisnesky (2019), “Categorical Data Integration for Computational Science”.** *Computational Materials Science*, vol. 164, 15 juin 2019, p. 127–132. DOI : [10.1016/j.commatsci.2019.04.002](https://doi.org/10.1016/j.commatsci.2019.04.002). [Notice ScienceDirect](https://www.sciencedirect.com/science/article/pii/S0927025619302046). Exemple d'application de l'intégration de données catégorique à la science computationnelle, avec prise en compte de contraintes attachées aux données.

### 23.5 Analyse statique et interprétation abstraite

17. **Patrick Cousot & Radhia Cousot (1977), “Abstract Interpretation: A Unified Lattice Model for Static Analysis of Programs by Construction or Approximation of Fixpoints”.** In *Proceedings of the 4th ACM SIGACT-SIGPLAN Symposium on Principles of Programming Languages (POPL '77)*, p. 238–252. DOI : [10.1145/512950.512973](https://doi.org/10.1145/512950.512973). [Notice et ressources des auteurs](https://www.di.ens.fr/~cousot/COUSOTpapers/POPL77.shtml). Article fondateur de l'interprétation abstraite, qui formalise l'approximation de comportements de programmes à l'aide de structures ordonnées et de points fixes.

### 23.6 Bibliothèque Lean et informatique formalisée

18. **Clark W. Barrett, Swarat Chaudhuri, Fabrizio Montesi, Jim Grundy, Pushmeet Kohli, Leonardo de Moura, Alexandre Rademaker & Sorrachai Yingchareonthawornchai (2026), “CSLib: The Lean Computer Science Library”.** Prépublication arXiv:2602.04846, déposée le 4 février 2026. DOI de l'archive : [10.48550/arXiv.2602.04846](https://doi.org/10.48550/arXiv.2602.04846). [Texte intégral arXiv](https://arxiv.org/abs/2602.04846) · [Ressources CSLib](https://www.cslib.io/resources/). Présente le projet de bibliothèque Lean pour formaliser des résultats et du code en informatique.

19. **Christopher Henson & Fabrizio Montesi (2026), “Computer Science as Infrastructure: The Spine of the Lean Computer Science Library (CSLib)”.** Prépublication arXiv:2602.15078, déposée le 16 février 2026. DOI de l'archive : [10.48550/arXiv.2602.15078](https://doi.org/10.48550/arXiv.2602.15078). [Texte intégral arXiv](https://arxiv.org/abs/2602.15078) · [Ressources CSLib](https://www.cslib.io/resources/). Décrit les principes techniques, abstractions et interfaces sémantiques de CSLib, notamment les systèmes de réduction et les systèmes de transitions étiquetées.

### 23.7 Références mentionnées mais non encore identifiées de façon univoque

Les intitulés ci-dessous avaient été évoqués dans les échanges ou apparaissent comme pistes dans le dossier, mais les informations disponibles ne suffisent pas à les transformer honnêtement en références bibliographiques précises :

- **« Probability »** : intitulé trop générique pour identifier un article ou un ouvrage unique. La référence vérifiée qui correspond à la discussion sur les catégories de Markov et les noyaux de Markov est l'article de Tobias Fritz, entrée 9 ci-dessus. Il ne faut pas substituer arbitrairement un autre ouvrage intitulé *Probability*.
- **Travaux de Chloé Santoro** : une intervention au Collège de France, datée du 10 décembre 2025, et des travaux présentés par l'Université Marie et Louis Pasteur ont été évoqués. Le titre exact, le statut de publication et le lien stable restent à retrouver avant insertion comme référence scientifique.
- **Gilbert Simondon, Peter Gärdenfors, communautés de pratique, évolution des exigences et spécifications conflictuelles** : ce sont des axes de recherche cités dans le dossier, pas encore des notices bibliographiques complètes. Ils doivent faire l'objet d'une recherche bibliographique dédiée plutôt que d'être artificiellement présentés comme des références déjà vérifiées.

### 23.8 Règles de maintenance de la bibliographie

Pour chaque nouvelle source, conserver systématiquement :
- le titre original exact ;
- tous les auteurs dans l'ordre de publication ;
- l'année et, si disponible, les dates de dépôt, d'acceptation et de publication ;
- la nature du document (article évalué par les pairs, acte, prépublication, ouvrage, documentation logicielle, thèse, rapport) ;
- la revue, la conférence, l'éditeur ou l'institution ;
- le volume, le numéro, les pages ou le numéro d'article ;
- le DOI et un lien stable vers la notice ;
- un lien vers le texte intégral lorsqu'il est légalement accessible ;
- une annotation expliquant l'intérêt potentiel pour MACLE et les limites de portée de la source.

Une référence non vérifiée doit rester explicitement marquée comme telle. Une prépublication arXiv ne doit pas être présentée comme une publication évaluée par les pairs. Les métadonnées des auteurs et des titres doivent être vérifiées sur la page éditeur, l'archive institutionnelle ou le dépôt primaire avant toute citation définitive.


---

## 24. Références complémentaires issues des échanges sur les pratiques, les organisations et le travail numérique

Ces références proviennent des autres volets de recherche abordés autour de MACLE : capitalisation des savoir-faire, communautés de pratique, mutualisation des expertises, transformation du conseil et environnement numérique de travail. Elles complètent les fondements informatiques des sections précédentes ; elles ne doivent pas être confondues avec les références de théorie du calcul.

### 24.1 Capitalisation et partage des connaissances

20. **Morten T. Hansen, Nitin Nohria & Thomas J. Tierney (1999), “What’s Your Strategy for Managing Knowledge?”.** *Harvard Business Review*, vol. 77, no. 2, mars–avril 1999, p. 106–116 et 187. [Article HBR](https://hbr.org/1999/03/whats-your-strategy-for-managing-knowledge) · [Notice PubMed](https://pubmed.ncbi.nlm.nih.gov/10387767/). Présente la distinction entre stratégies de codification (capitalisation dans des documents et bases réutilisables) et de personnalisation (transmission par relations directes entre personnes). Il s'agit d'un article de revue professionnelle, pas d'un article scientifique avec DOI.

21. **Igor Pyrko, Viktor Dörfler & Colin Eden (2017), “Thinking Together: What Makes Communities of Practice Work?”.** *Human Relations*, vol. 70, no. 4, avril 2017, p. 389–409. Publication en ligne : 25 août 2016. DOI : [10.1177/0018726716661040](https://doi.org/10.1177/0018726716661040). [Notice PubMed](https://pubmed.ncbi.nlm.nih.gov/28232754/). Analyse les processus d'apprentissage et de partage du savoir tacite dans les communautés de pratique, notamment le fait de « penser ensemble » autour de problèmes partagés.

### 24.2 Environnements numériques de travail

22. **Elizabeth Marsh, Elvira Perez Vallejos & Alexa Spence (2022), “The Digital Workplace and Its Dark Side: An Integrative Review”.** *Computers in Human Behavior*, vol. 128, article 107118, mars 2022. DOI : [10.1016/j.chb.2021.107118](https://doi.org/10.1016/j.chb.2021.107118). [Notice ScienceDirect](https://www.sciencedirect.com/science/article/pii/S0747563221004416). Cette revue intégrative analyse 194 études sur les effets négatifs non intentionnels des technologies du travail numérique. Elle est utile pour ne pas réduire un environnement de travail à son catalogue d'outils et prendre en compte l'expérience globale des personnes.

### 24.3 Intelligence collective et délibération — Chloé Santoro

Les ressources suivantes ont été mentionnées dans les échanges. Elles documentent des travaux et une intervention publique, mais ne sont pas toutes des articles scientifiques évalués par les pairs.

23. **Chloé Santoro (10 décembre 2025), “Athènes : la démocratie comme institution de l’intelligence collective”.** Conférence du Prix du Collège de France pour les jeunes chercheuses et les jeunes chercheurs 2025, Collège de France, amphithéâtre Maurice Halbwachs. [Page officielle de la conférence, avec audio](https://www.college-de-france.fr/fr/agenda/grand-evenement/athenes-la-democratie-comme-institution-de-intelligence-collective/athenes-la-democratie-comme-institution-de-intelligence-collective) · [Affiche et résumé PDF](https://www.college-de-france.fr/sites/default/files/media/document/2025-11/santoro-prix-du-cdf-conference-du-10-dec-2025.pdf). Porte sur la démocratie athénienne, la délibération et les institutions comme dispositifs de production d'intelligence collective.

24. **Chloé Santoro (4 novembre 2025), “En démocratie, toute forme de délégation du pouvoir est un pis-aller”.** Entretien publié par le Collège de France. [Entretien officiel et PDF](https://www.college-de-france.fr/fr/actualites/en-democratie-toute-forme-de-delegation-du-pouvoir-est-un-pis-aller). Ressource complémentaire à la conférence, sur la citoyenneté active, la délibération et les institutions qui rendent possible la formation d'un jugement collectif.

25. **Chloé Santoro — page institutionnelle et liste de publications.** [Profil et publications, laboratoire Logiques de l'agir (Université Marie et Louis Pasteur)](https://logiquesagir.umlp.fr/chloe-santoro/). Cette page recense notamment ses travaux sur la Convention citoyenne sur la fin de vie, la délibération, la coopération inter-statutaire et l'intelligence collective. Elle constitue un point d'entrée institutionnel pour retrouver les publications exactes et leurs versions éditoriales.

### 24.4 Intelligence artificielle générative et recomposition du travail de conseil

26. **Matthias Tuczek, Kenan Degirmenci, Michael H. Breitner, Kevin C. Desouza & Richard T. Watson (2026), “Where Automation Meets Augmentation: Balancing the Double-Edged Role of Generative AI in Management Consulting”.** *Business & Information Systems Engineering*. Publication en ligne : 5 mars 2026. DOI : [10.1007/s12599-026-00992-4](https://doi.org/10.1007/s12599-026-00992-4). [Article en accès ouvert](https://link.springer.com/article/10.1007/s12599-026-00992-4) · [Notice institutionnelle](https://research.uni-hannover.de/en/publications/where-automation-meets-augmentation-balancing-the-double-edged-ro/). Étudie, à partir d'entretiens qualitatifs dans des cabinets allemands, l'ajustement entre tâches et capacités de l'IA générative, et les tensions entre automatisation, augmentation et maintien des compétences.

27. **Carl Bezuidenhout, Michael Mehmet, Roba Abbas & Troy Heffernan (2026), “AI in Professional Services: Power, Perceptions and Tension”.** *Journal of Responsible Technology*, vol. 26, article 100172, juin 2026. DOI : [10.1016/j.jrt.2026.100172](https://doi.org/10.1016/j.jrt.2026.100172). [Article en accès ouvert, ScienceDirect](https://www.sciencedirect.com/science/article/pii/S2666659626000259). Étudie les discours et tensions autour de l'IA dans les professions réglementées, notamment la dissociation possible entre production d'un conseil et responsabilité professionnelle.

28. **Robin Killewald, Thomas Haskamp & Jan vom Brocke, “Repositioning Consulting Value in the Age of Generative AI”.** [Notice AIS eLibrary](https://aisel.aisnet.org/misqe/vol25/iss4/5/). Étude qualitative de deux cabinets, fondée sur 41 entretiens, qui examine la manière dont l'IA générative transforme la valeur perçue du conseil. Les métadonnées de date, de volume et de pagination doivent être reprises de la notice éditoriale au moment de la citation formelle.

29. **Ymane Hamuli (2026), “Generative Artificial Intelligence in Consulting Organizations: Implications for Human Expertise, Trust and Transparency”.** Mémoire de master, Louvain School of Management, UCLouvain, 2026. [Notice et dépôt institutionnel](https://hdl.handle.net/2078.2/49189). Travail universitaire fondé sur seize entretiens avec des professionnels du conseil en Belgique. À conserver comme mémoire de recherche, et non comme article de revue évalué par les pairs.

### 24.5 Ressources industrielles et documentations techniques citées

Les ressources de cette catégorie sont des documentations de produits ou de plateformes, pas des publications scientifiques. Elles avaient été mentionnées comme exemples de l'évolution des environnements de travail et des possibilités d'intégration :

- **Microsoft Teams et Microsoft Graph** : documentation des applications Teams, intégrations et permissions/consentements — [Microsoft Learn](https://learn.microsoft.com/en-us/microsoftteams/platform/).
- **Slack App Home et Block Kit** : documentation des surfaces d'application et interfaces interactives — [Slack API](https://api.slack.com/surfaces/app-home) et [Block Kit](https://api.slack.com/block-kit).
- **Discord Activities** : documentation des applications embarquées dans Discord — [Discord Developer Documentation](https://discord.com/developers/docs/activities/overview).
- **SAP et digital workplace** : piste industrielle à documenter à partir des pages produit et publications officielles SAP ; aucune référence précise n'est retenue ici sans titre stable.
- **OWASP et service workers** : les recommandations de sécurité des service workers doivent être reliées à une page OWASP précisément identifiée avant d'être citées comme référence technique.

### 24.6 Limites de récupération des références historiques

Cette bibliographie rassemble les références que nous avons pu identifier à partir des échanges et des notices primaires accessibles. Elle ne prétend pas reconstituer mot pour mot chaque lien affiché dans les réponses antérieures si ces liens ne sont plus présents dans l'historique récupérable. Les pistes pour lesquelles le titre ou la notice n'a pas pu être établi restent signalées comme telles plutôt que remplacées par une source seulement ressemblante.


---

## 25. Bibliographie prioritaire et programme de lecture

Cette sélection de dix-huit références constitue la première bibliothèque scientifique de travail de MACLE. Elle reprend la sélection proposée dans nos échanges, en la complétant par les métadonnées bibliographiques, les dates de publication et des liens stables. Elle est prioritaire pour la lecture, mais ne constitue pas une liste fermée : les autres références des sections précédentes restent utiles comme prolongements.

Les liens fournis par l'utilisateur ont été conservés lorsqu'ils pointaient vers la bonne ressource. Lorsqu'un lien était ambigu ou renvoyait vers une version indirecte, il est remplacé ou complété par l'archive primaire, le DOI ou la notice éditoriale.

### A. Fondements catégoriques

1. **Eugenio Moggi (1991), “Notions of Computation and Monads”.** *Information and Computation*, 93(1), juillet 1991, p. 55–92. DOI : [10.1016/0890-5401(91)90052-4](https://doi.org/10.1016/0890-5401(91)90052-4). [Article original, ScienceDirect](https://www.sciencedirect.com/science/article/pii/0890540191900524). Point de départ pour comprendre comment les notions de calcul et leurs effets peuvent être décrits sémantiquement au moyen de monades.

2. **Gordon Plotkin & John Power (2003), “Algebraic Operations and Generic Effects”.** *Applied Categorical Structures*, 11, p. 69–94. DOI : [10.1023/A:1023064908962](https://doi.org/10.1023/A:1023064908962). [Notice bibliographique](https://researchportal.bath.ac.uk/en/publications/algebraic-operations-and-generic-effects/). À lire pour comprendre la formalisation algébrique des opérations et des effets computationnels. Il s'agit bien d'un article de 2003 ; ne pas le confondre avec leur article “Notions of Computation Determine Monads” (2002).

3. **David I. Spivak (2012), “Functorial Data Migration”.** *Information and Computation*, 217, août 2012, p. 31–51. DOI : [10.1016/j.ic.2012.05.001](https://doi.org/10.1016/j.ic.2012.05.001). [Article original, ScienceDirect](https://www.sciencedirect.com/science/article/pii/S0890540112001010). Montre comment des schémas de données et leurs instances peuvent être décrits catégoriquement, et comment les changements de schéma induisent des migrations de données.

4. **Patrick Schultz & Ryan Wisnesky (2017), “Algebraic Data Integration”.** *Journal of Functional Programming*, 27, article e24. Publication en ligne : 2 novembre 2017. DOI : [10.1017/S0956796817000168](https://doi.org/10.1017/S0956796817000168). [Article original, Cambridge University Press](https://www.cambridge.org/core/journals/journal-of-functional-programming/article/algebraic-data-integration/AC36B1C39D4C76A18CB54F75B0D26796). À lire en complément de Spivak sur l'intégration et la migration algébriques des données. Les auteurs sont bien Schultz et Wisnesky.

5. **David I. Spivak (2013), “The Operad of Wiring Diagrams: Formalizing a Graphical Language for Databases, Recursion, and Plug-and-Play Circuits”.** Prépublication arXiv:1305.0297, déposée le 1er mai 2013. DOI de l'archive : [10.48550/arXiv.1305.0297](https://doi.org/10.48550/arXiv.1305.0297). [Texte original sur arXiv](https://arxiv.org/abs/1305.0297). Le lien PDF parfois partagé sous le nom de Baez est une ressource indirecte ; l'identifiant arXiv est la référence stable de ce travail de Spivak. Cette source est centrale pour penser les compositions hiérarchiques de composants, les interfaces et les systèmes « plug-and-play ».

### B. Probabilité et information

6. **Tobias Fritz (2019/2020), “A Synthetic Approach to Markov Kernels, Conditional Independence and Theorems on Sufficient Statistics”.** Prépublication arXiv:1908.07021 déposée le 19 août 2019 ; publication dans *Advances in Mathematics*, 370, article 107239, le 26 août 2020. DOI : [10.1016/j.aim.2020.107239](https://doi.org/10.1016/j.aim.2020.107239). [Prépublication arXiv](https://arxiv.org/abs/1908.07021) · [Article original, ScienceDirect](https://www.sciencedirect.com/science/article/pii/S0001870820302656). Texte fondateur pour aborder les noyaux de Markov, l'indépendance conditionnelle et les statistiques suffisantes dans un cadre catégorique.

7. **Tobias Fritz & Andreas Klingler (2023), “The d-Separation Criterion in Categorical Probability”.** *Journal of Machine Learning Research*, 24, no. 46, p. 1–49. Prépublication arXiv déposée le 12 juillet 2022 ; article publié en janvier 2023. [Article JMLR](https://jmlr.org/papers/v24/22-0916.html) · [PDF](https://www.jmlr.org/papers/volume24/22-0916/22-0916.pdf) · [Prépublication arXiv](https://arxiv.org/abs/2207.05740). Étudie la séparation en d dans les probabilités catégoriques et étend le résultat à des réseaux déterministes et possibilistes, au-delà des seuls modèles probabilistes classiques.

8. **Paolo Perrone (2023 en ligne / 2024 volume), “Markov Categories and Entropy”.** *IEEE Transactions on Information Theory*, 70(3), mars 2024, p. 1671–1692. Publication IEEE en ligne le 31 octobre 2023. DOI : [10.1109/TIT.2023.3328825](https://doi.org/10.1109/TIT.2023.3328825). [Article IEEE Xplore](https://ieeexplore.ieee.org/abstract/document/10302372) · [Prépublication arXiv:2212.11719](https://arxiv.org/abs/2212.11719) · [Manuscrit auteur, Université d'Oxford](https://ora.ox.ac.uk/objects/uuid:43c0f453-213c-4cc6-95fb-90c002d172ac). Relie catégories de Markov, entropie, information mutuelle et inégalités de traitement des données. La prépublication date de décembre 2022 ; le volume de revue est daté de 2024.

9. **Yiyang Jia, Guohong Peng, Zheng Yang & Tianhao Chen (2025), “Category-Theoretical and Topos-Theoretical Frameworks in Machine Learning: A Survey”.** *Axioms*, 14(3), article 204. Publication : 10 mars 2025. DOI : [10.3390/axioms14030204](https://doi.org/10.3390/axioms14030204). [Article intégral, MDPI](https://www.mdpi.com/2075-1680/14/3/204) · [Prépublication arXiv:2408.14014](https://arxiv.org/abs/2408.14014). Revue de synthèse sur les approches catégoriques et topos-théoriques de l'apprentissage automatique : apprentissage par gradient, probabilités, invariance/équivalence et topoi. La prépublication initiale date du 26 août 2024 ; l'article de revue a paru en mars 2025.

### C. Sémantique et interprétation des programmes

10. **Patrick Cousot & Radhia Cousot (1977), “Abstract Interpretation: A Unified Lattice Model for Static Analysis of Programs by Construction or Approximation of Fixpoints”.** In *Proceedings of the 4th ACM SIGACT-SIGPLAN Symposium on Principles of Programming Languages (POPL '77)*, p. 238–252. DOI : [10.1145/512950.512973](https://doi.org/10.1145/512950.512973). [Page des auteurs et article](https://www.di.ens.fr/~cousot/COUSOTpapers/POPL77.shtml). Texte fondateur de l'interprétation abstraite, utile pour comprendre les relations entre sémantique concrète, abstractions et approximation de propriétés de programmes.

11. **Peter D. Mosses (2006), “Formal Semantics of Programming Languages: An Overview”.** *Electronic Notes in Theoretical Computer Science*, 148(1), 1er février 2006, p. 41–73. DOI : [10.1016/j.entcs.2005.12.012](https://doi.org/10.1016/j.entcs.2005.12.012). [Article original, ScienceDirect](https://www.sciencedirect.com/science/article/pii/S1571066106000429). Présentation des principaux cadres de sémantique formelle des langages : opérationnelle, dénotationnelle, axiomatique, SOS, MSOS, sémantique monadique, etc. À lire pour disposer d'un panorama comparatif plutôt que de confondre les différentes familles de formalisation.

12. **“The Philosophy of Computer Science”.** *The Stanford Encyclopedia of Philosophy*, première publication le 20 août 2013, révision substantielle le 19 janvier 2021 ; version archivée Spring 2024. [Version stable archivée](https://plato.stanford.edu/archives/spr2024/entries/computer-science/). Cette entrée de synthèse couvre l'ontologie et l'épistémologie des systèmes computationnels, les niveaux d'abstraction, les spécifications, les programmes, l'implémentation, la vérification et le statut épistémologique de l'informatique. La page indique que le texte a été substantiellement révisé en 2021 : l'archive Spring 2024 ne signifie pas qu'il s'agit d'un nouvel article de 2024.

### D. Formalisation et bibliothèque Lean

13. **Clark W. Barrett, Swarat Chaudhuri, Fabrizio Montesi, Jim Grundy, Pushmeet Kohli, Leonardo de Moura, Alexandre Rademaker & Sorrachai Yingchareonthawornchai (2026), “CSLib: The Lean Computer Science Library”.** Prépublication arXiv:2602.04846, déposée le 4 février 2026. DOI de l'archive : [10.48550/arXiv.2602.04846](https://doi.org/10.48550/arXiv.2602.04846). [Publication originale, arXiv](https://arxiv.org/abs/2602.04846) · [Ressources et publications du projet](https://www.cslib.io/resources/). Présente une bibliothèque ouverte pour formaliser des théorèmes d'informatique et développer du code vérifié dans Lean.

14. **Christopher Henson & Fabrizio Montesi (2026), “Computer Science as Infrastructure: The Spine of the Lean Computer Science Library (CSLib)”.** Prépublication arXiv:2602.15078, déposée le 16 février 2026 ; version révisée le 22 juillet 2026. Publication dans *Electronic Proceedings in Theoretical Computer Science*, vol. 449, actes de LSFA 2026, p. 141–148. [Prépublication arXiv](https://arxiv.org/abs/2602.15078) · [Page de la conférence LSFA 2026](https://lsfa-workshop.github.io/2026/). Présente les principes techniques et sémantiques de CSLib, notamment les interfaces réutilisables de systèmes de réduction et de transitions étiquetées.

15. **Dépôt de développement : leanprover/cslib.** [Dépôt GitHub](https://github.com/leanprover/cslib) · [Documentation et ressources CSLib](https://www.cslib.io/resources/). Il ne s'agit pas d'une publication scientifique mais du code et de l'infrastructure de la bibliothèque étudiée dans les deux références précédentes. À examiner en parallèle des articles, en distinguant les affirmations publiées, l'état effectif du code et les évolutions du dépôt.

### E. Ontologies informatiques

16. **James Malone, Andy Brown, Allyson L. Lister, Jon Ison, Duncan Hull, Helen Parkinson & Robert Stevens (2014), “The Software Ontology (SWO): A Resource for Reproducibility in Biomedical Data Analysis, Curation and Digital Preservation”.** *Journal of Biomedical Semantics*, 5, article 25. Publication en ligne : 2 juin 2014. DOI : [10.1186/2041-1480-5-25](https://doi.org/10.1186/2041-1480-5-25). [Texte intégral PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4098953/) · [Notice éditeur](https://link.springer.com/article/10.1186/2041-1480-5-25) · [Ontologie SWO](https://bioportal.bioontology.org/ontologies/SWO). Décrit les logiciels et leurs propriétés dans le contexte biomédical. Pour MACLE, cette source est surtout un exemple concret d'ontologie de logiciels et de métadonnées de réutilisation ; son domaine biomédical limite sa généralisation directe.

17. **Thomas Schneider & Mantas Šimkus (2020), “Ontologies and Data Management: A Brief Survey”.** *KI – Künstliche Intelligenz*, 34, p. 329–353. Publication en ligne : 13 août 2020. DOI : [10.1007/s13218-020-00686-3](https://doi.org/10.1007/s13218-020-00686-3). [Article original, Springer](https://link.springer.com/article/10.1007/s13218-020-00686-3) · [Version PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7497697/). Synthèse sur les liens entre ontologies, accès aux données, intégration de sources hétérogènes et logiques de description.

18. **Adam Pease (2026), “Ontology and Information Systems”.** *The Stanford Encyclopedia of Philosophy*, première publication le 3 janvier 2026 ; version archivée Spring 2026. Éditeurs : Edward N. Zalta & Uri Nodelman. [Version stable archivée Spring 2026](https://plato.stanford.edu/archives/spr2026/entries/ontology-is/) · [Informations bibliographiques officielles](https://plato.stanford.edu/cgi-bin/encyclopedia/archinfo.cgi?entry=ontology-is). Présentation philosophique et informatique des ontologies comme dispositifs de représentation et de partage de significations dans les systèmes d'information, couvrant notamment les engagements ontologiques, les langages logiques, l'évaluation des ontologies et leurs usages avec les modèles de langage.

### Ordre de lecture suggéré

Pour une première progression transversale, l'ordre de lecture conseillé est le suivant :

1. **Mosses (11)** et **The Philosophy of Computer Science (12)** : établir le vocabulaire de la sémantique, des spécifications et des systèmes computationnels.
2. **Moggi (1)** puis **Plotkin & Power (2)** : comprendre les calculs, les opérations et les effets.
3. **Spivak (5)** : aborder directement la composition de composants et les diagrammes de câblage.
4. **Spivak (3)** puis **Schultz & Wisnesky (4)** : étudier la structuration et la migration de données.
5. **Fritz (6)**, **Fritz & Klingler (7)** puis **Perrone (8)** : construire une compréhension progressive des noyaux de Markov, des indépendances, des modèles causaux et de l'information.
6. **Jia et al. (9)** : disposer d'une cartographie plus large des usages de la théorie des catégories et des topoi en apprentissage automatique.
7. **Cousot & Cousot (10)** : approfondir les sémantiques abstraites et les approximations, sans assimiler cela à la composition fonctionnelle.
8. **Schneider & Šimkus (17)**, **SWO (16)** puis **Pease (18)** : comparer les approches des ontologies, des systèmes d'information et des descriptions concrètes de logiciels.
9. **CSLib (13–15)** : examiner ce qui peut être formalisé et réutilisé dans une bibliothèque Lean d'informatique.

Cet ordre est une proposition de parcours, pas une dépendance logique stricte. Les références couvrent des objets mathématiques et informatiques distincts ; leur intérêt pour MACLE devra être évalué en fonction des problèmes de composition, de concrétisation, de découverte et de partage des capacités logicielles.

