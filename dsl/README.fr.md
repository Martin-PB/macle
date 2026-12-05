# DSL MACLE — guide initial

Schéma JSON : [offer-dsl-0.1.0.schema.json](schema/offer-dsl-0.1.0.schema.json). Exemple : [diagnostic consultant](examples/consultant-diagnostic.macle.json).

Le DSL MACLE décrit une offre professionnelle et le système qui permet de la délivrer. Dans le MVP, sa représentation canonique est un document JSON versionné. Ce JSON est l'AST sérialisé du DSL, pas une obligation de saisir le modèle à la main.

## Sections

- `offer` : public, promesse, livrables, limites.
- `domain` : entités et propriétés métier.
- `practice` : processus, étapes, transitions gardées et responsabilités.
- `capabilities` : fonctions abstraites nécessaires.
- `realizations` : composants concrets capables de réaliser une fonction.
- `composition` : instances retenues, ports et connexions.
- `interfaces` : vues métier et composants de présentation.

## Vocabulaire essentiel

- Offer : problème traité, public, promesse, périmètre et livrables de l'offre.
- Capability : ce qui doit être possible, indépendamment de la technologie ; elle déclare les ports abstraits.
- Realization : un moyen concret de le faire ; son contrat d'implémentation doit satisfaire les ports de la capacité.
- Composition node : une instance d'une réalisation dans une composition.
- Port : frontière d'entrée ou de sortie, avec un type de média et un mode de flux (`single`, `stream` ou `event`).
- Connection : liaison explicite entre deux ports.
- Adapter : implémentation installée qui sait invoquer une réalisation. Son protocole d'invocation (HTTP, SQL, appel local…) est distinct du mode de flux entre ports.
- Contract : déclaration des entrées, sorties, protocole, effets et limites.

Plusieurs réalisations peuvent satisfaire une capacité ; seule une instance présente dans `composition.nodes` est effectivement sélectionnée.

## Vérification

```sh
node tools/validate-macle-dsl.mjs dsl/examples/consultant-diagnostic.macle.json
node tools/run-macle-composition.mjs dsl/examples/consultant-diagnostic.macle.json --plan --process deliver-diagnostic
node tools/run-macle-composition.mjs dsl/examples/consultant-diagnostic.macle.json --input dsl/examples/consultant-diagnostic.input.json --approve --output /tmp/diagnostic-report.md
```

Le planificateur de processus vérifie l'entrée, les cycles, l'accessibilité et les références de composants ; en cas de branchement multiple, il exige un choix explicite via `--route '{"check":"calculate"}'`. Le runtime expose aussi `runMacleProcess` : il avance étape par étape, exécute uniquement les nœuds liés à l'étape, conserve sorties et enregistrements dans un état sérialisable, puis s'interrompt à une validation humaine ou à un embranchement. Cet état peut être persisté par l'application et repris. Le CLI historique continue d'exécuter la composition complète ; le Studio utilise désormais cet interpréteur pour les dossiers et conserve l'état en attente dans le stockage local du navigateur. Le runtime local exécute seulement six adaptateurs allowlistés et demande une approbation humaine explicite avant le rapport. Le stockage est en mémoire pendant une exécution ; SQL et IA échouent volontairement en mode fermé s'ils sont sélectionnés. Ni le validateur ni le runtime ne prouvent l'équivalence sémantique des services ni leur disponibilité.

## Sécurité

Le DSL ne contient ni secrets ni code arbitraire. Les références de secrets sont des identifiants opaques. Les adaptateurs doivent être installés et autorisés séparément.


## Transitions conditionnelles

Une étape peut conserver le champ historique `next` (liste de destinations pour un choix explicite) ou utiliser `transitions`, mais jamais les deux à la fois.

Une transition est de la forme :

```json
{
  "to": "calculate",
  "when": {
    "path": "outputs.rules.result.complete",
    "op": "eq",
    "value": true
  }
}
```

Le chemin est résolu dans l'état du processus après l'exécution des composants liés à l'étape courante. Les racines autorisées sont `outputs`, `records`, `input` et `offer`. Les opérateurs autorisés sont `eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `contains` et `exists`. Il s'agit d'un petit langage de prédicats déclaratif : aucune expression JavaScript, fonction ou évaluation dynamique n'est acceptée.

Règles de routage :

- Une seule garde vraie : la transition est suivie automatiquement.
- Plusieurs gardes vraies : le processus s'arrête et demande un choix humain explicite.
- Aucune garde vraie et une seule transition sans garde : celle-ci sert de branche de repli.
- Aucune garde vraie et aucun repli : le processus échoue en mode fermé avec `no-transition-matched`.
- Plusieurs transitions sans garde : choix humain explicite, comme avec `next`.

Le Studio permet de basculer une étape entre branchement manuel et gardes déclaratives, de choisir les destinations, chemins, opérateurs et valeurs typées. Le planificateur statique ne connaît pas les sorties d'exécution : il montre donc les branches possibles sans prétendre évaluer leurs gardes.


## Adaptateurs et moteurs d'exécution

Le DSL déclare un identifiant d'adaptateur sur chaque réalisation, mais ne contient jamais son code. Il peut aussi déclarer des ressources réutilisables dans `resources`, référencées par `realization.config.resourceRef`. Une ressource porte un type, une configuration non secrète et une map `secretRefs` d'identifiants opaques. Le runtime expose `createAdapterRegistry(extensions)` pour qu'un hôte de confiance fournisse explicitement des implémentations. Les identifiants natifs ne peuvent pas être remplacés ; les identifiants supplémentaires sont validés et doivent pointer vers des fonctions fournies par l'hôte.

```js
const registry = createAdapterRegistry({
  "company.sql-query": ({ inputs, config, resource, context, realization }) => {
    const password = context.resolveSecret("password");
    return { outputs: { rows: [] } };
  }
}, {
  resolveSecret: (opaqueRef) => secretStore.resolve(opaqueRef)
});
const result = runMacleComposition(model, { input, adapterRegistry: registry });
```

Le runtime fournit à l'adaptateur la ressource non secrète et `context.resolveSecret(name)`, qui ne peut résoudre qu'une clé déclarée dans `resource.secretRefs`. Le résolveur est fourni par l'hôte ; il n'existe aucun résolveur par défaut. Le même registre est transmis à `runMacleProcess`, y compris lors de la reprise d'un état. Un modèle importé ne peut donc ni charger un module, ni exécuter une fonction, ni remplacer un adaptateur natif. L'hôte doit décider quelles extensions sont installées et autorisées.

Le runtime expose désormais aussi `runMacleCompositionAsync` et `runMacleProcessAsync`. Ils attendent les adaptateurs Promise, fournissent un `AbortSignal` via `context.signal`, appliquent un délai par adaptateur (30 secondes par défaut, configurable via `timeoutMs`) et permettent l'annulation par l'hôte. Les fonctions synchrones refusent explicitement les adaptateurs asynchrones.

Cela ouvre le chemin pour les connecteurs réseau, SQL distants et moteurs IA, mais ne livre pas encore de connecteur de production. Le Studio PWA utilise maintenant l'API asynchrone pour les dossiers. Il charge l'adaptateur HTTP JSON optionnel, maintient les valeurs de secrets uniquement en mémoire dans l'onglet et conserve une allowlist d'origines HTTPS distincte du modèle. Les secrets doivent être ressaisis après fermeture/rechargement de l'onglet. Les retries, OAuth, streaming, OpenAPI et les autres connecteurs restent à réaliser.


## Premier adaptateur externe de référence : HTTP JSON

Le dépôt contient maintenant un adaptateur hôte optionnel `examples/adapters/http-json.mjs`. Il démontre le branchement d'une API JSON via une ressource `http.origin`, une allowlist d'origines HTTPS et une référence opaque de bearer token. Il refuse les redirections, les méthodes autres que GET/POST, les chemins hors origine et les corps de plus de 1 Mio ; le runtime asynchrone apporte timeout et annulation.

Cet adaptateur n'est pas enregistré par défaut. L'hôte doit l'importer et lui fournir explicitement ses origines autorisées et son résolveur de secrets. L'allowlist ne remplace pas les politiques réseau de sortie de l'hôte. Voir [le guide d'enregistrement](../examples/adapters/README.md).
