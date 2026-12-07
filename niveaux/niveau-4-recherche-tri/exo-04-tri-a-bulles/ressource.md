# Exo 04 · Tri à bulles

> Niveau 4 · Recherche et tri : le tri le plus intuitif, où les grandes valeurs « remontent » à la fin comme des bulles.

## Ce que tu vas apprendre
- Échanger deux éléments d'un tableau.
- Imbriquer deux boucles et comprendre pourquoi ça coûte O(n²).
- Travailler sur une copie pour ne pas modifier l'entrée.

## Le cours

### Le principe
On parcourt le tableau en comparant chaque élément à son voisin de droite. Si les deux sont dans le mauvais ordre, on les échange. Après un passage complet, le **plus grand** élément est forcément arrivé tout à droite, à sa place définitive. On refait un passage (un peu plus court), et ainsi de suite jusqu'à ce que tout soit trié.

### Trace sur [5, 3, 8, 1]
| Passe | Échanges effectués | Tableau après la passe |
|---|---|---|
| départ | | [5, 3, 8, 1] |
| 1 | 5↔3, 8↔1 | [3, 5, 1, **8**] |
| 2 | 5↔1 | [3, 1, **5, 8**] |
| 3 | 3↔1 | [**1, 3, 5, 8**] |

En gras : la partie déjà à sa place. Chaque passe n'a plus besoin de regarder cette partie.

### Échanger deux cases
Pour échanger deux éléments, la façon la plus lisible en JavaScript moderne est l'affectation par décomposition :

```js
const lettres = ["a", "b", "c"];
[lettres[0], lettres[2]] = [lettres[2], lettres[0]];
console.log(lettres); // ["c", "b", "a"]
```

### Ne pas toucher à l'entrée
Les tableaux sont passés par référence : si tu les modifies, l'appelant le voit. Commence donc par une copie :

```js
const copie = [...original];
```

### Coût
Environ n passes, chacune faisant jusqu'à n comparaisons : **O(n²)**. Sur 1 000 000 d'éléments, c'est de l'ordre de 10¹² opérations : beaucoup trop lent. Les tris O(n log n) des exos suivants règlent ce problème.

Tu peux regarder l'animation sur VisuAlgo (onglet « Bubble Sort ») pour voir les bulles remonter.

## Pièges à éviter
- Trier le tableau reçu au lieu d'une copie.
- Échanger sans variable temporaire ni décomposition : une valeur est écrasée.
- Dépasser la fin du tableau avec `tab[j + 1]` : arrête la boucle interne une case plus tôt.
- Oublier que chaque passe peut raccourcir la zone à examiner (optionnel, mais plus efficace).

## Ressources
- [VisuAlgo : tri](https://visualgo.net/fr/sorting) : animation pas à pas du tri à bulles.
- [Tableaux](https://fr.javascript.info/array) : copie et manipulation de tableaux.
- [Affectation par décomposition](https://fr.javascript.info/destructuring-assignment) : l'écriture `[a, b] = [b, a]`.

## Indices
1. Fais une copie du tableau, et ne manipule que la copie.
2. Une boucle externe pour les passes, une boucle interne qui compare `copie[j]` et `copie[j + 1]`.
3. Si `copie[j] > copie[j + 1]`, échange-les. À la fin, renvoie la copie.
