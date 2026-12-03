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

### 6.6 Coalgebres, systèmes de transitions et sémantique opérationnelle

Étudier les systèmes de transitions étiquetées, les coalgebres, les traces et la bisimulation.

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
- Étudier coalgebres, transitions, traces et bisimulation.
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

La théorie des catégories, les monades, les opérades, les catégories de Markov, les coalgebres et les treillis offrent des outils potentiellement complémentaires pour comprendre différents aspects de ce problème. CSLib et Lean peuvent aider à préciser certains concepts et à formaliser des propriétés. Les théories des pratiques, des espaces conceptuels, des communs et de la transindividuation apportent d'autres dimensions indispensables.

L'objectif n'est donc pas de trouver une taxonomie abstraite qui résoudrait tout, mais de construire progressivement un langage commun et un métamodèle suffisamment rigoureux pour permettre la découverte, l'assemblage, l'adaptation et le partage de capacités logicielles au service du travail réel.
