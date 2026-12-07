# Exo 06 · Arbre binaire de recherche

> Niveau 6 · Structures de données : un arbre où chaque comparaison élimine la moitié des possibilités.

## Ce que tu vas apprendre
- Représenter un arbre binaire avec des nœuds `{ valeur, gauche, droite }`.
- La règle d'un arbre binaire de recherche (ABR).
- Le parcours infixe, qui donne les valeurs triées.

## Le cours

### Arbre binaire
Chaque nœud a au plus deux enfants : `gauche` et `droite` (`null` si absent). Un nœud sans enfant est une **feuille**.

```js
const feuille = { valeur: 4, gauche: null, droite: null };
console.log(feuille.gauche); // null
```

### La règle de l'ABR
Pour chaque nœud : tout ce qui est dans son sous-arbre gauche est **plus petit**, tout ce qui est à droite est **plus grand**.

```
        5
       / \
      3   8
     / \   \
    1   4   9
```

### Chercher et insérer
On compare avec le nœud courant, puis on descend à gauche ou à droite. On s'arrête quand on trouve la valeur (ou le doublon à ignorer) ou qu'on tombe sur `null` (la bonne place pour insérer).

```js
// idée, sur un autre problème : descendre selon une comparaison
let n = racine;
while (n !== null && n.valeur !== cible) {
  n = cible < n.valeur ? n.gauche : n.droite;
}
```

### Parcours infixe
Pour un nœud : d'abord tout le sous-arbre gauche, puis le nœud, puis le sous-arbre droit. Sur l'arbre ci-dessus : `1, 3, 4, 5, 8, 9`. La récursivité s'y prête très bien.

### Minimum
Le plus petit est tout en bas à gauche : on descend par `gauche` jusqu'au bout.

## Pièges à éviter
- Oublier de mettre à jour `this.racine` à la première insertion.
- Ne pas gérer le doublon (on ne l'insère pas).
- Oublier le cas arbre vide pour `minimum` et `contient`.
- Un parcours infixe écrit dans le mauvais ordre ne sera pas trié.

## Ressources
- [Visualgo : arbre binaire de recherche](https://visualgo.net/fr/bst) : insère et cherche pas à pas.
- [Récursion et pile (javascript.info)](https://fr.javascript.info/recursion) : rappel sur la récursivité.
- [Classes (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes) : rappel sur `class`.

## Indices
1. Le constructeur met `this.racine` à `null`.
2. `inserer` et `contient` : une boucle qui descend à gauche ou à droite selon la comparaison.
3. Pour `versTableau`, écris une petite fonction récursive : gauche, puis la valeur, puis droite.
