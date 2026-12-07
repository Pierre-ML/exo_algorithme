export default {
  fonction: "signe",
  exemple: [-3],
  tests: [
    { nom: "Positif", entree: [12], attendu: "positif" },
    { nom: "Négatif", entree: [-3], attendu: "négatif" },
    { nom: "Zéro", entree: [0], attendu: "nul" },
    { nom: "Juste au-dessus de zéro", entree: [0.001], attendu: "positif" },
    { nom: "Juste en dessous de zéro", entree: [-0.001], attendu: "négatif" },
    { nom: "Un", entree: [1], attendu: "positif" },
    { nom: "Moins un", entree: [-1], attendu: "négatif" },
    { nom: "Grand négatif", entree: [-1000000], attendu: "négatif" },
  ],
};
