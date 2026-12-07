export default {
  fonction: "puissance",
  exemple: [2, 10],
  tests: [
    { nom: "2 puissance 10", entree: [2, 10], attendu: 1024 },
    { nom: "Exposant 1", entree: [5, 1], attendu: 5 },
    { nom: "Exposant 0", entree: [7, 0], attendu: 1 },
    { nom: "Zéro puissance 3", entree: [0, 3], attendu: 0 },
    { nom: "Base négative, exposant impair", entree: [-2, 3], attendu: -8 },
    { nom: "Base négative, exposant pair", entree: [-3, 2], attendu: 9 },
    { nom: "Grande puissance", entree: [2, 40], attendu: 1099511627776 },
    { nom: "Sans ** ni Math.pow", executer: (exo) => !/\*\*|Math\s*\.\s*pow/.test(exo.puissance.toString()), attendu: true },
  ],
};
