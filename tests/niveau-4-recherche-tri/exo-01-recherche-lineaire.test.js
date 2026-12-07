// tests/niveau-4-recherche-tri/exo-01-recherche-lineaire.test.js
export default {
  fonction: "rechercheLineaire",
  exemple: [[4, 8, 15, 8], 8],
  tests: [
    { nom: "Valeur présente", entree: [[4, 8, 15, 16], 15], attendu: 2 },
    { nom: "Première occurrence", entree: [[4, 8, 15, 8], 8], attendu: 1 },
    { nom: "Valeur absente", entree: [[4, 8, 15], 99], attendu: -1 },
    { nom: "Tableau vide", entree: [[], 3], attendu: -1 },
    { nom: "Premier élément", entree: [[7, 1, 2], 7], attendu: 0 },
    { nom: "Dernier élément", entree: [[7, 1, 2], 2], attendu: 2 },
    { nom: "Négatifs et zéro", entree: [[-3, 0, 5], 0], attendu: 1 },
    { nom: "Sans indexOf/includes/findIndex", executer: (exo) => !/\.(indexOf|includes|findIndex|lastIndexOf)\s*\(/.test(exo.rechercheLineaire.toString()), attendu: true },
  ],
};
