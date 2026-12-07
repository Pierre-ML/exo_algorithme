export default {
  fonction: "compterLettres",
  exemple: ["abca"],
  tests: [
    { nom: "abca", entree: ["abca"], attendu: { a: 2, b: 1, c: 1 } },
    { nom: "Chaîne vide", entree: [""], attendu: {} },
    { nom: "Une seule lettre", entree: ["z"], attendu: { z: 1 } },
    { nom: "Espaces ignorés", entree: ["a b  a"], attendu: { a: 2, b: 1 } },
    { nom: "Que des espaces", entree: ["   "], attendu: {} },
    { nom: "Casse conservée", entree: ["aAa"], attendu: { a: 2, A: 1 } },
    { nom: "Mot avec répétitions", entree: ["bonjour"], attendu: { b: 1, o: 2, n: 1, j: 1, u: 1, r: 1 } },
    { nom: "Chiffres et ponctuation", entree: ["1,1!"], attendu: { "1": 2, ",": 1, "!": 1 } },
  ],
};
