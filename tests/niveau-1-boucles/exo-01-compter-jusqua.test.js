export default {
  fonction: "compterJusqua",
  exemple: [5],
  tests: [
    { nom: "Jusqu'à 5", entree: [5], attendu: [1, 2, 3, 4, 5] },
    { nom: "Jusqu'à 1", entree: [1], attendu: [1] },
    { nom: "Jusqu'à 10", entree: [10], attendu: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { nom: "Zéro donne un tableau vide", entree: [0], attendu: [] },
    { nom: "Négatif donne un tableau vide", entree: [-3], attendu: [] },
    { nom: "Grande valeur : longueur", executer: (exo) => exo.compterJusqua(1000).length, attendu: 1000 },
  ],
};
