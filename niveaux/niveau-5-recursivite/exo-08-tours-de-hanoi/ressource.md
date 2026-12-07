# Exo 08 · Tours de Hanoï

> Niveau 5 · Récursivité : un casse-tête qui paraît difficile devient trivial dès qu'on pense « récursivement ».

## Ce que tu vas apprendre
- Décomposer un problème en **trois étapes** dont deux sont le même problème en plus petit.
- Faire confiance à l'appel récursif sans simuler tous les déplacements.
- Constater qu'une récursion à deux appels peut produire `2^n - 1` résultats.

## Le cours
Trois tiges, `n` disques empilés du plus grand (en bas) au plus petit (en haut) sur la tige de départ. But : tout déplacer sur la tige d'arrivée, un disque à la fois, **sans jamais poser un disque sur un plus petit**.

### Le raisonnement
Pour déplacer `n` disques de `depart` vers `arrivee` :

1. Déplace les `n - 1` disques du dessus vers `intermediaire` (problème plus petit !).
2. Déplace le plus grand disque de `depart` vers `arrivee` (un seul mouvement).
3. Déplace les `n - 1` disques de `intermediaire` vers `arrivee` (encore le problème plus petit).

Le cas de base : avec 0 disque, il n'y a rien à faire.

Inutile de visualiser les déplacements des petits disques : **fais confiance** à l'appel récursif, il sait les déplacer. Remarque seulement que les rôles des tiges changent d'un appel à l'autre.

### Exemple pour 2 disques (A vers C, via B)
```text
A -> B    (le petit disque se range sur B)
A -> C    (le grand disque va à l'arrivée)
B -> C    (le petit disque rejoint le grand)
```

### Assembler des listes
Avec la décomposition `...`, on colle des listes bout à bout :

```js
const suite = [...["x"], "milieu", ...["y", "z"]]; // ["x", "milieu", "y", "z"]
```

Et une chaîne de texte se compose avec un gabarit :

```js
const mouvement = `${"A"} -> ${"C"}`; // "A -> C"
```

### Combien de déplacements ?
`T(0) = 0` et `T(n) = 2 × T(n - 1) + 1`, ce qui donne `2^n - 1`. Pour 10 disques : 1 023 déplacements. Pour 64 disques : plus de 18 milliards de milliards.

## Pièges à éviter
- Mélanger l'ordre des tiges dans les appels : le plus classique est d'inverser `arrivee` et `intermediaire` au premier appel.
- Oublier d'insérer le déplacement du grand disque **entre** les deux appels récursifs.
- Écrire `A->C` ou `A - > C` : le format attendu est exactement `"A -> C"`.

## Ressources
- [La récursion](https://fr.javascript.info/recursion) : le principe général.
- [Syntaxe de décomposition](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Spread_syntax) : concaténer des tableaux.
- [Gabarits de chaînes](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Template_literals) : construire `"A -> C"`.

## Indices
1. Cas de base : 0 disque, donc aucun déplacement.
2. Pour `n` disques, il y a deux sous-problèmes de taille `n - 1` et un déplacement du grand disque entre les deux.
3. Renvoie : les déplacements de `n-1` disques de `depart` vers `intermediaire` (via `arrivee`), puis `"depart -> arrivee"`, puis les déplacements de `n-1` disques de `intermediaire` vers `arrivee` (via `depart`).
