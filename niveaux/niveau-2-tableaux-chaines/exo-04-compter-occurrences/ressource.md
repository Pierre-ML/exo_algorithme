# Exo 04 · Compter les occurrences

> Niveau 2 · Tableaux et chaînes : Compter combien de fois une valeur apparaît dans un tableau.

## Ce que tu vas apprendre
- Compter avec un compteur et une condition
- Comparer avec `===` (type et valeur)
- Passer plusieurs paramètres à une fonction

## Le cours
Un compteur est un accumulateur qui n'augmente que **sous condition**.

```js
// Compter les mots de plus de 3 lettres
const mots = ["le", "chat", "dort", "sur", "canapé"];
let nbLongs = 0;
for (const mot of mots) {
  if (mot.length > 3) {
    nbLongs++;
  }
}
// nbLongs vaut 3
```

`nbLongs++` est un raccourci pour `nbLongs = nbLongs + 1`.

### Égalité stricte

L'opérateur `===` compare la valeur **et** le type. L'opérateur `==` fait des conversions surprenantes : évite-le.

```js
1 === 1;      // true
1 === "1";    // false  (nombre contre chaîne)
1 == "1";     // true   (piège !)
```

### Une fonction à deux paramètres

La fonction reçoit ici le tableau **et** la valeur cherchée. Dans la boucle, tu compares chaque élément à ce deuxième paramètre.

```js
function estPresent(tab, cible) {
  for (const x of tab) {
    if (x === cible) {
      return true;     // trouvé, on s'arrête
    }
  }
  return false;        // parcouru en entier sans trouver
}
```

Ici on s'arrête au premier trouvé ; pour **compter**, il faut au contraire continuer jusqu'au bout.

## Pièges à éviter
- Utiliser `==` au lieu de `===` : `1` et `"1"` seraient confondus
- Faire un `return` dans la boucle dès le premier trouvé : tu ne compteras qu'une fois
- Oublier de renvoyer 0 quand rien n'est trouvé (le compteur démarre à 0)

## Ressources
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux
- [for...of (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for...of) : la boucle qui parcourt les valeurs d'un tableau ou d'une chaîne
- [Boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : rappel sur les boucles

## Indices
1. Il te faut un compteur qui démarre à 0.
2. Dans la boucle, une condition compare l'élément courant à valeur.
3. Si c'est égal, ajoute 1 au compteur ; renvoie le compteur après la boucle.
