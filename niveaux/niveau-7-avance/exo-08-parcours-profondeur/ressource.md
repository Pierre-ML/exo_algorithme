# Exo 08 · Parcours en profondeur (DFS)

> Niveau 7 · Techniques avancées : explorer un graphe en allant le plus loin possible avant de revenir en arrière.

## Ce que tu vas apprendre
- Représenter un graphe par **listes d'adjacence** : `{ A: ["B", "C"], B: ["D"] }`.
- Le parcours en profondeur (DFS), récursif ou avec une **pile**.
- Éviter les boucles infinies avec un ensemble de nœuds **visités**.

## Le cours

### Le graphe
Chaque clé est un nœud, sa valeur est la liste de ses voisins. Un graphe peut avoir des **cycles** (`A → B → A`) : sans mémoire des nœuds visités, le parcours ne finit jamais.

### La technique : DFS
Pour visiter un nœud : le marquer visité, le noter, puis visiter chacun de ses voisins non visités, dans l'ordre. En récursif, la pile d'appels fait le travail. En itératif, on utilise une pile (`push`/`pop`) ; attention, `pop` prend le **dernier** ajouté, donc il faut empiler les voisins en ordre inverse pour garder l'ordre de la liste.

Complexité : **O(sommets + arêtes)**.

### Exemple sur un autre problème
Compter les nœuds accessibles depuis un départ :

```js
function compterAccessibles(graphe, depart) {
  const vus = new Set();
  function visiter(n) {
    if (vus.has(n)) return;
    vus.add(n);
    for (const v of graphe[n] ?? []) visiter(v);
  }
  visiter(depart);
  return vus.size;
}
compterAccessibles({ A: ["B"], B: ["A", "C"], C: [], D: [] }, "A"); // 3
```

### Trace sur `{ A: ["B", "C"], B: ["D"], C: ["D"], D: [] }` depuis `A` (récursif)

| appel | action | déjà vus | ordre |
|-------|--------|----------|-------|
| visiter(A) | marque A | {A} | A |
| visiter(B) | marque B | {A, B} | A, B |
| visiter(D) | marque D | {A, B, D} | A, B, D |
| visiter(C) | marque C | {A, B, D, C} | A, B, D, C |
| visiter(D) | déjà vu : on s'arrête | | |

## Pièges à éviter
- Oublier le test « déjà visité » : boucle infinie sur un cycle.
- Avec une pile : empiler les voisins dans l'ordre normal inverse l'ordre de visite. Le résultat doit respecter **l'ordre de la liste**.
- Un voisin peut ne pas être une clé du graphe : `graphe[n]` est alors `undefined`.
- Marquer visité trop tard (au dépilement avec une pile) ajoute des doublons dans la pile : vérifie à la sortie.

## Ressources
- [Map et Set](https://fr.javascript.info/map-set) : l'ensemble `Set` pour mémoriser les visités.
- [Récursion et pile](https://fr.javascript.info/recursion) : comprendre la pile d'appels.
- [Set (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Set) : `add` et `has`.

## Indices
1. Il te faut un `Set` de nœuds visités et un tableau résultat.
2. En récursif : une fonction interne `visiter(noeud)` qui s'arrête si le nœud est déjà vu.
3. Marque, ajoute au résultat, puis appelle `visiter` sur chaque voisin dans l'ordre de la liste (avec `?? []` si le nœud n'a pas de clé).
