export default {
  fonction: "celsiusVersFahrenheit",
  exemple: [100],
  tests: [
    { nom: "Point de congélation", entree: [0], attendu: 32, comparer: "approx" },
    { nom: "Point d'ébullition", entree: [100], attendu: 212, comparer: "approx" },
    { nom: "-40 degrés (point commun)", entree: [-40], attendu: -40, comparer: "approx" },
    { nom: "Température du corps", entree: [37], attendu: 98.6, comparer: "approx" },
    { nom: "Température ambiante", entree: [20], attendu: 68, comparer: "approx" },
    { nom: "Valeur décimale", entree: [36.6], attendu: 97.88, comparer: "approx" },
    { nom: "Négatif", entree: [-10], attendu: 14, comparer: "approx" },
  ],
};
