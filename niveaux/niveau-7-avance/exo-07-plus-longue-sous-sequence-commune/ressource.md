# Exo 07 · Plus longue sous-séquence commune

> Niveau 7 · Techniques avancées : un tableau 2D de programmation dynamique où chaque case compare deux préfixes.

## Ce que tu vas apprendre
- Définir un sous-problème à **deux paramètres** (`i`, `j`).
- Remplir un **tableau 2D** ligne par ligne.
- Ne pas confondre sous-séquence (trous permis) et sous-chaîne (contiguë).

## Le cours

### L'approche naïve
Récursion : si les derniers caractères sont égaux, on les garde ; sinon on essaie d'enlever le dernier de `a`, ou le dernier de `b`. Sans mémoire, ça explose : environ 2^(n+m) appels pour des chaînes sans caractères en commun.

### La technique : tableau 2D
`t[i][j]` = longueur de la PLSC des `i` premiers caractères de `a` et des `j` premiers de `b`. Une ligne et une colonne de 0 servent de base (préfixe vide). Pour `i, j ≥ 1` :

- si `a[i-1] === b[j-1]` : `t[i][j] = t[i-1][j-1] + 1` ;
- sinon : `t[i][j] = max(t[i-1][j], t[i][j-1])`.

Réponse : `t[a.length][b.length]`. Temps et mémoire **O(n × m)**.

### Exemple sur un autre problème
Longueur de la plus longue **sous-chaîne** commune (contiguë). La règle change : sinon, la case retombe à 0.

```js
function plusLongueSousChaineCommune(a, b) {
  const t = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  let best = 0;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        t[i][j] = t[i - 1][j - 1] + 1;
        best = Math.max(best, t[i][j]);
      } // sinon la case reste à 0
    }
  }
  return best;
}
plusLongueSousChaineCommune("abcd", "xbcz"); // 2  ("bc")
```

### Trace du tableau PLSC pour `a = "abc"`, `b = "ac"`

| | "" | a | c |
|---|---|---|---|
| **""** | 0 | 0 | 0 |
| **a** | 0 | 1 | 1 |
| **b** | 0 | 1 | 1 |
| **c** | 0 | 1 | 2 |

Case (c, c) : les caractères sont égaux, donc `t[2][1] + 1 = 2`. La réponse est la case en bas à droite.

## Pièges à éviter
- Décaler les indices : la case `t[i][j]` parle de `a[i - 1]` et `b[j - 1]`.
- Créer les lignes avec `new Array(n).fill(new Array(m))` : toutes les lignes seraient la **même** ligne. Utilise `Array.from`.
- Oublier de remplir de 0 la ligne et la colonne de base.

## Ressources
- [Array.from (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/from) : construire un tableau 2D sans lignes partagées.
- [Math.max (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/max) : choisir la meilleure des deux options.

## Indices
1. Fais un tableau de `a.length + 1` lignes et `b.length + 1` colonnes, rempli de 0.
2. Parcours les cases de 1 à la fin ; compare `a[i - 1]` et `b[j - 1]`.
3. Égaux : prends la diagonale + 1. Différents : le maximum entre la case du dessus et celle de gauche.
