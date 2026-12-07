# Exo 04 · Liste chaînée

> Niveau 6 · Structures de données : des nœuds reliés les uns aux autres, sans tableau derrière.

## Ce que tu vas apprendre
- Représenter une suite de valeurs par des nœuds `{ valeur, suivant }`.
- Parcourir une chaîne avec une boucle `while`.
- Modifier des liens pour insérer et supprimer.

## Le cours

### Les nœuds
Chaque nœud contient une valeur et une référence vers le nœud suivant. Le dernier pointe vers `null`. La liste ne retient que sa **tête**.

```
 tete
  │
  ▼
┌───────┬───┐   ┌───────┬───┐   ┌───────┬──────┐
│ valeur│ ──┼──▶│ valeur│ ──┼──▶│ valeur│ null │
│   1   │   │   │   2   │   │   │   3   │      │
└───────┴───┘   └───────┴───┘   └───────┴──────┘
```

```js
const c = { valeur: "c", suivant: null };
const b = { valeur: "b", suivant: c };
const a = { valeur: "a", suivant: b };   // a est la tête
console.log(a.suivant.suivant.valeur);   // "c"
```

### Parcourir
```js
let courant = a;
while (courant !== null) {
  console.log(courant.valeur);
  courant = courant.suivant; // on avance
}
```

### Insérer au début
Le nouveau nœud pointe vers l'ancienne tête, puis devient la tête :

```js
let tete = null;
tete = { valeur: 1, suivant: tete }; // liste : 1
tete = { valeur: 2, suivant: tete }; // liste : 2 → 1
```

### Supprimer
Pour retirer un nœud, il faut modifier le `suivant` de son **prédécesseur** pour qu'il l'enjambe :

```
avant :  A → B → C        supprimer B :  A.suivant = B.suivant
après :  A ──────→ C
```

Le premier nœud n'a pas de prédécesseur : c'est un cas à part (on change la tête).

## Pièges à éviter
- Perdre la tête de liste en la faisant avancer : utilise une variable `courant` séparée.
- Oublier le cas liste vide (`tete === null`) dans `ajouterFin` et `supprimer`.
- Oublier le cas particulier de la suppression de la tête.
- Boucler sur `courant.suivant` sans vérifier que `courant` n'est pas `null`.
- Stocker les valeurs dans un tableau : c'est interdit ici.

## Ressources
- [Classes (javascript.info)](https://fr.javascript.info/class) : rappel sur les classes.
- [Récursion et pile (javascript.info)](https://fr.javascript.info/recursion) : contient une section sur les listes chaînées.
- [Visualgo : liste, pile, file](https://visualgo.net/fr/list) : manipule une liste chaînée visuellement.

## Indices
1. `this.tete` vaut `null` tant que la liste est vide.
2. Pour la plupart des méthodes : une variable `courant` qui part de la tête et avance avec `courant = courant.suivant`.
3. Pour `ajouterFin` et `supprimer`, arrête-toi sur le nœud AVANT celui qui t'intéresse.
