# Exo 15 · Deuxième plus grande valeur

> Niveau 2 · Tableaux et chaînes : Suivre deux valeurs à la fois pendant un seul parcours.

## Ce que tu vas apprendre
- Maintenir deux variables « premier » et « deuxième »
- Distinguer les cas dans une boucle avec `if / else if`
- Gérer l'absence de réponse avec `null`

## Le cours
Chercher le maximum demandait **une** variable. Pour le deuxième, on en suit **deux** : le meilleur et le suivant. On les met à jour pendant un seul parcours.

### Le schéma

Pour chaque nombre `x` du tableau, trois situations :

1. `x` bat le meilleur : l'ancien meilleur devient le deuxième, et `x` devient le meilleur.
2. `x` ne bat pas le meilleur mais bat le deuxième : `x` devient le deuxième.
3. Sinon : rien à faire.

```js
// Exemple voisin : garder le plus petit et le deuxième plus petit
let petit = Infinity;
let deuxieme = Infinity;
for (const x of tab) {
  if (x < petit) {
    deuxieme = petit;
    petit = x;
  } else if (x < deuxieme) {
    deuxieme = x;
  }
}
```

### Valeurs distinctes

Dans `[5, 5, 3]`, le deuxième plus grand **distinct** est 3, pas 5. Il faut donc qu'un nombre **égal** au meilleur ne puisse pas devenir le deuxième : pense à ce que fait le test du cas 2 quand `x` est égal au meilleur.

### Valeur de départ et absence de réponse

Pour dire « pas encore de valeur », on peut utiliser `null` comme valeur de départ des deux variables, et tester `=== null` avant de comparer. À la fin, si la deuxième variable vaut encore `null`, c'est qu'il n'y avait pas deux valeurs distinctes : c'est le résultat à renvoyer.

```js
let candidat = null;
if (candidat === null || 4 > candidat) {
  candidat = 4;
}
```

## Pièges à éviter
- Laisser une valeur égale au maximum devenir le « deuxième »
- Oublier de décaler l'ancien maximum quand on en trouve un plus grand
- Partir de `0` comme valeur de départ : faux avec des négatifs

## Ressources
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux
- [Boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : rappel sur les boucles
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : la liste des propriétés et méthodes des tableaux

## Indices
1. Deux variables, premier et deuxieme, au départ sans valeur (null).
2. Pour chaque x : s'il est plus grand que premier (ou si premier est null), l'ancien premier passe en deuxieme et x devient premier.
3. Sinon, si x est différent de premier et plus grand que deuxieme (ou si deuxieme est null), x devient deuxieme. À la fin, renvoie deuxieme.
