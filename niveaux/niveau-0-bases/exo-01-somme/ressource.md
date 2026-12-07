# Exo 01 · Somme de deux nombres

> Niveau 0 · Les bases : découvrir ce qu'est une fonction, ses paramètres et son `return`, et comment travailler sur ce parcours.

## Ce que tu vas apprendre
- Comment travailler sur un exo (énoncé, code, tests, `console.log`)
- Ce qu'est une variable et la différence entre `let` et `const`
- Ce qu'est une fonction, un paramètre et la valeur renvoyée par `return`

## Le cours

### Comment travailler sur ce parcours
1. **Lis l'énoncé** en haut de `exo.js` : objectif, exemples, contraintes.
2. **Lis le cours** (cette page) pour connaître les notions utiles.
3. **Écris ton code** dans `exo.js`, à la place du commentaire `// Ton code ici`.
4. **Sauvegarde** le fichier, puis **lance les tests** sur le site : chaque test dit s'il passe ou échoue, et pourquoi.
5. Si ça échoue, pas de panique : c'est normal ! Utilise `console.log` pour voir ce qui se passe :

```js
function double(x) {
  console.log("x vaut", x); // s'affiche dans la console
  return x * 2;
}
```

### Une variable, c'est une boîte avec une étiquette
Une variable range une valeur sous un nom. On la crée avec `let` ou `const` :

```js
const prenom = "Léa"; // const : la valeur ne changera plus
let score = 10;       // let : la valeur pourra changer
score = score + 5;    // maintenant score vaut 15
```

Règle simple : utilise `const` par défaut, et `let` seulement si tu dois modifier la variable.

### Une fonction, c'est une petite machine
Une fonction reçoit des valeurs (les **paramètres**), fait un calcul, et **renvoie** un résultat avec `return` :

```js
function produit(x, y) {   // x et y sont les paramètres
  return x * y;            // return renvoie le résultat à celui qui appelle
}

const resultat = produit(4, 5); // 4 et 5 sont les arguments
console.log(resultat);          // 20
```

Les opérateurs de base sont `+`, `-`, `*` (multiplication) et `/` (division).

### `return` ou `console.log` ?
`console.log` **affiche** quelque chose pour toi. `return` **renvoie** une valeur au code qui a appelé la fonction : ce sont les tests qui la lisent. Une fonction sans `return` renvoie `undefined` (rien).

## Pièges à éviter
- Oublier le `return` : la fonction « calcule » mais ne renvoie rien (`undefined`).
- Écrire `console.log(...)` à la place de `return`.
- Changer le nom de la fonction ou des paramètres : les tests appellent `somme`.
- Mettre du code après un `return` : il n'est jamais exécuté.

## Ressources
- [Variables](https://fr.javascript.info/variables) : `let`, `const` et les noms de variables.
- [Fonctions](https://fr.javascript.info/function-basics) : paramètres, valeur de retour.
- [return](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/return) : la référence MDN.

## Indices
1. Les deux nombres sont déjà dans `a` et `b`, tu n'as rien à créer.
2. Il suffit d'additionner `a` et `b` avec l'opérateur `+`.
3. Écris une seule ligne : `return` suivi de l'addition des deux paramètres.
