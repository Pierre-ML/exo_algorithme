# Exo 09 · Première occurrence dans un tableau trié

> Niveau 4 · Recherche et tri : la dichotomie ne sert pas qu'à « trouver » ; elle sait aussi trouver une frontière.

## Ce que tu vas apprendre
- Adapter la recherche dichotomique quand il y a des **doublons**.
- Mémoriser un candidat tout en continuant à chercher.
- Voir qu'une recherche dichotomique cherche en fait une *frontière* dans un tableau trié.

## Le cours

### Le problème des doublons
Dans `[1, 2, 2, 2, 5]`, la dichotomie classique peut tomber sur n'importe lequel des trois 2. Si tu t'arrêtes dès que tu trouves, tu ne sais pas si c'est le premier. Et reculer case par case jusqu'au premier est O(n) dans le pire cas (un tableau rempli de la même valeur).

### Ne pas s'arrêter quand on trouve
Quand tu trouves la valeur, tu sais que c'est une **réponse possible**, mais peut-être qu'il y en a une plus à gauche. Alors :
- tu **mémorises** l'indice trouvé dans une variable `resultat` ;
- tu continues à chercher, mais seulement dans la moitié **gauche** ;
- à la fin de la boucle, `resultat` contient la plus à gauche rencontrée (ou -1).

Même schéma, sur un autre problème : trouver la dernière valeur strictement inférieure à un seuil dans un tableau trié.

```js
function derniereInferieure(tab, seuil) {
  let debut = 0, fin = tab.length - 1, candidat = -1;
  while (debut <= fin) {
    const milieu = Math.floor((debut + fin) / 2);
    if (tab[milieu] < seuil) {
      candidat = milieu;   // une réponse possible, on cherche plus à droite
      debut = milieu + 1;
    } else {
      fin = milieu - 1;
    }
  }
  return candidat;
}
derniereInferieure([1, 3, 5, 8], 6); // 2
```

Ici on cherche à droite ; pour la première occurrence, tu chercheras à gauche.

### Complexité
La boucle coupe toujours la zone en deux : **O(log n)**, même si tous les éléments sont identiques. Le test compte les lectures pour s'en assurer.

## Pièges à éviter
- S'arrêter à la première valeur trouvée avec un `return`.
- Reculer avec une boucle `while (tab[i - 1] === x)` : O(n) dans le pire cas.
- Oublier de renvoyer -1 quand la valeur est absente (`resultat` doit valoir -1 au départ).
- Lire plusieurs fois `tab[milieu]` à chaque tour : stocke-le dans une variable.

## Ressources
- [Math.floor()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) : le milieu entier.
- [Boucles : while et for](https://fr.javascript.info/while-for) : la boucle `while`.
- [VisuAlgo : listes](https://visualgo.net/fr/list) : la recherche dichotomique animée.

## Indices
1. Pars de la recherche dichotomique de l'exo 2 et ajoute une variable `resultat = -1`.
2. Quand `tab[milieu] === x`, ne renvoie rien : note `resultat = milieu` et continue.
3. Après avoir noté le résultat, cherche à gauche : `fin = milieu - 1`. Si `tab[milieu] < x`, va à droite. Renvoie `resultat` après la boucle.
