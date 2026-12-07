// tests/niveau-2-tableaux-chaines/exo-02-maximum-tableau.test.js
export default {
  fonction: "maximumTableau",
  exemple: [[3,9,2]],
  tests: [
    { nom: "Cas simple", entree: [[3,9,2]], attendu: 9 },
    { nom: "Maximum au début", entree: [[8,1,2]], attendu: 8 },
    { nom: "Maximum à la fin", entree: [[1,2,8]], attendu: 8 },
    { nom: "Tous négatifs", entree: [[-5,-2,-9]], attendu: -2 },
    { nom: "Un seul élément", entree: [[7]], attendu: 7 },
    { nom: "Valeurs égales", entree: [[1,1,1]], attendu: 1 },
    { nom: "Négatif et zéro", entree: [[-1,0]], attendu: 0 },
    { nom: "Tableau vide", entree: [[]], attendu: null },
    { nom: "Sans Math.max", executer: (exo) => !/Math\s*\.\s*max/.test(exo.maximumTableau.toString()), attendu: true },
  ],
};
