# Exo 03 · Le tableau est-il trié ?

> Niveau 4 · Recherche et tri : avant de trier ou de chercher par dichotomie, il faut savoir vérifier qu'un tableau est trié.

## Ce que tu vas apprendre
- Comparer des éléments **voisins** dans une boucle.
- Raisonner sur les cas limites (tableau vide, un seul élément).
- Utiliser un « contre-exemple » pour répondre `false` tôt.

## Le cours

### Comparer deux voisins
Pour vérifier une propriété qui concerne des paires d'éléments consécutifs, on boucle de `1` à `length - 1` et on regarde `tab[i - 1]` et `tab[i]`.

```js
// Les nombres augmentent-ils de 1 à chaque pas ?
function estSuiteSansTrou(tab) {
  for (let i = 1; i < tab.length; i++) {
    if (tab[i] !== tab[i - 1] + 1) return false; // un contre-exemple suffit
  }
  return true; // aucun contre-exemple : la propriété est vraie
}
estSuiteSansTrou([4, 5, 6]); // true
estSuiteSansTrou([4, 6]);    // false
```

### Un seul contre-exemple suffit
Pour affirmer « c'est trié », il faut avoir vérifié **toutes** les paires. Pour affirmer « ce n'est pas trié », une seule paire dans le mauvais ordre suffit. D'où le schéma : on renvoie `false` dès qu'on en voit une, et `true` seulement à la fin.

### Les cas limites
Quand la boucle ne s'exécute jamais (tableau vide ou d'un seul élément), il n'y a aucune paire en désordre : le résultat est `true`. Ça tombe bien, le schéma ci-dessus le donne tout seul.

« Croissant au sens large » : `[2, 2]` est trié. Le désordre, c'est seulement `tab[i - 1] > tab[i]` (strictement).

Complexité : un passage, donc **O(n)**.

## Pièges à éviter
- Utiliser `>=` au lieu de `>` : les doublons seraient refusés.
- Mettre `return true` dans la boucle : tu valides après la première paire correcte.
- Lire `tab[i + 1]` en bouclant jusqu'à `length - 1` : tu sors du tableau.

## Ressources
- [Boucles : while et for](https://fr.javascript.info/while-for) : rappel sur les boucles et `return`.
- [Tableaux](https://fr.javascript.info/array) : accès aux éléments par indice.
- [Array.prototype.every()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/every) : une autre façon de vérifier une propriété sur tout un tableau.

## Indices
1. Il faut regarder des paires de voisins.
2. Boucle `i` de 1 à `tab.length - 1`, compare `tab[i - 1]` à `tab[i]`.
3. Si `tab[i - 1] > tab[i]`, renvoie `false`. Après la boucle, renvoie `true`.
