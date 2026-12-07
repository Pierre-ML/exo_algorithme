# Exo 10 · Élément le plus fréquent

> Niveau 3 · Objets, Map et Set : compter, puis chercher un maximum parmi les compteurs.

## Ce que tu vas apprendre
- Combiner un comptage et une recherche de maximum
- Profiter de l'ordre d'insertion d'une `Map` pour gérer les égalités
- Voir pourquoi une `Map` accepte des clés de tout type, contrairement à un objet

## Le cours
### Les clés d'un objet sont des chaînes
```js
const o = {};
o[1] = "nombre";
o["1"] = "texte";
console.log(Object.keys(o)); // ["1"] : une seule clé !
```
Avec une `Map`, les deux restent distinctes :

```js
const m = new Map();
m.set(1, "nombre");
m.set("1", "texte");
console.log(m.size); // 2
```
Les clés d'un objet redeviennent des chaînes quand on les relit. Avec une Map, tu récupères les éléments avec leur vrai type, ce qui est utile ici.

### Parcourir les paires d'une Map
```js
const stock = new Map([["pommes", 3], ["poires", 7]]);
for (const [fruit, quantite] of stock) {
  console.log(fruit, quantite);
}
```

### Chercher un maximum (sur un autre sujet)
```js
function plusGrandePaire(map) {
  let meilleure = null;
  let max = -Infinity;
  for (const [cle, valeur] of map) {
    if (valeur > max) {
      max = valeur;
      meilleure = cle;
    }
  }
  return meilleure;
}
```
Avec `>` **strict**, la première clé qui atteint le maximum garde la place : une clé suivante de même valeur ne la remplace pas.

### Plan pour l'exo
1. Compter chaque élément dans une Map. L'ordre d'insertion est celui de la **première apparition** de chaque élément.
2. Parcourir la Map avec la recherche de maximum ci-dessus.

Si le tableau est vide, la Map est vide : la boucle ne fait rien, et il reste `null`.

## Pièges à éviter
- Utiliser `>=` : en cas d'égalité, le dernier gagnerait au lieu du premier.
- Utiliser un objet : `1` et `"1"` seraient confondus, et les clés reviennent en chaînes.
- Initialiser le maximum à 0 puis renvoyer autre chose que `null` pour un tableau vide.

## Ressources
- [Map (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : clés de tout type, ordre d'insertion
- [Map et Set (javascript.info)](https://fr.javascript.info/map-set) : itérer sur une Map
- [Boucles et itération (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Loops_and_iteration) : `for...of` et compagnie

## Indices
1. Il faut d'abord savoir combien de fois chaque élément apparaît.
2. Une Map conserve l'ordre de première apparition, donc parcourir ses paires règle l'égalité si tu es strict.
3. Garde deux variables : le meilleur élément et son compteur. Remplace-les seulement quand un compteur est strictement plus grand.
