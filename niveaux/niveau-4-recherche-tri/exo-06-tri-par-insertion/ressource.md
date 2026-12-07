# Exo 06 · Tri par insertion

> Niveau 4 · Recherche et tri : le tri qu'on fait naturellement en rangeant des cartes dans sa main.

## Ce que tu vas apprendre
- Insérer un élément dans une zone déjà triée en décalant les autres.
- Comprendre pourquoi ce tri est rapide sur un tableau presque trié.
- Écrire une boucle `while` à deux conditions.

## Le cours

### Le principe
Imagine que tu tiens des cartes. Tu prends la carte suivante et tu la glisses à la bonne place parmi celles que tu as déjà triées. La partie gauche du tableau est toujours triée ; on l'agrandit d'une case à chaque étape.

Pour insérer l'élément courant :
1. on le met de côté ;
2. tant que l'élément à sa gauche est plus grand, on le **décale** d'une case vers la droite ;
3. on dépose l'élément dans le trou ainsi créé.

### Trace sur [5, 3, 8, 1]
| Étape | Élément inséré | Tableau après l'étape (partie triée en gras) |
|---|---|---|
| départ | | [**5**, 3, 8, 1] |
| 1 | 3 passe avant 5 | [**3, 5**, 8, 1] |
| 2 | 8 reste à sa place | [**3, 5, 8**, 1] |
| 3 | 1 passe avant tout le monde | [**1, 3, 5, 8**] |

### Décaler avec une boucle while
Un exemple de décalage : ajouter une valeur à gauche d'un tableau en poussant les autres.

```js
const t = [10, 20, 30, 0];  // la dernière case est libre à remplir
const valeur = 5;
let j = t.length - 1;
while (j > 0 && t[j - 1] > valeur) {  // deux conditions : borne ET comparaison
  t[j] = t[j - 1];                    // on décale vers la droite
  j--;
}
t[j] = valeur;
console.log(t); // [5, 10, 20, 30]
```

L'ordre des conditions compte : on vérifie d'abord `j > 0`, sinon on lirait `t[-1]`.

### Coût
Pire cas (tableau à l'envers) : chaque élément traverse toute la partie triée, **O(n²)**. Mais sur un tableau déjà trié, la boucle de décalage ne s'exécute jamais : **O(n)**. C'est pour ça que l'insertion est utilisée en pratique pour de petits tableaux ou des données presque triées.

## Pièges à éviter
- Écraser une valeur en décalant sans l'avoir mise de côté.
- Inverser les deux conditions du `while` (`j > 0` doit passer en premier).
- Oublier de déposer l'élément après la boucle.
- Modifier le tableau d'origine.

## Ressources
- [VisuAlgo : tri](https://visualgo.net/fr/sorting) : animation de l'« Insertion Sort ».
- [Boucles : while et for](https://fr.javascript.info/while-for) : la boucle `while`.
- [Opérateurs logiques](https://fr.javascript.info/logical-operators) : le court-circuit de `&&`.

## Indices
1. Copie le tableau ; la case 0 est « déjà triée », commence à `i = 1`.
2. Garde `const courant = copie[i]` et pars de `j = i`.
3. Tant que `j > 0` et `copie[j - 1] > courant` : `copie[j] = copie[j - 1]` puis `j--`. Ensuite `copie[j] = courant`.
