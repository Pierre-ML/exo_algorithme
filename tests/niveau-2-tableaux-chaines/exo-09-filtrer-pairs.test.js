// tests/niveau-2-tableaux-chaines/exo-09-filtrer-pairs.test.js
export default {
  fonction: "filtrerPairs",
  exemple: [[1,2,3,4]],
  tests: [
    { nom: "Mélange", entree: [[1,2,3,4]], attendu: [2,4] },
    { nom: "Aucun pair", entree: [[1,3,5]], attendu: [] },
    { nom: "Que des pairs", entree: [[2,4]], attendu: [2,4] },
    { nom: "Tableau vide", entree: [[]], attendu: [] },
    { nom: "Avec zéro et négatifs", entree: [[-2,-1,0,1]], attendu: [-2,0] },
    { nom: "Zéro seul", entree: [[0]], attendu: [0] },
    { nom: "Ordre conservé", entree: [[10,7,8,5,6]], attendu: [10,8,6] },
    { nom: "Sans .filter()", executer: (exo) => !/\.\s*filter\s*\(/.test(exo.filtrerPairs.toString()), attendu: true },
  ],
};
