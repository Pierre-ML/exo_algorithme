// tests/niveau-6-structures-donnees/exo-02-parentheses-equilibrees.test.js
export default {
  fonction: "parenthesesEquilibrees",
  exemple: ["([{}])"],
  tests: [
    { nom: "Chaîne vide", entree: [""], attendu: true },
    { nom: "Une paire simple", entree: ["()"], attendu: true },
    { nom: "Trois types imbriqués", entree: ["([{}])"], attendu: true },
    { nom: "Mauvais croisement", entree: ["([)]"], attendu: false },
    { nom: "Ouvrantes jamais fermées", entree: ["((("], attendu: false },
    { nom: "Fermante sans ouvrante", entree: ["}"], attendu: false },
    { nom: "Ordre inversé", entree: [")("], attendu: false },
    { nom: "Autres caractères ignorés", entree: ["f(a, [b * c]) + {d}"], attendu: true },
    { nom: "Paires successives", entree: ["{[()()]}()"], attendu: true },
  ],
};
