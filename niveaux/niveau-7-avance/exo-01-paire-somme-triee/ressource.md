# Exo 01 · Paire de somme dans un tableau trié

> Niveau 7 · Techniques avancées : le tri du tableau permet de remplacer deux boucles imbriquées par deux pointeurs qui avancent l'un vers l'autre.

## Ce que tu vas apprendre
- La technique des **deux pointeurs** posés aux extrémités d'un tableau trié.
- Pourquoi on peut éliminer des candidats sans les tester (raisonner sur l'ordre).
- Passer de O(n²) à O(n).

## Le cours

### L'approche naïve
Tester toutes les paires avec deux boucles : n × (n − 1) / 2 comparaisons, soit **O(n²)**. Pour 200 000 éléments, ça fait environ 20 milliards d'opérations : beaucoup trop.

### La technique : deux pointeurs
Quand le tableau est **trié**, on place un pointeur `gauche` sur le plus petit élément et un pointeur `droite` sur le plus grand. On regarde la somme :

- somme trop petite : le plus petit élément ne pourra jamais convenir avec aucun autre (le plus grand est déjà avec lui), on avance `gauche` ;
- somme trop grande : on recule `droite` ;
- somme égale : trouvé.

Chaque tour élimine un élément, donc au plus n tours : **O(n)** en temps, O(1) en mémoire.

### Exemple sur un autre problème
Trouver deux nombres dont le **produit** vaut une cible, dans un tableau trié de nombres positifs.

```js
function paireProduit(tab, cible) {
  let g = 0;
  let d = tab.length - 1;
  while (g < d) {
    const p = tab[g] * tab[d];
    if (p === cible) return [g, d];
    if (p < cible) g++;
    else d--;
  }
  return null;
}
paireProduit([1, 2, 3, 4, 6, 8], 18); // [2, 4]  (3 × 6)
```

### Trace sur `[1, 2, 3, 4, 6, 8]`, cible 18

| tour | g | d | tab[g] × tab[d] | décision |
|------|---|---|-----------------|----------|
| 1 | 0 | 5 | 8 | trop petit : g++ |
| 2 | 1 | 5 | 16 | trop petit : g++ |
| 3 | 2 | 5 | 24 | trop grand : d-- |
| 4 | 2 | 4 | 18 | trouvé : [2, 4] |

Avec plusieurs solutions possibles, la paire renvoyée est celle que les pointeurs rencontrent en premier. Dans ton exo, les tests ont une solution unique.

## Pièges à éviter
- Oublier la condition `g < d` : on utiliserait deux fois le même élément.
- Appliquer la technique à un tableau **non trié** : le raisonnement ne marche plus.
- Renvoyer les valeurs au lieu des **indices**.
- Un tableau vide ou à un seul élément ne contient aucune paire.

## Ressources
- [Boucles while et for](https://fr.javascript.info/while-for) : rappel sur les boucles et leurs conditions d'arrêt.
- [Array (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array) : accéder aux éléments et à `length`.

## Indices
1. Deux variables d'indices suffisent, une qui part de 0 et une qui part de la fin.
2. À chaque tour, compare la somme des deux éléments à `cible` pour savoir quel pointeur déplacer.
3. Boucle tant que le pointeur de gauche est strictement avant celui de droite ; si la boucle se termine sans trouver, renvoie `null`.
