// tests/niveau-5-recursivite/exo-08-tours-de-hanoi.test.js
const appelsRecursifs = (f, nom) => (f.toString().match(new RegExp(nom + "[(]", "g")) || []).length;

export default {
  fonction: "hanoi",
  exemple: [3, "A", "C", "B"],
  tests: [
    { nom: "Zéro disque", entree: [0, "A", "C", "B"], attendu: [] },
    { nom: "Un disque", entree: [1, "A", "C", "B"], attendu: ["A -> C"] },
    { nom: "Deux disques", entree: [2, "A", "C", "B"], attendu: ["A -> B", "A -> C", "B -> C"] },
    { nom: "Trois disques", entree: [3, "A", "C", "B"], attendu: ["A -> C", "A -> B", "C -> B", "A -> C", "B -> A", "B -> C", "A -> C"] },
    { nom: "Autres noms de tiges", entree: [2, "G", "D", "M"], attendu: ["G -> M", "G -> D", "M -> D"] },
    { nom: "10 disques : 2^10 - 1 déplacements", executer: (exo) => exo.hanoi(10, "A", "C", "B").length, attendu: 1023 },
    { nom: "Fonction récursive", executer: (exo) => appelsRecursifs(exo.hanoi, "hanoi") >= 2, attendu: true },
  ],
};
