# Exo 06 · Majeur ou mineur

> Niveau 0 · Les bases : une comparaison est déjà un booléen, on peut la renvoyer directement.

## Ce que tu vas apprendre
- Qu'une comparaison produit un booléen
- Renvoyer ce booléen sans écrire de `if`
- Éviter la redondance `if (...) return true; else return false;`

## Le cours

### Une comparaison est une valeur
`5 > 3` n'est pas qu'une question posée au programme : c'est une **valeur** qui vaut `true`. On peut la stocker, l'afficher ou la renvoyer :

```js
const aLaMoyenne = 12 >= 10;
console.log(aLaMoyenne); // true
```

### La version longue (et inutile)
Beaucoup de débutants écrivent ceci :

```js
function estGrand(taille) {
  if (taille > 180) {
    return true;
  } else {
    return false;
  }
}
```

Ça marche, mais c'est du bruit : le `if` renvoie `true` quand la condition vaut `true`, et `false` quand elle vaut `false`. Autant renvoyer la condition elle-même :

```js
function estGrand(taille) {
  return taille > 180;
}
```

### Les bornes : strict ou large ?
Un des pièges des comparaisons, c'est la **borne**. Pour « plus de 180 », on écrit `>`. Pour « au moins 180 » (180 inclus), on écrit `>=`.

| Phrase | Opérateur |
|--------|-----------|
| plus que | `>` |
| au moins, supérieur ou égal | `>=` |
| moins que | `<` |
| au plus, inférieur ou égal | `<=` |

Teste toujours la valeur limite : ici, qu'en est-il d'un âge de 18 ans pile ?

## Pièges à éviter
- Utiliser `>` au lieu de `>=` : 18 ans pile est majeur.
- Écrire `if ... return true else return false` : fonctionne, mais le but est de faire plus simple.
- Mettre l'âge entre guillemets : `"18"` est du texte, pas un nombre.

## Ressources
- [Comparaisons](https://fr.javascript.info/comparison) : le résultat d'une comparaison est un booléen.
- [Supérieur ou égal (>=)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal) : la référence MDN.

## Indices
1. La condition « être majeur » se traduit directement en comparaison.
2. Il faut comparer `age` à 18, en incluant 18.
3. Une seule ligne : `return` suivi de la comparaison `age >= 18`.
