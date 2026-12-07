# Exo 11 · Inverser un nombre

> Niveau 1 · Les boucles : construire un nombre chiffre par chiffre avec `* 10 +`.

## Ce que tu vas apprendre
- Reconstruire un nombre en lui ajoutant des chiffres à droite.
- Gérer le signe séparément.
- Combiner extraction de chiffres et accumulateur.

## Le cours

### Ajouter un chiffre à droite
Pour passer de 12 à 123, on décale 12 d'un rang (× 10) et on ajoute le nouveau chiffre :

```js
let nombre = 12;
nombre = nombre * 10 + 3;
console.log(nombre); // 123
```

Répété en boucle, ce geste construit n'importe quel nombre chiffre par chiffre.

### Extraire, puis reconstruire
Tu connais déjà `n % 10` (dernier chiffre) et `Math.floor(n / 10)` (retire le dernier chiffre). Voici un autre problème : construire le **nombre formé des seuls chiffres pairs** d'un nombre.

```js
let n = 2468;
let resultat = 0;
while (n > 0) {
  const chiffre = n % 10;
  if (chiffre % 2 === 0) {
    resultat = resultat * 10 + chiffre;
  }
  n = Math.floor(n / 10);
}
console.log(resultat); // 8642
```

Les chiffres sont lus de droite à gauche (8, 6, 4, 2) et ajoutés à droite du résultat : l'ordre est donc inversé.

### Tracer
| tour | n au début | chiffre | résultat après |
|------|-----------|---------|----------------|
| 1 | 2468 | 8 | 8 |
| 2 | 246 | 6 | 86 |
| 3 | 24 | 4 | 864 |
| 4 | 2 | 2 | 8642 |
| fin | 0 | | |

### Le signe et les zéros finaux
- Pour un nombre négatif, mémorise le signe, travaille sur la valeur absolue (`Math.abs`), puis remets le signe à la fin.
- 1200 devient 21 : les zéros de fin lus en premier ajoutent des `0` à gauche du résultat, qui ne changent pas sa valeur. Tu n'as rien de spécial à faire.

## Pièges à éviter
- Oublier de remettre le signe négatif.
- Écrire `resultat + 10 * chiffre` au lieu de `resultat * 10 + chiffre`.
- Utiliser une chaîne et `.reverse()` : interdit ici (`String(`, `.toString(`, `.length` sont détectés).
- Modifier `n` avant d'avoir lu son dernier chiffre.

## Ressources
- [Math.floor (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/floor) : division entière.
- [Math.abs (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Math/abs) : valeur absolue.
- [Les boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : la boucle while.

## Indices
1. Lis les chiffres de droite à gauche et reconstruis un nouveau nombre dans l'ordre où tu les lis.
2. Un accumulateur démarre à 0 ; à chaque chiffre lu, il est multiplié par 10 puis augmenté du chiffre.
3. Mémorise le signe, prends la valeur absolue, boucle tant que `n > 0` avec `r = r * 10 + n % 10` puis `n = Math.floor(n / 10)`. Remets le signe à la fin.
