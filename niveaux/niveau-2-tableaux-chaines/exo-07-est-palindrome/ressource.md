# Exo 07 · Palindrome

> Niveau 2 · Tableaux et chaînes : Comparer une chaîne nettoyée avec elle-même lue à l'envers, avec deux indices.

## Ce que tu vas apprendre
- Normaliser une chaîne avec `toLowerCase` et en retirant les espaces
- Utiliser deux indices qui avancent l'un vers l'autre
- Sortir d'une fonction dès qu'on a la réponse

## Le cours
### Normaliser

Avant de comparer, on met le texte sous une forme commune. `toLowerCase()` renvoie une **nouvelle** chaîne en minuscules (l'originale ne change pas, rappel : immuable).

```js
"BoNjOuR".toLowerCase();     // "bonjour"
```

Pour retirer les espaces, tu peux construire une nouvelle chaîne en ne gardant que les caractères qui ne sont pas des espaces :

```js
let sansEspaces = "";
for (const c of "a b c") {
  if (c !== " ") {
    sansEspaces += c;
  }
}
// "abc"
```

### Deux indices

Au lieu d'inverser la chaîne, on peut comparer le début et la fin, puis se rapprocher du milieu. On utilise deux indices : `debut` qui avance, `fin` qui recule.

```js
// Vérifier que le premier et le dernier élément d'un tableau sont égaux,
// puis le deuxième et l'avant-dernier, etc.
let debut = 0;
let fin = tab.length - 1;
while (debut < fin) {
  if (tab[debut] !== tab[fin]) {
    return false;       // une différence suffit
  }
  debut++;
  fin--;
}
return true;            // aucune différence trouvée
```

La boucle s'arrête quand les indices se croisent : inutile de tout comparer deux fois.

## Pièges à éviter
- Oublier de passer en minuscules : `"Kayak"` doit être un palindrome
- Oublier les espaces : le test avec la phrase demande de les ignorer
- Renvoyer `true` trop tôt, avant d'avoir comparé toutes les paires
- Chaîne vide : le résultat attendu est `true`

## Ressources
- [Chaînes de caractères (javascript.info)](https://fr.javascript.info/string) : le chapitre complet sur les chaînes
- [String.prototype.toLowerCase (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase) : passer une chaîne en minuscules
- [Boucles while et for (javascript.info)](https://fr.javascript.info/while-for) : rappel sur les boucles

## Indices
1. Commence par fabriquer une version « propre » du texte : minuscules, sans espaces.
2. Place un indice au début et un autre à la fin de cette version propre.
3. Tant qu'ils ne se croisent pas, compare les deux caractères : s'ils diffèrent, renvoie false ; sinon rapproche les indices. À la fin, renvoie true.
