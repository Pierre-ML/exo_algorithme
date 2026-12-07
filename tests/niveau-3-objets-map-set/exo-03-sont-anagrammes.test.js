export default {
  fonction: "sontAnagrammes",
  exemple: ["Chien", "niche"],
  tests: [
    { nom: "Chien / niche", entree: ["Chien", "niche"], attendu: true },
    { nom: "Lettres différentes", entree: ["abc", "abd"], attendu: false },
    { nom: "Deux chaînes vides", entree: ["", ""], attendu: true },
    { nom: "Espaces ignorés", entree: ["a b", "ba"], attendu: true },
    { nom: "Quantités différentes", entree: ["aab", "ab"], attendu: false },
    { nom: "Même lettres, quantités croisées", entree: ["aabb", "abbb"], attendu: false },
    { nom: "Longueurs différentes", entree: ["abc", "abcd"], attendu: false },
    { nom: "Identiques", entree: ["marie", "Marie"], attendu: true },
    { nom: "Une vide, une non", entree: ["", "a"], attendu: false },
  ],
};
