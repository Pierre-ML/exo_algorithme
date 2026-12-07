# Exo 13 · Rotation de tableau

> Niveau 2 · Tableaux et chaînes : Décaler les éléments d'un tableau de façon circulaire grâce au modulo.

## Ce que tu vas apprendre
- Utiliser le modulo pour boucler sur un cycle
- Calculer un indice à partir d'un autre
- Éviter la division par zéro avec le tableau vide

## Le cours
### Le modulo pour « revenir au début »

Avec `%`, un indice qui dépasse la fin « reboucle » au début. C'est comme les heures d'une horloge : après 11 vient 0.

```js
const jours = ["lun", "mar", "mer"];
jours[(2 + 1) % jours.length];   // jours[0] : "lun"
jours[(1 + 5) % jours.length];   // jours[0] : "lun"
```

Plus généralement, `n % longueur` donne toujours un nombre entre 0 et `longueur - 1` (pour n positif ou nul).

### Décalage circulaire

Décaler de k vers la droite, c'est dire que l'élément qui était à l'indice `i` se retrouve à l'indice `(i + k) % longueur`.

```js
// Décalage de 1 vers la droite sur un tableau de 4 cases :
// ancien indice 0 → nouvel indice 1
// ancien indice 3 → nouvel indice (3 + 1) % 4 = 0
```

Tu peux construire le résultat de deux façons : remplir un tableau de la bonne taille en plaçant chaque élément à son nouvel indice, ou lire dans l'ancien tableau, pour chaque nouvel indice, l'indice d'où vient l'élément.

### Cas particuliers

- `k` plus grand que la longueur : le modulo le ramène dans la plage utile (décaler de la longueur entière ne change rien).
- Tableau vide : `x % 0` vaut `NaN`. Traite ce cas **avant** tout calcul de modulo.

```js
5 % 0;    // NaN
```

## Pièges à éviter
- Calculer `k % tab.length` sur un tableau vide (résultat `NaN`)
- Se tromper de sens : ici c'est un décalage vers la **droite**
- Modifier le tableau reçu au lieu de renvoyer un nouveau tableau

## Ressources
- [Opérateur reste % (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Remainder) : le reste de la division entière
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : la liste des propriétés et méthodes des tableaux

## Indices
1. Traite le tableau vide tout de suite avec un return.
2. Un nouvel indice se calcule avec (ancienIndice + k) % longueur.
3. Prépare un résultat de même taille, puis place chaque élément à son nouvel indice (tu peux le remplir d'abord avec une valeur quelconque, ou lire à l'envers l'ancien indice).
