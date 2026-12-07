# Exo 08 · Tri rapide

> Niveau 4 · Recherche et tri : on choisit un pivot, on range les petits à gauche et les grands à droite, puis on recommence.

## Ce que tu vas apprendre
- Le principe de la **partition** autour d'un pivot.
- Appliquer « diviser pour régner » sans phase de fusion.
- Comprendre pourquoi le choix du pivot influence la performance.

## Le cours

### L'idée
1. **Cas de base** : un tableau de 0 ou 1 élément est déjà trié.
2. **Pivot** : on choisit un élément (par exemple celui du milieu).
3. **Partition** : on répartit les autres éléments en trois groupes : plus petits que le pivot, égaux au pivot, plus grands.
4. **Récursion** : on trie le groupe des petits et celui des grands avec la même fonction.
5. **Assemblage** : petits triés, puis égaux, puis grands triés. Rien à fusionner : le pivot est déjà à sa place définitive.

### La partition avec filter
Avec `filter`, la partition tient en quelques lignes :

```js
const notes = [12, 7, 15, 9, 12];
const seuil = 12;
const dessous = notes.filter((n) => n < seuil);   // [7, 9]
const pareils = notes.filter((n) => n === seuil); // [12, 12]
const dessus = notes.filter((n) => n > seuil);    // [15]
```

Garder le groupe des égaux évite les boucles infinies sur les doublons.

### Trace sur [5, 3, 8, 1, 9, 2] (pivot = élément du milieu)
| Appel | Pivot | Petits | Égaux | Grands |
|---|---|---|---|---|
| [5, 3, 8, 1, 9, 2] | 8 | [5, 3, 1, 2] | [8] | [9] |
| [5, 3, 1, 2] | 1 | [] | [1] | [5, 3, 2] |
| [5, 3, 2] | 3 | [2] | [3] | [5] |

On remonte ensuite : [2, 3, 5], puis [1, 2, 3, 5], puis [1, 2, 3, 5, 8, 9].

### Coût
Si le pivot coupe à peu près en deux, on retrouve la profondeur log n, avec n éléments répartis à chaque niveau : **O(n log n)**. Si le pivot est systématiquement le plus petit ou le plus grand (par exemple le premier élément d'un tableau déjà trié), chaque niveau n'enlève qu'un élément : **O(n²)**. Le pivot du milieu évite ce piège sur les tableaux déjà triés.

VisuAlgo propose l'animation « Quick Sort ».

## Pièges à éviter
- Oublier le cas de base : récursion infinie.
- Ne pas gérer les doublons : un élément égal au pivot placé dans les deux groupes fait boucler.
- Choisir un pivot sans le retirer de la suite du travail : le problème ne rétrécit plus.
- Modifier le tableau d'origine.

## Ressources
- [Récursivité et pile](https://fr.javascript.info/recursion) : rappel sur la récursivité.
- [Array.prototype.filter()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) : répartir les éléments autour du pivot.
- [VisuAlgo : tri](https://visualgo.net/fr/sorting) : animation du « Quick Sort ».

## Indices
1. Si le tableau a 0 ou 1 élément, renvoie-le (copie).
2. Prends `pivot = tab[Math.floor(tab.length / 2)]` puis construis trois tableaux : `< pivot`, `=== pivot`, `> pivot`.
3. Renvoie la concaténation : `[...triRapide(petits), ...egaux, ...triRapide(grands)]`.
