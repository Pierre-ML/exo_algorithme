# Exo 12 · Mot le plus long

> Niveau 2 · Tableaux et chaînes : Combiner découpage en mots et recherche du meilleur candidat.

## Ce que tu vas apprendre
- Réutiliser le schéma « meilleur candidat » sur des chaînes
- Comparer avec `length`
- Gérer proprement l'égalité (inégalité stricte)

## Le cours
Tu as déjà vu deux schémas : découper une phrase avec `split(" ")`, et chercher un maximum en gardant le meilleur candidat. Ici on les combine.

```js
// Trouver le mot le plus court d'une phrase
const mots = "un chat noir".split(" ");   // ["un", "chat", "noir"]
let plusCourt = mots[0];
for (const mot of mots) {
  if (mot.length < plusCourt.length) {
    plusCourt = mot;
  }
}
// plusCourt vaut "un"
```

### Gérer l'égalité

Le choix de l'opérateur de comparaison décide qui gagne en cas d'égalité :

```js
mot.length < plusCourt.length    // un mot de même longueur ne remplace PAS le candidat
mot.length <= plusCourt.length   // un mot de même longueur remplace le candidat
```

Avec l'inégalité **stricte**, le candidat en place reste : c'est donc le **premier** rencontré qui est conservé.

### Valeur de départ

Pour une phrase vide, `split(" ")` donne `[""]`. Le premier mot est alors `""`, de longueur 0 : si tu pars du premier mot, le résultat est naturellement `""`, comme demandé.

```js
"".split(" ");         // [""]
"".split(" ")[0];      // ""
```

Tu peux aussi partir de `""` comme candidat initial : n'importe quel mot non vide sera plus long.

## Pièges à éviter
- Utiliser `>=` au lieu de `>` : en cas d'égalité tu renverrais le dernier mot
- Renvoyer la longueur au lieu du mot
- Oublier de découper la phrase et parcourir les caractères

## Ressources
- [String.prototype.split (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/split) : découper une chaîne en tableau
- [Chaînes de caractères (javascript.info)](https://fr.javascript.info/string) : le chapitre complet sur les chaînes
- [Tableaux (javascript.info)](https://fr.javascript.info/array) : le chapitre complet sur les tableaux

## Indices
1. Découpe la phrase en mots.
2. Garde un candidat (le meilleur mot vu jusqu'ici), au départ la chaîne vide.
3. Remplace le candidat uniquement si le mot courant est strictement plus long.
