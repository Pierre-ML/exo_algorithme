# Exo 02 · Fréquence des mots

> Niveau 3 · Objets, Map et Set : la Map est un dictionnaire pensé pour ça, avec `get`, `set` et `has`.

## Ce que tu vas apprendre
- Créer et remplir une `Map` avec `set`, la lire avec `get` et `has`
- Découper un texte en mots avec `split`
- Savoir pourquoi on préfère parfois une `Map` à un objet

## Le cours
Une `Map` associe des clés à des valeurs, comme un objet, mais :
- les clés peuvent être de **n'importe quel type** (nombres, objets, etc.) ;
- l'**ordre d'insertion** est conservé ;
- on connaît sa taille avec `.size`.

```js
const notes = new Map();
notes.set("maths", 14);
notes.set("sport", 17);
console.log(notes.get("maths"));  // 14
console.log(notes.has("art"));    // false
console.log(notes.get("art"));    // undefined
console.log(notes.size);          // 2
```

### Parcourir une Map
```js
for (const [matiere, note] of notes) {
  console.log(matiere, note);
}
console.log([...notes.keys()]);   // ["maths", "sport"]
```

### Découper un texte
`split` coupe une chaîne en tableau. Avec plusieurs espaces d'affilée, il produit des chaînes vides qu'il faut écarter :

```js
console.log("un  deux".split(" "));          // ["un", "", "deux"]
console.log("un  deux".split(" ").filter(m => m !== "")); // ["un", "deux"]
console.log("  un  deux ".trim().split(/\s+/));          // ["un", "deux"]
```

### Compter avec une Map
```js
const nb = new Map();
for (const lettre of "banane") {
  nb.set(lettre, (nb.get(lettre) || 0) + 1);
}
```

## Pièges à éviter
- `"".split(" ")` renvoie `[""]` (un tableau avec une chaîne vide), pas `[]`.
- Oublier `toLowerCase()` : « Le » et « le » seraient deux mots.
- Renvoyer un objet au lieu d'une `Map`.
- Écrire `map["a"] = 1` : ça ne remplit pas la Map, utilise `set`.

## Ressources
- [Map (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Map) : toutes les méthodes de Map
- [Map et Set (javascript.info)](https://fr.javascript.info/map-set) : tutoriel sur Map et Set
- [String.prototype.split (MDN)](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/String/split) : découper une chaîne

## Indices
1. Commence par mettre le texte en minuscules, puis découpe-le en mots.
2. Écarte les mots vides (résultat des espaces multiples ou du texte vide).
3. Pour chaque mot : `set(mot, (get(mot) || 0) + 1)`. Renvoie la Map.
