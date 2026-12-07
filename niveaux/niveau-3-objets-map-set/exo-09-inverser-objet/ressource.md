# Exo 09 · Inverser un objet

> Niveau 3 · Objets, Map et Set : parcourir les paires clé/valeur d'un objet, et en construire un autre.

## Ce que tu vas apprendre
- Parcourir un objet avec `Object.entries`, `Object.keys` ou `for...in`
- Construire un nouvel objet sans toucher à l'original
- Utiliser un dictionnaire inversé pour retrouver vite « dans l'autre sens »

## Le cours
Trois façons de parcourir un objet :

```js
const prix = { pain: 1, lait: 2 };

for (const cle in prix) {                 // 1. for...in
  console.log(cle, prix[cle]);
}
for (const cle of Object.keys(prix)) {    // 2. liste des clés
  console.log(cle, prix[cle]);
}
for (const [cle, valeur] of Object.entries(prix)) {  // 3. paires
  console.log(cle, valeur);
}
```

La version 3 est souvent la plus lisible : on reçoit directement la clé et la valeur.

### Construire un nouvel objet
```js
// Exemple sur un autre problème : tout mettre en majuscules dans les valeurs
const noms = { a: "ana", b: "bob" };
const maj = {};
for (const [cle, valeur] of Object.entries(noms)) {
  maj[cle] = valeur.toUpperCase();
}
console.log(maj);   // { a: "ANA", b: "BOB" }
console.log(noms);  // inchangé
```

### Pourquoi inverser ?
Un objet permet de retrouver une valeur à partir de la clé, **rapidement**. Si on veut aussi retrouver la clé à partir de la valeur, un objet inversé évite de parcourir tout l'objet à chaque recherche :

```js
const parCode = { fr: "France", es: "Espagne" };
const parPays = { France: "fr", Espagne: "es" };
console.log(parPays["Espagne"]); // "es" : direct
```

### À savoir
Si deux clés avaient la même valeur, la dernière écraserait la première dans l'objet inversé : d'où l'hypothèse « valeurs uniques ».

## Pièges à éviter
- Modifier l'objet reçu au lieu d'en créer un nouveau.
- Oublier que `Object.entries` renvoie des paires `[cle, valeur]` (tableaux de deux éléments).
- Écrire `resultat.valeur = cle` : cela crée une clé littéralement nommée « valeur ». Il faut des crochets : `resultat[valeur] = cle`.

## Ressources
- [Object.entries (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/entries) : paires clé/valeur
- [Object.keys, values, entries (javascript.info)](https://fr.javascript.info/keys-values-entries) : parcourir les objets
- [for...in (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...in) : boucle sur les clés

## Indices
1. Il faut parcourir toutes les paires de l'objet reçu.
2. Crée un objet vide pour le résultat.
3. Pour chaque paire `[cle, valeur]`, écris `resultat[valeur] = cle`. Renvoie `resultat`.
