// tests/niveau-2-tableaux-chaines/exo-14-fusionner-tries.test.js
export default {
  fonction: "fusionnerTries",
  exemple: [[1,3,5],[2,4,6]],
  tests: [
    { nom: "Alternés", entree: [[1,3,5],[2,4,6]], attendu: [1,2,3,4,5,6] },
    { nom: "Premier vide", entree: [[],[1,2]], attendu: [1,2] },
    { nom: "Second vide", entree: [[1,2],[]], attendu: [1,2] },
    { nom: "Deux vides", entree: [[],[]], attendu: [] },
    { nom: "Valeurs égales", entree: [[1,1,2],[1,3]], attendu: [1,1,1,2,3] },
    { nom: "Second avant premier", entree: [[5,6],[1,2]], attendu: [1,2,5,6] },
    { nom: "Négatifs", entree: [[-3,0],[-2,4]], attendu: [-3,-2,0,4] },
    { nom: "Longueurs différentes", entree: [[1,2,3],[10]], attendu: [1,2,3,10] },
    { nom: "Sans .sort()", executer: (exo) => !/\.\s*sort\s*\(/.test(exo.fusionnerTries.toString()), attendu: true },
  ],
};
