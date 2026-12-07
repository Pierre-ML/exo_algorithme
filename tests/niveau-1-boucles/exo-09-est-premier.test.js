export default {
  fonction: "estPremier",
  exemple: [17],
  tests: [
    { nom: "2 est premier", entree: [2], attendu: true },
    { nom: "4 n'est pas premier", entree: [4], attendu: false },
    { nom: "17 est premier", entree: [17], attendu: true },
    { nom: "25 n'est pas premier", entree: [25], attendu: false },
    { nom: "97 est premier", entree: [97], attendu: true },
    { nom: "1 n'est pas premier", entree: [1], attendu: false },
    { nom: "0 n'est pas premier", entree: [0], attendu: false },
    { nom: "Négatif", entree: [-7], attendu: false },
    { nom: "7919 est premier", entree: [7919], attendu: true },
  ],
};
