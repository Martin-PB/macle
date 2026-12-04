# MACLE — Hypothèse de colonne vertébrale : composition sémantique de capacités computationnelles

**Date :** 2026-12-03  
**Statut :** note de recherche approfondie, hypothèse structurante à éprouver — non normative  
**Rattachement :** dossier [Ontologie des opérations computationnelles, composition logicielle et capitalisation des pratiques](computational-ontology-and-composable-practices-2026-12-03.fr.md)  
**Branche de travail :** `research/composable-software-practices-2026-12-03`

> **Thèse de travail.** MACLE devrait être étudié d'abord comme un espace de composition sémantique de capacités hétérogènes. Son objet fondamental ne serait ni le plugin, ni le workflow, ni l'agent, ni le composant logiciel pris isolément, mais la capacité computationnelle décrite par un contrat multidimensionnel, dont les réalisations peuvent être reliées dans des compositions dont la syntaxe et la sémantique sont explicites.

Cette thèse est une hypothèse de recherche. Elle n'est ni un choix d'architecture ni une ontologie arrêtée. Le présent document cherche à lui donner une forme suffisamment précise pour être discutée, réfutée, formalisée et expérimentée.

---

## 1. Pourquoi choisir la composition comme colonne vertébrale ?

MACLE vise à permettre à des personnes et à des organisations de découvrir, mobiliser, assembler, adapter et partager des capacités utiles à leur travail. Le problème central n'est donc pas seulement de décrire des logiciels, mais de comprendre comment des capacités différentes peuvent former une capacité nouvelle, réutilisable et intelligible.

Considérons des exemples ordinaires :

- extraire des données d'un ERP, les normaliser, les rapprocher d'un référentiel, puis produire un tableau de bord ;
- combiner un modèle de langage, une recherche documentaire, un moteur de règles et une validation humaine pour traiter un dossier ;
- faire coopérer un tableur, un solveur d'optimisation, une API métier et une interface de décision ;
- associer une expertise humaine, une procédure, un service logiciel et un mécanisme de capitalisation pour créer une pratique partageable ;
- assembler plusieurs capacités appartenant à des organisations différentes, avec des droits, des responsabilités et des conditions d'accès distincts.

Dans chaque cas, les éléments ne sont pas simplement juxtaposés. Il faut définir ce qui circule entre eux, ce qui doit être transformé, ce qui est supposé vrai, ce qui peut échouer, ce qui est observable, ce qui est autorisé, et dans quelles conditions l'ensemble constitue une capacité cohérente.

Une ontologie de composants ne suffit donc pas. Un catalogue de fonctions typées ne suffit pas davantage. Il faut une théorie des **relations de composition** et des **conditions sous lesquelles ces relations préservent ou transforment le sens des capacités assemblées**.

### 1.1 Pourquoi cette piste relie les autres recherches

La composition fournit un axe autour duquel les autres chantiers peuvent se coordonner sans être absorbés les uns par les autres :

1. **Ontologie computationnelle** : décrire les opérations réellement effectuées par les capacités.
2. **Sémantique des capacités** : caractériser leurs interfaces, comportements, effets, ressources et limites.
3. **Théorie de la composition** : définir les assemblages possibles et leur sens.
4. **Épistémologie computationnelle** : caractériser le statut des résultats produits (valeur calculée, estimation, hypothèse, preuve, observation, décision, etc.).
5. **Pratiques professionnelles** : décrire comment des humains et des collectifs mobilisent les capacités dans des situations concrètes.
6. **Interprétation des spécifications** : étudier comment les descriptions de besoins et de pratiques se confrontent, évoluent et se transforment collectivement.

Ce n'est pas une chaîne de validation ni un pipeline rigide. Une pratique peut faire émerger une nouvelle capacité ; une capacité peut transformer une pratique ; une composition peut révéler qu'une spécification est incomplète ; une confrontation de spécifications peut conduire à redéfinir les ports, les effets ou les conditions d'une composition.

Il ne faut pas introduire une intention préexistante et entièrement constituée comme source de la spécification. Les descriptions, les usages, les désaccords et les essais participent à la formation progressive de ce qui devient formulable.

---

## 2. Le noyau théorique candidat : trois niveaux à ne pas confondre

La piste la plus prometteuse est une combinaison de structures catégoriques et algébriques, avec des responsabilités distinctes.

### Niveau A — Syntaxe de composition : opérades et diagrammes de câblage

Une composition doit pouvoir être décrite indépendamment de l'implémentation concrète des composants. Les opérades de diagrammes de câblage fournissent précisément un langage de composition : des boîtes possèdent des ports ; les câbles relient les ports ; une composition peut être substituée à une boîte ; une composition de compositions reste elle-même une composition.

Le travail de Vagner, Spivak et Lerman sur les systèmes dynamiques ouverts montre comment des diagrammes de câblage peuvent coder la structure d'interconnexion de systèmes et comment une algèbre associe une sémantique aux diagrammes. L'exemple des réservoirs reliés par des tuyaux est instructif : on peut représenter un système à plusieurs granularités et étudier les relations entre le tout et ses parties.

Patterson, Spivak et Vagner montrent ensuite comment des diagrammes de câblage dirigés et acycliques représentent les morphismes des catégories monoïdales symétriques. Leur intérêt pratique est important : les lois de composition et d'interchange peuvent être intégrées à la représentation combinatoire, au lieu de devoir être redécouvertes par des réécritures ad hoc.

**Ce que ce niveau pourrait apporter à MACLE :**
- représentation explicite de composants, ports, connexions et frontières ;
- composition séquentielle et parallèle ;
- composition hiérarchique et substitution de sous-compositions ;
- représentation d'une composition comme objet réutilisable ;
- possibilité de construire des éditeurs et des outils de manipulation à partir d'une structure formelle ;
- distinction entre la syntaxe d'un assemblage et son interprétation concrète.

**Limite essentielle :** un diagramme de câblage ne donne pas, à lui seul, la sémantique des composants. Il dit comment ils sont reliés, pas ce qu'ils signifient ni si leurs comportements sont compatibles. Le type des ports, les protocoles, les effets et l'interprétation de la composition restent à définir.

### Niveau B — Sémantique des calculs et des effets : Moggi, Plotkin et Power

Moggi (1991) met en évidence une difficulté fondamentale : identifier naïvement un programme à une fonction totale entre valeurs peut effacer ce qui fait précisément la nature du calcul — effets, échec, état, non-déterminisme, interaction, etc. Les monades fournissent un cadre catégorique pour distinguer une valeur d'un calcul qui peut produire cette valeur avec une structure computationnelle.

Schématiquement, on peut représenter une capacité pure par (A \to B), et une capacité computationnelle par (A \to T(B)), où (T) représente une notion de calcul ou d'effet. Cette notation est un repère, pas le format de contrat que MACLE devrait nécessairement adopter.

Plotkin et Power approfondissent cette perspective en décrivant les effets à partir d'opérations et d'équations. Plotkin et Pretnar montrent ensuite comment les gestionnaires d'effets (*handlers*) interprètent ou transforment ces opérations. Les effets concernés comprennent notamment exceptions, état, non-déterminisme, entrées/sorties interactives et temps.

**Conséquence pour MACLE :** une capacité ne peut pas être décrite seulement par « entrée X, sortie Y ». Il faut aussi décrire les interactions et effets qu'elle peut produire ou exiger : lecture, écriture, accès réseau, consommation d'une ressource, émission d'un événement, modification d'un état, attente d'une réponse, appel à un humain, etc.

**Mise en garde majeure : les monades ne sont pas une solution universelle à la composition des effets.** Les monades ne se composent pas automatiquement ; certaines interactions d'effets ne se laissent pas réduire à une composition naïve. Les travaux récents sur les effets extensibles montrent également que l'ajout d'un effet peut modifier les lois de raisonnement disponibles. Il serait donc erroné de décréter que chaque capacité MACLE doit être une monade, ou que toutes les capacités se composent par empilement de monades.

La proposition est plus modeste : prendre au sérieux la distinction entre valeurs et calculs, et utiliser les théories d'effets comme une famille de modèles sémantiques adaptés à certains comportements.

### Niveau C — Contrats comportementaux et protocoles : types d'interaction

Les ports typés ne suffisent pas lorsque les composants interagissent dans le temps. Un service peut exiger une séquence de messages, une confirmation, une authentification, un accusé de réception ou une terminaison. Deux ports peuvent transporter le même type de donnée et rester incompatibles si leurs protocoles diffèrent.

Les types de sessions et les contrats comportementaux constituent donc un complément important. Les travaux sur les types de sessions partiels et composables pour systèmes ouverts sont particulièrement intéressants : ils s'intéressent à la construction ascendante d'un système à partir de composants déjà disponibles, éventuellement incomplets, et cherchent à dériver un contrat global à partir des contrats des sous-composants.

**Conséquence pour MACLE :** la compatibilité doit pouvoir être statique, comportementale, temporelle et contextuelle. Le fait que deux ports acceptent tous deux un JSON ne signifie pas que les composants peuvent coopérer correctement.

---

## 3. Proposition : une capacité comme contrat sémantique multidimensionnel

Je propose de définir provisoirement une capacité comme une entité abstraite décrivant une transformation ou une interaction possible, accompagnée des conditions sous lesquelles une ou plusieurs réalisations peuvent la fournir.

Une capacité ne doit pas être confondue avec :
- une fonction mathématique ;
- un algorithme ;
- un package ou un dépôt de code ;
- un endpoint HTTP ;
- un agent ;
- une personne compétente ;
- une procédure ;
- une pratique professionnelle.

Ces éléments peuvent être des réalisations, des ressources, des agents, des supports ou des contextes d'une capacité, mais ils ne sont pas interchangeables.

### 3.1 Dimensions candidates du contrat

| Dimension | Question | Exemple |
|---|---|---|
| Identité | Quelle capacité est décrite ? | « Extraire les factures fournisseurs » |
| Opération | Que fait-elle computationnellement ? | Extraction, parsing, classification |
| Entrées | Que reçoit-elle ? | PDF, courriel, flux documentaire |
| Sorties | Que produit-elle ? | Champs structurés, pièces justificatives |
| Types et schémas | Sous quelle forme ? | JSON conforme à un schéma donné |
| Préconditions | Que faut-il avant l'exécution ? | Document accessible, langue prise en charge |
| Postconditions | Qu'est-ce qui doit être vrai après ? | Champs extraits ou absence explicitement signalée |
| Effets | Que peut-elle modifier ou déclencher ? | Écriture dans un ERP, notification |
| Protocole | Comment se déroule l'interaction ? | Requête, réponse, reprise sur erreur |
| État | Dépend-elle d'un état persistant ? | Dossier courant, session, historique |
| Temporalité | Quel comportement dans le temps ? | Ponctuel, streaming, événementiel |
| Ressources | Que consomme-t-elle ? | Quota API, GPU, temps humain |
| Autorisations | Quels droits sont nécessaires ? | Lecture de boîte mail, écriture ERP |
| Défaillances | Comment peut-elle échouer ? | Timeout, document illisible, résultat partiel |
| Incertitude | Quel statut ont ses résultats ? | Extraction déterministe ou estimation probabiliste |
| Provenance | Quelle est son origine ? | Fournisseur, équipe, auteur, version |
| Conditions d'usage | Quelles limites s'appliquent ? | Licence, confidentialité, domaine autorisé |
| Contexte | Où est-elle pertinente ? | Factures françaises, format donné |
| Réalisations | Qui la fournit concrètement ? | API, script local, opérateur humain |

Il s'agit d'une liste de dimensions, pas d'un schéma obligatoire. Une capacité peut ne pas avoir de persistance, ne pas interagir avec un humain, ou ne pas produire de résultat probabiliste. Le modèle doit autoriser l'absence explicite, l'inapplicabilité et l'inconnu sans les confondre.

### 3.2 Distinguer capacité abstraite, réalisation et exécution

Trois objets doivent être séparés :

1. **Capacité abstraite** : ce qui est proposé comme aptitude ou service, indépendamment de sa réalisation.
2. **Réalisation** : une implémentation ou une personne/organisation capable de fournir cette aptitude, avec ses contraintes propres.
3. **Occurrence d'exécution** : une exécution réelle, à un moment donné, avec des entrées, des sorties, un contexte et des événements déterminés.

Cette séparation permet plusieurs réalisations d'une même capacité, plusieurs versions d'une réalisation, et plusieurs exécutions ayant des résultats différents.

Elle évite également de confondre une description de capacité avec une garantie absolue de résultat : une capacité de classification probabiliste n'est pas une promesse que chaque classification sera correcte.

### 3.3 Ports plus riches que des types de données

Les ports devraient être explorés comme des interfaces typées qui peuvent transporter plusieurs sortes de flux :

- **valeurs** : texte, nombre, image, document, structure ;
- **événements** : arrivée d'un message, changement d'état, échéance ;
- **commandes** : demande d'action ou d'opération ;
- **ressources** : accès à un fichier, une base, un service ou une capacité matérielle ;
- **échanges protocolaires** : dialogue structuré entre composants ;
- **interventions humaines** : validation, arbitrage, annotation, expertise ;
- **contextes** : identité, organisation, dossier, environnement, contraintes ;
- **effets** : écriture, notification, publication, dépense ou autre action externe.

Il faudra décider si ces éléments doivent être représentés comme types de ports distincts, comme catégories de flux ou comme annotations sémantiques. C'est une question ouverte, à résoudre par des cas discriminants.

---

## 4. Compatibilité : une relation, pas un simple test d'égalité de types

La composition de deux capacités ne doit pas être autorisée uniquement parce que la sortie de l'une a le même type nominal que l'entrée de l'autre.

Je propose de distinguer au moins six niveaux de compatibilité :

1. **Compatibilité structurelle** : les formes de données peuvent être reliées.
2. **Compatibilité sémantique** : les données signifient bien la même chose dans les deux contextes.
3. **Compatibilité comportementale** : les protocoles d'interaction sont compatibles.
4. **Compatibilité des effets** : les effets produits par l'une sont admissibles dans le contexte de l'autre.
5. **Compatibilité des ressources et autorisations** : les droits, quotas, secrets, ressources et capacités nécessaires sont disponibles.
6. **Compatibilité contextuelle et organisationnelle** : les conditions d'usage, la confidentialité, la responsabilité et le contexte permettent la composition.

Ces niveaux ne forment pas nécessairement une hiérarchie linéaire. Une composition peut être structurellement possible mais sémantiquement erronée ; comportementalement compatible mais non autorisée ; techniquement exécutable mais contraire aux conditions de partage.

### 4.1 Les adaptateurs doivent rester explicites

Un adaptateur peut convertir un format, traduire un protocole, transformer une unité, mapper un vocabulaire ou envelopper un service. Il ne faut pas masquer ces transformations en prétendant que les ports sont directement compatibles.

Un adaptateur est lui-même une capacité, avec son propre contrat, ses effets et ses limites. Il doit être visible dans la composition, car il peut introduire une perte d'information, une approximation, un coût, une dépendance ou un changement de sens.

### 4.2 Les incompatibilités ne sont pas toutes des erreurs

Certaines connexions sont impossibles ; d'autres sont possibles avec adaptation ; d'autres sont incertaines ou demandent une intervention humaine. Le moteur de composition devrait donc pouvoir produire des diagnostics différenciés :

- compatible directement ;
- compatible sous conditions ;
- compatible après adaptation explicite ;
- incomplet (information manquante) ;
- non déterminé ;
- incompatible ;
- interdit par une contrainte d'accès ou d'usage.

Cette classification est une hypothèse de travail, à confronter à la logique de typage, aux contrats et aux cas d'usage.

---

## 5. Comment les structures catégoriques pourraient s'articuler

L'hypothèse n'est pas de trouver « la catégorie qui modélise tout ». Il est plus plausible que MACLE ait besoin de plusieurs structures liées par des interprétations.

### 5.1 Une structure syntaxique des assemblages

Les opérades de câblage décrivent des boîtes, leurs interfaces et les opérations de composition. Elles sont adaptées à la construction hiérarchique et à la réutilisation de sous-assemblages.

Les catégories monoïdales symétriques permettent de raisonner sur la composition séquentielle et parallèle, avec les lois d'identité, d'associativité, de symétrie et d'interchange.

Un point à ne pas oublier : les catégories cartésiennes impliquent des opérations de duplication et d'effacement de valeurs. Or tous les flux logiciels ne peuvent pas être copiés ou supprimés librement. Un jeton d'autorisation, une ressource linéaire, un flux consommable ou une transaction ne se comportent pas comme une valeur immuable duplicable. Il faut donc étudier les structures monoïdales et les disciplines de ressources au lieu de supposer que tous les ports vivent dans une catégorie cartésienne.

### 5.2 Une ou plusieurs sémantiques

Une même syntaxe de câblage pourrait recevoir plusieurs interprétations :
- une sémantique de fonctions pour les transformations pures ;
- une sémantique d'effets pour les opérations avec état, exceptions ou interactions ;
- une sémantique probabiliste pour les capacités stochastiques ;
- une sémantique de traces ou de transitions pour les protocoles et systèmes réactifs ;
- une sémantique de ressources pour les coûts, droits et consommations ;
- une sémantique organisationnelle pour les rôles, délégations et responsabilités.

La question de recherche centrale devient alors : **quelles structures de composition ces sémantiques préservent-elles, et quelles conditions faut-il imposer pour qu'elles interprètent correctement un même diagramme ?**

Un assemblage peut avoir une syntaxe valide tout en n'ayant pas de sémantique admissible dans un modèle donné. Cette distinction est utile : elle évite de confondre la possibilité de dessiner un assemblage et la possibilité de l'exécuter correctement.

### 5.3 Effets et probabilités ne sont pas des étiquettes interchangeables

Une capacité qui appelle une API avec effet d'écriture n'est pas équivalente à une capacité qui produit une distribution de probabilités. Une capacité de recherche documentaire peut combiner un accès réseau, une récupération de passages et un classement statistique. La description doit permettre de composer ces dimensions sans réduire l'ensemble à une seule étiquette « IA » ou « effet ».

Les catégories de Markov sont un candidat pour certaines opérations probabilistes et leurs dépendances ; elles ne sont pas une ontologie universelle de tous les composants. Les monades modélisent certaines notions de calcul ; elles ne constituent pas une théorie universelle de tous les effets ni de tous les protocoles.

---

## 6. Épistémologie computationnelle : décrire le statut des résultats

La composition ne concerne pas seulement les données qui circulent. Elle concerne aussi le statut de ce qui est produit.

Il faut distinguer, entre autres :
- valeur calculée selon une fonction déterminée ;
- résultat d'une requête sur une source ;
- estimation statistique ;
- prédiction issue d'un modèle ;
- classement relatif ;
- hypothèse générée ;
- résultat d'une déduction logique dans un système donné ;
- preuve formelle vérifiable ;
- observation issue d'un capteur ou d'un humain ;
- décision prise par une personne ou une organisation.

Ces catégories n'ont ni la même sémantique ni le même niveau de garantie. Un score de confiance n'est pas une preuve ; une sortie de modèle n'est pas une observation directe ; une déduction n'est valide que relativement à un système formel, à ses prémisses et à ses règles.

**Proposition :** les résultats devraient porter des métadonnées épistémiques explicites, distinctes du type de donnée et du contrat d'exécution : méthode de production, sources, modèle ou règles utilisés, hypothèses, incertitude, version, date, transformations subies et éventuelle validation humaine.

Cela ne signifie pas que MACLE doive devenir un système de vérification. Il s'agit de permettre à une personne qui compose des capacités de savoir quel type de résultat elle fait circuler et quelles transformations sont légitimes.

---

## 7. Exemple discriminant : construire une capacité de traitement de factures

L'exemple suivant sert à tester le modèle. Il n'est pas une prescription fonctionnelle.

### 7.1 Composants envisagés

A. **Connecteur de messagerie**
- Entrée : compte et période autorisés.
- Sortie : messages et pièces jointes.
- Effets : accès réseau, lecture de données personnelles ou professionnelles.
- Protocole : authentification, pagination, erreurs et limites d'API.

B. **Extraction documentaire**
- Entrée : fichier PDF ou image.
- Sortie : texte et zones extraites.
- Effets : consommation CPU/GPU ou service distant.
- Incertitude : qualité dépendante du document et du modèle.

C. **Extraction de champs**
- Entrée : texte et structure du document.
- Sortie : fournisseur, date, montants, TVA, lignes.
- Statut : certains champs sont estimés ou ambigus.

D. **Validation par règles**
- Entrée : champs extraits et référentiel comptable.
- Sortie : contrôles, anomalies, explications.
- Sémantique : déduction dans un ensemble de règles déterminé.

E. **Validation humaine**
- Entrée : champs, sources, anomalies et règles.
- Sortie : correction, approbation ou rejet.
- Effets : décision engageant un rôle ou une responsabilité.

F. **Écriture ERP**
- Entrée : facture validée selon le protocole attendu.
- Sortie : identifiant d'enregistrement et statut.
- Effets : écriture externe, irréversible ou compensable selon l'ERP.

### 7.2 Ce que révèle l'exemple

Un simple typage de données pourrait relier B à C, puis C à D. Mais il ne permettrait pas à lui seul de savoir :
- si les champs sont des valeurs certaines ou des estimations ;
- si la validation humaine est obligatoire au-delà d'un seuil ;
- si l'utilisateur dispose du droit de lecture du compte mail ;
- si l'écriture ERP peut être rejouée sans doublon ;
- si le service d'extraction transmet les documents à un tiers ;
- si une correction humaine doit être conservée comme nouvelle version ou écraser la précédente ;
- si la composition peut être réutilisée par une autre organisation.

La capacité composée doit donc hériter, transformer ou combiner des propriétés des composants. Les règles exactes d'héritage sont un sujet de recherche, pas une simple opération de concaténation de métadonnées.

### 7.3 Critère de réussite

Une personne experte du domaine devrait pouvoir comprendre la composition, identifier les hypothèses, modifier un composant, substituer une réalisation, adapter une étape ou partager la pratique sans devoir connaître tous les détails internes de chaque implémentation.

---

## 8. Capitalisation des pratiques et mutualisation entre organisations

La composition sémantique offre un pont naturel entre les briques logicielles et les pratiques professionnelles.

Une pratique n'est pas un workflow figé. Elle peut inclure :
- des rôles et compétences ;
- des décisions et arbitrages ;
- des opérations humaines et automatisées ;
- des ressources et outils ;
- des exceptions et variantes ;
- des règles tacites ou explicites ;
- des conditions contextuelles ;
- des relations de confiance et de responsabilité.

Une pratique partageable devrait donc être décrite comme une composition située, accompagnée de son contexte, de ses variantes, de ses conditions de réutilisation et de ce qui ne peut pas être transféré automatiquement.

Cela ouvre des pistes concrètes pour les sujets de MACLE sur les échanges de compétences :
- mutualisation d'une fonction métier entre plusieurs entreprises ;
- prêt ponctuel de compétences ;
- micro-consulting réciproque ;
- banque de temps ou système d'échange local ;
- capitalisation de procédures et de savoir-faire entre organisations.

Mais une composition de capacités professionnelles ne peut pas être ramenée à une simple addition d'heures ou à un matching de compétences. Il faut décrire les unités de contribution, les engagements réciproques, la disponibilité, les responsabilités, les conditions de transfert de connaissances et les asymétries possibles. Cette dimension devra faire l'objet d'un chantier propre, relié au modèle sans être absorbé par lui.

---

## 9. Objections et risques théoriques à traiter explicitement

Une colonne vertébrale sérieuse doit comporter ses propres conditions de réfutation.

### Objection 1 — La théorie catégorique serait trop abstraite pour les besoins réels

Réponse provisoire : elle ne doit pas être imposée à l'utilisateur final. Elle peut servir de fondation interne à un modèle de composition, tandis que les interfaces métier restent lisibles. Mais si le formalisme ne produit aucun avantage vérifiable sur des cas concrets, son coût ne sera pas justifié.

### Objection 2 — Les catégories monoïdales et les opérades ne modélisent pas toutes les interactions

Exact. Les systèmes ouverts, les protocoles, les flux temporels, les ressources linéaires, les transactions et les interventions humaines peuvent demander des structures supplémentaires. Il faut comparer les opérades, catégories monoïdales, catégories tracées, catégories de processus, types de sessions, graphes de ports et modèles de transitions.

### Objection 3 — Les effets ne sont pas simplement composables

Exact. La composition de monades n'est pas automatique ; les effets peuvent interagir et invalider des lois supposées localement. Les handlers et les théories algébriques des effets sont des outils, pas une solution sans conditions.

### Objection 4 — Une interface typée ne garantit pas une compatibilité sémantique

Exact. Les unités, langues, définitions métier, granularités, périodes de référence et conventions peuvent diverger. Il faut des ontologies locales, des mappings explicites, des adaptateurs et parfois une validation humaine.

### Objection 5 — Les capacités humaines ne sont pas des fonctions

Exact. Une personne n'est pas un composant logiciel interchangeable. Une capacité humaine peut être représentée comme ressource ou participation dans une pratique, mais ses conditions de disponibilité, son autonomie, son consentement, sa responsabilité et ses limites doivent rester explicites. Le modèle doit éviter la marchandisation simplificatrice des personnes.

### Objection 6 — Une formalisation complète serait irréaliste

Probablement. Le modèle doit être stratifié : les propriétés explicitement connues, celles vérifiées, celles observées, celles déclarées par un fournisseur, celles estimées et celles inconnues doivent rester distinguables. Il faut pouvoir composer avec une description partielle sans prétendre que l'inconnu vaut compatibilité.

### Objection 7 — Un modèle universel pourrait figer prématurément les pratiques

Le modèle doit permettre l'extension, les variantes, les désaccords et l'évolution des descriptions. Il ne faut pas imposer une ontologie métier globale avant d'avoir observé la diversité des situations. Les catégories formelles doivent rendre possible la pluralité des interprétations plutôt que la supprimer.

---

## 10. Programme de recherche : de la thèse aux résultats vérifiables

### Chantier 1 — Comparer les formalismes de composition

Comparer, sur un même corpus de cas :
- catégories monoïdales symétriques ;
- opérades et opérades colorées ;
- PROPs ;
- catégories tracées et hypergraph categories ;
- wiring diagrams dirigés/acycliques et temporels ;
- graphes de ports et systèmes de transitions.

**Livrable :** tableau comparatif des objets, opérations, lois, capacités représentées, limites et coût de formalisation.

### Chantier 2 — Construire un métamodèle minimal de capacité

Définir un vocabulaire formel minimal pour :
- capacité abstraite ;
- réalisation ;
- exécution ;
- ports et flux ;
- effets et ressources ;
- protocoles ;
- contexte et autorisations ;
- résultats et provenance ;
- composition et adaptation.

**Livrable :** métamodèle candidat avec définitions, exemples, contre-exemples et relations typées.

### Chantier 3 — Définir les règles de composition

Formaliser :
- compatibilité des ports ;
- séquentialité et parallélisme ;
- substitution de sous-compositions ;
- composition partielle ;
- adaptation ;
- gestion des effets ;
- propagation des préconditions et postconditions ;
- conditions de réutilisation.

**Livrable :** règles et propriétés candidates, avec cas où elles ne s'appliquent pas.

### Chantier 4 — Formaliser les interactions et protocoles

Étudier types de sessions, contrats comportementaux, automates et traces pour les services, agents, humains et événements.

**Livrable :** exemples de protocoles et algorithme ou procédure de diagnostic de compatibilité.

### Chantier 5 — Modéliser l'épistémologie des résultats

Établir une taxonomie non réductrice des résultats : calcul, observation, estimation, prédiction, déduction, preuve, hypothèse, décision.

**Livrable :** modèle de provenance et de statut épistémique, testé sur les exemples du dossier.

### Chantier 6 — Formalisation Lean ciblée

Ne pas commencer par traduire tout le métamodèle dans Lean. Identifier quelques noyaux mathématiques :
- lois d'identité et d'associativité ;
- composition par substitution ;
- typage des ports ;
- conservation de propriétés simples sous composition ;
- contre-exemples de composition invalide.

CSLib et Lean pourraient servir à formaliser les propriétés mathématiques et les théorèmes réellement utiles. La formalisation doit suivre la stabilisation conceptuelle, et non la précéder.

**Livrable :** noyau formel minimal et théorèmes/contre-exemples vérifiés, sans faire de Lean une dépendance de l'architecture MACLE.

### Chantier 7 — Prototypes expérimentaux

Construire trois prototypes de complexité croissante :
1. pipeline de données déterministe ;
2. composition avec modèle probabiliste et validation humaine ;
3. système interactif avec état, événements, autorisations et effets externes.

**Livrable :** compositions sérialisées, diagnostics de compatibilité, substitutions de composants et analyse des limites.

### Chantier 8 — Évaluer la valeur pour les experts métier

Observer si un expert peut :
- comprendre une capacité sans lire son code ;
- découvrir des réalisations adaptées ;
- composer des capacités ;
- comprendre les incompatibilités ;
- adapter ou remplacer une brique ;
- partager une pratique et ses conditions ;
- reprendre une composition créée par une autre équipe.

**Livrable :** critères d'évaluation et résultats d'essais avec des utilisateurs.

---

## 11. Expériences qui pourraient invalider l'hypothèse

L'hypothèse de composition sémantique devra être abandonnée ou profondément révisée si :

1. les opérades et catégories monoïdales ne représentent pas mieux les compositions que des graphes de ports simples, sans bénéfice formel ou pratique ;
2. les propriétés pertinentes ne se composent pas et ne peuvent pas être décrites par un ensemble raisonnable de règles locales ;
3. le coût d'explicitation des effets, protocoles et contextes dépasse durablement le bénéfice de réutilisation ;
4. les experts ne peuvent pas se servir de descriptions de capacités indépendantes des implémentations ;
5. les pratiques réelles nécessitent un modèle de négociation et d'interprétation beaucoup plus central que la composition de capacités ;
6. les capacités humaines, organisationnelles et logicielles ne peuvent pas être reliées sans déformation conceptuelle majeure.

Un résultat négatif serait utile : il indiquerait où la composition catégorique cesse d'être un modèle adéquat et quelles structures alternatives doivent prendre le relais.

---

## 12. Premiers résultats attendus et ordre de travail

L'ordre recommandé est le suivant :

1. Lire Moggi (1991) en gardant la question : qu'est-ce qui est perdu quand on réduit un calcul à une fonction entre valeurs ?
2. Lire Plotkin & Power (2003) et Plotkin & Pretnar (2013) pour comprendre les opérations, les équations et les handlers.
3. Lire Vagner, Spivak & Lerman (2015) pour examiner la sémantique des systèmes ouverts composés.
4. Lire Patterson, Spivak & Vagner (2021) pour comprendre le lien entre opérades de câblage et catégories monoïdales symétriques.
5. Examiner les types de sessions composables pour les systèmes ouverts (Stolze, Miculan & Di Gianantonio, 2023) afin de tester la dimension protocolaire.
6. Examiner Catlab comme laboratoire expérimental de structures de câblage, sans en faire un choix technologique ni un moteur d'exécution MACLE.
7. Construire les trois cas expérimentaux avant de figer un métamodèle.

### Références principales ajoutées à cette hypothèse

- Eugenio Moggi (1991), “Notions of Computation and Monads”, *Information and Computation*, 93(1), 55–92. [DOI](https://doi.org/10.1016/0890-5401(91)90052-4) · [ScienceDirect](https://www.sciencedirect.com/science/article/pii/0890540191900524).
- Gordon Plotkin & John Power (2003), “Algebraic Operations and Generic Effects”, *Applied Categorical Structures*, 11, 69–94. [DOI](https://doi.org/10.1023/A:1023064908962).
- Gordon Plotkin & Matija Pretnar (2013), “Handling Algebraic Effects”, *Logical Methods in Computer Science*, 9(4:23). [DOI](https://doi.org/10.2168/LMCS-9(4:23)2013) · [Texte intégral](https://lmcs.episciences.org/705).
- Dmitry Vagner, David I. Spivak & Eugene Lerman (2015), “Algebras of Open Dynamical Systems on the Operad of Wiring Diagrams”, *Theory and Applications of Categories*, 30, 1793–1822. [Notice institutionnelle](https://experts.illinois.edu/en/publications/algebras-of-open-dynamical-systems-on-the-operad-of-wiring-diagra/).
- Evan Patterson, David I. Spivak & Dmitry Vagner (2021), “Wiring Diagrams as Normal Forms for Computing in Symmetric Monoidal Categories”, *Electronic Proceedings in Theoretical Computer Science*, 333, 49–64. [DOI](https://doi.org/10.4204/EPTCS.333.4) · [PDF](https://operad.ai/documents/wiring-diagrams-symmetric-monoidal-categories.pdf).
- Claude Stolze, Marino Miculan & Pietro Di Gianantonio (2023), “Composable Partial Multiparty Session Types for Open Systems”, *Software and Systems Modeling*, 22, 473–494. [Article](https://link.springer.com/article/10.1007/s10270-022-01040-x).
- Catlab / AlgebraicJulia, documentation des [diagrammes de câblage](https://algebraicjulia.github.io/Catlab.jl/latest/apis/wiring_diagrams/) et dépôt [AlgebraicJulia/Catlab.jl](https://github.com/AlgebraicJulia/Catlab.jl). Ressource logicielle et expérimentale, non publication théorique.

---

## 13. Décision provisoire proposée

La recherche devrait désormais prendre pour objet central :

**La composition sémantique de capacités computationnelles hétérogènes, ouvertes et contextualisées.**

La piste catégorique/algébrique constitue le meilleur candidat pour en construire le noyau formel :
- opérades et diagrammes de câblage pour la syntaxe de composition ;
- catégories monoïdales et leurs variantes pour les lois de composition ;
- sémantique des calculs et théories d'effets pour les comportements ;
- types de sessions et systèmes de transitions pour les interactions ;
- catégories de Markov pour certains traitements probabilistes ;
- provenance et épistémologie pour le statut des résultats ;
- modèles de pratiques et d'organisations pour la contextualisation et la circulation des capacités.

Aucun de ces formalismes ne doit être considéré comme universel. Le cœur de MACLE sera peut-être une **famille de sémantiques reliées à une même syntaxe de composition**, plutôt qu'une structure mathématique unique.

Le prochain résultat sérieux n'est donc pas une architecture logicielle, mais un métamodèle minimal et un ensemble de règles de composition testés sur des cas hétérogènes. La théorie devra montrer ce qui peut être composé, sous quelles conditions, ce qui est préservé, ce qui change et ce qui demeure inconnu.


---

## 14. Le véritable noyau : propagation des propriétés par composition

La propriété centrale à étudier n'est pas seulement la compatibilité des interfaces. C'est la capacité à calculer, ou à approximer de manière sûre, les propriétés d'un assemblage à partir des propriétés de ses constituants et de la structure qui les relie.

Soient des capacités (C_1,\ldots,C_n), une structure de composition (G), et une sémantique associant à chaque capacité un ensemble de propriétés (P(C_i)). Le problème est de définir une opération de transfert :

\[
P(C_1 \circ_G \cdots \circ_G C_n)
\;\supseteq\;\text{Transfer}_G(P(C_1),\ldots,P(C_n))
\]

Cette écriture indique une obligation de sûreté : le résultat calculé doit au minimum contenir toutes les propriétés qui peuvent être déduites des composants et de leur composition. Selon le domaine de propriétés, le transfert peut être exact, conservateur, conditionnel ou indéterminé. Il ne faut pas promettre une précision que les abstractions disponibles ne permettent pas.

Il faut distinguer :
- **propriété intrinsèque** d'une réalisation (par exemple « utilise un générateur aléatoire ») ;
- **propriété comportementale** d'une exécution ou d'une classe d'exécutions (par exemple « la sortie observable varie selon un tirage ») ;
- **propriété garantie** par un contrat (par exemple « toute exécution termine en moins de deux secondes », si cette garantie est réellement établie) ;
- **propriété observée** empiriquement ;
- **propriété supposée ou déclarée** ;
- **propriété dérivée** par une règle de composition.

Ces statuts ne doivent jamais être confondus. Une propriété déclarée par un fournisseur n'a pas le même statut qu'un théorème démontré sur le modèle de la capacité.

### 14.1 Exemple probabiliste : la stochasticité se propage, sauf justification contraire

Supposons qu'une capacité (C_1) échantillonne une distribution et que son résultat soit transmis à (C_2). Si le résultat de cet échantillonnage peut influencer le résultat observable de la composition, l'ensemble composé est lui-même stochastique. Il serait incorrect de qualifier l'ensemble de déterministe au seul motif que (C_2), prise isolément, est une fonction déterministe.

Mais il faut formuler précisément la règle : la présence d'un calcul probabiliste en amont ne suffit pas toujours à rendre la sortie finale observable non déterministe. Si (C_2) efface toute différence entre les résultats possibles, ou si la sortie aléatoire est ignorée, la composition peut être déterministe du point de vue de son interface observable. La stochasticité interne demeure néanmoins une propriété de l'exécution, potentiellement pertinente pour les coûts, les traces, les effets ou la reproductibilité.

Il faut donc distinguer au moins :
- stochasticité interne ;
- stochasticité des sorties exposées ;
- stochasticité des effets externes ;
- reproductibilité conditionnelle à une graine, un état et un environnement ;
- distribution des résultats, lorsqu'elle est caractérisable.

La règle de propagation doit être sensible à la structure de câblage et à l'observabilité, et non se contenter d'un OU logique simpliste sur les étiquettes des composants.

### 14.2 Familles de propriétés à propager

Le tableau suivant constitue un premier inventaire de domaines de propriétés. Il ne prétend pas être exhaustif.

| Domaine | Exemples de propriétés | Question de propagation |
|---|---|---|
| Déterminisme | déterministe, non déterministe, probabiliste | Les choix internes influencent-ils les sorties ou effets observables ? |
| Totalité et terminaison | total, partiel, termine, peut diverger | Une étape peut-elle empêcher l'achèvement de l'ensemble ? |
| Échec | exceptions, erreurs, timeout, résultat partiel | L'échec est-il transmis, transformé, compensé ou traité ? |
| Effets | lecture, écriture, réseau, notification, interaction humaine | Quels effets deviennent possibles au niveau de l'ensemble ? |
| État | pur, avec état local, état partagé, session | L'état est-il introduit, partagé ou isolé par la composition ? |
| Ressources | temps, mémoire, énergie, quota, coût monétaire | Comment les bornes et consommations se combinent-elles ? |
| Concurrence | séquentiel, parallèle, concurrent, ordonné | Les propriétés dépendent-elles de l'entrelacement ? |
| Idempotence | idempotent, non idempotent, idempotence conditionnelle | Un rejeu de la composition répète-t-il des effets ? |
| Réversibilité | réversible, compensable, irréversible | Peut-on annuler ou compenser l'ensemble ? |
| Sécurité | confidentialité, intégrité, provenance, isolation | Quelles propriétés sont préservées ou compromises par les flux ? |
| Autorisation | droits requis, délégation, portée, expiration | L'ensemble respecte-t-il les droits de toutes les étapes ? |
| Fiabilité | disponibilité, tolérance aux pannes, reprise | Quelles garanties résultent de l'enchaînement ? |
| Qualité des résultats | précision, rappel, erreur, calibration | Comment les qualités locales influencent-elles la qualité composée ? |
| Provenance | sources, transformations, versions, lignage | Peut-on reconstruire l'origine d'un résultat final ? |
| Épistémique | calculé, estimé, prédit, observé, prouvé | Quel statut le résultat final peut-il légitimement revendiquer ? |
| Temporalité | latence, échéance, ordre, fraîcheur | Quelles garanties temporelles subsistent ? |
| Dépendances | versions, services, environnements, données | Quelles dépendances sont héritées ou introduites ? |

### 14.3 Premières règles candidates — à formaliser et à tester

Ces règles sont des intuitions structurantes, non encore des théorèmes.

**Déterminisme.** Pour une composition séquentielle (C_2 \circ C_1), si (C_1) est déterministe et (C_2) est déterministe, et si leur environnement et leurs entrées sont fixés, la composition fonctionnelle est déterministe. Si (C_1) est probabiliste, la composition est généralement probabiliste dès lors que cette variation peut atteindre une sortie ou un effet observable. Un composant déterministe en aval ne supprime pas automatiquement l'aléa amont.

**Effets.** Pour une composition simple sans gestionnaire ni compensation, les effets possibles de l'ensemble incluent les effets possibles de chaque étape. Un handler peut intercepter ou transformer certains effets ; une compensation peut contrebalancer un effet sans rendre l'exécution originelle pure ni effacer son historique. La composition ne doit donc pas déclarer « sans effet » un assemblage qui a effectivement écrit, communiqué ou sollicité une intervention.

**Échec.** Si une étape peut échouer et que cet échec n'est ni capturé ni compensé, la composition peut échouer. Un mécanisme de reprise peut modifier la probabilité ou la classe d'échec, mais ajoute lui-même des comportements et des hypothèses (rejouabilité, idempotence, disponibilité).

**État.** La composition avec une étape stateful est stateful si cet état peut influencer les sorties, les effets ou les exécutions ultérieures observables. L'isolation ou l'encapsulation peuvent limiter la portée de l'état, pas nécessairement supprimer son existence.

**Idempotence.** L'idempotence de chaque étape ne suffit pas toujours à garantir l'idempotence de l'ensemble si les étapes interagissent avec un état partagé ou si les répétitions modifient l'ordre, les identifiants ou les effets. Inversement, une composition peut parfois être idempotente alors qu'un composant interne ne l'est pas, si ses effets sont neutralisés ou masqués dans le contexte considéré. Il faut définir le niveau d'observation et le contexte.

**Coût et temps.** Pour une chaîne séquentielle, des bornes supérieures de temps et de coût peuvent souvent être additionnées si les hypothèses d'indépendance et de mesure sont explicites. En parallèle, la latence peut dépendre du maximum des branches, tandis que le coût total peut rester additif. Les retries, les attentes humaines et les appels distants modifient ces calculs.

**Qualité probabiliste.** Les taux d'erreur, précisions ou confiances ne se composent pas par une simple addition ou multiplication sans hypothèses sur les distributions, dépendances, populations et conditions d'évaluation. La dépendance entre erreurs est particulièrement importante : deux modèles ayant chacun une bonne précision peuvent échouer simultanément sur les mêmes cas.

**Sécurité et confidentialité.** Une composition peut élargir le périmètre d'accès ou de divulgation. La propriété « données confidentielles » n'est pas automatiquement préservée par le branchement vers un service externe. Les flux de données et les effets doivent être analysés de bout en bout, avec les transformations et les frontières de confiance.

### 14.4 Propriétés monotones, non monotones et conditionnelles

Il serait dangereux de définir une seule règle universelle de propagation. Certaines propriétés se combinent par union conservative (par exemple les catégories d'effets possibles dans un modèle simple). D'autres exigent un calcul numérique ou probabiliste. D'autres encore sont sensibles à la structure et peuvent être masquées, amplifiées ou transformées.

Il faut donc classer les propriétés selon leur comportement sous composition :
- **monotones/conservatives** : l'assemblage accumule des possibilités ou des dépendances ;
- **conjonctives** : une garantie globale exige que chaque étape respecte une condition ;
- **quantitatives** : les valeurs se combinent selon une loi propre au modèle ;
- **structurelles** : la propagation dépend du graphe, du parallélisme, des branchements ou de l'observabilité ;
- **conditionnelles** : la propriété est valable seulement sous des hypothèses explicites ;
- **non composables en l'état** : aucune conclusion fiable n'est possible avec les informations disponibles.

Un résultat « inconnu » ne doit pas être assimilé à « absent ». Si un composant ne documente pas ses effets réseau, la composition ne peut pas conclure qu'elle n'en a aucun.

### 14.5 Connexion à l'interprétation abstraite

Les travaux de Cousot & Cousot sur l'interprétation abstraite offrent ici un lien théorique particulièrement pertinent. On peut représenter les comportements concrets d'une capacité dans un domaine sémantique riche, puis les approximer dans un domaine abstrait de propriétés plus maniable.

Par exemple, au lieu de connaître toutes les traces d'exécution, on peut calculer un résumé abstrait : « peut effectuer une écriture réseau », « peut échouer », « sortie probabiliste », « consomme au plus telle ressource sous telles hypothèses ». Une composition abstraite doit être **sonore** : elle ne doit pas omettre un comportement possible du système concret. Elle peut être imprécise, mais pas faussement rassurante.

Cela ouvre un axe formel central :
1. définir une sémantique concrète, au moins pour un petit langage de capacités ;
2. définir des domaines abstraits de propriétés ;
3. définir des fonctions d'abstraction et de concrétisation ;
4. définir les transferts abstraits correspondant aux opérateurs de composition ;
5. établir la correction/sûreté de ces transferts ;
6. mesurer leur précision sur des exemples et contre-exemples.

Il n'est pas nécessaire de choisir un unique domaine abstrait. La déterminisation, les effets, les ressources, les protocoles et les garanties de confidentialité peuvent demander des domaines différents, reliés par des analyses produit ou des échanges d'information.

### 14.6 Ce que cela change dans le choix du formalisme

Les diagrammes de câblage restent un candidat pour la syntaxe. Mais la question de recherche ne s'arrête plus à « quels diagrammes peut-on composer ? ». Elle devient :

- quelle sémantique attribuer à chaque boîte et à chaque port ?
- comment interpréter un diagramme comme une opération sur les comportements ?
- quels invariants sont préservés par chaque opérateur de composition ?
- quelles propriétés se propagent nécessairement ?
- quelles propriétés sont perdues, affaiblies ou rendues indécidables ?
- quelle information minimale faut-il ajouter aux contrats pour rendre le transfert calculable ?
- comment signaler qu'une propriété est inconnue plutôt que fausse ou absente ?

L'interprétation abstraite devient ici un candidat aussi central que la théorie des effets : elle fournit un cadre pour raisonner sur la propagation sûre de propriétés, au-delà d'une simple liste d'annotations.

### 14.7 Expériences minimales à réaliser

Construire un petit langage de capacités avec :
- une fonction pure déterministe ;
- un échantillonneur probabiliste ;
- une opération pouvant échouer ;
- une lecture et une écriture d'état ;
- un appel réseau ;
- un branchement conditionnel ;
- une composition parallèle ;
- un handler d'exception ;
- un adaptateur qui transforme ou masque une sortie.

Puis vérifier sur des cas exécutables et des modèles formels :
1. les règles de propagation prédisent-elles correctement le caractère déterministe ou probabiliste des sorties observables ?
2. les effets possibles sont-ils correctement accumulés, interceptés ou transformés ?
3. les échecs peuvent-ils être masqués, repris ou compensés sans être oubliés ?
4. les propriétés d'état, d'idempotence et de réversibilité sont-elles calculées correctement ?
5. les bornes de temps et de ressources sont-elles valides sous séquentialité et parallélisme ?
6. les analyses abstraites restent-elles sûres en présence d'informations incomplètes ?

**Le critère fondamental est la correction du transfert :** aucune propriété dérivée ne doit être plus forte que ce que justifient les contrats, les hypothèses et la sémantique des composants.

---

## 15. Réorientation explicite de la colonne vertébrale

La thèse initiale doit être précisée ainsi :

**MACLE étudie la composition de capacités computationnelles et la dérivation des propriétés des systèmes composés à partir des propriétés de leurs constituants et de leur structure d'interconnexion.**

La syntaxe de composition (diagrammes de câblage, opérades, catégories monoïdales) est un premier problème. La sémantique des capacités et les lois de propagation constituent le cœur scientifique. L'interprétation abstraite fournit une piste particulièrement prometteuse pour calculer des résumés sûrs de propriétés. Les théories des effets, les modèles probabilistes, les contrats comportementaux et les modèles de ressources apportent des sémantiques spécialisées.

La question directrice devient :

> Étant donné des capacités dont on connaît partiellement les comportements et propriétés, et une composition qui les relie, quelles propriétés peut-on déduire du système composé, avec quelles garanties de correction, quelles hypothèses, quelles pertes d'information et quels cas d'indétermination ?

C'est cette question — et non une simple taxonomie des composants ni un langage graphique de workflows — qui doit guider les prochains travaux.
