# Exo 05 · Inverser un tableau

> Niveau 2 · Tableaux et chaînes : Construire un nouveau tableau sans modifier celui qu'on reçoit.

## Ce que tu vas apprendre
- Créer un tableau vide et le remplir avec `push`
- Parcourir un tableau à l'envers
- Ne pas modifier les arguments reçus

## Le cours
### Construire un nouveau tableau

On crée un tableau vide avec `[]`, puis on ajoute des éléments à la fin avec `push`.

```js
const carres = [];
for (let i = 1; i <= 3; i++) {
  carres.push(i * i);
}
// carres vaut [1, 4, 9]
```

### Parcourir à l'envers

Une boucle `for` peut très bien décrémenter son indice : on part de la dernière case (`length - 1`) et on descend jusqu'à 0.

```js
const lettres = ["a", "b", "c"];
for (let i = lettres.length - 1; i >= 0; i--) {
  console.log(lettres[i]);     // c, puis b, puis a
}
```

### Ne pas modifier l'entrée

Un tableau passé à une fonction n'est **pas copié** : la fonction reçoit une référence vers le même tableau. Si tu le modifies, l'appelant voit le changement.

```js
function viderTableau(t) {
  t.length = 0;        // modifie le tableau de l'appelant !
}
const a = [1, 2];
viderTableau(a);
// a vaut maintenant []
```

Règle d'or de ce niveau : **renvoie un nouveau tableau** plutôt que de modifier celui reçu. `reverse()` modifie le tableau sur place, c'est une des raisons pour lesquelles il est interdit ici.

## Pièges à éviter
- Renvoyer `tab` lui-même après l'avoir modifié
- Commencer à `tab.length` au lieu de `tab.length - 1`
- Oublier `i >= 0` : la case d'indice 0 serait ignorée

## Ressources
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux
- [Array.prototype.push (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push) : ajouter un élément à la fin d'un tableau
- [for (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for) : la boucle for classique avec un indice

## Indices
1. Crée un tableau vide qui servira de résultat.
2. Parcours tab de la dernière case à la première.
3. À chaque tour, ajoute l'élément courant au résultat avec push.
