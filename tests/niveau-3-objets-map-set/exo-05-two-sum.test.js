export default {
  fonction: "twoSum",
  exemple: [[2, 7, 11, 15], 9],
  tests: [
    { nom: "Début du tableau", entree: [[2, 7, 11, 15], 9], attendu: [0, 1] },
    { nom: "Fin du tableau", entree: [[3, 2, 4], 6], attendu: [1, 2] },
    { nom: "Doublons", entree: [[3, 3], 6], attendu: [0, 1] },
    { nom: "Aucune paire", entree: [[1, 2, 3], 100], attendu: null },
    { nom: "Tableau vide", entree: [[], 5], attendu: null },
    { nom: "Un seul élément", entree: [[5], 5], attendu: null },
    { nom: "Pas deux fois le même élément", entree: [[5, 1, 8], 10], attendu: null },
    { nom: "Négatifs et zéro", entree: [[-3, 4, 0, 3], 0], attendu: [0, 3] },
    { nom: "Grands nombres", entree: [[1000000000, 5, 2000000000], 3000000000], attendu: [0, 2] },
  ],
};
