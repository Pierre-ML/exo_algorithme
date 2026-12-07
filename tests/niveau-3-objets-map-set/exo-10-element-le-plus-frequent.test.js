export default {
  fonction: "elementLePlusFrequent",
  exemple: [[1, 2, 2, 3]],
  tests: [
    { nom: "Un gagnant clair", entree: [[1, 2, 2, 3]], attendu: 2 },
    { nom: "Tableau vide", entree: [[]], attendu: null },
    { nom: "Un seul élément", entree: [[7]], attendu: 7 },
    { nom: "Égalité : le premier gagne", entree: [["a", "b", "b", "a"]], attendu: "a" },
    { nom: "Égalité sur tous", entree: [[3, 1, 2]], attendu: 3 },
    { nom: "Gagnant en fin de tableau", entree: [["x", "y", "z", "z", "z"]], attendu: "z" },
    { nom: "Le type est conservé", entree: [[1, "1", 1]], attendu: 1 },
    { nom: "Chaîne distincte du nombre", entree: [["1", 1, "1"]], attendu: "1" },
    { nom: "Négatifs", entree: [[-1, -1, 0, 0, -1]], attendu: -1 },
  ],
};
