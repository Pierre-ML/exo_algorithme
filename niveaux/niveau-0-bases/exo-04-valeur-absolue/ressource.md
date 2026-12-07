# Exo 04 · Valeur absolue

> Niveau 0 · Les bases : utiliser un `if` pour traiter un cas particulier, ici les nombres négatifs.

## Ce que tu vas apprendre
- Ce qu'est la valeur absolue
- Changer le signe d'un nombre
- Traiter un « cas particulier » avec un seul `if`

## Le cours

### La valeur absolue
La valeur absolue d'un nombre est sa **distance à zéro**, donc toujours positive ou nulle. 7 est à 7 de zéro, et -7 aussi : leur valeur absolue vaut 7. On l'écrit |-7| = 7.

Autrement dit : un nombre positif ne change pas, un nombre négatif voit son signe changer.

### Changer le signe
Pour obtenir l'opposé d'un nombre, on met un `-` devant, ou on multiplie par -1 :

```js
const x = 4;
console.log(-x);     // -4
const y = -9;
console.log(-y);     // 9   (l'opposé d'un négatif est positif)
console.log(y * -1); // 9
```

### Ne modifier que dans un cas
Tu n'as pas toujours besoin de `else`. Une fonction peut traiter le cas spécial d'abord, puis renvoyer la valeur normale :

```js
// Renvoie un score plafonné à 100
function plafonner(score) {
  if (score > 100) {
    return 100; // cas particulier
  }
  return score; // cas normal
}
```

### Et zéro ?
0 n'est ni positif ni négatif. Réfléchis : faut-il le traiter à part, ou est-il déjà bien géré par ton `if` ?

## Pièges à éviter
- Utiliser `Math.abs` : interdit ici, tu dois le recoder.
- Oublier le cas des nombres positifs (ton `return` doit exister dans tous les cas).
- Renvoyer `-n` pour tous les nombres : un positif deviendrait négatif !

## Ressources
- [Branchements conditionnels : if, '?'](https://fr.javascript.info/ifelse) : rappel sur `if`.
- [Opérateurs](https://fr.javascript.info/operators) : l'opérateur `-` unaire (l'opposé).
- [Math.abs](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/abs) : ce que fait la fonction que tu recodes.

## Indices
1. Il y a deux situations : `n` est négatif, ou il ne l'est pas.
2. Un nombre négatif doit devenir son opposé, un autre reste tel quel.
3. `if (n < 0)` renvoie `-n`, sinon renvoie `n`.
