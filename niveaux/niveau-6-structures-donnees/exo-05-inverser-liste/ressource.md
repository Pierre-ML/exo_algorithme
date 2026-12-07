# Exo 05 · Inverser une liste chaînée

> Niveau 6 · Structures de données : retourner toutes les flèches d'une chaîne sans perdre le fil.

## Ce que tu vas apprendre
- Modifier les liens `suivant` d'une liste en place.
- Utiliser plusieurs variables de travail (précédent, courant, suivant).
- Dessiner l'état à chaque étape avant de coder.

## Le cours

### Le principe
Inverser, c'est faire pointer chaque nœud vers son prédécesseur au lieu de son successeur.

```
avant :  1 → 2 → 3 → null
après :  null ← 1 ← 2 ← 3      soit   3 → 2 → 1 → null
```

### Le danger
Si tu écris `courant.suivant = precedent` directement, tu perds le lien vers le reste de la liste. Il faut **mémoriser** le suivant avant de le modifier.

### Un exemple du même geste sur deux nœuds
```js
const b = { valeur: "b", suivant: null };
const a = { valeur: "a", suivant: b };

const memoire = a.suivant; // on garde b sous le coude
a.suivant = null;          // a ne pointe plus vers b
console.log(memoire.valeur); // "b" : rien n'est perdu
```

### La méthode itérative
Trois repères avancent ensemble :

```
 precedent   courant   (suivant mémorisé)
   null        1   →   2 → 3
```

À chaque tour : mémoriser le suivant, retourner le lien, avancer les deux repères. Quand `courant` vaut `null`, le dernier nœud traité est la nouvelle tête.

Il existe aussi une version récursive : inverser le reste de la liste, puis accrocher le premier nœud à la fin.

## Pièges à éviter
- Retourner le lien avant d'avoir mémorisé le suivant.
- Renvoyer l'ancienne tête au lieu de la nouvelle.
- Oublier que l'ancienne tête doit finir avec `suivant = null` (sinon cycle infini).
- Oublier le cas liste vide.

## Ressources
- [Récursion et pile (javascript.info)](https://fr.javascript.info/recursion) : listes chaînées et récursivité.
- [Visualgo : liste, pile, file](https://visualgo.net/fr/list) : voir les liens d'une liste.
- [Array.prototype.reverse (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse) : l'équivalent pour les tableaux (ici, tu ne l'utilises pas).

## Indices
1. Prends une feuille et dessine les flèches avant/après pour 3 nœuds.
2. Utilise deux variables : `precedent` (au départ `null`) et `courant` (au départ la tête).
3. Dans la boucle : sauvegarde `courant.suivant`, fais pointer `courant` vers `precedent`, puis avance les deux. Renvoie `precedent`.
