# Exo 02 · Maximum d'un tableau

> Niveau 2 · Tableaux et chaînes : Chercher la plus grande valeur en gardant la meilleure trouvée jusqu'ici.

## Ce que tu vas apprendre
- Garder en mémoire « le meilleur candidat » pendant un parcours
- Gérer le cas du tableau vide avec `null`
- Bien choisir la valeur de départ

## Le cours
Pour trouver un extremum (plus grand, plus petit), on garde en mémoire le **meilleur candidat vu jusqu'ici** et on le remplace quand on trouve mieux.

```js
// Chercher la plus petite température d'une liste
const temperatures = [14, 9, 21, 11];

let plusFroid = temperatures[0];       // on part du premier élément
for (const t of temperatures) {
  if (t < plusFroid) {
    plusFroid = t;                     // on a trouvé mieux
  }
}
// plusFroid vaut 9
```

### Pourquoi partir du premier élément ?

On pourrait être tenté de partir de `0` ou d'un très grand nombre. Mais si toutes les valeurs sont négatives, partir de `0` donne un mauvais résultat. Partir d'un **élément réel** du tableau est toujours correct.

### Le tableau vide

Dans un tableau vide, `tab[0]` vaut `undefined` et il n'y a pas de maximum. Il faut traiter ce cas **avant** tout le reste, et renvoyer la valeur demandée par l'énoncé.

```js
function premier(tab) {
  if (tab.length === 0) {
    return null;     // rien à renvoyer
  }
  return tab[0];
}
```

Un `return` arrête immédiatement la fonction : pas besoin de `else` derrière.

## Pièges à éviter
- Partir de 0 : faux quand tous les nombres sont négatifs
- Oublier le cas du tableau vide
- Utiliser `Math.max` : interdit ici, et tu ne t'entraînerais pas

## Ressources
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux
- [for (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for) : la boucle for classique avec un indice
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : la liste des propriétés et méthodes des tableaux

## Indices
1. Traite d'abord le tableau vide avec un return anticipé.
2. Prends le premier élément comme meilleur candidat de départ.
3. Parcours le tableau ; dès qu'un élément dépasse le candidat, il devient le nouveau candidat.
