# Exo 01 · Compte à rebours

> Niveau 5 · Récursivité : une fonction qui s'appelle elle-même sur un problème plus petit, jusqu'à atteindre un cas où la réponse est évidente.

## Ce que tu vas apprendre
- Ce qu'est une fonction récursive.
- Repérer le **cas de base** (là où on s'arrête) et le **cas récursif** (là où on se rappelle).
- Construire un résultat avec l'opérateur de décomposition `...`.

## Le cours
Une fonction est **récursive** quand elle s'appelle elle-même. Pour que ça ne tourne pas à l'infini, elle a toujours deux parties :

1. **Le cas de base** : une situation si simple qu'on connaît la réponse sans rappeler la fonction.
2. **Le cas récursif** : on se ramène à un problème **plus petit** du même type, et on l'appelle.

Exemple : compter combien il y a de lettres dans un mot, sans `.length`.

```js
function longueur(mot) {
  if (mot === "") return 0;            // cas de base : mot vide
  return 1 + longueur(mot.slice(1));   // cas récursif : 1 + longueur du reste
}

longueur("chat"); // 4
```

### Faire confiance à l'appel récursif
Le réflexe à prendre : **ne cherche pas à suivre tous les appels dans ta tête**. Pose-toi seulement deux questions :
- Quel est le cas de base ?
- En supposant que `longueur(reste)` renvoie la bonne réponse, comment j'obtiens la réponse pour le mot complet ?

C'est le « saut de confiance » : l'appel récursif fait son travail, toi tu ajoutes juste ta petite part.

### Construire un tableau
Pour fabriquer un tableau à partir de la réponse d'un appel plus petit, on peut le « déplier » avec `...` :

```js
const petit = [2, 3];
const grand = [1, ...petit]; // [1, 2, 3]
```

## Pièges à éviter
- **Oublier le cas de base** : la fonction ne s'arrête jamais (et finit par planter avec une erreur de dépassement de pile).
- **Un appel qui ne rapproche pas du cas de base** : si l'argument ne diminue pas, c'est une boucle infinie.
- Un cas de base trop étroit : pense à `0` **et** aux valeurs négatives.

## Ressources
- [La récursion](https://fr.javascript.info/recursion) : le chapitre de référence sur la récursivité en JavaScript.
- [Syntaxe de décomposition](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Spread_syntax) : comment `...` déplie un tableau.

## Indices
1. Quel est le plus petit `n` pour lequel tu connais la réponse sans réfléchir ?
2. Le compte à rebours de `n` commence par `n`, puis continue avec... le compte à rebours de quoi ?
3. Cas de base : `n <= 0` donne le tableau vide. Sinon, renvoie un tableau qui contient `n` suivi des éléments du compte à rebours de `n - 1`.
