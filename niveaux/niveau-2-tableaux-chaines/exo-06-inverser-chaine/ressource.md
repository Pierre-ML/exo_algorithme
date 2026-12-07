# Exo 06 · Inverser une chaîne

> Niveau 2 · Tableaux et chaînes : Construire une nouvelle chaîne caractère par caractère.

## Ce que tu vas apprendre
- Accéder à un caractère avec `str[i]`
- Comprendre que les chaînes sont immuables
- Construire une chaîne avec `+=`

## Le cours
Une chaîne ressemble à un tableau de caractères : elle a une `length` et on lit un caractère avec `str[i]`.

```js
const mot = "chat";
mot.length;    // 4
mot[0];        // "c"
mot[3];        // "t"
```

### Les chaînes sont immuables

On ne peut **pas** modifier un caractère en place. Cette ligne ne fait rien :

```js
const mot = "chat";
mot[0] = "m";      // sans effet
console.log(mot);  // "chat"
```

Pour obtenir un autre texte, on **construit une nouvelle chaîne**, par exemple en concaténant avec `+` ou `+=`.

```js
let resultat = "";
for (let i = 0; i < mot.length; i++) {
  resultat += mot[i] + "-";
}
// resultat vaut "c-h-a-t-"
```

### Parcourir une chaîne

`for...of` fonctionne aussi sur une chaîne et donne chaque caractère :

```js
for (const lettre of "oui") {
  console.log(lettre);
}
```

Pour inverser, tu peux soit descendre avec un indice, soit ajouter chaque lettre **devant** la chaîne en cours de construction.

## Pièges à éviter
- Essayer d'écrire `str[i] = ...` : sans effet, les chaînes sont immuables
- Utiliser `.reverse()` : cette méthode n'existe pas sur les chaînes, seulement sur les tableaux
- Partir de `str.length` au lieu de `str.length - 1`

## Ressources
- [Chaînes de caractères (javascript.info)](https://fr.javascript.info/string) : le chapitre complet sur les chaînes
- [String (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String) : la liste des méthodes des chaînes
- [for (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for) : la boucle for classique avec un indice

## Indices
1. Prépare une chaîne vide qui deviendra le résultat.
2. Il y a deux façons : parcourir à l'envers, ou parcourir normalement en ajoutant chaque lettre devant.
3. Avec `+=` tu ajoutes à la fin ; pour ajouter devant, écris `resultat = lettre + resultat`.
