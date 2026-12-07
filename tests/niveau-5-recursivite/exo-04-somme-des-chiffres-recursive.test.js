// tests/niveau-5-recursivite/exo-04-somme-des-chiffres-recursive.test.js
const appelsRecursifs = (f, nom) => (f.toString().match(new RegExp(nom + "[(]", "g")) || []).length;

export default {
  fonction: "sommeDesChiffres",
  exemple: [123],
  tests: [
    { nom: "123", entree: [123], attendu: 6 },
    { nom: "Zéro", entree: [0], attendu: 0 },
    { nom: "Un seul chiffre", entree: [7], attendu: 7 },
    { nom: "Avec des zéros", entree: [1000], attendu: 1 },
    { nom: "9999", entree: [9999], attendu: 36 },
    { nom: "Grand nombre", entree: [987654321], attendu: 45 },
    { nom: "Fonction récursive", executer: (exo) => appelsRecursifs(exo.sommeDesChiffres, "sommeDesChiffres") >= 2, attendu: true },
    { nom: "Sans boucle for/while", executer: (exo) => !/\bfor\b|\bwhile\b/.test(exo.sommeDesChiffres.toString()), attendu: true },
  ],
};
