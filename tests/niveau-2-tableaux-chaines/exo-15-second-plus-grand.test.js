// tests/niveau-2-tableaux-chaines/exo-15-second-plus-grand.test.js
export default {
  fonction: "secondPlusGrand",
  exemple: [[5,5,3]],
  tests: [
    { nom: "Doublon du maximum", entree: [[5,5,3]], attendu: 3 },
    { nom: "Un seul élément", entree: [[7]], attendu: null },
    { nom: "Deux valeurs égales", entree: [[4,4]], attendu: null },
    { nom: "Tableau vide", entree: [[]], attendu: null },
    { nom: "Croissant", entree: [[1,2,3,4]], attendu: 3 },
    { nom: "Désordre", entree: [[3,1,2]], attendu: 2 },
    { nom: "Négatifs", entree: [[-1,-5,-3]], attendu: -3 },
    { nom: "Deux paires", entree: [[9,9,8,8]], attendu: 8 },
    { nom: "Deux éléments", entree: [[2,1]], attendu: 1 },
  ],
};
