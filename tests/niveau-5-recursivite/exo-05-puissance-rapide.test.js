// tests/niveau-5-recursivite/exo-05-puissance-rapide.test.js
const appelsRecursifs = (f, nom) => (f.toString().match(new RegExp(nom + "[(]", "g")) || []).length;

export default {
  fonction: "puissanceRapide",
  exemple: [2, 10],
  tests: [
    { nom: "2 puissance 10", entree: [2, 10], attendu: 1024 },
    { nom: "Exposant impair", entree: [3, 3], attendu: 27 },
    { nom: "Exposant 0", entree: [5, 0], attendu: 1 },
    { nom: "Base négative", entree: [-2, 3], attendu: -8 },
    { nom: "Base négative, exposant pair", entree: [-2, 4], attendu: 16 },
    { nom: "2 puissance 50", entree: [2, 50], attendu: 1125899906842624 },
    { nom: "Fonction récursive", executer: (exo) => appelsRecursifs(exo.puissanceRapide, "puissanceRapide") >= 2, attendu: true },
    { nom: "Sans boucle for/while", executer: (exo) => !/\bfor\b|\bwhile\b/.test(exo.puissanceRapide.toString()), attendu: true },
    { nom: "Sans ** ni Math.pow", executer: (exo) => !/\*\*|Math\s*\.\s*pow/.test(exo.puissanceRapide.toString()), attendu: true },
  ],
};
