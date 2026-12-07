// tests/niveau-6-structures-donnees/exo-09-notation-polonaise-inverse.test.js
export default {
  fonction: "evaluerNPI",
  exemple: ["3 4 + 2 *"],
  tests: [
    { nom: "Un seul nombre", entree: ["5"], attendu: 5 },
    { nom: "Addition puis multiplication", entree: ["3 4 + 2 *"], attendu: 14 },
    { nom: "Soustraction (ordre des opérandes)", entree: ["10 4 -"], attendu: 6 },
    { nom: "Division entière", entree: ["7 2 /"], attendu: 3 },
    { nom: "Division négative tronquée vers zéro", entree: ["-7 2 /"], attendu: -3 },
    { nom: "Expression plus longue", entree: ["5 1 2 + 4 * + 3 -"], attendu: 14 },
    { nom: "Nombre négatif en entrée", entree: ["-3 4 +"], attendu: 1 },
    { nom: "Pas assez d'opérandes", entree: ["1 +"], attendu: null },
    { nom: "Division par zéro", entree: ["4 0 /"], attendu: null },
  ],
};
