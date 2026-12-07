# Exo 08 · Compter les voyelles

> Niveau 2 · Tableaux et chaînes : Parcourir une chaîne et compter les caractères qui répondent à un critère.

## Ce que tu vas apprendre
- Parcourir les caractères d'une chaîne
- Tester l'appartenance à un ensemble de lettres
- Gérer la casse avec `toLowerCase`

## Le cours
Parcourir une chaîne se fait comme parcourir un tableau, caractère par caractère.

```js
const phrase = "Salut";
for (const lettre of phrase) {
  console.log(lettre);        // S, a, l, u, t
}
```

### Tester si un caractère est dans un ensemble

Plusieurs façons. La plus lisible : mettre les lettres dans une chaîne ou un tableau, puis demander `includes`.

```js
const consonnesChoisies = "bcd";
consonnesChoisies.includes("c");     // true
consonnesChoisies.includes("z");     // false

["rouge", "vert"].includes("vert");  // true
```

Tu peux aussi enchaîner des comparaisons avec `||` (« ou ») :

```js
if (c === "x" || c === "z") {
  // ...
}
```

### La casse

`"A" === "a"` est faux. Pour ne pas écrire deux fois chaque lettre, convertis le caractère (ou toute la chaîne) en minuscules avant de comparer :

```js
"É".toLowerCase();    // "é"
"Z".toLowerCase();    // "z"
```

Attention : on ne compte que les lettres listées dans l'énoncé. Les lettres accentuées ne sont pas dans la liste, donc ne sont pas comptées.

## Pièges à éviter
- Oublier les majuscules
- Oublier le y, qui compte comme voyelle dans cet exo
- Utiliser `includes` avec une chaîne vide : `"abc".includes("")` vaut `true`, mais ici on teste un caractère à la fois

## Ressources
- [Chaînes de caractères (javascript.info)](https://fr.javascript.info/string) : le chapitre complet sur les chaînes
- [Array.prototype.includes (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/includes) : tester la présence d'une valeur
- [String.prototype.toLowerCase (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase) : passer une chaîne en minuscules

## Indices
1. Un compteur qui démarre à 0, une boucle sur les caractères.
2. Passe la chaîne en minuscules une fois pour toutes avant la boucle.
3. À chaque caractère, vérifie s'il fait partie de `"aeiouy"` ; si oui, incrémente le compteur.
