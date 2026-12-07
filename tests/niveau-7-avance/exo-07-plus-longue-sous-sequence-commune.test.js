// Grandes chaînes : "abcdabcd…" (2000 caractères) contre "dcbadcba…" (2000 caractères).
const a = "abcd".repeat(500);
const b = "dcba".repeat(500);

export default {
  fonction: "plsc",
  exemple: ["abcde", "ace"],
  delaiMs: 2000,
  tests: [
    { nom: "abcde / ace", entree: ["abcde", "ace"], attendu: 3 },
    { nom: "Chaînes identiques", entree: ["abc", "abc"], attendu: 3 },
    { nom: "Rien en commun", entree: ["abc", "def"], attendu: 0 },
    { nom: "Première chaîne vide", entree: ["", "abc"], attendu: 0 },
    { nom: "Deux chaînes vides", entree: ["", ""], attendu: 0 },
    { nom: "AGGTAB / GXTXAYB", entree: ["AGGTAB", "GXTXAYB"], attendu: 4 },
    { nom: "abcbdab / bdcaba", entree: ["abcbdab", "bdcaba"], attendu: 4 },
    { nom: "Un caractère identique", entree: ["a", "a"], attendu: 1 },
    { nom: "Grandes chaînes (2000 × 2000)", entree: [a, b], attendu: 999 },
  ],
};
