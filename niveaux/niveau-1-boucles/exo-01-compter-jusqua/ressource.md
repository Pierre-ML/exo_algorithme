# Exo 01 · Compter jusqu'à n

> Niveau 1 · Les boucles : répéter une action plusieurs fois sans copier-coller le code.

## Ce que tu vas apprendre
- Écrire une boucle `for` et comprendre ses trois parties.
- Construire un tableau petit à petit avec `push`.
- Gérer un cas où la boucle ne tourne jamais.

## Le cours

### Pourquoi une boucle ?
Pour afficher 1, 2, 3, 4, 5, tu pourrais écrire cinq lignes. Pour 1000 nombres, ce serait absurde. Une **boucle** répète un bloc de code tant qu'une condition est vraie.

### La boucle `for`
```js
for (let i = 0; i < 3; i++) {
  console.log("tour numéro", i);
}
```

Entre les parenthèses, il y a trois parties séparées par `;` :

1. **initialisation** `let i = 0` : exécutée une seule fois, au début ;
2. **condition** `i < 3` : testée avant chaque tour ; si elle est fausse, la boucle s'arrête ;
3. **mise à jour** `i++` : exécutée après chaque tour (`i++` veut dire `i = i + 1`).

### Tracer une boucle à la main
Face à une boucle, fais un tableau avec l'état des variables à chaque tour. Pour la boucle ci-dessus :

| tour | i au début | condition `i < 3` | action |
|------|-----------|-------------------|--------|
| 1 | 0 | vraie | affiche 0 |
| 2 | 1 | vraie | affiche 1 |
| 3 | 2 | vraie | affiche 2 |
| fin | 3 | fausse | la boucle s'arrête |

### Remplir un tableau avec `push`
`push` ajoute un élément à la fin d'un tableau.

```js
const carres = [];
for (let i = 1; i <= 4; i++) {
  carres.push(i * i);
}
console.log(carres); // [1, 4, 9, 16]
```

On crée d'abord le tableau vide, on le remplit dans la boucle, puis on le renvoie après la boucle.

### Quand la boucle ne tourne pas
Si la condition est fausse dès le départ, le corps ne s'exécute jamais. Avec `i = 1` et `i <= 0`, rien ne se passe : le tableau reste vide, ce qui est justement un résultat valide.

## Pièges à éviter
- Mettre `return` **dans** la boucle : la fonction s'arrête au premier tour. Le `return` du tableau se place après l'accolade fermante.
- Se tromper entre `<` et `<=` : le dernier nombre est-il inclus ?
- Écrire `const i` dans un `for` : `i` change à chaque tour, utilise `let`.
- Oublier de créer le tableau **avant** la boucle (il serait recréé à chaque tour).

## Ressources
- [La boucle for (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for) : la syntaxe complète de `for`.
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : explications pas à pas avec exemples.
- [Array.prototype.push (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push) : ajouter un élément à un tableau.

## Indices
1. Crée un tableau vide, remplis-le dans une boucle, renvoie-le à la fin.
2. Le compteur de la boucle doit prendre les valeurs 1, 2, … jusqu'à n.
3. Commence `i` à 1, continue tant que `i <= n`, et fais `push(i)` à chaque tour. Si n vaut 0, la boucle ne tourne pas et le tableau reste vide.
