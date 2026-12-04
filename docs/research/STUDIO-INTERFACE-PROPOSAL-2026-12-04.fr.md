# MACLE Studio — proposition d'interface de composition (2026-12-04)

## Statut

Prototype d'interface exploratoire ajouté dans `apps/workbench/studio.html`, `studio.js` et `studio.css`. Cette proposition est testable localement ; elle ne constitue ni une décision irrévocable de design system, ni une validation ergonomique par des utilisateurs métier.

## 1. Intention produit

Les issues #40–#42 orientent MACLE vers un espace de travail génératif, autonome vis-à-vis des fournisseurs et des méthodes d'organisation. L'expert doit pouvoir partir de son propre langage métier, relier les objets aux activités et composer les représentations utiles aux situations de travail.

Le Studio rend cette relation visible en permanence. Il évite de traiter le dictionnaire, le processus et l'interface comme trois documents indépendants.

## 2. Proposition : trois zones synchronisées

### Explorateur du modèle (gauche)

Trois modes commutables :
- **Domaine** : objets métier et nombre de propriétés.
- **Processus** : processus, étapes et types d'étapes.
- **Vues** : vues et composants qui les composent.

L'explorateur expose la structure du modèle et la sélection courante. Il ne prescrit pas une méthode de travail ; il aide l'expert à naviguer dans ses propres descriptions.

### Surface de composition (centre)

La surface affiche une vue métier rendue à partir du catalogue de composants autorisés. Elle comporte un aperçu représentatif du contexte d'utilisation, avec des données explicitement illustratives.

Sélectionner un composant le met en évidence et ouvre sa configuration. Le sélecteur de vues permet de comparer plusieurs compositions. L'ajout d'un bloc enrichit la vue sélectionnée.

La surface centrale n'est pas encore un éditeur spatial libre : l'ordre des composants se modifie depuis l'inspecteur. Un système de grille, de contraintes de disposition et de glisser-déposer devra être évalué après validation du modèle d'interaction.

### Inspecteur (droite)

L'inspecteur est sensible au type d'élément sélectionné :
- un objet métier expose son nom, son identifiant, sa description, ses propriétés et ses usages ;
- une étape expose sa nature, son acteur, son opération et les objets lus/créés/modifiés ;
- un composant expose son type, son libellé, sa description, ses liaisons métier et son ordre d'affichage.

Les usages d'un objet dans les processus et les vues sont calculés depuis le modèle courant. C'est le premier retour de traçabilité utile : modifier le vocabulaire n'est pas une opération isolée de l'interface.

## 3. Pourquoi cette organisation

La structure gauche / surface centrale / inspecteur droit est une convention de travail déjà comprise dans les outils de conception. Figma documente explicitement un panneau de navigation à gauche, un canvas et un panneau de propriétés à droite ; les propriétés de ce dernier changent selon la sélection. MACLE reprend ce principe d'orientation spatiale sans reprendre le modèle graphique de Figma : le centre représente ici une interface métier en cours de composition, pas un écran pixel-perfect.

La séparation des trois zones soutient trois questions distinctes :
1. **De quoi parle le métier ?** — concepts et relations.
2. **Que se passe-t-il et qui intervient ?** — processus, décisions, responsabilités.
3. **Que doit-on voir ou pouvoir faire ici ?** — interface, composants et bindings.

La sélection et les liaisons croisées rapprochent ces questions sans les fusionner.

## 4. Catalogue de composants et GenUI

Le rendu est fondé sur une liste blanche de composants native au client. Le modèle configure des composants connus ; il ne fournit pas de HTML, CSS ou JavaScript à exécuter.

A2UI est une référence utile sur ce point : un catalogue explicite les composants, leurs propriétés, fonctions et règles d'interaction, partagés entre producteur et renderer. MACLE peut reprendre ce principe de contrat sans adopter automatiquement le protocole, ses versions ou ses SDK.

Le catalogue actuel est volontairement réduit : titres, texte, métriques, listes, formulaires, chronologies de processus, panneaux de décision, boîtes de messages et séparateurs. Il sert à tester les bindings et la lisibilité des compositions, pas à définir le futur catalogue universel de MACLE.

Une étape ultérieure devra distinguer au minimum :
- composant de présentation ;
- composant de saisie ;
- action proposée ;
- action autorisée et exécutable ;
- état d'exécution et résultat ;
- donnée affichée, provenance et fraîcheur.

Un bouton visible ne doit jamais laisser croire qu'une action a été exécutée.

## 5. Liens conceptuels à approfondir

Le modèle actuel possède des objets, propriétés, relations, processus, étapes, vues et composants. Le Studio rend visibles une partie de ces liens, mais plusieurs éléments restent à formaliser :
- états et cycle de vie des objets ;
- cardinalités et sémantique des relations ;
- préconditions, postconditions, gardes et exceptions de processus ;
- ports d'entrée/sortie et effets des opérations ;
- contexte d'usage, audience et moment de présentation ;
- règles de visibilité et de fraîcheur ;
- contraintes d'accessibilité et de densité d'information ;
- actions typées, autorisations, confirmations et retours d'exécution ;
- variantes d'interface selon rôle, situation, appareil ou environnement.

Le modèle ne doit pas réduire l'ergonomie à une relation statique entre un composant et un objet. Il faut pouvoir décrire pourquoi une information est pertinente à un moment donné, pour quelle personne et dans quelles conditions.

## 6. Accessibilité, adaptation et usage local

Le prototype fournit des états de focus clavier visibles, des commandes natives, des libellés de formulaire et une adaptation responsive à trois colonnes, deux colonnes et une colonne. Cela ne vaut pas conformité WCAG démontrée.

Les prochaines vérifications doivent couvrir :
- navigation complète au clavier et ordre de focus ;
- lecteurs d'écran, noms accessibles et annonces de validation ;
- contraste, zoom, reflow et tailles de cibles ;
- densité des vues sur petit écran ;
- réduction des mouvements et préférences utilisateur ;
- usage avec clavier seul et technologies d'assistance.

Le Studio n'introduit aucune dépendance à un CDN de polices. Les fichiers de la nouvelle interface sont ajoutés au shell du service worker ; la persistance du modèle reste locale au navigateur. Les limites de stockage, de récupération, de migration et de synchronisation entre appareils restent à traiter.

## 7. Évaluation du prototype

Le test utile n'est pas de demander si l'interface « plaît », mais de demander à un expert de réaliser une tâche métier concrète.

Scénario de départ :
1. créer ou corriger un objet métier ;
2. ajouter une propriété et préciser son type ;
3. repérer les processus qui manipulent cet objet ;
4. modifier une étape et déclarer les objets qu'elle lit ou met à jour ;
5. créer une vue ;
6. y ajouter une liste et une chronologie ;
7. relier ces composants à l'objet et au processus ;
8. comprendre, depuis l'inspecteur, où l'objet est utilisé ;
9. exporter puis réimporter le modèle.

À observer :
- temps et nombre d'erreurs pour créer le premier objet ;
- capacité à comprendre la différence entre objet, étape et composant ;
- capacité à identifier une référence incohérente ;
- compréhension de la relation entre le centre et l'inspecteur ;
- nombre de changements de mode nécessaires ;
- compréhension de ce que l'aperçu représente réellement ;
- confort clavier, lecteur d'écran et petit écran.

L'ergonomie du moment décisionnel devra ensuite être évaluée sur des situations réelles, avec les experts et les utilisateurs qui prennent effectivement les décisions.

## 8. Limites actuelles

- Le centre est un aperçu de composition, pas un canvas spatial libre.
- L'ordre se modifie avec Monter / Descendre, pas par glisser-déposer.
- Les données de démonstration sont fictives et codées en dur.
- Les formulaires sont des aperçus ; aucune action métier n'est exécutée.
- Les messages sont des composants visuels, pas un transport.
- Les permissions, identités et partages externes ne sont pas implémentés.
- La persistance locale n'est pas une sauvegarde partagée ni une synchronisation.
- La validation structurelle ne prouve ni complétude du dictionnaire, ni justesse des processus, ni qualité ergonomique.

## 9. Références primaires

- Issue MACLE #40 — interface de travail GenUI : https://github.com/Martin-PB/macle/issues/40
- Issue MACLE #41 — PWA autonome et intégrations de plateformes : https://github.com/Martin-PB/macle/issues/41
- Issue MACLE #42 — découverte des capacités et autonomie organisationnelle : https://github.com/Martin-PB/macle/issues/42
- Issue MACLE #51 — messagerie contextualisée et partage : https://github.com/Martin-PB/macle/issues/51
- A2UI, catalogues de composants : https://a2ui.org/concepts/components/
- A2UI, protocole et bindings : https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md
- Figma Help, navigation, canvas et panneau de propriétés : https://help.figma.com/hc/en-us/articles/360039832014-Design-prototype-and-explore-layer-properties-in-the-right-sidebar
- W3C, WCAG 2.2 : https://www.w3.org/TR/WCAG22/
- W3C Design Tokens Community Group, objectif de partage des propriétés visuelles : https://www.w3.org/community/design-tokens/
- Design Tokens Format Module 2025.10 : https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/

Les références de Figma et A2UI servent à comparer des conventions et contrats d'interface ; elles ne déterminent pas le modèle métier de MACLE. Les recommandations d'accessibilité devront être vérifiées sur l'implémentation réelle, pas déduites de la présence de quelques attributs HTML.
