# Exo 10 · PGCD

> Niveau 1 · Les boucles : un algorithme vieux de 2300 ans, écrit avec une boucle `while`.

## Ce que tu vas apprendre
- Comprendre l'algorithme d'Euclide.
- Mettre à jour deux variables en même temps dans une boucle.
- Utiliser une variable temporaire pour ne pas écraser une valeur.

## Le cours

### Le PGCD
Le **plus grand commun diviseur** de a et b est le plus grand entier qui divise à la fois a et b. Par exemple, les diviseurs de 12 sont 1, 2, 3, 4, 6, 12 ; ceux de 18 sont 1, 2, 3, 6, 9, 18. Le plus grand en commun est 6.

### L'idée d'Euclide
Le PGCD de a et b est le même que celui de **b et du reste de a divisé par b**. On remplace donc le couple (a, b) par (b, a % b), et on recommence jusqu'à ce que le second nombre soit 0. Le PGCD est alors le premier nombre.

### Un déroulé complet
Calculons le PGCD de 48 et 18 :

| étape | a | b | a % b |
|-------|----|----|-------|
| 1 | 48 | 18 | 12 |
| 2 | 18 | 12 | 6 |
| 3 | 12 | 6 | 0 |
| 4 | 6 | 0 | (b vaut 0, on s'arrête) |

Le PGCD de 48 et 18 est donc 6. Ça tombe bien : 48 = 8 × 6 et 18 = 3 × 6.

À chaque étape, la nouvelle ligne se lit dans la précédente : le nouveau `a` est l'ancien `b`, et le nouveau `b` est l'ancien `a % b`.

### Échanger sans perdre une valeur
Si tu écris `a = b;` puis `b = a % b;`, la deuxième ligne utilise le **nouveau** `a`, ce qui est faux. Il faut mémoriser le reste avant :

```js
let x = 10;
let y = 3;
const temporaire = x + y; // on calcule d'abord avec les anciennes valeurs
x = y;                    // puis seulement on écrase
y = temporaire;
console.log(x, y); // 3 13
```

Le principe : calcule la nouvelle valeur dans une variable temporaire, puis fais tes affectations dans le bon ordre.

### Pourquoi la boucle s'arrête
Le reste d'une division est toujours strictement inférieur au diviseur : `b` diminue à chaque étape et finit par atteindre 0.

## Pièges à éviter
- Écraser `a` ou `b` avant d'avoir calculé le reste (voir ci-dessus).
- Écrire `while (b > 0)` puis oublier le cas où `b` vaut 0 dès le début : il est correct (on renvoie `a`), vérifie que ton code le gère.
- Renvoyer `b` au lieu de `a` en sortie de boucle.

## Ressources
- [L'opérateur reste % (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Remainder) : le reste de la division.
- [La boucle while (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/while) : la syntaxe de `while`.
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : tracer une boucle.

## Indices
1. Répète une opération simple sur le couple (a, b) tant qu'une condition est vraie.
2. La boucle tourne tant que `b` n'est pas 0 ; à chaque tour, le nouveau couple est (b, reste de a ÷ b).
3. Dans la boucle : `const reste = a % b; a = b; b = reste;`. À la sortie, la réponse est `a`.
