# Exo 07 · Tri fusion

> Niveau 4 · Recherche et tri : « diviser pour régner », un tri en O(n log n) qui s'appuie sur la récursivité.

## Ce que tu vas apprendre
- Comprendre une fonction **récursive** (qui s'appelle elle-même) et son cas de base.
- Fusionner deux tableaux déjà triés en un seul.
- Voir d'où vient le O(n log n).

## Le cours

### Un mot sur la récursivité
Une fonction récursive se rappelle sur un problème **plus petit**. Elle a toujours deux parties : un **cas de base** (le problème est assez simple, on répond directement) et un **cas récursif** (on se ramène à un problème plus petit). Sans cas de base, elle ne s'arrête jamais.

```js
function compteARebours(n) {
  if (n === 0) return "décollage";        // cas de base
  return n + "... " + compteARebours(n - 1); // cas récursif, plus petit
}
compteARebours(3); // "3... 2... 1... décollage"
```

Le niveau 5 est entièrement consacré à ce sujet ; ici, il suffit de faire confiance à l'appel récursif.

### L'idée du tri fusion
1. **Cas de base** : un tableau de 0 ou 1 élément est déjà trié.
2. **Diviser** : on coupe le tableau en deux moitiés (`slice`).
3. **Régner** : on trie chaque moitié avec... la même fonction.
4. **Fusionner** : on combine les deux moitiés triées en un seul tableau trié.

### La fusion
Fusionner deux tableaux triés est facile : on garde un curseur sur chacun, et on prend toujours le plus petit des deux éléments pointés. Quand l'un est épuisé, on recopie le reste de l'autre.

### Trace sur [5, 3, 8, 1]
| Étape | Tableaux manipulés |
|---|---|
| Division | [5, 3, 8, 1] → [5, 3] et [8, 1] |
| Division | [5, 3] → [5] et [3] ; [8, 1] → [8] et [1] |
| Fusion | [5] + [3] → [3, 5] ; [8] + [1] → [1, 8] |
| Fusion | [3, 5] + [1, 8] → [1, 3, 5, 8] |

Détail de la dernière fusion : on compare 3 et 1 (on prend 1), puis 3 et 8 (3), puis 5 et 8 (5), puis il reste 8.

### Pourquoi O(n log n) ?
On peut couper n éléments en deux environ log n fois (c'est la même idée que la dichotomie), et à chaque niveau de découpage, la fusion parcourt au total n éléments. Soit **n × log n**. Sur 1 000 000 d'éléments : environ 20 millions d'opérations, contre 1000 milliards pour un tri en O(n²).

Visualise-le sur VisuAlgo (« Merge Sort »).

## Pièges à éviter
- Oublier le cas de base : `RangeError: Maximum call stack size exceeded`.
- Couper en deux moitiés mal définies (par exemple une moitié vide qui redonne le même tableau) : le problème doit vraiment rétrécir.
- Oublier de recopier les éléments restants à la fin de la fusion.
- Utiliser `<` au lieu de `<=` : ça marche, mais l'ordre de deux égaux peut changer (tri non stable).

## Ressources
- [Récursivité et pile](https://fr.javascript.info/recursion) : comment fonctionne une fonction qui s'appelle elle-même.
- [Array.prototype.slice()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) : découper un tableau sans le modifier.
- [VisuAlgo : tri](https://visualgo.net/fr/sorting) : animation du « Merge Sort ».

## Indices
1. Si `tab.length <= 1`, renvoie une copie du tableau.
2. Calcule le milieu, découpe avec `slice`, trie chaque moitié par appel récursif.
3. Écris une fonction de fusion : deux curseurs `i` et `j`, pousse le plus petit dans le résultat, puis recopie ce qui reste.
