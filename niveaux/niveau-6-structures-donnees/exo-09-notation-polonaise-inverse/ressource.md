# Exo 09 · Notation polonaise inverse

> Niveau 6 · Structures de données : évaluer une expression sans parenthèses, avec une simple pile.

## Ce que tu vas apprendre
- Lire la notation polonaise inverse (NPI).
- Évaluer une expression avec une pile de nombres.
- Détecter et signaler une expression invalide.

## Le cours

### La notation
En NPI, l'opérateur se place **après** ses deux opérandes. Plus besoin de parenthèses ni de priorités.

| Notation habituelle | NPI |
|---|---|
| `3 + 4` | `3 4 +` |
| `(3 + 4) * 2` | `3 4 + 2 *` |
| `10 - 4` | `10 4 -` |

### L'algorithme
On lit les jetons de gauche à droite :
- un **nombre** : on l'empile ;
- un **opérateur** : on dépile deux nombres, on applique l'opérateur, on empile le résultat.

À la fin, il doit rester exactement un nombre : le résultat.

```
"6 2 /"   pile : [6] → [6, 2] → opérateur / → [3]
```

### L'ordre des opérandes
Le premier dépilé est l'opérande de **droite**. Pour `10 4 -`, on dépile d'abord 4, puis 10 : le calcul est `10 - 4`.

### Outils utiles
```js
"3 4 +".split(" ");     // ["3", "4", "+"]
Number("12");           // 12
Number("abc");          // NaN
Math.trunc(-7 / 2);     // -3 (coupe la partie décimale)
```

`"  "` ou `""` donne des jetons vides : filtre-les ou utilise `trim()`.

## Pièges à éviter
- Inverser les opérandes pour `-` et `/`.
- Reconnaître `-3` comme un opérateur : seul le jeton exactement `"-"` en est un.
- Oublier de vérifier qu'il y a au moins deux nombres avant d'appliquer un opérateur.
- Renvoyer un résultat alors qu'il reste plusieurs nombres dans la pile.
- Oublier la division par zéro.

## Ressources
- [Math.trunc (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/trunc) : supprimer la partie décimale.
- [String.prototype.split (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/split) : découper une chaîne en jetons.
- [Visualgo : liste, pile, file](https://visualgo.net/fr/list) : le fonctionnement d'une pile.

## Indices
1. Découpe l'expression en jetons, puis traite-les un par un.
2. Un tableau sert de pile : `push` pour les nombres, `pop` deux fois pour un opérateur.
3. Renvoie `null` si un opérateur manque d'opérandes, si le jeton est inconnu, si on divise par 0, ou si la pile finale n'a pas exactement un élément.
