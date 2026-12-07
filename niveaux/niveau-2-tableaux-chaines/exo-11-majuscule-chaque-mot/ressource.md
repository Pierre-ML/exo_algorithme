# Exo 11 · Majuscule à chaque mot

> Niveau 2 · Tableaux et chaînes : Découper une phrase en mots, transformer chaque mot, puis la recoller.

## Ce que tu vas apprendre
- Découper avec `split` et recoller avec `join`
- Extraire des morceaux de chaîne avec `slice`
- Transformer chaque élément d'un tableau dans une boucle

## Le cours
### split et join

`split(séparateur)` découpe une chaîne en **tableau**. `join(séparateur)` fait l'inverse : il recolle un tableau en chaîne.

```js
"un-deux-trois".split("-");        // ["un", "deux", "trois"]
["x", "y", "z"].join("/");         // "x/y/z"
"abc".split("");                   // ["a", "b", "c"]
```

### Extraire une partie d'une chaîne

`slice(début)` renvoie la fin de la chaîne à partir de l'indice donné. `slice(début, fin)` s'arrête avant `fin`.

```js
const mot = "soleil";
mot[0];            // "s"
mot.slice(1);      // "oleil"  (tout sauf la première lettre)
mot.slice(0, 3);   // "sol"
```

### Transformer chaque morceau

Le schéma classique : découper, construire un nouveau tableau avec les morceaux transformés, recoller.

```js
// Entourer chaque mot de crochets
const mots = "a b c".split(" ");
const resultat = [];
for (const m of mots) {
  resultat.push("[" + m + "]");
}
resultat.join(" ");      // "[a] [b] [c]"
```

### Cas de la chaîne vide

`"".split(" ")` renvoie `[""]` : un tableau avec une chaîne vide. Prends garde à ne pas accéder à `[0]` d'une chaîne vide sans réfléchir : `""[0]` vaut `undefined`, et `undefined.toUpperCase()` plante.

## Pièges à éviter
- Appeler `toUpperCase()` sur `undefined` quand le mot est vide
- Oublier de remettre les espaces avec `join(" ")`
- Écrire `mot.toUpperCase()` sur tout le mot au lieu de la première lettre seulement

## Ressources
- [String.prototype.split (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/split) : découper une chaîne en tableau
- [Array.prototype.join (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/join) : assembler un tableau en chaîne
- [String.prototype.toUpperCase (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase) : passer une chaîne en majuscules
- [Array.prototype.slice (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) : copier une portion de tableau

## Indices
1. Découpe la phrase en mots avec split.
2. Pour chaque mot : première lettre en majuscule + le reste du mot (slice(1)). Attention au mot vide.
3. Range les mots transformés dans un nouveau tableau, puis recolle-le avec join(" ").
