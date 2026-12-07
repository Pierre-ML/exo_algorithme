# Exo 02 · Parenthèses équilibrées

> Niveau 6 · Structures de données : la pile sert à vérifier qu'on ferme bien dans l'ordre ce qu'on a ouvert.

## Ce que tu vas apprendre
- Utiliser une pile pour mémoriser « ce qui reste à fermer ».
- Associer chaque fermante à son ouvrante.
- Repérer les trois façons d'échouer : mauvaise fermante, fermante en trop, ouvrante oubliée.

## Le cours

### Pourquoi une pile ?
Dans `{[()]}`, la dernière parenthèse ouverte doit être la première fermée : c'est exactement le comportement LIFO.

```
texte :  ( [ ] )
         │ │ │ │
pile  :  (  ([ (  vide    ← à chaque fermante, on compare avec le sommet
```

### Algorithme général
1. Parcours les caractères un par un.
2. Une **ouvrante** : on l'empile.
3. Une **fermante** : on dépile et on vérifie que c'est la bonne ouvrante ; sinon c'est raté.
4. Tout autre caractère : on l'ignore.
5. À la fin, la pile doit être vide.

### Un dictionnaire pour associer les paires
Un objet évite une longue suite de `if` :

```js
const ouvrantDe = { ")": "(", "]": "[", "}": "{" };

console.log(ouvrantDe["]"]);      // "["
console.log("]" in ouvrantDe);    // true
console.log("a" in ouvrantDe);    // false
```

Une chaîne se parcourt avec `for (const c of texte)`. Un tableau sert de pile avec `push` et `pop` ; `pop` sur un tableau vide renvoie `undefined`, ce qui ne sera jamais égal à une vraie ouvrante.

## Pièges à éviter
- Oublier de vérifier que la pile est vide à la fin (`"((("` doit être faux).
- Dépiler sans vérifier : `")"` seul ne doit pas faire planter ni renvoyer vrai.
- Se contenter de compter les ouvrantes et les fermantes : `")("` et `"([)]"` ont des comptes égaux mais sont faux.
- Traiter les lettres comme des erreurs au lieu de les ignorer.

## Ressources
- [Array.prototype.push (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push) : ajouter à la fin d'un tableau.
- [Array.prototype.pop (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) : retirer le dernier élément.
- [Visualgo : liste, pile, file](https://visualgo.net/fr/list) : visualiser le fonctionnement d'une pile.

## Indices
1. Quelle structure retient « le dernier ouvert » ?
2. Empile les ouvrantes ; sur une fermante, compare avec ce que tu dépiles.
3. Renvoie `false` dès qu'une fermante ne correspond pas, et à la fin renvoie `true` seulement si la pile est vide.
