# Exo 04 · Sous-tableau de somme maximale

> Niveau 7 · Techniques avancées : l'algorithme de Kadane décide à chaque élément s'il faut prolonger la somme en cours ou repartir de zéro.

## Ce que tu vas apprendre
- L'algorithme de **Kadane** : une seule passe, deux variables.
- Raisonner avec « meilleure somme se terminant ici ».
- Gérer le cas où tous les nombres sont négatifs.

## Le cours

### L'approche naïve
Essayer tous les débuts et toutes les fins (avec une somme cumulée) : O(n²). Pour 200 000 éléments, 20 milliards d'opérations : le test « grand » échoue.

### La technique : Kadane
Pour chaque position `i`, on calcule `courant` : la meilleure somme d'un sous-tableau qui **se termine exactement en `i`**. Deux choix seulement :

- prolonger le sous-tableau précédent : `courant + tab[i]` ;
- repartir de `tab[i]` seul (si le passé est un poids mort).

```js
courant = Math.max(tab[i], courant + tab[i]);
meilleur = Math.max(meilleur, courant);
```

On part du **premier élément** (et non de 0), ce qui gère les tableaux entièrement négatifs. Complexité : **O(n)**, mémoire O(1).

### Exemple sur un autre problème
La plus longue suite de nombres strictement positifs consécutifs (même schéma « prolonger ou repartir ») :

```js
function plusLongueSerie(tab) {
  let courant = 0;
  let meilleur = 0;
  for (const x of tab) {
    courant = x > 0 ? courant + 1 : 0; // prolonger ou repartir
    meilleur = Math.max(meilleur, courant);
  }
  return meilleur;
}
plusLongueSerie([3, 1, -2, 5, 6, 7, 0]); // 3
```

### Trace de Kadane sur `[-2, 1, -3, 4, -1, 2]`

| i | tab[i] | courant | meilleur |
|---|--------|---------|----------|
| 0 | -2 | -2 | -2 |
| 1 | 1 | max(1, -1) = 1 | 1 |
| 2 | -3 | max(-3, -2) = -2 | 1 |
| 3 | 4 | max(4, 2) = 4 | 4 |
| 4 | -1 | max(-1, 3) = 3 | 4 |
| 5 | 2 | max(2, 5) = 5 | 5 |

## Pièges à éviter
- Initialiser `meilleur` à 0 : faux si tout est négatif (la réponse est le plus grand élément).
- Oublier que le sous-tableau doit être **non vide**.
- Le tableau vide renvoie `null`.

## Ressources
- [Math.max (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/max) : comparer deux valeurs.
- [Boucles while et for](https://fr.javascript.info/while-for) : parcourir un tableau.

## Indices
1. Traite d'abord le tableau vide, puis initialise tes variables avec le premier élément.
2. À chaque élément, « la meilleure somme qui se termine ici » est soit l'élément seul, soit lui ajouté à la précédente.
3. Garde à part le maximum de toutes ces valeurs : c'est ta réponse.
