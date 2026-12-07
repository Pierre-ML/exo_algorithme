// Grande chaîne : 20 000 caractères tous différents, répétés 3 fois (60 000 caractères).
const bloc = Array.from({ length: 20000 }, (_, i) => String.fromCharCode(0x4e00 + i)).join("");
const grand = bloc + bloc + bloc;

export default {
  fonction: "plusLongueSousChaineSansRepetition",
  exemple: ["abcabcbb"],
  delaiMs: 2000,
  tests: [
    { nom: "abcabcbb", entree: ["abcabcbb"], attendu: 3 },
    { nom: "Que des b", entree: ["bbbbb"], attendu: 1 },
    { nom: "pwwkew", entree: ["pwwkew"], attendu: 3 },
    { nom: "Chaîne vide", entree: [""], attendu: 0 },
    { nom: "Un seul caractère", entree: ["a"], attendu: 1 },
    { nom: "abba (la fenêtre ne recule jamais)", entree: ["abba"], attendu: 2 },
    { nom: "tmmzuxt", entree: ["tmmzuxt"], attendu: 5 },
    { nom: "Tout différent", entree: ["abcdef"], attendu: 6 },
    { nom: "Grande chaîne (60 000 caractères)", entree: [grand], attendu: 20000 },
  ],
};
