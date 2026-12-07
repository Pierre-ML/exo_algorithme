# Exo 02 · Recherche dichotomique

> Niveau 4 · Recherche et tri : sur un tableau trié, on élimine la moitié des cases à chaque essai.

## Ce que tu vas apprendre
- Exploiter le fait qu'un tableau est **trié** pour chercher plus vite.
- Maintenir un intervalle de recherche avec deux bornes.
- Comprendre pourquoi O(log n) est si impressionnant.

## Le cours

### L'idée : le dictionnaire
Pour trouver un mot dans un dictionnaire, tu ne lis pas toutes les pages. Tu ouvres au milieu, tu regardes si ton mot est avant ou après, et tu recommences sur la bonne moitié.

### L'algorithme
On garde deux indices : `debut` et `fin`, qui délimitent la zone où la valeur peut encore se trouver. À chaque tour :

1. on calcule le milieu : `Math.floor((debut + fin) / 2)` ;
2. si la case du milieu est la valeur cherchée, c'est gagné ;
3. si elle est trop petite, la valeur est à droite : on remonte `debut` juste après le milieu ;
4. si elle est trop grande, la valeur est à gauche : on descend `fin` juste avant le milieu ;
5. quand `debut > fin`, la zone est vide : la valeur est absente.

```js
// Combien de fois peut-on couper 1000 en deux avant d'arriver à 1 ?
let taille = 1000;
let coupes = 0;
while (taille > 1) {
  taille = Math.floor(taille / 2);
  coupes++;
}
console.log(coupes); // 9 : c'est ça, O(log n)
```

### Pourquoi c'est énorme
Doubler la taille du tableau ajoute **une seule** étape. Un tableau de 1 000 000 d'éléments demande environ 20 comparaisons, contre 1 000 000 pour la recherche linéaire. Un milliard d'éléments : 30 étapes. C'est du **O(log n)**.

Condition indispensable : le tableau doit être trié. Sinon, éliminer une moitié n'a aucun sens.

## Pièges à éviter
- **Boucle infinie** : si tu recopies `milieu` dans `debut` ou `fin` sans `+ 1` / `- 1`, la zone peut ne jamais rétrécir.
- Écrire `while (debut < fin)` au lieu de `<=` : tu rates le cas où il reste une seule case.
- Oublier de prendre la partie entière (`Math.floor`) du milieu.
- Parcourir quand même tout le tableau : le test compte les lectures.

## Ressources
- [Math.floor()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) : arrondir à l'entier inférieur.
- [Boucles : while et for](https://fr.javascript.info/while-for) : la boucle `while`.
- [VisuAlgo : listes](https://visualgo.net/fr/list) : voir une recherche dichotomique animée sur une liste triée.

## Indices
1. Deux variables : `debut = 0` et `fin = tab.length - 1`.
2. Boucle tant que `debut <= fin`, avec `milieu = Math.floor((debut + fin) / 2)`.
3. Selon la comparaison de `tab[milieu]` avec `x` : renvoie `milieu`, ou `debut = milieu + 1`, ou `fin = milieu - 1`. Après la boucle : -1.
