export default {
  fonction: "elementsCommuns",
  exemple: [[1, 2, 3], [3, 1, 9]],
  tests: [
    { nom: "Deux communs", entree: [[1, 2, 3], [3, 1, 9]], attendu: [1, 3], comparer: "ordre-libre" },
    { nom: "Doublons supprimés", entree: [[1, 1, 2], [1, 1, 1]], attendu: [1], comparer: "ordre-libre" },
    { nom: "Aucun commun", entree: [[1, 2], [3, 4]], attendu: [], comparer: "ordre-libre" },
    { nom: "Premier tableau vide", entree: [[], [1, 2]], attendu: [], comparer: "ordre-libre" },
    { nom: "Deux tableaux vides", entree: [[], []], attendu: [], comparer: "ordre-libre" },
    { nom: "Chaînes", entree: [["a", "b", "c"], ["c", "a", "z"]], attendu: ["a", "c"], comparer: "ordre-libre" },
    { nom: "Identiques", entree: [[5, 6, 7], [7, 6, 5]], attendu: [5, 6, 7], comparer: "ordre-libre" },
    { nom: "Le résultat est un tableau", executer: (exo) => Array.isArray(exo.elementsCommuns([1], [1])), attendu: true },
  ],
};
