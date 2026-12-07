// tests/niveau-2-tableaux-chaines/exo-11-majuscule-chaque-mot.test.js
export default {
  fonction: "majusculeChaqueMot",
  exemple: ["bonjour le monde"],
  tests: [
    { nom: "Phrase de trois mots", entree: ["bonjour le monde"], attendu: "Bonjour Le Monde" },
    { nom: "Chaîne vide", entree: [""], attendu: "" },
    { nom: "Une lettre", entree: ["a"], attendu: "A" },
    { nom: "Un seul mot", entree: ["hello"], attendu: "Hello" },
    { nom: "Trois lettres seules", entree: ["x y z"], attendu: "X Y Z" },
    { nom: "Lettre accentuée", entree: ["école de paris"], attendu: "École De Paris" },
    { nom: "Déjà en majuscule", entree: ["Un Deux"], attendu: "Un Deux" },
    { nom: "Mots longs", entree: ["un deux trois quatre"], attendu: "Un Deux Trois Quatre" },
  ],
};
