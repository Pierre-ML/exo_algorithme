# Exo 02 · Somme jusqu'à n

> Niveau 1 · Les boucles : garder un total qui grossit à chaque tour grâce à un accumulateur.

## Ce que tu vas apprendre
- Utiliser un **accumulateur** (une variable qui se met à jour à chaque tour).
- Initialiser correctement cet accumulateur.
- Suivre l'évolution d'une variable dans un tableau d'état.

## Le cours

### L'accumulateur
Un accumulateur est une variable déclarée **avant** la boucle, et modifiée **dans** la boucle pour retenir un résultat partiel.

```js
function sommeDesPairs(max) {
  let total = 0; // valeur de départ
  for (let i = 2; i <= max; i += 2) {
    total += i; // même chose que total = total + i
  }
  return total;
}
```

Le choix de la valeur de départ est important : pour une **somme**, on part de `0` (l'élément neutre de l'addition). Pour un produit, on partirait de `1`.

### Tracer avec un tableau d'état
Pour `sommeDesPairs(6)` :

| tour | i | total avant | total après |
|------|---|-------------|-------------|
| 1 | 2 | 0 | 2 |
| 2 | 4 | 2 | 6 |
| 3 | 6 | 6 | 12 |

Après le tour 3, `i` vaut 8, la condition `i <= 6` est fausse : la boucle s'arrête et on renvoie 12.

Prends l'habitude de dessiner ce tableau sur papier quand ton code ne donne pas le résultat attendu.

### `+=` et ses cousins
`total += i` est un raccourci de `total = total + i`. Il existe aussi `-=`, `*=`, `/=`.

### Pour aller plus loin
Il existe une formule mathématique pour cette somme : `n * (n + 1) / 2`. Elle évite la boucle ! Mais ici, l'objectif est de t'entraîner avec une boucle ; tu pourras utiliser la formule pour vérifier tes résultats.

## Pièges à éviter
- Déclarer l'accumulateur **dans** la boucle : il est remis à zéro à chaque tour.
- Oublier le `return` après la boucle.
- Partir d'un mauvais point de départ (par exemple `i = 0` est inoffensif ici, mais `i = 1` est plus clair).
- Utiliser `=` au lieu de `+=` : `total = i` écrase le total au lieu de l'augmenter.

## Ressources
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : le fonctionnement des boucles.
- [Opérateurs d'affectation (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Addition_assignment) : l'opérateur `+=`.

## Indices
1. Il te faut une variable qui retient la somme déjà calculée.
2. Elle démarre à 0, et à chaque tour tu lui ajoutes le nombre courant.
3. Boucle de 1 à n inclus, ajoute `i` à ton total à chaque tour, renvoie le total après la boucle. Pour n <= 0, la boucle ne tourne pas : le total vaut toujours 0.
