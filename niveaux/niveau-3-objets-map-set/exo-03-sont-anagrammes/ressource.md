# Exo 03 · Anagrammes

> Niveau 3 · Objets, Map et Set : deux mots sont anagrammes s'ils ont le même « inventaire » de lettres.

## Ce que tu vas apprendre
- Normaliser une chaîne (minuscules, sans espaces)
- Construire un tableau de comptage et le comparer à un autre
- Voir deux stratégies : compter ou trier

## Le cours
Deux mots sont des anagrammes quand chaque lettre apparaît **le même nombre de fois** dans les deux. L'ordre n'a aucune importance.

### Étape 1 : normaliser
```js
const brut = "Le Mot";
const propre = brut.toLowerCase().replaceAll(" ", "");
console.log(propre); // "lemot"
```

### Étape 2 : compter
Le motif compteur du dictionnaire sert encore :

```js
function inventaire(s) {
  const nb = {};
  for (const c of s) nb[c] = (nb[c] || 0) + 1;
  return nb;
}
console.log(inventaire("sos")); // { s: 2, o: 1 }
```

### Étape 3 : comparer deux inventaires
Deux objets ne se comparent pas avec `===` (c'est l'identité, pas le contenu). Il faut comparer le nombre de clés, puis chaque valeur :

```js
function memeInventaire(x, y) {
  const cx = Object.keys(x);
  if (cx.length !== Object.keys(y).length) return false;
  for (const cle of cx) {
    if (x[cle] !== y[cle]) return false;
  }
  return true;
}
```

### Variante : le tri
Trier les lettres des deux mots donne la même chaîne si et seulement si ce sont des anagrammes : `[..."chien"].sort().join("")`. Ça marche, mais c'est plus lent que compter sur de très longues chaînes.

## Pièges à éviter
- Comparer deux objets avec `===` : toujours faux pour deux objets distincts.
- Oublier de comparer les tailles : `"aab"` contient tous les types de lettres de `"ab"` mais pas en même quantité.
- Oublier de passer en minuscules ou de retirer les espaces.

## Ressources
- [Objets (javascript.info)](https://fr.javascript.info/object) : lire et parcourir un objet
- [Object.keys (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) : compter les clés
- [String.prototype.toLowerCase (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase) : normaliser la casse

## Indices
1. Nettoie les deux chaînes d'abord : minuscules, sans espaces.
2. Si leurs longueurs diffèrent, la réponse est déjà `false`.
3. Compte les lettres de `a` dans un objet, puis parcours `b` en décrémentant ; si une case manque ou passe sous 0, c'est `false`.
