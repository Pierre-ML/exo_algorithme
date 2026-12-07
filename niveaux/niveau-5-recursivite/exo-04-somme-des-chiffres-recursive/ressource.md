# Exo 04 · Somme des chiffres (récursive)

> Niveau 5 · Récursivité : réduire un nombre en « enlevant » un morceau à chaque appel.

## Ce que tu vas apprendre
- Découper un nombre entier avec `% 10` (dernier chiffre) et la division entière (le reste du nombre).
- Choisir un cas de base adapté à un nombre.
- Réduire la taille du problème à chaque appel.

## Le cours
En récursivité, « un problème plus petit » peut être un tableau plus court, une chaîne plus courte, ou... **un nombre avec un chiffre de moins**.

Deux opérations suffisent pour découper un entier positif :

```js
472 % 10;                    // 2  -> le dernier chiffre
Math.floor(472 / 10);        // 47 -> le nombre privé de son dernier chiffre
```

Exemple sur un autre problème : compter le nombre de chiffres d'un entier.

```js
function nombreDeChiffres(n) {
  if (n < 10) return 1;                              // cas de base : un seul chiffre
  return 1 + nombreDeChiffres(Math.floor(n / 10));   // on retire un chiffre
}

nombreDeChiffres(4096); // 4
```

Le schéma est toujours le même :
1. Le cas de base : quand le nombre est assez petit pour que la réponse soit immédiate.
2. Le cas récursif : traiter une petite part du problème (ici le dernier chiffre), et déléguer le reste à l'appel récursif.

## Pièges à éviter
- Utiliser `/ 10` sans `Math.floor` : tu obtiendrais `47.2` au lieu de `47`.
- Oublier le cas `0` (la somme des chiffres de 0 vaut 0).
- Passer par une chaîne et `split("")` : ça marche, mais l'exo vise le raisonnement arithmétique.

## Ressources
- [La récursion](https://fr.javascript.info/recursion) : le principe général.
- [Math.floor](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) : arrondi à l'entier inférieur.
- [Reste (%)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Remainder) : le reste d'une division.

## Indices
1. Pour un nombre à un seul chiffre, la somme des chiffres est le nombre lui-même.
2. Pour un nombre plus grand, tu peux séparer son dernier chiffre du reste du nombre.
3. Renvoie `n % 10` plus la somme des chiffres de `Math.floor(n / 10)`.
