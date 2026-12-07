# Exo 07 · Hauteur d'un arbre

> Niveau 6 · Structures de données : la récursivité colle parfaitement à la forme d'un arbre.

## Ce que tu vas apprendre
- Définir une fonction récursive sur un arbre binaire.
- Identifier le cas de base (`null`) et le cas récursif.
- Combiner les résultats des deux sous-arbres.

## Le cours

### Penser « récursif »
Un arbre est fait d'un nœud et de deux **sous-arbres**, qui sont eux-mêmes des arbres. Pour calculer une propriété, on la calcule sur chaque sous-arbre, puis on combine.

```
        1          hauteur = 3
       / \
      2   3
     /
    4
```

La hauteur compte les nœuds du plus long chemin racine → feuille : ici 1 → 2 → 4, soit 3.

### Le raisonnement
- Arbre vide (`null`) : hauteur 0. C'est le **cas de base**.
- Sinon : le nœud lui-même compte pour 1, plus la hauteur du plus profond de ses deux sous-arbres.

### Même schéma sur un autre problème : compter les nœuds
```js
function compter(noeud) {
  if (noeud === null) return 0;                       // cas de base
  return 1 + compter(noeud.gauche) + compter(noeud.droite); // cas récursif
}
```

Pour garder le plus grand de deux nombres, `Math.max(a, b)`.

## Pièges à éviter
- Oublier le cas de base : la fonction ne s'arrête jamais et déclenche une erreur de pile.
- Additionner les deux hauteurs au lieu de prendre la plus grande.
- Oublier de compter le nœud courant (+1).
- Écrire `noeud.gauche.valeur` sans vérifier que `gauche` n'est pas `null`.

## Ressources
- [Récursion et pile (javascript.info)](https://fr.javascript.info/recursion) : le chapitre de référence sur la récursivité.
- [Math.max (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/max) : le plus grand de plusieurs nombres.
- [Visualgo : arbre binaire de recherche](https://visualgo.net/fr/bst) : voir la forme et la hauteur d'un arbre.

## Indices
1. Quelle est la hauteur d'un arbre vide ?
2. Appelle `hauteur` sur `gauche` et sur `droite`.
3. Le résultat est 1 plus la plus grande des deux hauteurs.
