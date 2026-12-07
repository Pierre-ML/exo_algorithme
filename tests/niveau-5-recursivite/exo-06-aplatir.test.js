// tests/niveau-5-recursivite/exo-06-aplatir.test.js
const appelsRecursifs = (f, nom) => (f.toString().match(new RegExp(nom + "[(]", "g")) || []).length;

export default {
  fonction: "aplatir",
  exemple: [[1, [2, [3]]]],
  tests: [
    { nom: "Un niveau d'imbrication", entree: [[1, [2, 3], 4]], attendu: [1, 2, 3, 4] },
    { nom: "Imbrication profonde", entree: [[1, [2, [3, [4, [5]]]]]], attendu: [1, 2, 3, 4, 5] },
    { nom: "Tableau vide", entree: [[]], attendu: [] },
    { nom: "Déjà à plat", entree: [[1, 2, 3]], attendu: [1, 2, 3] },
    { nom: "Sous-tableaux vides", entree: [[[], [[]], 1, []]], attendu: [1] },
    { nom: "Valeurs mélangées", entree: [["a", ["b", [true, null]], 0]], attendu: ["a", "b", true, null, 0] },
    { nom: "Ne modifie pas l'entrée", executer: (exo) => { const t = [1, [2, [3]]]; exo.aplatir(t); return JSON.stringify(t); }, attendu: "[1,[2,[3]]]" },
    { nom: "Fonction récursive", executer: (exo) => appelsRecursifs(exo.aplatir, "aplatir") >= 2, attendu: true },
    { nom: "Sans .flat(", executer: (exo) => !/\.flat\s*\(/.test(exo.aplatir.toString()), attendu: true },
  ],
};
