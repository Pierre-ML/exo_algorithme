// Grandes grilles de 500 × 500.
const damier = Array.from({ length: 500 }, (_, i) =>
  Array.from({ length: 500 }, (_, j) => ((i + j) % 2 === 0 ? "1" : "0")));
const rayures = Array.from({ length: 500 }, (_, i) => Array.from({ length: 500 }, () => (i % 2 === 0 ? "1" : "0")));
const g = (...lignes) => lignes.map((l) => l.split(""));

export default {
  fonction: "nombreDIles",
  exemple: [g("11000", "11000", "00100", "00011")],
  delaiMs: 2000,
  tests: [
    { nom: "Trois îles", entree: [g("11000", "11000", "00100", "00011")], attendu: 3 },
    { nom: "Une seule île", entree: [g("111", "010", "111")], attendu: 1 },
    { nom: "Les diagonales ne relient pas", entree: [g("10", "01")], attendu: 2 },
    { nom: "Que de l'eau", entree: [g("000", "000")], attendu: 0 },
    { nom: "Grille vide", entree: [[]], attendu: 0 },
    { nom: "Une seule case", entree: [g("1")], attendu: 1 },
    { nom: "Île en forme de U", entree: [g("101", "101", "111")], attendu: 1 },
    { nom: "Damier 500 × 500 (125 000 îles)", entree: [damier], attendu: 125000 },
    { nom: "Rayures 500 × 500 (250 îles)", entree: [rayures], attendu: 250 },
  ],
};
