// tests/niveau-2-tableaux-chaines/exo-06-inverser-chaine.test.js
export default {
  fonction: "inverserChaine",
  exemple: ["abc"],
  tests: [
    { nom: "Mot court", entree: ["abc"], attendu: "cba" },
    { nom: "Chaîne vide", entree: [""], attendu: "" },
    { nom: "Un caractère", entree: ["a"], attendu: "a" },
    { nom: "Mot avec majuscule", entree: ["Bonjour"], attendu: "ruojnoB" },
    { nom: "Avec un espace", entree: ["ab cd"], attendu: "dc ba" },
    { nom: "Palindrome", entree: ["radar"], attendu: "radar" },
    { nom: "Chiffres et symboles", entree: ["12!?"], attendu: "?!21" },
    { nom: "Sans .reverse()", executer: (exo) => !/\.\s*reverse\s*\(/.test(exo.inverserChaine.toString()), attendu: true },
  ],
};
