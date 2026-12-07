# Exo 03 · File

> Niveau 6 · Structures de données : une file, c'est la queue devant une boulangerie, le premier arrivé est le premier servi.

## Ce que tu vas apprendre
- Le principe FIFO (First In, First Out).
- Écrire une seconde classe, sur le modèle de la pile.
- Comprendre le coût de `shift()` et comment l'éviter.

## Le cours

### Le principe
On ajoute à la **fin**, on retire au **début**.

```
 sortie ← [ 1 | 2 | 3 | 4 ] ← entrée
          début           fin

 defiler()  → 1       enfiler(5) ajoute après 4
```

Usages : files d'attente d'impression, tâches à traiter dans l'ordre, et le parcours en largeur d'un arbre (exo 08).

### Une version simple avec un tableau
`push` ajoute à la fin, `shift` retire au début :

```js
const tickets = [];
tickets.push("A1");
tickets.push("A2");
console.log(tickets.shift()); // "A1"
```

### Bonus : pourquoi `shift()` coûte cher
Retirer le premier élément oblige en théorie à décaler **tous** les autres d'une case : c'est O(n). Pour une file de 100 000 éléments vidée un par un, cela peut devenir lent. Selon la version de Node, ce coût est parfois atténué en interne, mais on ne peut pas compter dessus : mieux vaut un code dont le coût est garanti.

Deux solutions classiques en O(1) :
- **deux indices** : on garde le tableau tel quel et on avance un indice `debut` au lieu de retirer ;
- **un objet** avec des clés numériques et deux compteurs (début et fin).

```js
// idée du compteur de début, sur un autre exemple
const donnees = ["x", "y", "z"];
let debut = 0;
const lu = donnees[debut]; // "x"
debut += 1;                // "x" est considéré comme sorti
console.log(donnees.length - debut); // 2 éléments restants
```

Attention : la taille n'est alors plus `donnees.length` tout court.

## Pièges à éviter
- Confondre `shift` (retire au début) et `pop` (retire à la fin).
- Défiler une file vide : renvoie `null`, ne plante pas.
- Calculer la taille avec la longueur brute du tableau si tu utilises un indice de début.
- Tester `if (!valeur)` : `0` est un élément valide.

## Ressources
- [Array.prototype.shift (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/shift) : retirer le premier élément.
- [Classes (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Classes) : rappel sur la syntaxe `class`.
- [Visualgo : liste, pile, file](https://visualgo.net/fr/list) : animation d'une file.

## Indices
1. Même structure que la pile, mais on sort de l'autre côté.
2. Un tableau et `push` / `shift` donnent une première version correcte.
3. Pour aller plus loin, garde un indice `debut` et calcule la taille et `estVide` à partir de lui.
