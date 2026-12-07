# Exo 03 · Fibonacci (et mémoïsation)

> Niveau 5 · Récursivité : une récursion qui se rappelle deux fois peut exploser en temps de calcul ; la mémoïsation corrige ça.

## Ce que tu vas apprendre
- Écrire une récursion à **deux appels** (suite de Fibonacci).
- Comprendre pourquoi la version naïve devient **exponentiellement lente**.
- Utiliser la **mémoïsation** : retenir les résultats déjà calculés.

## Le cours
La suite de Fibonacci : `fib(0) = 0`, `fib(1) = 1`, et ensuite `fib(n) = fib(n-1) + fib(n-2)`. Les premiers termes : 0, 1, 1, 2, 3, 5, 8, 13...

### Version naïve
Quand la définition d'un problème fait appel à **deux** sous-problèmes, on écrit naturellement deux appels récursifs. Exemple : compter les chemins dans une grille de `l` lignes et `c` colonnes, en n'allant que vers la droite ou vers le bas.

```js
function chemins(l, c) {
  if (l === 0 || c === 0) return 1;            // bord : un seul chemin
  return chemins(l - 1, c) + chemins(l, c - 1); // venir d'en haut + venir de la gauche
}
```

Elle est juste, mais regarde les appels pour `chemins(2, 2)` :

```text
chemins(2,2)
├─ chemins(1,2)
│  ├─ chemins(0,2)
│  └─ chemins(1,1) ...   <- calculé ici
└─ chemins(2,1)
   ├─ chemins(1,1) ...   <- et encore ici !
   └─ chemins(2,0)
```

Ta version naïve de Fibonacci aura exactement le même défaut.

Les mêmes sous-problèmes sont recalculés des milliers de fois. Chaque niveau double presque le nombre d'appels : le temps croît **exponentiellement**. Pour `n = 30` il faut environ 1,6 million d'appels, pour `n = 50` plus de 20 milliards, pour `n = 70` bien plus encore. C'est pour ça que les tests de cet exo échouent avec « Temps dépassé » si tu t'arrêtes à la version naïve.

### Mémoïsation
Idée : **la première fois** qu'on calcule un résultat, on le note dans un cache (une `Map`). Les fois suivantes, on le relit au lieu de le recalculer. Chaque valeur n'est alors calculée qu'une fois : environ `n` appels au lieu de milliards.

```js
function carreMemo(n, memo = new Map()) {
  if (memo.has(n)) return memo.get(n);   // déjà connu : on relit
  const resultat = n * n;                // (calcul coûteux imaginaire)
  memo.set(n, resultat);                 // on note pour la prochaine fois
  return resultat;
}
```

Le cache est passé en **paramètre avec valeur par défaut** : il est créé au premier appel, puis transmis tel quel aux appels récursifs, qui partagent donc le même.

## Pièges à éviter
- Créer un **nouveau** cache à chaque appel récursif (il faut le transmettre, pas le recréer).
- Oublier d'enregistrer le résultat dans le cache avant de le renvoyer.
- Tester `if (memo[n])` : un résultat valant `0` serait pris pour « absent ». Utilise `has`.

## Ressources
- [La récursion](https://fr.javascript.info/recursion) : récursion et structures qui se rappellent.
- [Map](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : `has`, `get`, `set` pour ton cache.
- [Paramètres par défaut](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Functions/Default_parameters) : donner une valeur initiale au cache.

## Indices
1. Commence par écrire la version naïve et teste-la sur de petites valeurs : elle est juste.
2. Essaie `fibonacci(40)` : tu sens le ralentissement ? Les mêmes valeurs sont recalculées sans cesse.
3. Ajoute un second paramètre `memo` (une `Map` par défaut). Avant de calculer, regarde si `n` est dans `memo` ; après avoir calculé, range le résultat dans `memo`, et passe `memo` aux deux appels récursifs.
