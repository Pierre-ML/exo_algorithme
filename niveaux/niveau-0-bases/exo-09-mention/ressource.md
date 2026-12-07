# Exo 09 · Mention d'une note

> Niveau 0 · Les bases : enchaîner des conditions dans le bon ordre et soigner les bornes.

## Ce que tu vas apprendre
- Ordonner des `if / else if` pour que chaque cas soit atteint
- Utiliser `||` (OU) pour regrouper des cas
- Vérifier les valeurs limites (les bornes)

## Le cours

### L'opérateur OU : `||`
`||` vaut `true` si **au moins un** des deux côtés est vrai :

```js
const jour = 6;
console.log(jour === 6 || jour === 7); // true  (week-end)
console.log(jour === 1 || jour === 2); // false
```

Il est pratique pour regrouper deux cas qui donnent la même réponse, par exemple « trop petit ou trop grand ».

### Le piège des intervalles
Pour une série de tranches, on enchaîne les `else if` en partant du cas le plus restrictif. Comme le premier `if` vrai arrête tout, **chaque test hérite des précédents** :

```js
function tailleVetement(cm) {
  if (cm < 160) {
    return "S";
  } else if (cm < 175) {   // ici on sait déjà que cm >= 160
    return "M";
  } else if (cm < 190) {   // ici cm >= 175
    return "L";
  } else {
    return "XL";
  }
}
```

Grâce à cet ordre, tu n'as pas besoin d'écrire `cm >= 160 && cm < 175`. Le piège est l'**ordre** : si tu mets `cm < 190` en premier, tout le monde sera « L ».

### Strict ou large ?
« Moins de 10 » s'écrit `< 10` : 10 n'est **pas** concerné. Donc 10 tombe dans la tranche suivante. Les bornes (10, 12, 14, 16, 20) sont l'endroit où les erreurs se cachent : teste-les à la main avant de lancer les tests.

### Les cas invalides en premier
Quand certaines valeurs n'ont aucun sens (note négative ou supérieure à 20), élimine-les **d'abord** avec un `if` placé tout en haut. Sinon, une note de 25 serait « Très bien » !

## Pièges à éviter
- Mettre le test « invalide » à la fin : 25 passerait pour « Très bien » et -3 pour « Ajourné ».
- Confondre `<` et `<=` : 10 doit donner « Passable », pas « Ajourné ».
- Mal orthographier les mentions : « Ajourné », « Très bien » (avec accents et majuscule).
- Oublier que 20 est valide, mais pas 21.

## Ressources
- [Branchements conditionnels : if, '?'](https://fr.javascript.info/ifelse) : enchaîner des `else if`.
- [Opérateurs logiques](https://fr.javascript.info/logical-operators) : `||` et `&&`.
- [OU logique (||)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Logical_OR) : la référence MDN.

## Indices
1. Traite d'abord les notes qui n'ont pas de sens, avant toute mention.
2. Ensuite, du plus petit seuil au plus grand : < 10, puis < 12, etc.
3. Premier test : `note < 0 || note > 20`. Puis `else if (note < 10)`, `else if (note < 12)`, et le dernier `else` pour « Très bien ».
