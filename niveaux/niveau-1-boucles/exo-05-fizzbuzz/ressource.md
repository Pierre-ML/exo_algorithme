# Exo 05 · FizzBuzz

> Niveau 1 · Les boucles : combiner une boucle, l'opérateur modulo et des conditions.

## Ce que tu vas apprendre
- Utiliser `%` pour tester la divisibilité.
- Combiner boucle et `if / else if / else`.
- Ordonner correctement des conditions qui se recouvrent.

## Le cours

### L'opérateur `%` (reste de la division)
`a % b` donne le reste de la division entière de a par b.

```js
console.log(7 % 3);  // 1  (7 = 2 × 3 + 1)
console.log(9 % 3);  // 0
console.log(10 % 4); // 2
```

Retiens surtout cette règle :

> `a % b === 0` signifie que a est divisible par b.

Exemples d'usage : `i % 2 === 0` teste si `i` est pair.

### Conditions qui se recouvrent
Un nombre peut remplir plusieurs conditions à la fois. Avec un `if / else if`, **seule la première condition vraie** est exécutée. L'ordre compte donc !

```js
function categorie(n) {
  if (n % 6 === 0) return "multiple de 6";
  else if (n % 2 === 0) return "pair";
  else if (n % 3 === 0) return "multiple de 3 impair";
  else return "autre";
}
```

Ici, si on testait `n % 2` avant `n % 6`, aucun multiple de 6 ne serait jamais reconnu comme tel. Il faut tester le cas le plus **spécifique** en premier.

### Mélanger nombres et textes
Un tableau JavaScript peut contenir des types différents : `[1, 2, "Fizz"]`. Les nombres doivent rester de vrais nombres (pas `"1"`).

## Pièges à éviter
- Tester « divisible par 3 » avant « divisible par 15 » : 15 afficherait « Fizz ».
- Pousser `String(i)` au lieu de `i` : le test attend un nombre.
- Écrire `i % 3 = 0` (une seule `=`) au lieu de `===`.
- Oublier que `n <= 0` doit donner un tableau vide.

## Ressources
- [L'opérateur reste % (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Remainder) : le fonctionnement du modulo.
- [Opérateurs de base (javascript.info)](https://fr.javascript.info/operators) : dont le reste de la division.
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : rappel sur les boucles.

## Indices
1. Parcours les entiers de 1 à n et décide quoi ajouter à chaque tour.
2. `i % 3 === 0` teste la divisibilité par 3. Le cas « les deux » doit être traité avant les cas simples.
3. Dans la boucle : si divisible par 15 → "FizzBuzz", sinon si par 3 → "Fizz", sinon si par 5 → "Buzz", sinon le nombre `i` lui-même.
