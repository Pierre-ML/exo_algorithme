# Exo 08 · Parcours en largeur

> Niveau 6 · Structures de données : visiter un arbre étage par étage grâce à une file.

## Ce que tu vas apprendre
- La différence entre parcours en profondeur et en largeur.
- Utiliser une file pour traiter les nœuds dans l'ordre d'arrivée.
- Écrire une boucle « tant que la file n'est pas vide ».

## Le cours

### Deux façons de parcourir
```
        1
       / \
      2   3
     / \
    4   5
```
- **En profondeur** (récursif) : on plonge d'abord à fond d'une branche : 1, 2, 4, 5, 3.
- **En largeur** : on lit niveau par niveau : 1, 2, 3, 4, 5.

### L'algorithme
1. Mets la racine dans une file.
2. Tant que la file n'est pas vide : défile un nœud, note sa valeur, enfile ses enfants non nuls (gauche d'abord).

```
file : [1]          → sortie 1, on enfile 2 et 3
file : [2, 3]       → sortie 2, on enfile 4 et 5
file : [3, 4, 5]    → sortie 3 (pas d'enfant)
file : [4, 5] ...
```

Les enfants d'un étage passent toujours après les nœuds de l'étage courant : c'est l'effet FIFO.

### Une file avec un tableau
```js
const attente = ["a", "b"];
attente.push("c");               // enfiler
const suivant = attente.shift(); // défiler : "a"
```

La même idée sert dans les graphes (plus court chemin) : retiens ce schéma.

## Pièges à éviter
- Utiliser une pile (`pop`) au lieu d'une file : tu obtiens un parcours en profondeur.
- Enfiler des enfants `null` puis planter en lisant leur `valeur`.
- Oublier l'arbre vide : il faut renvoyer `[]`.
- Enfiler `droite` avant `gauche`.

## Ressources
- [Visualgo : arbre binaire de recherche](https://visualgo.net/fr/bst) : visualise les arbres.
- [Visualgo : liste, pile, file](https://visualgo.net/fr/list) : le fonctionnement d'une file.
- [Array.prototype.shift (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/shift) : retirer le premier élément.

## Indices
1. Il te faut une file qui contient des nœuds (pas des valeurs).
2. Boucle tant que la file n'est pas vide.
3. À chaque tour : défile un nœud, ajoute sa valeur au résultat, enfile `gauche` puis `droite` s'ils existent.
