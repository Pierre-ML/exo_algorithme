export default {
  fonction: "premierCaractereUnique",
  exemple: ["abcab"],
  tests: [
    { nom: "abcab", entree: ["abcab"], attendu: "c" },
    { nom: "Aucun unique", entree: ["aabb"], attendu: null },
    { nom: "Chaîne vide", entree: [""], attendu: null },
    { nom: "Un seul caractère", entree: ["x"], attendu: "x" },
    { nom: "swiss", entree: ["swiss"], attendu: "w" },
    { nom: "Unique en dernier", entree: ["aabbc"], attendu: "c" },
    { nom: "Premier parmi plusieurs uniques", entree: ["zabcab"], attendu: "z" },
    { nom: "Casse différente", entree: ["aAa"], attendu: "A" },
  ],
};
