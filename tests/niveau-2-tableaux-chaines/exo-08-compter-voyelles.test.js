// tests/niveau-2-tableaux-chaines/exo-08-compter-voyelles.test.js
export default {
  fonction: "compterVoyelles",
  exemple: ["bonjour"],
  tests: [
    { nom: "Mot courant", entree: ["bonjour"], attendu: 3 },
    { nom: "Chaîne vide", entree: [""], attendu: 0 },
    { nom: "Le y compte", entree: ["rhythm"], attendu: 1 },
    { nom: "Majuscules", entree: ["AEIOUY"], attendu: 6 },
    { nom: "Aucune voyelle", entree: ["bcdfg"], attendu: 0 },
    { nom: "Mot plus long", entree: ["Programmation"], attendu: 5 },
    { nom: "Chiffres et symboles", entree: ["123 !?"], attendu: 0 },
    { nom: "Majuscule en début", entree: ["Yaourt"], attendu: 4 },
  ],
};
