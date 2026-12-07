# Exo 02 · Somme maximale d'une fenêtre

> Niveau 7 · Techniques avancées : une fenêtre qui glisse met à jour sa somme en une opération au lieu de tout recalculer.

## Ce que tu vas apprendre
- La technique de la **fenêtre glissante** de taille fixe.
- Mettre à jour une valeur en ajoutant l'élément qui entre et en retirant celui qui sort.
- Passer de O(n × k) à O(n).

## Le cours

### L'approche naïve
Pour chaque position de départ, additionner les k éléments : (n − k + 1) × k opérations. Avec n = 200 000 et k = 100 000, ça fait 10 milliards d'additions : le test « grand » échoue.

### La technique : fenêtre glissante
Deux fenêtres voisines se **chevauchent presque entièrement** : elles diffèrent d'un seul élément qui entre et d'un seul qui sort. On ne recalcule donc pas tout :

```js
nouvelleSomme = ancienneSomme + élémentQuiEntre - élémentQuiSort
```

Schéma : on calcule la première fenêtre (k additions), puis on la fait glisser d'un cran à chaque tour (1 addition et 1 soustraction).

### Exemple sur un autre problème
Meilleure moyenne de température sur 3 jours consécutifs (on suit la même mécanique, mais avec une moyenne) :

```js
function sommeMinFenetre(tab, k) {
  let somme = 0;
  for (let i = 0; i < k; i++) somme += tab[i];
  let min = somme;
  for (let i = k; i < tab.length; i++) {
    somme += tab[i] - tab[i - k]; // entre tab[i], sort tab[i - k]
    if (somme < min) min = somme;
  }
  return min;
}
sommeMinFenetre([4, 2, 7, 1, 3], 2); // 4  (1 + 3)
```

### Trace sur `[4, 2, 7, 1, 3]`, k = 2

| i | entre | sort | somme | min |
|---|-------|------|-------|-----|
| (init) | 4, 2 | | 6 | 6 |
| 2 | 7 | 4 | 9 | 6 |
| 3 | 1 | 2 | 8 | 6 |
| 4 | 3 | 7 | 4 | 4 |

Complexité : **O(n)** en temps, O(1) en mémoire.

## Pièges à éviter
- Se tromper de bord : l'élément qui sort est `tab[i - k]`, pas `tab[i - k + 1]`.
- Initialiser le maximum à 0 : avec des nombres négatifs, il faut partir de la première somme.
- Oublier le cas `k > tab.length` (on renvoie `null`).

## Ressources
- [Boucles while et for](https://fr.javascript.info/while-for) : rappel sur les boucles.
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : les tableaux en JavaScript.

## Indices
1. Traite d'abord le cas où k est plus grand que le tableau.
2. Calcule la somme des k premiers éléments : c'est ta première fenêtre et ton maximum provisoire.
3. Ensuite, pour chaque indice `i` à partir de `k`, ajoute `tab[i]`, retire `tab[i - k]` et mets à jour le maximum.
