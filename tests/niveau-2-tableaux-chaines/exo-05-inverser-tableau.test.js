// tests/niveau-2-tableaux-chaines/exo-05-inverser-tableau.test.js
export default {
  fonction: "inverserTableau",
  exemple: [[1,2,3]],
  tests: [
    { nom: "Trois nombres", entree: [[1,2,3]], attendu: [3,2,1] },
    { nom: "Tableau vide", entree: [[]], attendu: [] },
    { nom: "Un seul élément", entree: [[1]], attendu: [1] },
    { nom: "Chaînes", entree: [["a","b"]], attendu: ["b","a"] },
    { nom: "Doublons", entree: [[1,2,2,3]], attendu: [3,2,2,1] },
    { nom: "Longueur impaire", entree: [[1,2,3,4,5]], attendu: [5,4,3,2,1] },
    { nom: "Le tableau d'origine est intact", executer: (exo) => (() => { const t = [1, 2, 3]; const r = exo.inverserTableau(t); return [t, r]; })(), attendu: [[1,2,3],[3,2,1]] },
    { nom: "Sans .reverse()", executer: (exo) => !/\.\s*reverse\s*\(/.test(exo.inverserTableau.toString()), attendu: true },
  ],
};
