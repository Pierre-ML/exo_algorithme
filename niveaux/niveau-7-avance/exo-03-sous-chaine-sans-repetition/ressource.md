# Exo 03 · Plus longue sous-chaîne sans répétition

> Niveau 7 · Techniques avancées : une fenêtre de taille variable qui s'agrandit à droite et se réduit à gauche quand une condition est violée.

## Ce que tu vas apprendre
- La **fenêtre glissante de taille variable** (deux bornes `debut` et `i`).
- Mémoriser les dernières positions vues avec une `Map`.
- Ne jamais faire reculer la borne de gauche.

## Le cours

### L'approche naïve
Pour chaque position de départ, avancer tant qu'il n'y a pas de doublon : O(n × longueur de la fenêtre). Sur une chaîne de 60 000 caractères tous différents au début, c'est des centaines de millions d'opérations : le test « grand » échoue.

### La technique
On garde une fenêtre `[debut, i]` qui est toujours valide. Pour chaque nouveau caractère :

1. s'il est déjà dans la fenêtre, on **déplace `debut`** juste après son ancienne position ;
2. on note sa position ;
3. on met à jour la meilleure longueur `i - debut + 1`.

Chaque indice n'est parcouru qu'une fois : **O(n)**.

### Exemple sur un autre problème
La plus longue sous-chaîne qui ne contient pas la lettre `"x"` (la fenêtre repart juste après chaque `x`) :

```js
function plusLongueSansX(str) {
  let debut = 0;
  let best = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === "x") debut = i + 1; // la fenêtre repart après le x
    best = Math.max(best, i - debut + 1);
  }
  return best;
}
plusLongueSansX("abxcdefxg"); // 4  ("cdef")
```

### Trace pour la technique complète sur `"abba"`

| i | caractère | position précédente | debut | fenêtre | best |
|---|-----------|---------------------|-------|---------|------|
| 0 | a | aucune | 0 | "a" | 1 |
| 1 | b | aucune | 0 | "ab" | 2 |
| 2 | b | 1 | 2 | "b" | 2 |
| 3 | a | 0 (avant debut) | 2 | "ba" | 2 |

À `i = 3`, le `a` vu en position 0 est **hors de la fenêtre** : `debut` ne doit pas reculer.

## Pièges à éviter
- Faire reculer `debut` (cas `"abba"`) : prends `max` ou teste que l'ancienne position est `>= debut`.
- Oublier la chaîne vide (résultat 0).
- Renvoyer la sous-chaîne au lieu de sa longueur.

## Ressources
- [Map (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : stocker caractère → dernière position.
- [Map et Set](https://fr.javascript.info/map-set) : tutoriel sur ces structures.

## Indices
1. Garde deux choses : le début de la fenêtre et, pour chaque caractère, la dernière position où tu l'as vu.
2. Quand le caractère courant a déjà été vu dans la fenêtre, avance le début juste après cette position.
3. Dans tous les cas, la fenêtre courante mesure `i - debut + 1` : garde le maximum.
