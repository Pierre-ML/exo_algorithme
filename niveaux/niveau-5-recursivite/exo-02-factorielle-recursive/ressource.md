# Exo 02 · Factorielle récursive

> Niveau 5 · Récursivité : comprendre la pile d'appels, ce qui se passe vraiment quand une fonction s'appelle elle-même.

## Ce que tu vas apprendre
- Visualiser la **pile d'appels** d'une fonction récursive.
- Combiner le résultat de l'appel récursif avec la valeur courante (ici, une multiplication).
- Comprendre le **débordement de pile** et comment l'éviter.

## Le cours
La factorielle de `n` se définit elle-même de façon récursive : `n! = n × (n-1)!`, avec un cas d'arrêt pour les petites valeurs. Cette définition se traduit presque mot pour mot en code.

Prenons un autre exemple pour voir la mécanique : la somme `1 + 2 + ... + n`.

```js
function sommeJusqua(n) {
  if (n === 0) return 0;           // cas de base
  return n + sommeJusqua(n - 1);   // cas récursif
}
```

### La pile d'appels
Quand une fonction en appelle une autre, JavaScript met l'appel en cours « en attente » sur une **pile** (le dernier arrivé est le premier traité). Pour `sommeJusqua(3)` :

```text
sommeJusqua(3)            attend : 3 + sommeJusqua(2)
  sommeJusqua(2)          attend : 2 + sommeJusqua(1)
    sommeJusqua(1)        attend : 1 + sommeJusqua(0)
      sommeJusqua(0)      renvoie 0        <- cas de base
    sommeJusqua(1)        renvoie 1 + 0 = 1
  sommeJusqua(2)          renvoie 2 + 1 = 3
sommeJusqua(3)            renvoie 3 + 3 = 6
```

La pile se **remplit** en descendant jusqu'au cas de base, puis se **vide** en remontant : chaque appel reçoit la réponse de celui du dessous et calcule la sienne.

### Débordement de pile
La pile a une taille limitée. Sans cas de base (ou avec un argument qui ne diminue pas), les appels s'empilent jusqu'à l'erreur :

```text
RangeError: Maximum call stack size exceeded
```

Même une récursion correcte peut déborder si elle est très profonde (plusieurs dizaines de milliers d'appels). Pour ce niveau, les profondeurs restent raisonnables.

## Pièges à éviter
- Oublier que `0! = 1` (et pas `0`) : une multiplication par 0 écraserait tout le résultat.
- Écrire `n * factorielle(n)` au lieu de `n - 1` : la pile déborde.
- Vouloir tout suivre dans ta tête : dessine plutôt la pile sur papier pour un petit `n`, puis fais confiance.

## Ressources
- [La récursion](https://fr.javascript.info/recursion) : récursion et pile d'exécution, avec des schémas.
- [RangeError : too much recursion](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Errors/Too_much_recursion) : l'erreur de débordement de pile.

## Indices
1. Quelle est la valeur de `0!` et de `1!` ? Ce sont tes cas de base.
2. `5!` s'écrit `5 × 4!`. Et `4!` ?
3. Si `n` vaut au plus 1, renvoie 1. Sinon renvoie `n` multiplié par la factorielle de `n - 1`.
