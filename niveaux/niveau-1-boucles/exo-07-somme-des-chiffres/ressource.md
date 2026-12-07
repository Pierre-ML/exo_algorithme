# Exo 07 · Somme des chiffres

> Niveau 1 · Les boucles : extraire les chiffres un par un avec `% 10` et la division entière.

## Ce que tu vas apprendre
- Isoler le dernier chiffre d'un nombre avec `% 10`.
- Combiner accumulateur et boucle `while`.
- Utiliser `Math.abs` pour gérer les négatifs.

## Le cours

### Le motif « extraire puis retirer »
Pour parcourir les chiffres d'un entier positif, de droite à gauche, on répète deux gestes :

1. lire le dernier chiffre : `n % 10` ;
2. retirer ce chiffre : `n = Math.floor(n / 10)`.

On s'arrête quand il ne reste plus rien, c'est-à-dire quand `n` vaut 0.

```js
// Affiche les chiffres de 4097 de droite à gauche
let n = 4097;
while (n > 0) {
  console.log(n % 10);
  n = Math.floor(n / 10);
}
// 7, puis 9, puis 0, puis 4
```

### Tracer la boucle
| tour | n au début | dernier chiffre `n % 10` | n après |
|------|-----------|--------------------------|---------|
| 1 | 4097 | 7 | 409 |
| 2 | 409 | 9 | 40 |
| 3 | 40 | 0 | 4 |
| 4 | 4 | 4 | 0 |
| fin | 0 | (condition fausse) | |

### Avec un accumulateur
Pour calculer une grandeur sur les chiffres (ici le produit des chiffres, à titre d'exemple), on ajoute un accumulateur initialisé avant la boucle :

```js
let n = 234;
let produit = 1;
while (n > 0) {
  produit *= n % 10;
  n = Math.floor(n / 10);
}
console.log(produit); // 24
```

### Négatifs et zéro
`Math.abs(-905)` vaut `905` : prends-le d'abord. Pour 0, la boucle ne tourne pas ; selon la grandeur calculée, le résultat de départ de l'accumulateur est parfois déjà le bon.

## Pièges à éviter
- Utiliser `n / 10` sans `Math.floor` : tu obtiens des décimaux.
- Oublier d'appliquer `Math.abs` : `-905 % 10` vaut `-5` en JavaScript.
- Oublier `n = ...` dans la boucle : boucle infinie.
- Passer par une chaîne (`String(`, `.toString(`, `.length`) : interdit ici.

## Ressources
- [L'opérateur reste % (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Remainder) : y compris son comportement avec les négatifs.
- [Math.floor (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) : division entière.
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : la boucle while.

## Indices
1. Il te faut deux variables : la somme (qui grossit) et le nombre (qui rétrécit).
2. À chaque tour, ajoute le dernier chiffre à la somme, puis retire-le du nombre.
3. Après `n = Math.abs(n)`, fais `while (n > 0)` : `somme += n % 10;` puis `n = Math.floor(n / 10);`. Renvoie la somme.
