# Exo 06 · Éléments communs

> Niveau 3 · Objets, Map et Set : un Set garde des valeurs uniques et répond tout de suite à « est-ce que j'y suis ? ».

## Ce que tu vas apprendre
- Créer un `Set` et l'utiliser (`add`, `has`, `size`)
- Dédoublonner un tableau avec `new Set(tab)`
- Repasser d'un Set à un tableau avec `[...set]` ou `Array.from`

## Le cours
Un `Set` est un ensemble : chaque valeur y est présente **au plus une fois**.

```js
const s = new Set();
s.add(4);
s.add(4);
s.add(7);
console.log(s.size);    // 2
console.log(s.has(7));  // true
console.log(s.has(9));  // false
```

### Dédoublonner
```js
const brut = ["a", "b", "a", "c", "b"];
const unique = [...new Set(brut)];
console.log(unique); // ["a", "b", "c"]
```

### Parcourir un Set
```js
for (const v of new Set([5, 6])) console.log(v);
```
L'ordre est celui d'insertion.

### Pourquoi un Set plutôt qu'un tableau ?
`tableau.includes(x)` parcourt le tableau : pour chaque élément testé, on peut refaire tout le tour. `set.has(x)` répond directement. Avec deux grands tableaux, la différence est énorme.

```js
// Exemple sur un autre problème : mots du premier texte absents du second
const interdits = new Set(["zut", "mince"]);
const phrase = ["zut", "bonjour", "mince"];
console.log(phrase.filter(m => !interdits.has(m))); // ["bonjour"]
```

### Idée pour l'exo
Mets l'un des deux tableaux dans un Set pour tester l'appartenance rapidement. Pense à ne pas ajouter deux fois la même valeur au résultat : un second Set peut servir à ça.

## Pièges à éviter
- Renvoyer un `Set` au lieu d'un tableau : transforme-le avec `[...set]`.
- Oublier les doublons : `[1, 1, 2]` et `[1, 1]` doivent donner `[1]`.
- Utiliser `includes` partout : ça marche, mais c'est précisément ce que l'exo veut t'apprendre à éviter.
- `s.length` n'existe pas sur un Set : c'est `s.size`.

## Ressources
- [Set (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Set) : méthodes et exemples
- [Map et Set (javascript.info)](https://fr.javascript.info/map-set) : parcourir et convertir un Set
- [Array.from (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/from) : convertir en tableau

## Indices
1. Il faut tester très souvent « cette valeur est-elle dans l'autre tableau ? ».
2. Fabrique `new Set(b)` pour répondre vite à cette question.
3. Parcours `a`, garde les valeurs présentes dans le Set de `b`, et mets-les dans un second Set (ou un Set de résultat) pour éviter les doublons. Convertis en tableau à la fin.
