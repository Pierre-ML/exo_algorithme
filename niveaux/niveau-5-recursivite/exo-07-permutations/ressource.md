# Exo 07 · Permutations

> Niveau 5 · Récursivité : explorer toutes les possibilités en fixant un choix, puis en résolvant le reste.

## Ce que tu vas apprendre
- Le schéma « **je choisis un élément, je résous le reste** » (base du backtracking).
- Combiner une boucle et un appel récursif.
- Voir comment le nombre de résultats grandit vite (n! permutations).

## Le cours
Une **permutation** d'une chaîne est un réarrangement de ses caractères. Pour `"abc"` il y en a 6 : `abc`, `acb`, `bac`, `bca`, `cab`, `cba`.

### Penser récursivement
Fixe le premier caractère, puis arrange **tout le reste** : c'est le même problème sur une chaîne plus courte.

```text
"abc" :  a + permutations("bc")  ->  a bc, a cb
         b + permutations("ac")  ->  b ac, b ca
         c + permutations("ab")  ->  c ab, c ba
```

Pour chaque position `i` de la chaîne, on :
1. prend le caractère `str[i]` ;
2. forme le « reste » (la chaîne privée de ce caractère) ;
3. demande les permutations du reste (appel récursif) ;
4. recolle le caractère devant chacune.

### Retirer un caractère
```js
const mot = "chat";
const i = 2;
const sansLeA = mot.slice(0, i) + mot.slice(i + 1); // "cht"
```

### Exemple d'un schéma voisin
Lister tous les mots de `n` lettres formés avec `"a"` et `"b"` suit la même idée (choisir une lettre, résoudre le reste) :

```js
function motsAB(n) {
  if (n === 0) return [""];
  const res = [];
  for (const lettre of ["a", "b"]) {
    for (const fin of motsAB(n - 1)) res.push(lettre + fin);
  }
  return res;
}
```

Ici une boucle sur les choix et une boucle sur les résultats du sous-problème sont normales.

## Pièges à éviter
- Oublier que la chaîne vide a **une** permutation : `[""]` (et non `[]`).
- Renvoyer un tableau vide dans le cas de base : tout le résultat sera vide.
- Ne pas retirer le caractère choisi du reste : tu répéterais des lettres.
- Les tests acceptent n'importe quel ordre pour le résultat, ne t'en préoccupe pas.

## Ressources
- [La récursion](https://fr.javascript.info/recursion) : le principe général.
- [String.prototype.slice](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/slice) : extraire une portion d'une chaîne.
- [for...of](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...of) : parcourir un tableau.

## Indices
1. Une chaîne vide (ou d'un seul caractère) n'a qu'une permutation : elle-même.
2. Parcours chaque position `i` : le caractère `str[i]` sera en tête.
3. Construis le reste sans `str[i]`, appelle `permutations(reste)`, puis ajoute `str[i]` devant chaque résultat et range-le dans le tableau final.
