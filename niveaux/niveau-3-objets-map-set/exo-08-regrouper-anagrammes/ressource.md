# Exo 08 · Regrouper les anagrammes

> Niveau 3 · Objets, Map et Set : choisir une bonne clé transforme un problème compliqué en simple regroupement.

## Ce que tu vas apprendre
- Fabriquer une **clé canonique** (la même pour tous les éléments « équivalents »)
- Regrouper avec une `Map` dont les valeurs sont des tableaux
- Profiter de l'ordre d'insertion d'une `Map`

## Le cours
Comparer chaque mot à tous les autres serait lourd. L'astuce : trouver une **clé** telle que deux mots ont la même clé exactement quand ils sont anagrammes.

### Une clé canonique : les lettres triées
```js
function cle(mot) {
  return [...mot].sort().join("");
}
console.log(cle("tea")); // "aet"
console.log(cle("eat")); // "aet"
```
Deux anagrammes ont les mêmes lettres, donc, une fois triées, la même chaîne.

### Regrouper avec une Map
Le motif « regrouper » (voir l'exo précédent), mais avec une `Map` :

```js
// Exemple sur un autre critère : regrouper des nombres par parité
const groupes = new Map();
for (const n of [3, 8, 5, 6]) {
  const k = n % 2 === 0 ? "pair" : "impair";
  if (!groupes.has(k)) groupes.set(k, []);
  groupes.get(k).push(n);
}
console.log(groupes); // Map { "impair" => [3, 5], "pair" => [8, 6] }
```

### Récupérer les groupes
```js
console.log([...groupes.values()]); // [[3, 5], [8, 6]]
```

Une `Map` garde l'**ordre d'insertion** : la clé qui apparaît en premier reste en premier. Les groupes sortent donc dans l'ordre de première apparition, ce que demande l'énoncé. Avec un objet, les clés « numériques » seraient réordonnées ; la Map évite ce piège.

## Pièges à éviter
- `sort()` sur un tableau de lettres trie par défaut dans l'ordre alphabétique, c'est ce qu'on veut ici ; mais sur des nombres, il trie comme du texte.
- Oublier `.join("")` : un tableau n'est pas une bonne clé de Map (deux tableaux identiques sont deux clés distinctes).
- Renvoyer la Map au lieu de `[...map.values()]`.

## Ressources
- [Map (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : `values`, `has`, `get`, `set`
- [Map et Set (javascript.info)](https://fr.javascript.info/map-set) : itérer sur une Map
- [Array.prototype.sort (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) : trier un tableau

## Indices
1. Quelle valeur est identique pour `"eat"`, `"tea"` et `"ate"` ?
2. Calcule la clé avec les lettres triées puis recollées, et regroupe dans une Map clé → tableau de mots.
3. À la fin, renvoie `[...map.values()]`.
