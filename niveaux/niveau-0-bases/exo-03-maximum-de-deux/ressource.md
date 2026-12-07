# Exo 03 · Maximum de deux nombres

> Niveau 0 · Les bases : prendre une décision avec `if` / `else`.

## Ce que tu vas apprendre
- Écrire une condition avec `if` et `else`
- Utiliser les opérateurs de comparaison `<`, `>`, `<=`, `>=`
- Utiliser plusieurs `return` dans une même fonction

## Le cours

### Les comparaisons
Une comparaison donne `true` ou `false` :

| Opérateur | Signification |
|-----------|---------------|
| `<` | strictement plus petit |
| `>` | strictement plus grand |
| `<=` | plus petit ou égal |
| `>=` | plus grand ou égal |
| `===` | égal |
| `!==` | différent |

### if / else : choisir entre deux chemins
Un programme peut faire des choix. `if` exécute un bloc **seulement si** la condition est vraie, et `else` s'exécute sinon :

```js
function messageTemperature(t) {
  if (t > 30) {
    return "Il fait chaud";
  } else {
    return "Il fait bon";
  }
}

console.log(messageTemperature(35)); // "Il fait chaud"
console.log(messageTemperature(15)); // "Il fait bon"
```

### return arrête la fonction
Dès qu'un `return` est exécuté, la fonction se termine. On peut donc parfois se passer du `else` :

```js
function estNegatif(x) {
  if (x < 0) {
    return "oui";
  }
  return "non"; // atteint seulement si x >= 0
}
```

Pense aussi à ce qui se passe quand les deux valeurs sont **égales** : ton code doit marcher dans ce cas.

## Pièges à éviter
- Utiliser `Math.max` : c'est interdit ici, le but est d'apprendre à faire la comparaison toi-même.
- Oublier un cas (par exemple quand `a` et `b` sont égaux).
- Écrire `if (a > b) return a;` sans rien renvoyer ensuite pour l'autre cas.
- Mettre un `;` juste après la parenthèse du `if`.

## Ressources
- [Branchements conditionnels : if, '?'](https://fr.javascript.info/ifelse) : `if`, `else` et l'opérateur `?`.
- [if...else](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Statements/if...else) : la référence MDN.
- [Comparaisons](https://fr.javascript.info/comparison) : tous les opérateurs de comparaison.

## Indices
1. Compare `a` et `b` avec un `if`.
2. Si `a` est plus grand que `b`, tu connais la réponse. Sinon, tu connais aussi la réponse.
3. `if (a > b) { return a; }` puis un `return` pour l'autre cas (si égaux, renvoyer `b` revient au même).
