// tests/niveau-5-recursivite/exo-02-factorielle-recursive.test.js
const appelsRecursifs = (f, nom) => (f.toString().match(new RegExp(nom + "[(]", "g")) || []).length;

export default {
  fonction: "factorielle",
  exemple: [5],
  tests: [
    { nom: "5!", entree: [5], attendu: 120 },
    { nom: "0! vaut 1", entree: [0], attendu: 1 },
    { nom: "1! vaut 1", entree: [1], attendu: 1 },
    { nom: "2!", entree: [2], attendu: 2 },
    { nom: "10!", entree: [10], attendu: 3628800 },
    { nom: "15!", entree: [15], attendu: 1307674368000 },
    { nom: "Fonction récursive", executer: (exo) => appelsRecursifs(exo.factorielle, "factorielle") >= 2, attendu: true },
    { nom: "Sans boucle for/while", executer: (exo) => !/\bfor\b|\bwhile\b/.test(exo.factorielle.toString()), attendu: true },
  ],
};
