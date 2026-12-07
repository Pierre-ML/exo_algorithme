// tests/niveau-2-tableaux-chaines/exo-03-moyenne.test.js
export default {
  fonction: "moyenne",
  exemple: [[2,4,6]],
  tests: [
    { nom: "Trois nombres", entree: [[2,4,6]], attendu: 4, comparer: "approx" },
    { nom: "Résultat décimal", entree: [[1,2]], attendu: 1.5, comparer: "approx" },
    { nom: "Un seul élément", entree: [[5]], attendu: 5, comparer: "approx" },
    { nom: "Négatifs qui s'annulent", entree: [[-3,3]], attendu: 0, comparer: "approx" },
    { nom: "Division non exacte", entree: [[1,2,2]], attendu: 1.6666666666666667, comparer: "approx" },
    { nom: "Valeurs égales", entree: [[4,4,4,4]], attendu: 4, comparer: "approx" },
    { nom: "Décimaux", entree: [[0.1,0.2,0.3]], attendu: 0.2, comparer: "approx" },
    { nom: "Tableau vide", entree: [[]], attendu: null },
  ],
};
