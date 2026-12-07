# Exo 04 · Premier caractère unique

> Niveau 3 · Objets, Map et Set : deux passages valent mieux qu'une double boucle : on compte, puis on retrouve.

## Ce que tu vas apprendre
- Enchaîner deux parcours : un pour compter, un pour chercher
- Retrouver une information en un accès direct au lieu de reparcourir
- Renvoyer `null` quand rien ne convient

## Le cours
Première idée, naïve : pour chaque caractère, reparcourir toute la chaîne pour le compter. C'est une boucle dans une boucle : pour 1 000 caractères, environ 1 000 000 d'opérations.

Meilleure idée : **compter une fois pour toutes**, puis consulter le compteur.

```js
// Exemple sur un autre problème : y a-t-il un doublon ?
function aUnDoublon(tab) {
  const vus = new Set();
  for (const x of tab) {
    if (vus.has(x)) return true;
    vus.add(x);
  }
  return false;
}
console.log(aUnDoublon([4, 8, 4])); // true
```

Ici, `has` répond directement, sans reparcourir `vus`. C'est la grande force des `Map`, `Set` et objets : **retrouver vite**.

### Deux passages
1. Premier parcours : remplir un dictionnaire de comptage.
2. Second parcours, **dans l'ordre de la chaîne** : le premier élément dont le compteur vaut 1 est la réponse.

```js
const nb = new Map();
for (const c of "kayak") nb.set(c, (nb.get(c) || 0) + 1);
console.log(nb.get("y")); // 1
```

Pourquoi parcourir de nouveau la chaîne, et pas le dictionnaire ? Parce que c'est la chaîne qui donne l'ordre « premier ».

### Valeur « absence »
`null` signifie « pas de résultat ». On le renvoie après la boucle, si aucun `return` n'a eu lieu avant.

## Pièges à éviter
- Renvoyer `undefined` (oubli du `return null`) ; le test attend `null`.
- Chercher le plus petit compteur au lieu de « compteur égal à 1 ».
- Perdre l'ordre : respecte l'ordre d'apparition dans la chaîne.

## Ressources
- [Map (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : `get`, `set`, `has`
- [Map et Set (javascript.info)](https://fr.javascript.info/map-set) : usages typiques
- [Set (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Set) : ensembles de valeurs uniques

## Indices
1. Il faut savoir, pour chaque caractère, combien de fois il apparaît dans toute la chaîne.
2. Fais un premier parcours qui construit le comptage.
3. Fais un second parcours de la chaîne ; au premier caractère dont le compteur est 1, renvoie-le. Après la boucle, renvoie `null`.
