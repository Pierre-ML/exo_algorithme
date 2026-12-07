// tests/niveau-4-recherche-tri/exo-05-tri-par-selection.test.js
export default {
  fonction: "triParSelection",
  exemple: [[5, 3, 8, 1]],
  tests: [
    { nom: "Tableau désordonné", entree: [[5, 3, 8, 1]], attendu: [1, 3, 5, 8] },
    { nom: "Tableau vide", entree: [[]], attendu: [] },
    { nom: "Un seul élément", entree: [[7]], attendu: [7] },
    { nom: "Déjà trié", entree: [[1, 2, 3, 4]], attendu: [1, 2, 3, 4] },
    { nom: "Ordre inverse", entree: [[9, 7, 5, 3, 1]], attendu: [1, 3, 5, 7, 9] },
    { nom: "Doublons", entree: [[4, 2, 4, 1, 2]], attendu: [1, 2, 2, 4, 4] },
    { nom: "Négatifs et zéro", entree: [[3, -1, 0, -7, 2]], attendu: [-7, -1, 0, 2, 3] },
    { nom: "Ne modifie pas l'entrée", executer: (exo) => { const t = [3, 1, 2]; exo.triParSelection(t); return t; }, attendu: [3, 1, 2] },
    { nom: "Sans .sort()", executer: (exo) => !/\.sort\s*\(/.test(exo.triParSelection.toString()), attendu: true },
  ],
};
