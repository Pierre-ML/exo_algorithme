// tests/niveau-5-recursivite/exo-01-compte-a-rebours.test.js
const appelsRecursifs = (f, nom) => (f.toString().match(new RegExp(nom + "[(]", "g")) || []).length;

export default {
  fonction: "compteARebours",
  exemple: [5],
  tests: [
    { nom: "Compte à rebours de 3", entree: [3], attendu: [3, 2, 1] },
    { nom: "Un seul élément", entree: [1], attendu: [1] },
    { nom: "Zéro", entree: [0], attendu: [] },
    { nom: "Négatif", entree: [-4], attendu: [] },
    { nom: "De 10 à 1", entree: [10], attendu: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] },
    { nom: "Plus grand (200)", executer: (exo) => { const r = exo.compteARebours(200); return r.length === 200 && r[0] === 200 && r[199] === 1; }, attendu: true },
    { nom: "Fonction récursive", executer: (exo) => appelsRecursifs(exo.compteARebours, "compteARebours") >= 2, attendu: true },
    { nom: "Sans boucle for/while", executer: (exo) => !/\bfor\b|\bwhile\b/.test(exo.compteARebours.toString()), attendu: true },
  ],
};
