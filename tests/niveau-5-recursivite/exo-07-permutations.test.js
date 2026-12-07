// tests/niveau-5-recursivite/exo-07-permutations.test.js
const appelsRecursifs = (f, nom) => (f.toString().match(new RegExp(nom + "[(]", "g")) || []).length;

export default {
  fonction: "permutations",
  exemple: ["abc"],
  tests: [
    { nom: "Chaîne vide", entree: [""], attendu: [""] },
    { nom: "Un caractère", entree: ["a"], attendu: ["a"] },
    { nom: "Deux caractères", entree: ["ab"], attendu: ["ab", "ba"], comparer: "ordre-libre" },
    { nom: "Trois caractères", entree: ["abc"], attendu: ["abc", "acb", "bac", "bca", "cab", "cba"], comparer: "ordre-libre" },
    { nom: "Quatre caractères : 24 permutations distinctes", executer: (exo) => { const r = exo.permutations("abcd"); return r.length === 24 && new Set(r).size === 24 && r.every((m) => m.length === 4 && [...m].sort().join("") === "abcd"); }, attendu: true },
    { nom: "Cinq caractères : 120 permutations", executer: (exo) => new Set(exo.permutations("12345")).size, attendu: 120 },
    { nom: "Fonction récursive", executer: (exo) => appelsRecursifs(exo.permutations, "permutations") >= 2, attendu: true },
  ],
};
