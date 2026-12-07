export default {
  fonction: "factorielle",
  exemple: [5],
  tests: [
    { nom: "5!", entree: [5], attendu: 120 },
    { nom: "0! vaut 1", entree: [0], attendu: 1 },
    { nom: "1! vaut 1", entree: [1], attendu: 1 },
    { nom: "2!", entree: [2], attendu: 2 },
    { nom: "10!", entree: [10], attendu: 3628800 },
    { nom: "15!", entree: [15], attendu: 1307674368000 },
    { nom: "18!", entree: [18], attendu: 6402373705728000 },
  ],
};
