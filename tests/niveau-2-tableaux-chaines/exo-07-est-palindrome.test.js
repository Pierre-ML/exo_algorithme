// tests/niveau-2-tableaux-chaines/exo-07-est-palindrome.test.js
export default {
  fonction: "estPalindrome",
  exemple: ["kayak"],
  tests: [
    { nom: "Mot simple", entree: ["kayak"], attendu: true },
    { nom: "Phrase avec espaces et majuscules", entree: ["Esope reste ici et se repose"], attendu: true },
    { nom: "Chaîne vide", entree: [""], attendu: true },
    { nom: "Pas un palindrome", entree: ["abc"], attendu: false },
    { nom: "Une lettre", entree: ["A"], attendu: true },
    { nom: "Majuscules mélangées", entree: ["Ressasser"], attendu: true },
    { nom: "Presque palindrome", entree: ["Bonjour"], attendu: false },
    { nom: "Espace au milieu", entree: ["ab ba"], attendu: true },
    { nom: "Première lettre différente", entree: ["abcda"], attendu: false },
  ],
};
