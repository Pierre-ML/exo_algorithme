export default {
  fonction: "tableMultiplication",
  exemple: [7],
  tests: [
    { nom: "Table de 2", entree: [2], attendu: ["2 x 1 = 2", "2 x 2 = 4", "2 x 3 = 6", "2 x 4 = 8", "2 x 5 = 10", "2 x 6 = 12", "2 x 7 = 14", "2 x 8 = 16", "2 x 9 = 18", "2 x 10 = 20"] },
    { nom: "Un élément précis de la table de 7", executer: (exo) => exo.tableMultiplication(7)[2], attendu: "7 x 3 = 21" },
    { nom: "Dix lignes", executer: (exo) => exo.tableMultiplication(5).length, attendu: 10 },
    { nom: "Dernière ligne de la table de 9", executer: (exo) => exo.tableMultiplication(9)[9], attendu: "9 x 10 = 90" },
    { nom: "Table de 0", executer: (exo) => exo.tableMultiplication(0)[4], attendu: "0 x 5 = 0" },
    { nom: "Table de 1", executer: (exo) => exo.tableMultiplication(1)[0], attendu: "1 x 1 = 1" },
    { nom: "Négatif", executer: (exo) => exo.tableMultiplication(-3)[3], attendu: "-3 x 4 = -12" },
  ],
};
