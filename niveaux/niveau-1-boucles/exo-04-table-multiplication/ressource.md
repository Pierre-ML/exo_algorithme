# Exo 04 · Table de multiplication

> Niveau 1 · Les boucles : fabriquer du texte à partir du compteur de boucle.

## Ce que tu vas apprendre
- Utiliser le compteur de boucle dans un calcul.
- Construire une chaîne de caractères avec des gabarits (template literals).
- Remplir un tableau de chaînes.

## Le cours

### Assembler du texte
Pour créer une chaîne contenant des valeurs, on peut concaténer avec `+`, ou utiliser un **gabarit** entre accents graves (backticks) avec `${...}` :

```js
const prenom = "Léa";
const age = 20;
console.log(prenom + " a " + age + " ans");  // concaténation
console.log(`${prenom} a ${age} ans`);       // gabarit, plus lisible
```

Dans `${ ... }` tu peux mettre n'importe quelle expression, par exemple un calcul : `${age + 1}`.

### Un compteur qui sert de donnée
Le compteur `i` n'est pas qu'un outil pour répéter : on peut s'en servir dans les calculs.

```js
function carresEnTexte(max) {
  const lignes = [];
  for (let i = 1; i <= max; i++) {
    lignes.push(`${i} au carré = ${i * i}`);
  }
  return lignes;
}

console.log(carresEnTexte(3));
// ["1 au carré = 1", "2 au carré = 4", "3 au carré = 9"]
```

### Respecter le format exact
Les tests comparent **caractère par caractère** : un espace en trop ou en moins, un `×` au lieu de `x`, et c'est raté. Compare ta sortie avec l'exemple de l'énoncé, espaces compris.

### Tracer
Si `n = 3` : au tour `i = 1`, on construit `"3 x 1 = 3"`, au tour `i = 2`, `"3 x 2 = 6"`, etc., jusqu'à `i = 10`. Il y a donc 10 tours, quelle que soit la valeur de n.

## Pièges à éviter
- Boucler jusqu'à n au lieu de 10 : c'est le **multiplicateur** qui varie de 1 à 10.
- Oublier les espaces autour de `x` et de `=`.
- Utiliser des guillemets simples ou doubles autour d'un gabarit : il faut des accents graves.
- Renvoyer un seul texte au lieu d'un tableau de 10 chaînes.

## Ressources
- [Gabarits de chaînes (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Template_literals) : la syntaxe avec `${}`.
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : rappel sur `for`.
- [Array.prototype.push (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push) : remplir un tableau.

## Indices
1. Il te faut une boucle de 10 tours et un tableau de résultats.
2. À chaque tour, construis une chaîne avec n, le compteur et le produit des deux.
3. `for (let i = 1; i <= 10; i++)` puis `push` d'une chaîne qui contient n, " x ", i, " = " et n * i, sans oublier le `return` du tableau à la fin.
