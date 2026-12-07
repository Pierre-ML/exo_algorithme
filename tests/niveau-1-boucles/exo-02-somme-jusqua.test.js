export default {
  fonction: "sommeJusqua",
  exemple: [4],
  tests: [
    { nom: "Jusqu'à 4", entree: [4], attendu: 10 },
    { nom: "Jusqu'à 1", entree: [1], attendu: 1 },
    { nom: "Jusqu'à 10", entree: [10], attendu: 55 },
    { nom: "Jusqu'à 100", entree: [100], attendu: 5050 },
    { nom: "Zéro", entree: [0], attendu: 0 },
    { nom: "Négatif", entree: [-5], attendu: 0 },
    { nom: "Jusqu'à 10000", entree: [10000], attendu: 50005000 },
  ],
};
