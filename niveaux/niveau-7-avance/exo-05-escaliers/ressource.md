# Exo 05 · Escaliers

> Niveau 7 · Techniques avancées : la programmation dynamique évite de refaire dix mille fois le même calcul.

## Ce que tu vas apprendre
- Reconnaître des **sous-problèmes qui se répètent**.
- La **mémoïsation** (cache) et la version itérative « de bas en haut ».
- Mesurer la différence entre O(2ⁿ) et O(n).

## Le cours

### L'approche naïve
Pour monter n marches, la dernière étape est un pas de 1 (il reste `n - 1` marches) ou un pas de 2 (il reste `n - 2`). D'où la récurrence, qui s'écrit directement en récursif :

```js
const f = (n) => (n <= 1 ? 1 : f(n - 1) + f(n - 2));
```

Mais `f(30)` recalcule `f(28)` deux fois, `f(27)` trois fois, etc. : environ 2ⁿ appels. Pour n = 50, c'est des milliers de milliards d'appels.

### La technique : programmation dynamique
Idée : **chaque sous-problème n'est calculé qu'une fois**. Deux façons :

1. **Mémoïsation** : un cache (`Map` ou tableau) consulté avant de calculer ;
2. **Tableau de bas en haut** : on remplit `t[0]`, `t[1]`, `t[2]`… dans l'ordre, chaque case ne dépend que des précédentes.

### Exemple sur un autre problème
Nombre de façons de payer n euros avec des pièces de 1 € et de 3 € **dans l'ordre** :

```js
function paiements(n) {
  const t = new Array(n + 1).fill(0);
  t[0] = 1;
  for (let i = 1; i <= n; i++) {
    t[i] = t[i - 1];          // dernière pièce de 1
    if (i >= 3) t[i] += t[i - 3]; // dernière pièce de 3
  }
  return t[n];
}
paiements(6); // 6
```

### Trace pour `paiements`

| i | t[i - 1] | t[i - 3] | t[i] |
|---|----------|----------|------|
| 0 | | | 1 |
| 1 | 1 | | 1 |
| 2 | 1 | | 1 |
| 3 | 1 | 1 | 2 |
| 4 | 2 | 1 | 3 |
| 5 | 3 | 1 | 4 |
| 6 | 4 | 2 | 6 |

Temps **O(n)**. Tu peux même garder seulement les deux dernières valeurs : mémoire O(1).

## Pièges à éviter
- Oublier les cas de base (`escaliers(0)` vaut 1, pas 0).
- Mémoïser mais ne jamais consulter le cache.
- Dépasser 2⁵³ : les résultats de ces tests restent exacts, mais pas pour n très grand.

## Ressources
- [Récursion et pile](https://fr.javascript.info/recursion) : rappel sur la récursion.
- [Map (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : pour un cache de mémoïsation.

## Indices
1. Pose la récurrence : le nombre de façons pour n marches dépend de celui pour n − 1 et n − 2.
2. Les cas de base sont n = 0 et n = 1, tous deux égaux à 1.
3. Remplis les valeurs de 2 jusqu'à n dans l'ordre, ou utilise un cache dans la version récursive.
