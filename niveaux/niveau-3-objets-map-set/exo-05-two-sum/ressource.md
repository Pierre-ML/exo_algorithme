# Exo 05 · Two Sum

> Niveau 3 · Objets, Map et Set : chercher dans un tableau, c'est parcourir ; chercher dans une Map, c'est direct.

## Ce que tu vas apprendre
- Résoudre un problème d'abord « à la main » (deux boucles), puis plus vite (une Map)
- Comprendre pourquoi `includes` / `indexOf` parcourent le tableau mais `Map.has` non
- Une première intuition de la complexité : O(n²) contre O(n)

## Le cours
Le problème : dans une liste, trouver deux éléments dont la somme vaut une valeur donnée. Voici le même type de problème sur une autre question (la différence) :

### Version naïve : deux boucles
```js
function pairePourDifference(tab, d) {
  for (let j = 0; j < tab.length; j++) {
    for (let i = 0; i < j; i++) {
      if (tab[j] - tab[i] === d) return [i, j];
    }
  }
  return null;
}
```
Pour chaque j, on revérifie tous les i précédents. Avec n éléments, il y a environ n²/2 comparaisons : on note **O(n²)**. Pour 10 000 éléments : 50 millions d'opérations ; pour 100 000 : 5 milliards.

### Version rapide : mémoriser avec une Map
Au lieu de chercher le complément dans le tableau, on le **retrouve directement** dans une Map qui contient les valeurs déjà vues (valeur → indice) :

```js
const vus = new Map();
vus.set(10, 0);
console.log(vus.has(10));  // true, sans parcourir
console.log(vus.get(10));  // 0
```

L'algorithme : parcourir j de gauche à droite ; pour `tab[j]`, le complément est `cible - tab[j]` ; s'il est déjà dans la Map, on a gagné ; sinon on ajoute `tab[j]` dans la Map. Un seul parcours : **O(n)**.

### À retenir
| Chercher dans... | Coût d'une recherche |
|---|---|
| un tableau (`includes`, `indexOf`) | on parcourt : proportionnel à n |
| une Map / un Set | quasi immédiat |

Les deux versions renvoient la même chose si tu respectes l'ordre « premier j possible ».

## Pièges à éviter
- Utiliser deux fois le même indice (`[i, i]`) : ajoute la valeur dans la Map **après** avoir cherché son complément.
- Avec des doublons (`[3, 3]`, cible 6), la Map doit contenir le premier 3 avant de traiter le second.
- Oublier `null` quand rien n'est trouvé.
- Renvoyer `[j, i]` : l'énoncé demande i < j.

## Ressources
- [Map (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : `has`, `get`, `set`
- [Map et Set (javascript.info)](https://fr.javascript.info/map-set) : dictionnaires à clés quelconques
- [Array.prototype.indexOf (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf) : une recherche qui parcourt le tableau

## Indices
1. Commence par la version avec deux boucles : pour chaque j, teste tous les i plus petits.
2. Pour accélérer : pour `tab[j]`, de quelle valeur as-tu besoin ? Comment savoir en un coup si elle a déjà été vue ?
3. Map valeur → indice. À chaque j : si `cible - tab[j]` est dans la Map, renvoie `[indiceTrouvé, j]` ; sinon `set(tab[j], j)`.
