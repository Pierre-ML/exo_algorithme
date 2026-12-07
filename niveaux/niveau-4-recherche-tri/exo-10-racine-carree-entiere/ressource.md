# Exo 10 · Racine carrée entière

> Niveau 4 · Recherche et tri : la dichotomie marche aussi sans tableau, dès qu'on cherche une frontière dans un espace de réponses ordonné.

## Ce que tu vas apprendre
- Appliquer la dichotomie à un **espace de valeurs** et non à un tableau.
- Reformuler un problème comme « trouver la frontière entre les `vrai` et les `faux` ».
- Gérer des grands nombres sans perdre en performance.

## Le cours

### Un problème monotone
Pour chaque entier r, la question « r * r <= n ? » a une réponse **monotone** : vraie pour les petites valeurs de r, puis fausse à partir d'un certain seuil. On cherche la dernière valeur vraie. C'est exactement une dichotomie, mais sur l'intervalle des candidats `[0, n]` au lieu des indices d'un tableau.

Pour n = 17 : r = 0, 1, 2, 3, 4 donnent « vrai » (4 × 4 = 16 ≤ 17), r = 5 et au-delà donnent « faux ».

### Le schéma
Avec `bas` et `haut` comme bornes des candidats :
1. on teste `milieu = Math.floor((bas + haut) / 2)` ;
2. si la condition est vraie pour `milieu`, c'est un candidat valable : on le garde et on cherche plus grand ;
3. sinon, la réponse est plus petite : on cherche plus bas.

Même technique sur un autre problème : le plus petit nombre de jours `j` tel que `j * 10 >= objectif`.

```js
function joursNecessaires(objectif) {
  let bas = 0, haut = objectif; // la réponse est dans [0, objectif]
  while (bas < haut) {
    const milieu = Math.floor((bas + haut) / 2);
    if (milieu * 10 >= objectif) haut = milieu;   // suffisant : on cherche plus petit
    else bas = milieu + 1;                         // insuffisant : plus grand
  }
  return bas;
}
joursNecessaires(95); // 10
```

Ici on cherche la plus petite valeur « vraie » ; pour la racine, c'est la plus grande, donc la logique des bornes est à adapter avec soin.

### Combien d'étapes ?
Pour n = 10¹², l'intervalle contient un billion de candidats, mais la dichotomie en élimine la moitié à chaque tour : environ 40 étapes. Un essai de tous les r de 0 à n prendrait un billion d'étapes. Le test vérifie que tu n'es pas dans ce cas.

Les produits `milieu * milieu` restent précis tant qu'ils sont inférieurs à environ 9 × 10¹⁵ ; pour la comparaison avec `n ≤ 10¹²`, c'est sans souci.

## Pièges à éviter
- Boucle infinie : avec `bas = milieu` dans une recherche du plus grand valide, il faut arrondir le milieu vers le haut ou utiliser un candidat mémorisé.
- Renvoyer la mauvaise borne à la fin (le résultat est la dernière valeur `vrai`, pas la première `faux`).
- Oublier les cas `n = 0` et `n = 1`.
- Utiliser `Math.sqrt`, `**` ou `Math.pow` : interdits par l'énoncé.

## Ressources
- [Math.floor()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) : le milieu entier.
- [Boucles : while et for](https://fr.javascript.info/while-for) : la boucle `while`.
- [Opérateurs arithmétiques](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators) : référence sur `*`, `**` et les autres opérateurs.

## Indices
1. Les candidats vont de 0 à n (on peut réduire à n si n est petit).
2. Garde une variable `resultat` ; à chaque tour teste `milieu * milieu <= n`.
3. Si c'est vrai : `resultat = milieu` puis `bas = milieu + 1`. Sinon `haut = milieu - 1`. Boucle tant que `bas <= haut`.
