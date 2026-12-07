# Exo 10 · Année bissextile

> Niveau 0 · Les bases : traduire une règle en expression logique avec `&&`, `||` et les parenthèses.

## Ce que tu vas apprendre
- Combiner `&&`, `||` et `!` dans une seule expression
- Connaître la priorité : `&&` avant `||`
- Lever les ambiguïtés avec des parenthèses

## Le cours

### Traduire une règle en code
Une année est bissextile si :
- elle est divisible par 4 **et** pas par 100, **ou**
- elle est divisible par 400.

Chaque morceau devient une petite expression. Tu connais déjà la divisibilité : `n % 4 === 0`. Il te reste à les assembler.

### Les trois opérateurs logiques

| Opérateur | Nom | Sens |
|-----------|-----|------|
| `&&` | ET | les deux conditions sont vraies |
| `\|\|` | OU | au moins une est vraie |
| `!` | NON | inverse le booléen |

```js
const x = 15;
console.log(x > 10 && x < 20);  // true  (entre 10 et 20)
console.log(x < 10 || x > 20);  // false (hors de l'intervalle)
console.log(!(x === 15));       // false (le contraire de vrai)
```

### La priorité : `&&` passe avant `||`
Comme `*` passe avant `+`, le `&&` est évalué avant le `||` :

```js
const vrai = true;
const faux = false;
console.log(vrai || faux && faux);   // true : se lit vrai || (faux && faux)
console.log((vrai || faux) && faux); // false : les parenthèses changent tout
```

Quand tu hésites, mets des parenthèses : le code est plus lisible et sans ambiguïté. Tu peux aussi stocker chaque idée dans une variable nommée :

```js
const multipleDe3 = n % 3 === 0;
const multipleDe5 = n % 5 === 0;
```

### Tester les cas limites
Les années séculaires sont les pièges : 1900 et 2100 ne sont **pas** bissextiles (divisibles par 100 mais pas par 400), alors que 1600 et 2000 le sont. Vérifie ta règle sur ces quatre exemples.

## Pièges à éviter
- Oublier le cas « divisible par 400 » (2000 est bissextile !).
- Écrire `annee % 4 && ...` sans `=== 0` : `%` renvoie un nombre, pas un booléen.
- Oublier les parenthèses et se tromper de priorité.
- Écrire `annee % 100 === 0` quand tu voulais dire « pas divisible par 100 » (utilise `!== 0`).

## Ressources
- [Opérateurs logiques](https://fr.javascript.info/logical-operators) : `||`, `&&`, `!` et leur priorité.
- [Priorité des opérateurs](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Operator_precedence) : le tableau de MDN.
- [ET logique (&&)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Logical_AND) : la référence MDN.

## Indices
1. Écris trois petites conditions : divisible par 4, divisible par 100, divisible par 400.
2. Assemble la première partie : divisible par 4 ET NON divisible par 100.
3. Ajoute le OU avec « divisible par 400 », en entourant le premier bloc de parenthèses pour plus de clarté.
