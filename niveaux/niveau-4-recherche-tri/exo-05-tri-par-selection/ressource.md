# Exo 05 · Tri par sélection

> Niveau 4 · Recherche et tri : on choisit le plus petit élément, on le met en premier, puis on recommence avec le reste.

## Ce que tu vas apprendre
- Chercher un minimum dans une portion de tableau.
- Construire un résultat trié case par case, de gauche à droite.
- Voir pourquoi deux boucles imbriquées donnent O(n²).

## Le cours

### Le principe
On divise mentalement le tableau en deux : à gauche la partie **triée** (au début, vide), à droite la partie **pas encore triée**. À chaque étape :

1. on cherche le plus petit élément de la partie non triée ;
2. on l'échange avec le premier élément de cette partie ;
3. la frontière avance d'une case.

### Trace sur [5, 3, 8, 1]
| Étape | Plus petit trouvé | Échange | Tableau après l'étape |
|---|---|---|---|
| départ | | | [5, 3, 8, 1] |
| 1 | 1 (case 3) | avec la case 0 | [**1**, 3, 8, 5] |
| 2 | 3 (case 1) | déjà en place | [**1, 3**, 8, 5] |
| 3 | 5 (case 3) | avec la case 2 | [**1, 3, 5**, 8] |

Quand il ne reste qu'un élément, il est forcément à sa place.

### Trouver l'indice du minimum
Un petit exemple de recherche d'indice du maximum sur tout un tableau :

```js
function indiceDuMax(tab) {
  let meilleur = 0;
  for (let i = 1; i < tab.length; i++) {
    if (tab[i] > tab[meilleur]) meilleur = i; // on retient l'indice, pas la valeur
  }
  return meilleur;
}
```

Pour le tri, la même idée s'applique mais en partant de la frontière et en cherchant le plus **petit**.

### Coût
Pour chaque case (n fois), on parcourt le reste (jusqu'à n cases) : **O(n²)**, même si le tableau est déjà trié. En revanche, le tri par sélection fait très peu d'échanges (au plus n - 1).

## Pièges à éviter
- Retenir la **valeur** du minimum sans son indice : tu ne sauras pas quoi échanger.
- Chercher le minimum dans tout le tableau au lieu de la partie non triée.
- Modifier le tableau d'origine : travaille sur `[...tab]`.

## Ressources
- [VisuAlgo : tri](https://visualgo.net/fr/sorting) : animation du « Selection Sort ».
- [Affectation par décomposition](https://fr.javascript.info/destructuring-assignment) : échanger deux cases en une ligne.
- [Boucles : while et for](https://fr.javascript.info/while-for) : boucles imbriquées.

## Indices
1. Copie le tableau, puis boucle sur la frontière `i` de 0 à `length - 2`.
2. Pour chaque `i`, une boucle interne de `i + 1` à la fin repère l'indice du plus petit.
3. Échange la case `i` avec la case de ce plus petit (si ce n'est pas la même), puis renvoie la copie.
