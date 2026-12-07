# Exo 01 · Somme d'un tableau

> Niveau 2 · Tableaux et chaînes : Parcourir un tableau et accumuler une valeur.

## Ce que tu vas apprendre
- Lire la longueur d'un tableau avec `length`
- Parcourir un tableau avec `for` ou `for...of`
- Utiliser une variable accumulatrice

## Le cours
Un tableau est une liste ordonnée de valeurs. Chaque case a un **indice**, qui commence à **0**.

```js
const notes = [12, 15, 9];
notes[0];        // 12 (première case)
notes[2];        // 9  (dernière case)
notes.length;    // 3  (nombre de cases)
```

Pour traiter chaque case, on parcourt le tableau. Deux écritures équivalentes :

```js
// 1. Avec un indice
for (let i = 0; i < notes.length; i++) {
  console.log(notes[i]);
}

// 2. Avec for...of : on reçoit directement chaque valeur
for (const note of notes) {
  console.log(note);
}
```

### La variable accumulatrice

Pour résumer tout un tableau en une seule valeur, on crée une variable **avant** la boucle, puis on la met à jour à chaque tour.

```js
// Compter combien de notes sont supérieures ou égales à 10
let nbReussites = 0;
for (const note of notes) {
  if (note >= 10) {
    nbReussites = nbReussites + 1;
  }
}
```

Choisis bien la valeur de départ : elle doit être celle qui convient quand le tableau est vide.

## Pièges à éviter
- Oublier d'initialiser la variable avant la boucle
- Initialiser la variable **dans** la boucle : elle est remise à zéro à chaque tour
- Écrire `i <= tab.length` : la dernière case n'existe pas (`tab[tab.length]` vaut `undefined`)

## Ressources
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux
- [for...of (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...of) : la boucle qui parcourt les valeurs d'un tableau ou d'une chaîne
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : la liste des propriétés et méthodes des tableaux

## Indices
1. Il te faut une variable qui retient le total pendant que tu avances dans le tableau.
2. Elle part d'une valeur qui ne change pas le résultat d'une addition.
3. À chaque tour de boucle, ajoute l'élément courant à ce total, puis renvoie le total après la boucle.
