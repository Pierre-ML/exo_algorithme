// tests/niveau-2-tableaux-chaines/exo-13-rotation-tableau.test.js
export default {
  fonction: "rotationTableau",
  exemple: [[1,2,3,4,5],2],
  tests: [
    { nom: "Rotation de 2", entree: [[1,2,3,4,5],2], attendu: [4,5,1,2,3] },
    { nom: "Rotation de 1", entree: [[1,2,3],1], attendu: [3,1,2] },
    { nom: "k vaut 0", entree: [[1,2,3],0], attendu: [1,2,3] },
    { nom: "k égal à la longueur", entree: [[1,2,3],3], attendu: [1,2,3] },
    { nom: "k plus grand que la longueur", entree: [[1,2,3],7], attendu: [3,1,2] },
    { nom: "Tableau vide", entree: [[],4], attendu: [] },
    { nom: "Un seul élément", entree: [[1],10], attendu: [1] },
    { nom: "Le tableau d'origine est intact", executer: (exo) => (() => { const t = [1, 2, 3]; const r = exo.rotationTableau(t, 1); return [t, r]; })(), attendu: [[1,2,3],[3,1,2]] },
  ],
};
