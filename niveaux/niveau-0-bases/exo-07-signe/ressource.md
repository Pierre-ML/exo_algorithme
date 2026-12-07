# Exo 07 · Signe d'un nombre

> Niveau 0 · Les bases : choisir entre plus de deux possibilités avec `else if`.

## Ce que tu vas apprendre
- Enchaîner plusieurs conditions avec `else if`
- Renvoyer des chaînes de caractères
- Comprendre que les conditions sont testées dans l'ordre

## Le cours

### Les chaînes de caractères
Une chaîne est un texte entouré de guillemets. Elle doit être écrite **exactement** comme demandé (majuscules, accents) :

```js
const salut = "bonjour";
console.log(salut === "bonjour"); // true
console.log(salut === "Bonjour"); // false (la majuscule compte)
```

### else if : plus de deux possibilités
`if / else` choisit entre 2 chemins. Pour 3 chemins ou plus, on ajoute des `else if`. Le programme teste les conditions **de haut en bas** et s'arrête à la première qui est vraie :

```js
function categorieAge(age) {
  if (age < 12) {
    return "enfant";
  } else if (age < 18) {
    return "adolescent";
  } else {
    return "adulte";
  }
}

console.log(categorieAge(8));  // "enfant"
console.log(categorieAge(15)); // "adolescent"
console.log(categorieAge(40)); // "adulte"
```

Remarque : dans le deuxième `else if`, on sait déjà que `age` n'est pas `< 12`. Pas besoin de réécrire `age >= 12 && age < 18`.

### Le dernier else
Le `else` final attrape tout ce qui reste. Si tu peux décrire ce « reste » précisément (ici : le nombre vaut forcément 0), tu peux aussi utiliser un `else if` avec une condition explicite, c'est parfois plus lisible.

## Pièges à éviter
- Oublier l'accent de « négatif » : `"negatif"` ne passe pas le test.
- Oublier le cas du zéro, ni positif ni négatif.
- Utiliser `>= 0` pour « positif » : 0 serait alors positif.
- Écrire plusieurs `if` séparés au lieu d'un enchaînement `else if`.

## Ressources
- [Branchements conditionnels : if, '?'](https://fr.javascript.info/ifelse) : plusieurs blocs `else if`.
- [if...else](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/if...else) : la référence MDN.

## Indices
1. Il y a trois cas : plus grand que 0, plus petit que 0, et le reste.
2. Teste d'abord `n > 0`, puis `n < 0` dans un `else if`.
3. Le dernier cas (`else`) correspond forcément à 0 : renvoie `"nul"`.
