# Exo 07 · Grouper par longueur

> Niveau 3 · Objets, Map et Set : un dictionnaire dont les valeurs sont des tableaux permet de regrouper.

## Ce que tu vas apprendre
- Utiliser un objet dont chaque valeur est un tableau
- Le motif « regrouper par clé »
- Savoir que les clés d'un objet sont toujours des chaînes

## Le cours
Compter, c'est associer une clé à un nombre. **Regrouper**, c'est associer une clé à un **tableau** auquel on ajoute des éléments.

```js
// Exemple sur un autre critère : regrouper par première lettre
const noms = ["Zoe", "Zak", "Ali"];
const groupes = {};
for (const nom of noms) {
  const cle = nom[0];
  if (groupes[cle] === undefined) groupes[cle] = [];
  groupes[cle].push(nom);
}
console.log(groupes); // { Z: ["Zoe", "Zak"], A: ["Ali"] }
```

Le schéma est toujours le même :
1. calculer la **clé** de l'élément ;
2. si la clé n'existe pas, créer le groupe vide ;
3. ajouter l'élément dans le groupe.

### Clés numériques
Une clé d'objet est convertie en chaîne : `obj[3]` et `obj["3"]` désignent la même case. Les clés qui sont des entiers sont d'ailleurs listées par ordre croissant.

```js
const o = {};
o[2] = "deux";
console.log(o["2"]);           // "deux"
console.log(Object.keys(o));   // ["2"]
```

Le test d'égalité du site compare les clés sans se soucier de leur ordre, donc `{ 1: [...], 2: [...] }` est bien accepté.

### Raccourci
`(groupes[cle] ??= []).push(nom);` crée le tableau seulement s'il n'existe pas.

## Pièges à éviter
- Pousser dans `groupes[cle]` sans l'avoir créé : erreur « Cannot read properties of undefined ».
- Écraser le groupe à chaque mot (`groupes[cle] = [mot]`) au lieu d'y ajouter.
- Créer un tableau partagé entre toutes les clés.
- Renvoyer un tableau de groupes au lieu d'un objet.

## Ressources
- [Objets (javascript.info)](https://fr.javascript.info/object) : clés, crochets, parcours
- [Object.entries (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/entries) : lister les paires clé/valeur
- [Array.prototype.push (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push) : ajouter à la fin d'un tableau

## Indices
1. Quelle est la clé d'un mot ? Sa longueur, `mot.length`.
2. Crée un objet vide ; pour chaque mot, regarde si le groupe de sa longueur existe.
3. S'il n'existe pas, mets `[]` dans cette case. Ensuite, `push` le mot dans le groupe.
