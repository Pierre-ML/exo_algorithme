# Exo 06 · Aplatir un tableau imbriqué

> Niveau 5 · Récursivité : la récursion est idéale pour les données qui se contiennent elles-mêmes, comme des tableaux dans des tableaux.

## Ce que tu vas apprendre
- Reconnaître une **structure récursive** (un tableau qui contient des tableaux).
- Écrire une récursion qui parcourt les éléments avec une boucle et rappelle la fonction sur les sous-tableaux.
- Tester si une valeur est un tableau avec `Array.isArray`.

## Le cours
Une boucle seule ne sait pas traiter une profondeur **inconnue** : `[1, [2, [3, [4]]]]` peut avoir 2, 5 ou 50 niveaux. La récursion s'adapte naturellement : chaque sous-tableau est un problème **du même type**, en plus petit.

Pour chaque élément, deux cas :
- **c'est un tableau** : on le traite par un appel récursif ;
- **c'est une valeur simple** : on la garde telle quelle (c'est le cas de base).

Exemple sur un autre problème : compter toutes les valeurs d'un tableau imbriqué.

```js
function compterValeurs(tab) {
  let total = 0;
  for (const x of tab) {
    if (Array.isArray(x)) {
      total += compterValeurs(x);   // sous-tableau : on délègue
    } else {
      total += 1;                   // valeur simple : on compte
    }
  }
  return total;
}

compterValeurs([1, [2, [3, 4]], 5]); // 5
```

Pour assembler des résultats de tableaux, `push(...autreTableau)` ajoute tous les éléments d'un tableau à la suite d'un autre :

```js
const a = [1];
a.push(...[2, 3]); // a vaut [1, 2, 3]
```

## Pièges à éviter
- Utiliser `typeof x === "object"` : `null` et les objets passeraient aussi. `Array.isArray` est fait pour ça.
- Faire `res.push(aplatir(x))` : tu ajoutes un sous-tableau entier au lieu de ses valeurs.
- Modifier le tableau reçu : crée un nouveau tableau de résultat.
- Utiliser `.flat(` : interdit ici, le but est de le recoder toi-même.

## Ressources
- [La récursion](https://fr.javascript.info/recursion) : parcours de structures récursives.
- [Array.isArray](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray) : tester si une valeur est un tableau.
- [Array.prototype.flat](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/flat) : la méthode native que tu vas refaire.

## Indices
1. Crée un tableau de résultat vide, puis parcours les éléments de `tab`.
2. Pour chaque élément, demande-toi : est-ce un tableau ou une valeur simple ?
3. Valeur simple : ajoute-la au résultat. Tableau : appelle `aplatir` dessus et ajoute **toutes les valeurs** obtenues au résultat.
