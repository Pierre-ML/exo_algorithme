# Exo 05 · Puissance rapide

> Niveau 5 · Récursivité : couper le problème en deux à chaque appel au lieu d'enlever un seul élément.

## Ce que tu vas apprendre
- Une récursion qui **divise** le problème par deux (efficacité logarithmique).
- Distinguer deux cas récursifs (exposant pair / impair).
- Réutiliser un résultat plutôt que de le calculer deux fois.

## Le cours
La façon naïve de calculer `x^n` fait `n` multiplications : `x^n = x × x^(n-1)`. Pour `n = 1 000 000`, c'est énorme et la pile déborde. On peut faire bien mieux.

### L'idée : couper en deux
Quand l'exposant est **pair**, `x^n = (x^(n/2))²`. Un seul calcul de la moitié, puis on met au carré. Quand il est **impair**, on retire un facteur pour retomber sur un exposant pair : `x^n = x × x^(n-1)`.

Le nombre d'appels devient de l'ordre de `log₂(n)` : pour `n = 1 000 000`, une quarantaine d'appels seulement.

Exemple sur un autre problème : compter combien de fois on peut diviser `n` par 2 avant d'atteindre 1.

```js
function nbDivisionsPar2(n) {
  if (n <= 1) return 0;                           // cas de base
  return 1 + nbDivisionsPar2(Math.floor(n / 2));  // on coupe en deux
}

nbDivisionsPar2(1000); // 9
```

### Ne calcule la moitié qu'une fois
Attention : écrire `f(x, m) * f(x, m)` ferait **deux** appels identiques, et on perd tout le gain. Stocke le résultat dans une variable :

```js
const moitie = calculDeLaMoitie();
return moitie * moitie;
```

## Pièges à éviter
- Appeler la fonction deux fois pour la moitié au lieu de stocker le résultat.
- Oublier le cas `exposant === 0` (le résultat vaut 1, même si la base vaut 0).
- Utiliser `**` ou `Math.pow` : les tests le refusent.
- Diviser un exposant impair par 2 : tu tombes sur un nombre à virgule. Traite d'abord le cas impair.

## Ressources
- [La récursion](https://fr.javascript.info/recursion) : rappel du principe.
- [Reste (%)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Remainder) : tester si un nombre est pair ou impair.

## Indices
1. Cas de base : n'importe quel nombre puissance 0 vaut 1.
2. Si l'exposant est impair, `base^exposant = base × base^(exposant - 1)`.
3. Si l'exposant est pair, calcule `base^(exposant / 2)` **une seule fois**, mets-le dans une variable, puis renvoie son carré.
