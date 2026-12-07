# Exo 01 · Compter les lettres

> Niveau 3 · Objets, Map et Set : un objet JavaScript sert de dictionnaire, parfait pour compter.

## Ce que tu vas apprendre
- Utiliser un objet comme dictionnaire : `obj[cle]`
- Tester l'existence d'une clé et initialiser un compteur
- Parcourir un objet avec `Object.keys` ou `for...in`

## Le cours
Un objet associe des **clés** (des chaînes) à des **valeurs**. On y accède avec les crochets, ce qui permet d'utiliser une variable comme clé :

```js
const age = {};
age["Lea"] = 21;
const prenom = "Tom";
age[prenom] = 19;
console.log(age); // { Lea: 21, Tom: 19 }
```

Lire une clé absente donne `undefined`. On peut donc tester :

```js
const stock = { pommes: 3 };
console.log(stock.poires);        // undefined
console.log("pommes" in stock);   // true
console.log("poires" in stock);   // false
```

### Le motif « compteur »
Compter, c'est parcourir les éléments et incrémenter une case par élément. La première fois qu'on voit une clé, il faut l'initialiser :

```js
const nb = {};
for (const couleur of ["rouge", "bleu", "rouge"]) {
  if (nb[couleur] === undefined) nb[couleur] = 0;
  nb[couleur]++;
}
console.log(nb); // { rouge: 2, bleu: 1 }
```

Raccourci courant : `nb[couleur] = (nb[couleur] || 0) + 1;`

### Parcourir un objet
```js
for (const cle in nb) console.log(cle, nb[cle]);
console.log(Object.keys(nb));     // ["rouge", "bleu"]
console.log(Object.entries(nb));  // [["rouge", 2], ["bleu", 1]]
```

Fil rouge du niveau : **compter et retrouver vite**. Ici, on compte.

## Pièges à éviter
- Oublier d'initialiser le compteur : `undefined + 1` vaut `NaN`.
- Compter les espaces alors que l'énoncé les ignore.
- Mettre en minuscules alors que la casse doit être conservée.
- Créer l'objet dans la boucle : il serait remis à zéro à chaque tour.

## Ressources
- [Travailler avec les objets (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Working_with_objects) : créer, lire et modifier des objets
- [Objets (javascript.info)](https://fr.javascript.info/object) : clés, crochets, opérateur `in`, boucle `for...in`
- [Object.keys (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) : lister les clés d'un objet

## Indices
1. Il te faut un objet vide au départ, et une boucle sur les caractères de la chaîne.
2. Ignore le caractère quand il vaut `" "`.
3. Pour chaque caractère, ajoute 1 à sa case, en partant de 0 si elle n'existe pas encore. Renvoie l'objet à la fin.
