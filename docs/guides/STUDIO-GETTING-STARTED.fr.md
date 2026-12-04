# MACLE Studio — guide de prise en main

## Objectif

Studio relie un vocabulaire métier, les pratiques qui manipulent les objets et les vues qui rendent ces informations utilisables.

## Parcours conseillé

1. **Domaine** : sélectionnez ou créez un objet métier. Définissez ses propriétés typées, leur caractère obligatoire, leurs valeurs autorisées pour les énumérations ou leur objet cible pour les références. Dans « Relations métier », ajoutez une relation, choisissez ses deux objets, son libellé et sa cardinalité.
2. **Processus** : sélectionnez un processus puis une étape. Décrivez l'acteur, l'opération et les objets lus, créés ou modifiés. Pour les décisions, renseignez la question et les critères ; dans « Transitions suivantes », sélectionnez une ou plusieurs étapes cibles.
3. **Vues** : sélectionnez une vue et ses composants. Un composant de liste ou de formulaire doit être lié à un objet métier. Vous pouvez aussi le relier à une propriété précise ou à un processus ; le panneau de décision peut ainsi afficher les questions et critères de ce processus. L'aperçu central se met à jour depuis le modèle.
4. **Données** : dans un composant de liste/formulaire, utilisez « ＋ Nouveau » pour créer un enregistrement. Les lignes existantes peuvent être modifiées ou supprimées. Les références proposent les enregistrements de l'objet cible.
5. **Validation et portabilité** : corrigez les incohérences signalées dans l'inspecteur puis exportez le modèle JSON. L'import restaure la description et les données incluses.

## Persistance et limites

- La sauvegarde automatique utilise le stockage local du navigateur.
- L'export JSON contient le modèle et les enregistrements locaux.
- Les exemples préchargés sont des données de démonstration modifiables.
- Les processus sont décrits et navigables ; aucun effet métier externe n'est déclenché.
- Les messages sont décrits dans le modèle mais aucun transport réseau n'est fourni.
- Il n'y a pas encore de partage multi-utilisateur, de gestion d'autorisations ou de synchronisation entre appareils.
- La validation structurelle ne prouve ni la justesse du métier ni l'ergonomie.

## Scénario de vérification

Depuis l'exemple « Mutualisation d'expertise » :
1. Ouvrir la vue du réseau.
2. Dans « Besoins récents », cliquer sur « ＋ Nouveau ».
3. Créer un besoin avec un intitulé, une description, une urgence, un statut et une organisation demandeuse.
4. Enregistrer et vérifier que la ligne apparaît et que les métriques reflètent les données.
5. Modifier le besoin, puis supprimer l'enregistrement de test.
6. Exporter le modèle, recharger la page, importer le fichier et vérifier que les données reviennent.