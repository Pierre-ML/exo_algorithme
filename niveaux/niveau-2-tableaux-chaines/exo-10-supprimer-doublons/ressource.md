# Exo 10 · Supprimer les doublons

> Niveau 2 · Tableaux et chaînes : Ne garder que la première occurrence de chaque valeur, en conservant l'ordre.

## Ce que tu vas apprendre
- Tester si une valeur est déjà dans un tableau
- Construire un résultat en vérifiant ce qu'il contient déjà
- Raisonner sur l'ordre des éléments

## Le cours
Pour savoir si une valeur est déjà présente dans un tableau, tu as deux outils :

```js
const prenoms = ["Ada", "Alan"];
prenoms.includes("Ada");      // true
prenoms.includes("Grace");    // false
prenoms.indexOf("Alan");      // 1  (indice de la valeur, -1 si absente)
```

### Construire un résultat « sans répétition »

L'idée : on parcourt l'original ; pour chaque élément, on regarde si le **résultat en cours de construction** le contient déjà. Si non, on l'ajoute.

```js
// Garder une seule fois chaque lettre d'un mot, dans l'ordre d'apparition
const lettresVues = [];
for (const lettre of "banane") {
  if (!lettresVues.includes(lettre)) {
    lettresVues.push(lettre);
  }
}
// lettresVues vaut ["b", "a", "n", "e"]
```

Le `!` devant une expression signifie « non » : `!x` est vrai quand `x` est faux.

### Pourquoi l'ordre est conservé

Comme on parcourt dans l'ordre et qu'on ajoute à la fin, la première occurrence est toujours celle qui entre dans le résultat. Les suivantes sont refusées par le test `includes`.

### Et le type ?

`includes` compare strictement : `1` et `"1"` sont deux valeurs différentes, donc aucune n'est un doublon de l'autre.

## Pièges à éviter
- Tester la présence dans le tableau d'**origine** au lieu du **résultat**
- Modifier le tableau reçu
- Utiliser `Set` : interdit ici, tu le verras au niveau suivant

## Ressources
- [Array.prototype.includes (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/includes) : tester la présence d'une valeur
- [Array.prototype.push (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push) : ajouter un élément à la fin d'un tableau
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux

## Indices
1. Il te faut un tableau résultat, vide au début.
2. Pour chaque élément, demande-toi : est-il déjà dans le résultat ?
3. S'il n'y est pas encore, ajoute-le avec push ; sinon ne fais rien.
