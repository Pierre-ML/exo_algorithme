# Exo 05 · Celsius vers Fahrenheit

> Niveau 0 · Les bases : écrire une formule en JavaScript en respectant la priorité des opérateurs.

## Ce que tu vas apprendre
- Traduire une formule mathématique en code
- La priorité des opérateurs (`*` et `/` avant `+` et `-`)
- Utiliser des parenthèses et des variables intermédiaires

## Le cours

### Traduire une formule
Le code JavaScript ressemble beaucoup aux mathématiques, mais il faut écrire **tous** les signes, y compris la multiplication : `3x` ne veut rien dire, on écrit `3 * x`.

Exemple : le périmètre d'un rectangle de longueur L et largeur l vaut 2 × (L + l) :

```js
function perimetre(longueur, largeur) {
  return 2 * (longueur + largeur);
}
console.log(perimetre(5, 3)); // 16
```

### La priorité des opérateurs
Comme en maths, la multiplication et la division passent **avant** l'addition et la soustraction :

```js
console.log(2 + 3 * 4);   // 14  (3 * 4 d'abord, puis + 2)
console.log((2 + 3) * 4); // 20  (les parenthèses passent en premier)
```

Quand tu hésites, **ajoute des parenthèses** : elles ne coûtent rien et rendent le code plus clair.

### Les nombres décimaux
Une division ne donne pas forcément un entier : `9 / 5` vaut `1.8`. En JavaScript il n'y a pas de « division entière » par défaut, tout est calculé avec des décimaux :

```js
console.log(7 / 2); // 3.5
```

### Des variables intermédiaires
Pour une formule en plusieurs étapes, tu peux découper :

```js
function prixTtc(prixHt) {
  const taxe = prixHt * 0.2;
  return prixHt + taxe;
}
```

## Pièges à éviter
- Oublier un `*` : `c(9/5)` n'est pas une multiplication en JavaScript.
- Écrire `9 / 5 + 32 * c` : la priorité change complètement le résultat.
- Arrondir toi-même : les tests acceptent de petites différences de décimales, ne triche pas avec `Math.round`.

## Ressources
- [Opérateurs](https://fr.javascript.info/operators) : opérations mathématiques de base.
- [Priorité des opérateurs](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Operator_precedence) : le tableau complet.

## Indices
1. La formule est en deux étapes : une multiplication, puis une addition.
2. Multiplie `c` par `9 / 5`, puis ajoute 32.
3. `return c * 9 / 5 + 32;` fonctionne, mais tu peux ajouter des parenthèses pour que ce soit plus lisible.
