# Exo 01 · Recherche linéaire

> Niveau 4 · Recherche et tri : la plus simple des recherches, et ton premier contact avec la notation Big O.

## Ce que tu vas apprendre
- Parcourir un tableau pour y chercher une valeur.
- Lire et comprendre la notation **Big O** (O(1), O(log n), O(n), O(n log n), O(n²)).
- Estimer combien d'opérations un algorithme fait quand les données grossissent.

## Le cours

### Chercher une valeur
La recherche linéaire regarde les cases une par une, dans l'ordre, jusqu'à trouver la valeur ou arriver au bout.

```js
function positionDuPremierPair(tab) {
  for (let i = 0; i < tab.length; i++) {
    if (tab[i] % 2 === 0) return i; // trouvé : on s'arrête tout de suite
  }
  return -1; // on a tout regardé, rien trouvé
}
positionDuPremierPair([3, 7, 10, 5]); // 2
```

Un `return` dans une boucle arrête la fonction immédiatement. Le `-1` ne se renvoie qu'après la boucle.

### Mesurer le coût : la notation Big O
Deux programmes corrects ne se valent pas : l'un peut être mille fois plus lent que l'autre. On ne mesure pas en secondes (ça dépend de l'ordinateur) mais en **nombre d'opérations en fonction de n**, la taille des données. On ne garde que l'ordre de grandeur : `3n + 5` s'écrit simplement **O(n)**.

Le Big O décrit en général le **pire cas**. Pour la recherche linéaire, le pire cas est « la valeur est absente » : on regarde les n cases. C'est du **O(n)**.

| Notation | Nom | Exemple | Opérations pour n = 1 000 000 |
|---|---|---|---|
| O(1) | constant | lire `tab[0]` | 1 |
| O(log n) | logarithmique | recherche dichotomique | environ 20 |
| O(n) | linéaire | recherche linéaire, trouver le max | 1 000 000 |
| O(n log n) | quasi-linéaire | tri fusion, tri rapide | environ 20 000 000 |
| O(n²) | quadratique | tri à bulles, sélection, insertion | 1 000 000 000 000 |

Pour fixer les idées : à 1 milliard d'opérations par seconde, O(n log n) prend 0,02 s sur un million d'éléments, alors que O(n²) prend environ **17 minutes**. C'est pour ça que le choix de l'algorithme compte.

Règle pratique : une boucle sur n éléments donne O(n) ; une boucle dans une boucle, toutes deux sur n, donne O(n²) ; couper le problème en deux à chaque étape donne O(log n).

## Pièges à éviter
- Renvoyer la valeur trouvée au lieu de son **indice**.
- Mettre le `return -1` dans la boucle : tu abandonnes dès la première case qui ne correspond pas.
- Oublier que le tableau peut être vide.
- Utiliser `indexOf` : l'exo te demande de le refaire toi-même.

## Ressources
- [Boucles : while et for](https://fr.javascript.info/while-for) : rappel sur `for` et sortie de boucle.
- [Array.prototype.indexOf()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf) : la méthode native que tu reconstruis ici.
- [VisuAlgo : tri](https://visualgo.net/fr/sorting) : visualiser des algorithmes pas à pas (utile pour la suite du niveau).

## Indices
1. Parcours les indices de 0 à `tab.length - 1`.
2. À chaque case, compare `tab[i]` avec `x` avec `===`.
3. Dès que c'est égal, renvoie `i` ; si la boucle se termine sans rien trouver, renvoie -1 après la boucle.
