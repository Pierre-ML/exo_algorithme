// tests/niveau-2-tableaux-chaines/exo-10-supprimer-doublons.test.js
export default {
  fonction: "supprimerDoublons",
  exemple: [[1,2,1,3,2]],
  tests: [
    { nom: "Doublons dispersés", entree: [[1,2,1,3,2]], attendu: [1,2,3] },
    { nom: "Tous identiques", entree: [[5,5,5]], attendu: [5] },
    { nom: "Aucun doublon", entree: [[1,2,3]], attendu: [1,2,3] },
    { nom: "Tableau vide", entree: [[]], attendu: [] },
    { nom: "Chaînes", entree: [["a","b","a"]], attendu: ["a","b"] },
    { nom: "Ordre de première apparition", entree: [[3,1,3,2,1]], attendu: [3,1,2] },
    { nom: "Types différents", entree: [[1,"1",1]], attendu: [1,"1"] },
    { nom: "Le tableau d'origine est intact", executer: (exo) => (() => { const t = [1, 1, 2]; const r = exo.supprimerDoublons(t); return [t, r]; })(), attendu: [[1,1,2],[1,2]] },
    { nom: "Sans Set", executer: (exo) => !/\bSet\b/.test(exo.supprimerDoublons.toString()), attendu: true },
  ],
};
