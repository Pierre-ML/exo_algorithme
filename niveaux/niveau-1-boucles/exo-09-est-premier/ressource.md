# Exo 09 · Nombre premier

> Niveau 1 · Les boucles : chercher un diviseur, et s'arrêter dès qu'on en trouve un.

## Ce que tu vas apprendre
- Sortir d'une fonction depuis l'intérieur d'une boucle avec `return`.
- Raisonner sur « existe-t-il un diviseur ? ».
- Réduire le nombre de tours en s'arrêtant à la racine carrée.

## Le cours

### Définition
Un nombre est **premier** s'il a exactement deux diviseurs : 1 et lui-même. 2, 3, 5, 7, 11 sont premiers ; 4, 6, 9 ne le sont pas. Par convention, 0, 1 et les négatifs ne sont pas premiers.

### Le motif « chercher un contre-exemple »
Pour répondre à « est-ce que tous les éléments vérifient X ? », on cherche **un seul** élément qui ne vérifie pas X. Dès qu'on le trouve, on répond `false` immédiatement. Si la boucle va jusqu'au bout sans rien trouver, on répond `true`.

```js
// Vrai si aucun entier de 1 à max n'est un multiple de 7
function aucunMultipleDe7(max) {
  for (let i = 1; i <= max; i++) {
    if (i % 7 === 0) {
      return false; // contre-exemple trouvé : on arrête tout
    }
  }
  return true; // aucun contre-exemple
}

console.log(aucunMultipleDe7(6));  // true
console.log(aucunMultipleDe7(20)); // false
```

Ici le `return` dans la boucle est voulu : il interrompt la fonction.

### Où s'arrêter ?
Si n a un diviseur `d`, alors n a aussi un diviseur `n / d`. L'un des deux est donc toujours inférieur ou égal à la **racine carrée** de n. Inutile de tester au-delà.

Par exemple, pour 97 (racine carrée ≈ 9,8), il suffit de tester 2 à 9. Pour 7919 (≈ 89), seulement 2 à 88 au lieu de 7917 tours.

Tu peux écrire la condition d'arrêt `d * d <= n` (équivalent à `d <= racine de n`, sans appeler `Math.sqrt`) ou bien `d <= Math.sqrt(n)`.

### Tracer
Pour 25 : on teste d = 2 (reste 1), d = 3 (reste 1), d = 4 (reste 1), d = 5 : `25 % 5 === 0`, diviseur trouvé, on répond `false`. Pour 13 : d = 2 (reste 1), d = 3 (reste 1), d = 4 : `4 * 4 = 16 > 13`, la boucle s'arrête sans rien trouver, on répond `true`.

## Pièges à éviter
- Oublier les cas n < 2 (0, 1 et négatifs) : traite-les avant la boucle.
- Commencer à tester à 1 ou à n : 1 et n divisent toujours n, tout deviendrait « non premier ».
- Mettre `return true` **dans** la boucle : tu conclurais au premier diviseur qui ne divise pas.
- Écrire `d < racine` au lieu de `d <= racine` : 4 serait déclaré premier (racine de 4 = 2).

## Ressources
- [La boucle for (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/for) : syntaxe de `for`.
- [Math.sqrt (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/sqrt) : la racine carrée.
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : dont `break` et `continue`.

## Indices
1. Écarte d'abord les nombres trop petits, puis cherche un diviseur.
2. Teste les diviseurs possibles à partir de 2. `n % d === 0` signifie que d divise n.
3. `for (let d = 2; d * d <= n; d++)` : si `n % d === 0`, renvoie `false` tout de suite. Après la boucle, renvoie `true`.
