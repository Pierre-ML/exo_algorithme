# Exo 08 · Puissance

> Niveau 1 · Les boucles : répéter une multiplication autant de fois que nécessaire.

## Ce que tu vas apprendre
- Reconnaître qu'une puissance est une multiplication répétée.
- Choisir le bon nombre de tours et la bonne valeur de départ.
- Écrire une boucle dont le compteur ne sert qu'à compter.

## Le cours

### Une puissance, c'est quoi ?
`b` puissance `e` signifie b multiplié par lui-même e fois :

- 3 puissance 4 = 3 × 3 × 3 × 3 = 81
- 5 puissance 1 = 5
- 5 puissance 0 = 1 (par convention)

JavaScript propose `**` et `Math.pow`, mais ici tu les remplaces par une boucle pour comprendre ce qu'ils font.

### Le compteur « muet »
Parfois, la valeur du compteur n'importe pas : on veut juste répéter **un nombre précis de fois**. La forme classique est de partir de 0 et de s'arrêter **avant** le nombre de tours voulu :

```js
function repeterMot(mot, fois) {
  let texte = "";
  for (let i = 0; i < fois; i++) {
    texte += mot;
  }
  return texte;
}

console.log(repeterMot("ha", 3)); // "hahaha"
```

`i` prend les valeurs 0, 1, 2 : cela fait bien 3 tours. Avec `fois = 0`, la condition `0 < 0` est fausse, la boucle ne tourne pas et on renvoie le texte de départ (la chaîne vide).

### Tracer
Pour `repeterMot("ha", 3)` :

| tour | i | texte avant | texte après |
|------|---|-------------|-------------|
| 1 | 0 | "" | "ha" |
| 2 | 1 | "ha" | "haha" |
| 3 | 2 | "haha" | "hahaha" |

### Le lien avec l'accumulateur
La valeur de départ doit être l'**élément neutre** de l'opération utilisée : `""` pour la concaténation, `0` pour l'addition, **1** pour la multiplication.

## Pièges à éviter
- Partir de `0` pour l'accumulateur : tout vaut 0.
- Faire un tour de trop ou de moins : teste `exposant = 1` et `exposant = 0`.
- Utiliser `**` ou `Math.pow` : un test les détecte.
- Multiplier le résultat par l'exposant au lieu de la base.

## Ressources
- [L'opérateur d'exponentiation (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Exponentiation) : ce que tu réimplémentes.
- [La boucle for (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for) : la syntaxe.
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : explications détaillées.

## Indices
1. Il te faut un résultat qui est multiplié plusieurs fois par la même valeur.
2. Le nombre de tours est l'exposant ; le résultat de départ est 1.
3. `let r = 1;` puis une boucle de `exposant` tours où tu fais `r *= base;`. Renvoie `r`.
