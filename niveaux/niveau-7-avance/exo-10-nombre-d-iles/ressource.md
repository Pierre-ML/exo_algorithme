# Exo 10 · Nombre d'îles

> Niveau 7 · Techniques avancées : une grille est un graphe déguisé, chaque case est reliée à ses quatre voisines.

## Ce que tu vas apprendre
- Parcourir une **grille** avec les 4 directions.
- Lancer un parcours (DFS ou BFS) depuis chaque case non visitée pour compter les **composantes connexes**.
- Marquer les cases visitées (en modifiant la grille ou avec un `Set`).

## Le cours

### Une grille est un graphe
Les voisines de la case `(l, c)` sont `(l-1, c)`, `(l+1, c)`, `(l, c-1)`, `(l, c+1)`. Il faut vérifier qu'elles sont dans la grille. Une astuce : `grille[l]?.[c]` donne `undefined` hors limites, sans erreur.

### La technique
1. On parcourt toutes les cases ;
2. dès qu'on tombe sur une terre non visitée, on compte **une île de plus** ;
3. on lance un parcours qui marque toute l'île comme visitée ;
4. on continue.

Chaque case n'est traitée qu'une fois : **O(lignes × colonnes)**. Pour marquer, tu peux remplacer `"1"` par `"0"` dans la grille : les tests t'en donnent une copie, c'est autorisé.

Attention aux très grandes grilles : une récursion de plusieurs dizaines de milliers d'appels peut déborder la pile. Une pile ou une file explicite est plus sûre.

### Exemple sur un autre problème
Taille de la plus grande zone de `"#"` connectée dans une grille (même mécanique, mais on compte les cases) :

```js
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

function plusGrandeZone(grille) {
  let best = 0;
  for (let l = 0; l < grille.length; l++) {
    for (let c = 0; c < grille[l].length; c++) {
      if (grille[l][c] !== "#") continue;
      let taille = 0;
      const pile = [[l, c]];
      grille[l][c] = ".";
      while (pile.length > 0) {
        const [x, y] = pile.pop();
        taille++;
        for (const [dx, dy] of DIRS) {
          if (grille[x + dx]?.[y + dy] === "#") {
            grille[x + dx][y + dy] = ".";
            pile.push([x + dx, y + dy]);
          }
        }
      }
      best = Math.max(best, taille);
    }
  }
  return best;
}
```

### Trace sur la grille `["110", "010", "001"]`

| case balayée | contenu | action | îles |
|--------------|---------|--------|------|
| (0,0) | 1 | nouvelle île, on efface (0,0), (0,1), (1,1) | 1 |
| (0,1), (0,2), (1,0), (1,1), (1,2), (2,0), (2,1) | 0 (ou effacé) | rien | 1 |
| (2,2) | 1 | nouvelle île | 2 |

## Pièges à éviter
- Oublier de marquer la case avant de l'empiler : elle serait empilée plusieurs fois.
- Compter les diagonales comme des liens.
- Grille vide (`[]`) : pas de ligne 0, ne lis pas `grille[0].length` sans vérifier.
- Les cases sont des **chaînes** `"1"`, pas des nombres.

## Ressources
- [Optional chaining](https://fr.javascript.info/optional-chaining) : lire `grille[l]?.[c]` sans erreur hors limites.
- [Destructuration](https://fr.javascript.info/destructuring-assignment) : `const [x, y] = pile.pop()`.
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : `push` et `pop`.

## Indices
1. Deux boucles imbriquées parcourent toutes les cases ; chaque terre trouvée est le point de départ d'une nouvelle île.
2. Écris un parcours qui, à partir d'une case, transforme en `"0"` toutes les cases de terre qui lui sont reliées.
3. Utilise une pile de coordonnées : dépile une case, regarde ses 4 voisines, efface-les et empile celles qui étaient de la terre.
