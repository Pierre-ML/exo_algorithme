# Exo 06 · Compter les chiffres

> Niveau 1 · Les boucles : la boucle `while`, utile quand on ne sait pas à l'avance combien de tours il faudra.

## Ce que tu vas apprendre
- Écrire une boucle `while`.
- Utiliser la division entière par 10 pour « enlever » le dernier chiffre.
- Traiter les cas limites (zéro, négatifs).

## Le cours

### `for` ou `while` ?
`for` est idéal quand on connaît le nombre de tours. `while` répète **tant qu'une condition est vraie**, sans compteur imposé :

```js
let n = 100;
let tours = 0;
while (n > 1) {
  n = n / 2;
  tours++;
}
console.log(tours); // 7
```

Il faut que quelque chose dans la boucle fasse évoluer la condition vers « faux », sinon la boucle ne s'arrête jamais (boucle infinie !).

### Division entière
En JavaScript, `/` donne un résultat décimal : `17 / 10` vaut `1.7`. Pour garder la partie entière, on utilise `Math.floor` :

```js
console.log(Math.floor(17 / 10)); // 1
console.log(17 % 10);              // 7 (le dernier chiffre)
```

Retiens :
- `n % 10` donne le **dernier chiffre** de n ;
- `Math.floor(n / 10)` **retire** le dernier chiffre.

### Tracer une boucle while
Exemple avec un autre problème : compter combien de fois on peut diviser 500 par 10 avant de tomber sous 1.

| tour | n au début | n >= 1 ? | n après |
|------|-----------|----------|---------|
| 1 | 500 | oui | 50 |
| 2 | 50 | oui | 5 |
| 3 | 5 | oui | 0 |
| fin | 0 | non | stop |

### Cas limites
- Le nombre 0 s'écrit avec **un** chiffre : traite ce cas à part ou adapte ta condition.
- Un nombre négatif a les mêmes chiffres que sa valeur absolue : `Math.abs(-56)` vaut `56`.
- Interdiction de passer par une chaîne (`String(`, `.toString(`, `.length`) : l'exo veut que tu fasses le calcul.

## Pièges à éviter
- Oublier de modifier `n` dans la boucle : boucle infinie.
- Oublier `Math.floor` : `n / 10` reste décimal et la boucle dure très longtemps.
- Oublier le cas 0 (il faut renvoyer 1) et les négatifs (`-56 / 10` ne converge pas comme tu l'imagines).

## Ressources
- [La boucle while (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/while) : syntaxe de `while`.
- [Math.floor (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) : arrondi à l'entier inférieur.
- [Math.abs (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/abs) : valeur absolue.

## Indices
1. Chaque division par 10 enlève un chiffre : compte combien de divisions sont possibles.
2. Commence par prendre la valeur absolue, et traite 0 à part (ou démarre le compteur intelligemment).
3. Compteur à 1 (le dernier chiffre existe toujours) ; tant que le nombre est >= 10, divise-le par 10 (avec `Math.floor`) et ajoute 1 au compteur.
