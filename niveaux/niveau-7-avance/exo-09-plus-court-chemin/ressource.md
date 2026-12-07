# Exo 09 · Plus court chemin (BFS)

> Niveau 7 · Techniques avancées : le parcours en largeur explore le graphe cercle par cercle, donc le premier arrivé est le plus proche.

## Ce que tu vas apprendre
- Le parcours en largeur (**BFS**) avec une **file**.
- Pourquoi le BFS donne le plus court chemin dans un graphe non pondéré.
- Compter les distances en les stockant avec chaque nœud.

## Le cours

### L'approche naïve
Explorer tous les chemins possibles et garder le plus court. Dans un graphe où les chemins se multiplient (ici 2^40 chemins), c'est impossible.

### La technique : BFS
On utilise une **file** (premier entré, premier sorti). On part du départ à distance 0. À chaque nœud sorti de la file, ses voisins non encore vus sont à distance `d + 1` : on les note et on les met en file. Les nœuds sont donc traités par distance croissante : la première fois qu'on atteint une cible, c'est par un plus court chemin.

On marque un nœud comme vu **quand on l'ajoute** à la file, pour ne jamais l'y mettre deux fois. Complexité : **O(sommets + arêtes)**.

Astuce performance : `file.shift()` est lent sur de grands tableaux ; avance plutôt un indice de lecture dans le tableau.

### Exemple sur un autre problème
Trouver tous les nœuds à distance exactement 2 du départ :

```js
function aDistanceDeux(graphe, depart) {
  const dist = new Map([[depart, 0]]);
  const file = [depart];
  for (let tete = 0; tete < file.length; tete++) {
    const n = file[tete];
    for (const v of graphe[n] ?? []) {
      if (dist.has(v)) continue;
      dist.set(v, dist.get(n) + 1);
      file.push(v);
    }
  }
  return file.filter((n) => dist.get(n) === 2);
}
aDistanceDeux({ A: ["B", "C"], B: ["D"], C: ["D", "E"], D: [], E: [] }, "A"); // ["D", "E"]
```

### Trace du BFS depuis `A` sur ce graphe

| nœud sorti | voisins nouveaux | file après | distances |
|------------|------------------|------------|-----------|
| A | B, C | B, C | A:0, B:1, C:1 |
| B | D | C, D | D:2 |
| C | E (D déjà vu) | D, E | E:2 |
| D | aucun | E | |

## Pièges à éviter
- Utiliser un DFS : le premier chemin trouvé n'est pas forcément le plus court.
- Marquer les nœuds vus trop tard : doublons dans la file, voire boucle infinie sur les cycles.
- Oublier les cas particuliers : `depart === arrivee` vaut 0 ; arrivée inaccessible (ou absente) vaut -1.

## Ressources
- [Map et Set](https://fr.javascript.info/map-set) : stocker les distances dans une `Map`.
- [Map (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : `get`, `set`, `has`.
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : `push`, `shift`.

## Indices
1. Il te faut une file de nœuds à traiter et une mémoire des nœuds déjà vus avec leur distance.
2. Sors un nœud de la file, regarde ses voisins : ceux jamais vus reçoivent la distance du nœud + 1.
3. Dès qu'un voisin est l'arrivée, renvoie sa distance. Si la file se vide sans l'avoir trouvée, renvoie -1.
