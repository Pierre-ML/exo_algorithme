# Exo 10 · Tas min

> Niveau 6 · Structures de données : toujours avoir le plus petit élément sous la main, sans tout trier.

## Ce que tu vas apprendre
- Ce qu'est un tas (arbre presque complet avec une règle d'ordre).
- Ranger un arbre dans un simple tableau grâce aux indices.
- Les deux opérations clés : remonter et descendre.

## Le cours

### Le tas min
Un tas min est un arbre binaire où chaque parent est **inférieur ou égal** à ses enfants. Le plus petit élément est donc toujours à la racine. Attention : ce n'est pas un arbre de recherche, les deux enfants ne sont pas ordonnés entre eux.

```
        1
      /   \
     3     2          tableau :  [1, 3, 2, 7, 4]
    / \                indices :   0  1  2  3  4
   7   4
```

### Représentation en tableau
L'arbre est rempli niveau par niveau, de gauche à droite. Pour l'indice `i` :

| Quoi | Indice |
|---|---|
| parent | `Math.floor((i - 1) / 2)` |
| enfant gauche | `2 * i + 1` |
| enfant droit | `2 * i + 2` |

### Insérer : remonter
1. Ajoute la valeur à la fin du tableau.
2. Tant qu'elle est plus petite que son parent, échange-les.

```js
// échanger deux cases d'un tableau
const t = [5, 9];
[t[0], t[1]] = [t[1], t[0]]; // [9, 5]
```

### Extraire le minimum : descendre
1. Le minimum est en `donnees[0]`. Garde-le pour le renvoyer.
2. Retire la dernière valeur du tableau et mets-la à la racine.
3. Tant qu'elle est plus grande que l'un de ses enfants, échange-la avec le **plus petit** des deux.

Les deux opérations coûtent O(log n), contre O(n) pour chercher le minimum dans un tableau non trié.

À ne pas oublier : si le tas n'a qu'un seul élément, il n'y a rien à redescendre.

## Pièges à éviter
- Échanger avec le mauvais enfant (il faut le plus petit des deux).
- Dépasser la fin du tableau en lisant les enfants (`2i + 1 < taille`).
- Remettre la dernière valeur à la racine alors que le tableau est devenu vide.
- Trier tout le tableau à chaque insertion : ça marche, mais ce n'est plus un tas.

## Ressources
- [Visualgo : tas binaire](https://visualgo.net/fr/heap) : anime l'insertion et l'extraction.
- [Array.prototype.pop (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) : retirer le dernier élément.
- [Classes (javascript.info)](https://fr.javascript.info/class) : rappel sur les classes.

## Indices
1. Écris d'abord `inserer` avec la remontée, et teste avec `voirMin`.
2. Pour `extraireMin`, traite à part les cas « tas vide » et « un seul élément ».
3. Dans la descente, à chaque étape calcule les deux enfants, choisis le plus petit des trois (nœud, gauche, droit) et échange si ce n'est pas le nœud.
