# Exo 09 · Filtrer les nombres pairs

> Niveau 2 · Tableaux et chaînes : Construire un nouveau tableau avec uniquement les éléments qui respectent une condition.

## Ce que tu vas apprendre
- Utiliser l'opérateur reste `%`
- Combiner boucle, condition et `push`
- Comprendre ce que fait `filter` en coulisses

## Le cours
### L'opérateur reste

`a % b` donne le reste de la division entière de `a` par `b`. Un nombre est **pair** si son reste dans la division par 2 vaut 0.

```js
7 % 3;     // 1   (7 = 2 × 3 + 1)
9 % 3;     // 0   (9 est un multiple de 3)
10 % 4;    // 2
```

### Filtrer : la boucle avec condition et push

Pour garder seulement certains éléments, on crée un tableau vide, on parcourt l'original, et on ajoute (`push`) les éléments qui passent le test.

```js
// Garder les mots qui commencent par "a"
const mots = ["avion", "bateau", "arbre"];
const gardes = [];
for (const mot of mots) {
  if (mot[0] === "a") {
    gardes.push(mot);
  }
}
// gardes vaut ["avion", "arbre"]
```

Le tableau d'origine reste intact : on a construit un nouveau tableau.

### Pour aller plus loin : filter

Une fois que tu as compris la boucle, sache que JavaScript propose une méthode qui fait exactement ça :

```js
const gardes2 = mots.filter((mot) => mot[0] === "a");
```

Elle est interdite dans cet exo : le but est de savoir écrire la boucle toi-même. Tu pourras l'utiliser ensuite.

## Pièges à éviter
- Écrire `n / 2 === 0` au lieu de `n % 2 === 0`
- Oublier que `0` est pair
- Modifier le tableau d'origine au lieu d'en construire un nouveau

## Ressources
- [Opérateur reste % (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Remainder) : le reste de la division entière
- [Array.prototype.push (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push) : ajouter un élément à la fin d'un tableau
- [Méthodes des tableaux (javascript.info)](https://fr.javascript.info/array-methods) : split, join, slice et les autres
- [Array.prototype.filter (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) : la méthode filter, pour aller plus loin

## Indices
1. Crée un tableau vide pour le résultat.
2. Un nombre est pair quand son reste dans la division par 2 est nul.
3. Dans la boucle, si l'élément courant est pair, ajoute-le au résultat avec push.
