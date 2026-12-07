# Exo 01 · Pile

> Niveau 6 · Structures de données : une pile, c'est une pile d'assiettes, on ne touche qu'à celle du dessus.

## Ce que tu vas apprendre
- Écrire une `class` avec `constructor`, `this` et des méthodes.
- Comprendre le principe LIFO (Last In, First Out : dernier entré, premier sorti).
- Cacher le stockage interne derrière une petite interface (`empiler`, `depiler`...).

## Le cours

### Une classe en JavaScript
Une classe décrit un type d'objet. Le `constructor` initialise chaque nouvel objet créé avec `new`, et `this` désigne l'objet courant.

```js
class Compteur {
  constructor() {
    this.valeur = 0; // propre à chaque instance
  }
  incrementer() {
    this.valeur += 1;
  }
}

const c = new Compteur();
c.incrementer();
console.log(c.valeur); // 1
```

### Le principe de la pile
On ajoute et on retire toujours du même côté : le **sommet**.

```
   empiler(3)        depiler() → 3
       ↓                  ↑
     ┌───┐            ┌───┐
     │ 3 │ ← sommet   │ 2 │ ← sommet
     ├───┤            ├───┤
     │ 2 │            │ 1 │
     ├───┤            └───┘
     │ 1 │
     └───┘
```

Les piles sont partout : le bouton « annuler » d'un éditeur, l'historique « page précédente », la pile d'appels des fonctions récursives.

### Stocker les éléments
Un tableau interne suffit : l'élément du dessus est la fin du tableau, et `push` / `pop` travaillent justement à cet endroit.

```js
const historique = [];
historique.push("a");
historique.push("b");
historique.pop();  // "b"
historique.at(-1); // "a" : on lit le dernier sans le retirer
```

Les valeurs « fausses » (`0`, `""`, `false`) sont des éléments valides : pour tester si la pile est vide, compare la **longueur**, pas la valeur.

## Pièges à éviter
- Oublier `this.` : sans lui, tu crées une variable locale qui disparaît à la fin de la méthode.
- Tester `if (!valeur)` pour détecter une pile vide : `0` serait pris pour « rien ».
- Renvoyer `undefined` au lieu de `null` sur une pile vide.
- Partager le même tableau entre plusieurs piles (le créer hors du `constructor`).

## Ressources
- [Classes (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes) : la syntaxe `class`, `constructor` et les méthodes.
- [Classes (javascript.info)](https://fr.javascript.info/class) : introduction progressive aux classes.
- [Visualgo : liste, pile, file](https://visualgo.net/fr/list) : anime les opérations sur une pile.

## Indices
1. Il te faut une donnée par pile, créée dans le `constructor`.
2. Un tableau dont le dernier élément est le sommet convient très bien.
3. `empiler` et `depiler` correspondent à deux méthodes de tableau ; pense au cas « vide » avant de dépiler.
