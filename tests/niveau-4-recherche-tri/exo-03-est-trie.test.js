// tests/niveau-4-recherche-tri/exo-03-est-trie.test.js
export default {
  fonction: "estTrie",
  exemple: [[1, 2, 2, 5]],
  tests: [
    { nom: "Trié", entree: [[1, 2, 3, 4]], attendu: true },
    { nom: "Non trié", entree: [[3, 1, 2]], attendu: false },
    { nom: "Tableau vide", entree: [[]], attendu: true },
    { nom: "Un seul élément", entree: [[42]], attendu: true },
    { nom: "Doublons autorisés", entree: [[1, 2, 2, 5]], attendu: true },
    { nom: "Tous égaux", entree: [[4, 4, 4]], attendu: true },
    { nom: "Désordre à la fin", entree: [[1, 2, 3, 2]], attendu: false },
    { nom: "Décroissant", entree: [[5, 4, 3]], attendu: false },
    { nom: "Négatifs", entree: [[-5, -2, 0, 3]], attendu: true },
  ],
};
