# Exo 14 · Fusionner deux tableaux triés

> Niveau 2 · Tableaux et chaînes : Avancer deux indices dans deux tableaux triés pour produire un tableau trié.

## Ce que tu vas apprendre
- Utiliser deux indices qui avancent indépendamment
- Écrire une boucle avec une condition sur deux indices
- Vider le reste d'un tableau quand l'autre est épuisé

## Le cours
Quand deux listes sont **déjà triées**, inutile de tout retrier : le plus petit élément restant est forcément en tête de l'une des deux listes.

### Deux indices

On garde un indice par tableau, `i` pour le premier et `j` pour le second. À chaque étape, on compare les deux éléments courants, on prend le plus petit, et on avance **seulement** l'indice du tableau dont on a pris l'élément.

```js
// Exemple voisin : compter les éléments communs de deux tableaux triés
let i = 0;
let j = 0;
let communs = 0;
while (i < x.length && j < y.length) {
  if (x[i] === y[j]) {
    communs++;
    i++;
    j++;
  } else if (x[i] < y[j]) {
    i++;
  } else {
    j++;
  }
}
```

### La fin du parcours

La boucle s'arrête dès qu'un des deux indices atteint la fin de son tableau. Mais l'autre tableau peut encore contenir des éléments : ils sont tous plus grands que ceux déjà pris, donc il suffit de les ajouter à la suite, dans l'ordre.

```js
// Ajouter la fin de x, à partir de l'indice i
while (i < x.length) {
  resultat.push(x[i]);
  i++;
}
```

### Pourquoi c'est efficace

Chaque élément est examiné une seule fois : le travail est proportionnel à la taille totale, alors qu'un tri complet serait plus coûteux. C'est le cœur du tri fusion que tu verras plus loin.

## Pièges à éviter
- Avancer les deux indices à chaque tour au lieu d'un seul
- Oublier de recopier le reste du tableau qui n'est pas épuisé
- Utiliser `.sort()` sur la concaténation : interdit ici

## Ressources
- [Boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : rappel sur les boucles
- [Array.prototype.push (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push) : ajouter un élément à la fin d'un tableau
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux

## Indices
1. Deux indices, un par tableau, tous deux à 0 au début, et un résultat vide.
2. Tant que les deux indices sont dans leurs tableaux : ajoute le plus petit des deux éléments courants et avance l'indice correspondant.
3. Après cette boucle, un seul tableau peut avoir des restes : ajoute-les à la suite avec deux petites boucles.
