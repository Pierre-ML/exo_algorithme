# Exo 03 · Moyenne

> Niveau 2 · Tableaux et chaînes : Combiner une somme et une division, sans diviser par zéro.

## Ce que tu vas apprendre
- Réutiliser le schéma « accumulateur »
- Diviser par `tab.length`
- Protéger la division contre le tableau vide

## Le cours
La moyenne, c'est la **somme** des valeurs divisée par leur **nombre**. Tu connais déjà les deux ingrédients : une boucle avec accumulateur, et `length`.

```js
const poids = [60, 72, 81];
let total = 0;
for (const p of poids) {
  total += p;
}
const resultat = total / poids.length;   // 213 / 3 = 71
```

### Diviser par zéro

En JavaScript, diviser par 0 ne plante pas : le résultat est `Infinity` ou `NaN` (« Not a Number »).

```js
0 / 0;     // NaN
5 / 0;     // Infinity
```

Un tableau vide a une longueur de 0, donc la moyenne d'un tableau vide n'a pas de sens. L'énoncé demande `null` : teste ce cas avant de calculer.

### Nombres décimaux

Le résultat n'est pas toujours un entier. Les nombres décimaux sont stockés de façon approchée (`0.1 + 0.2` donne `0.30000000000000004`). Les tests de cet exo acceptent donc une toute petite erreur : pas besoin d'arrondir.

```js
const x = 10 / 4;   // 2.5, aucun souci
```

## Pièges à éviter
- Diviser par `tab.length` quand le tableau est vide
- Diviser à l'intérieur de la boucle au lieu de le faire une seule fois à la fin
- Arrondir le résultat : ce n'est pas demandé

## Ressources
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux
- [Boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : rappel sur les boucles
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : la liste des propriétés et méthodes des tableaux

## Indices
1. Commence par traiter le tableau vide.
2. Calcule d'abord la somme avec une boucle, comme dans l'exo 1.
3. Après la boucle, divise la somme par le nombre d'éléments et renvoie le résultat.
