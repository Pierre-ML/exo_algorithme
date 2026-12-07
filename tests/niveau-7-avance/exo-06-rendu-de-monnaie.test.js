export default {
  fonction: "renduMonnaie",
  exemple: [[1, 3, 4], 6],
  delaiMs: 2000,
  tests: [
    { nom: "Le glouton se trompe : 6 avec [1, 3, 4]", entree: [[1, 3, 4], 6], attendu: 2 },
    { nom: "11 avec [1, 2, 5]", entree: [[1, 2, 5], 11], attendu: 3 },
    { nom: "Impossible", entree: [[2], 3], attendu: -1 },
    { nom: "Montant 0", entree: [[5, 10], 0], attendu: 0 },
    { nom: "Pièces non triées", entree: [[2, 5, 10, 1], 27], attendu: 4 },
    { nom: "Système européen : 99", entree: [[1, 5, 10, 25, 50], 99], attendu: 8 },
    { nom: "Pièces atypiques", entree: [[186, 419, 83, 408], 6249], attendu: 20 },
    { nom: "Grand montant (10 000)", entree: [[1, 5, 10, 25], 10000], attendu: 400 },
  ],
};
