export default {
  fonction: "estPair",
  exemple: [4],
  tests: [
    { nom: "4 est pair", entree: [4], attendu: true },
    { nom: "7 est impair", entree: [7], attendu: false },
    { nom: "0 est pair", entree: [0], attendu: true },
    { nom: "1 est impair", entree: [1], attendu: false },
    { nom: "-4 est pair", entree: [-4], attendu: true },
    { nom: "-3 est impair", entree: [-3], attendu: false },
    { nom: "Grand pair", entree: [1000000], attendu: true },
    { nom: "Grand impair", entree: [1000001], attendu: false },
  ],
};
