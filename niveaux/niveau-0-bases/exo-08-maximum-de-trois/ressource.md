# Exo 08 · Maximum de trois nombres

> Niveau 0 · Les bases : combiner des conditions, ou réutiliser une fonction déjà écrite.

## Ce que tu vas apprendre
- Combiner deux conditions avec `&&` (ET)
- Réutiliser une fonction pour en construire une autre
- Choisir entre plusieurs façons de résoudre un même problème

## Le cours

### L'opérateur ET : `&&`
`&&` vaut `true` seulement si **les deux** côtés sont vrais :

```js
const age = 20;
const aLePermis = true;
console.log(age >= 18 && aLePermis); // true

console.log(5 > 3 && 2 > 4); // false (le deuxième côté est faux)
```

Table de vérité :

| a | b | `a && b` |
|---|---|----------|
| true | true | true |
| true | false | false |
| false | true | false |
| false | false | false |

### Approche 1 : comparer chacun aux deux autres
Un nombre est le plus grand s'il est supérieur ou égal aux deux autres. Pour la valeur `x` parmi `x`, `y`, `z`, la condition s'écrit `x >= y && x >= z`. Pense à ce que tu renvoies si aucun des deux premiers ne gagne.

### Approche 2 : réutiliser une fonction
Tu peux écrire une petite fonction d'aide et l'appeler depuis une autre :

```js
function plusPetit(a, b) {
  if (a < b) {
    return a;
  }
  return b;
}

function plusPetitDeTrois(a, b, c) {
  return plusPetit(plusPetit(a, b), c); // on combine deux appels
}
```

C'est la même idée que dans l'exo précédent : « le plus grand de trois » = « le plus grand de (le plus grand de deux) et du troisième ». Les deux approches sont valides.

### Une variable qui évolue
Une troisième piste : garde le meilleur candidat dans une variable `let`, et remplace-le chaque fois que tu trouves mieux.

## Pièges à éviter
- Utiliser `Math.max` : interdit.
- Utiliser `>` au lieu de `>=` : si deux nombres sont égaux, ton `if` peut ne rien renvoyer.
- Tester seulement `a` contre `b` puis `b` contre `c` : `a` peut être plus grand que `c` !
- Oublier le cas où les trois nombres sont égaux.

## Ressources
- [Opérateurs logiques](https://fr.javascript.info/logical-operators) : `&&`, `||` et `!`.
- [ET logique (&&)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Logical_AND) : la référence MDN.
- [Fonctions](https://fr.javascript.info/function-basics) : appeler une fonction depuis une autre.

## Indices
1. Tu sais déjà trouver le plus grand de deux nombres.
2. Cherche le plus grand de `a` et `b`, puis compare ce résultat à `c`.
3. Soit `let meilleur = a;` puis deux `if` qui remplacent `meilleur` par `b` ou `c` s'ils sont plus grands, puis `return meilleur`.
