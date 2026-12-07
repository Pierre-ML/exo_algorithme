export default {
  fonction: "escaliers",
  exemple: [5],
  delaiMs: 2000,
  tests: [
    { nom: "0 marche", entree: [0], attendu: 1 },
    { nom: "1 marche", entree: [1], attendu: 1 },
    { nom: "2 marches", entree: [2], attendu: 2 },
    { nom: "3 marches", entree: [3], attendu: 3 },
    { nom: "5 marches", entree: [5], attendu: 8 },
    { nom: "10 marches", entree: [10], attendu: 89 },
    { nom: "50 marches (le récursif naïf ne finit jamais)", entree: [50], attendu: 20365011074 },
    { nom: "70 marches", entree: [70], attendu: 308061521170129 },
  ],
};
