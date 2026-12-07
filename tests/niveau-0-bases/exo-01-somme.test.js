export default {
  fonction: "somme",
  exemple: [2, 3],
  tests: [
    { nom: "2 + 3", entree: [2, 3], attendu: 5 },
    { nom: "Avec un négatif", entree: [-4, 1], attendu: -3 },
    { nom: "Deux négatifs", entree: [-2, -5], attendu: -7 },
    { nom: "Zéro + zéro", entree: [0, 0], attendu: 0 },
    { nom: "Opposés", entree: [-1, 1], attendu: 0 },
    { nom: "Décimaux", entree: [0.5, 0.25], attendu: 0.75, comparer: "approx" },
    { nom: "Grands nombres", entree: [1000000, 2345678], attendu: 3345678 },
  ],
};
