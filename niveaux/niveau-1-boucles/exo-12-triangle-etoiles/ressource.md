# Exo 12 · Triangle d'étoiles

> Niveau 1 · Les boucles : une boucle dans une boucle, et du texte construit morceau par morceau.

## Ce que tu vas apprendre
- Imbriquer deux boucles.
- Construire une chaîne avec `+=`.
- Utiliser `"\n"` pour passer à la ligne.

## Le cours

### Construire une chaîne
Comme un accumulateur de nombre, une chaîne se construit en partant de `""` :

```js
let texte = "";
for (let i = 0; i < 3; i++) {
  texte += "ab";
}
console.log(texte); // "ababab"
```

### Le saut de ligne
Dans une chaîne, `"\n"` représente un retour à la ligne :

```js
console.log("une\ndeux");
// une
// deux
```

### Boucles imbriquées
Une boucle peut contenir une autre boucle. La boucle **intérieure** fait tous ses tours à chaque tour de la boucle **extérieure**.

```js
for (let ligne = 1; ligne <= 2; ligne++) {
  for (let colonne = 1; colonne <= 3; colonne++) {
    console.log("ligne", ligne, "colonne", colonne);
  }
}
```

Cela affiche 2 × 3 = 6 messages. Tableau de la trace :

| ligne | colonne |
|-------|---------|
| 1 | 1, 2, 3 |
| 2 | 1, 2, 3 |

### Un exemple voisin : un rectangle
Voici comment fabriquer un rectangle de `#` (autre forme que ton triangle) :

```js
function rectangle(largeur, hauteur) {
  let dessin = "";
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      dessin += "#";
    }
    dessin += "\n"; // fin de la ligne
  }
  return dessin;
}
```

Remarque : cette version ajoute un `\n` après **chaque** ligne, y compris la dernière. Dans ton exo, il ne doit y avoir de `\n` qu'**entre** les lignes. Pense à ce détail.

### Et pour un triangle ?
La seule différence avec le rectangle : le nombre d'éléments de la ligne n'est pas fixe, il dépend du numéro de la ligne courante. Le compteur de la boucle extérieure peut donc servir de limite à la boucle intérieure.

## Pièges à éviter
- Réinitialiser la ligne : la chaîne de la ligne en cours se crée **dans** la boucle extérieure, avant la boucle intérieure.
- Laisser un `\n` à la fin de la chaîne finale.
- Utiliser le même nom de compteur (`i`) pour les deux boucles.
- Oublier que `n <= 0` doit renvoyer `""`.

## Ressources
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : dont les boucles imbriquées.
- [La boucle for (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for) : syntaxe de référence.
- [Les chaînes de caractères (javascript.info)](https://fr.javascript.info/string) : caractères spéciaux comme `\n`.

## Indices
1. Il y a deux niveaux : les lignes, et les étoiles dans chaque ligne.
2. La boucle extérieure va de 1 à n ; la boucle intérieure répète `i` fois l'ajout d'une étoile.
3. Dans la boucle extérieure, construis la ligne avec la boucle intérieure, ajoute-la au résultat, et ajoute `"\n"` seulement si ce n'est pas la dernière ligne (`i < n`).
