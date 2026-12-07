# Exo 03 · Factorielle

> Niveau 1 · Les boucles : un accumulateur qui multiplie au lieu d'additionner.

## Ce que tu vas apprendre
- Adapter l'accumulateur à une multiplication (départ à 1).
- Comprendre pourquoi `0! = 1`.
- Connaître les limites des nombres entiers en JavaScript.

## Le cours

### Définition
La factorielle de n, notée `n!`, est le produit de tous les entiers de 1 à n :

- `4! = 1 × 2 × 3 × 4 = 24`
- `1! = 1`
- `0! = 1` (par convention : le « produit vide » vaut 1)

### Accumulateur de produit
Comme pour une somme, on garde un résultat partiel. Mais on multiplie, donc on part de **1** : partir de 0 donnerait toujours 0.

```js
function produitImpairs(max) {
  let produit = 1; // élément neutre de la multiplication
  for (let i = 1; i <= max; i += 2) {
    produit *= i;
  }
  return produit;
}
```

Trace pour `produitImpairs(7)` :

| tour | i | produit avant | produit après |
|------|---|---------------|---------------|
| 1 | 1 | 1 | 1 |
| 2 | 3 | 1 | 3 |
| 3 | 5 | 3 | 15 |
| 4 | 7 | 15 | 105 |

### Pourquoi `0! = 1` marche tout seul
Si ta boucle ne tourne pas du tout (la condition est fausse dès le début), le résultat reste sa valeur de départ. Avec un départ à 1, le cas 0 est donc résolu naturellement.

### Des nombres qui explosent
Les factorielles grandissent très vite : `10! = 3 628 800`, `18!` dépasse déjà 6 millions de milliards. JavaScript ne représente exactement les entiers que jusqu'à environ 9 millions de milliards (`Number.MAX_SAFE_INTEGER`). C'est pour ça que cet exo s'arrête à 18.

## Pièges à éviter
- Initialiser le produit à 0 : tout sera 0.
- Faire commencer la boucle à 0 avec un produit : multiplier par 0 annule tout.
- Écrire une fonction récursive : l'exo demande une version avec boucle.

## Ressources
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : rappel sur la boucle for.
- [Number.MAX_SAFE_INTEGER (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER) : la limite des entiers exacts.

## Indices
1. C'est la même structure que la somme, mais avec une multiplication.
2. L'accumulateur démarre à 1, pas à 0.
3. Boucle de 2 (ou 1) jusqu'à n inclus en faisant `resultat *= i`. Pour n = 0 ou 1, la boucle ne change rien et on renvoie 1.
