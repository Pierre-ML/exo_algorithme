# Exo 06 · Rendu de monnaie

> Niveau 7 · Techniques avancées : quand le choix « le plus gros d'abord » est faux, la programmation dynamique essaie toutes les possibilités sans les refaire.

## Ce que tu vas apprendre
- Pourquoi un algorithme **glouton** n'est pas toujours correct.
- Construire un tableau `dp[m]` = « meilleure réponse pour le montant m ».
- Gérer les cas impossibles avec `Infinity`.

## Le cours

### Le glouton se trompe
Avec les pièces `[1, 3, 4]` et le montant 6, le glouton prend 4, puis 1, puis 1 : 3 pièces. Or 3 + 3 fait **2 pièces**. Il faut examiner tous les choix.

### L'approche naïve
Essayer chaque pièce récursivement : `f(m) = 1 + min(f(m - p))`. Les mêmes montants sont recalculés une infinité de fois : exponentiel, impossible pour un montant de 10 000.

### La technique : tableau de programmation dynamique
`dp[m]` = nombre minimal de pièces pour faire `m`. On part de `dp[0] = 0`, puis pour chaque montant de 1 à `montant`, on essaie chaque pièce `p ≤ m` : `dp[m] = min(dp[m - p] + 1)`. On initialise le reste à `Infinity` ; si `dp[montant]` reste `Infinity`, c'est impossible. Temps : **O(montant × nbPièces)**.

### Exemple sur un autre problème
Nombre minimal de **pas** (de longueurs données) pour atteindre exactement une distance, par exemple pas de 2, 3 ou 7 :

```js
function pasMin(pas, distance) {
  const dp = new Array(distance + 1).fill(Infinity);
  dp[0] = 0;
  for (let d = 1; d <= distance; d++) {
    for (const p of pas) {
      if (p <= d) dp[d] = Math.min(dp[d], dp[d - p] + 1);
    }
  }
  return dp[distance] === Infinity ? -1 : dp[distance];
}
pasMin([2, 3, 7], 8); // 3  (3 + 3 + 2)
```

### Trace pour `pasMin([2, 3, 7], 8)`

| d | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| dp[d] | 0 | ∞ | 1 | 1 | 2 | 2 | 2 | 1 | 3 |

(`dp[8] = min(dp[6], dp[5], dp[1]) + 1 = 2 + 1`.)

## Pièges à éviter
- Utiliser un glouton : le test `[1, 3, 4]`, montant 6, t'attend.
- Oublier `dp[0] = 0` ou renvoyer `Infinity` au lieu de -1.
- Oublier qu'`Infinity + 1` vaut encore `Infinity` : c'est pratique, la case reste « impossible » tant qu'aucune pièce ne convient.

## Ressources
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : `fill` pour initialiser le tableau.
- [Récursion et pile](https://fr.javascript.info/recursion) : comprendre pourquoi la récursion répète des calculs.

## Indices
1. Imagine un tableau où chaque case contient la réponse pour un montant plus petit.
2. La case 0 vaut 0, les autres valent `Infinity` au départ.
3. Pour la case `m`, regarde chaque pièce `p ≤ m` : candidat = case `m - p` plus 1 ; garde le minimum. À la fin, `Infinity` signifie impossible (-1).
