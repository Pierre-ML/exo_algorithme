# Exo 02 · Nombre pair

> Niveau 0 · Les bases : utiliser le reste de la division (`%`) pour savoir si un nombre est pair.

## Ce que tu vas apprendre
- Ce que fait l'opérateur modulo `%`
- Comparer deux valeurs avec `===`
- Renvoyer un booléen (`true` ou `false`)

## Le cours

### Le reste de la division
Quand tu divises 17 par 5, tu obtiens 3 et il reste 2 (car 5 × 3 = 15, et 17 - 15 = 2). En JavaScript, l'opérateur `%` (« modulo ») donne ce **reste** :

```js
console.log(17 % 5); // 2
console.log(20 % 5); // 0  (20 est un multiple de 5)
console.log(3 % 10); // 3  (10 n'entre pas dans 3, le reste est 3)
```

Si le reste vaut 0, le premier nombre est **divisible** par le second. Exemple : un nombre est un multiple de 3 si `n % 3 === 0`.

### Les booléens
Un **booléen** est une valeur qui ne peut être que `true` (vrai) ou `false` (faux). Une comparaison produit un booléen :

```js
console.log(5 === 5); // true
console.log(5 === 6); // false
console.log(5 !== 6); // true  (!== veut dire « différent de »)
```

Attention : `=` **affecte** une valeur (`let x = 5`), alors que `===` **compare** deux valeurs.

### Les nombres négatifs
En JavaScript, le reste d'une division garde le signe du premier nombre :

```js
console.log(-7 % 3); // -1  (et non 2 !)
console.log(-9 % 3); // -0  (qui est égal à 0 quand on compare avec ===)
```

Donc ne teste pas « le reste vaut 1 » : teste plutôt un reste égal à 0, ou réfléchis à ce que valent les restes possibles.

## Pièges à éviter
- Écrire `n % 2 = 0` (un seul `=`) : c'est une erreur, il faut `===`.
- Tester `n % 2 === 1` pour les impairs : ça échoue pour les négatifs (`-3 % 2` vaut `-1`).
- Oublier `return`.

## Ressources
- [Opérateurs](https://fr.javascript.info/operators) : le reste `%` est expliqué dans ce chapitre.
- [Reste (%)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Remainder) : la référence MDN.
- [Comparaisons](https://fr.javascript.info/comparison) : `===`, `!==`, `<`, `>=`.

## Indices
1. Un nombre pair est un multiple de 2 : il se divise par 2 sans reste.
2. Regarde le résultat de `n % 2`.
3. Renvoie directement la comparaison `n % 2 === 0`, sans `if` : une comparaison est déjà un booléen.
