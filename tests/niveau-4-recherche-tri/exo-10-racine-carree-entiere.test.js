// tests/niveau-4-recherche-tri/exo-10-racine-carree-entiere.test.js
export default {
  fonction: "racineEntiere",
  exemple: [17],
  delaiMs: 1000,
  tests: [
    { nom: "Carré parfait", entree: [16], attendu: 4 },
    { nom: "Non carré parfait", entree: [17], attendu: 4 },
    { nom: "Zéro", entree: [0], attendu: 0 },
    { nom: "Un", entree: [1], attendu: 1 },
    { nom: "Juste avant un carré", entree: [24], attendu: 4 },
    { nom: "Grand carré parfait", entree: [1000000], attendu: 1000 },
    { nom: "10^12", entree: [1000000000000], attendu: 1000000 },
    { nom: "10^12 - 1", entree: [999999999999], attendu: 999999 },
    { nom: "Sans Math.sqrt, ** ni Math.pow", executer: (exo) => !/Math\.sqrt|\*\*|Math\.pow|Math\.cbrt/.test(exo.racineEntiere.toString()), attendu: true },
  ],
};
