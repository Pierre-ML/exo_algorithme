export default {
  fonction: "pgcd",
  exemple: [12, 18],
  tests: [
    { nom: "12 et 18", entree: [12, 18], attendu: 6 },
    { nom: "Premiers entre eux", entree: [17, 5], attendu: 1 },
    { nom: "Second nul", entree: [9, 0], attendu: 9 },
    { nom: "Premier plus petit", entree: [8, 20], attendu: 4 },
    { nom: "Deux nombres égaux", entree: [14, 14], attendu: 14 },
    { nom: "Un divise l'autre", entree: [5, 100], attendu: 5 },
    { nom: "Grands nombres", entree: [1071, 462], attendu: 21 },
    { nom: "Très grands nombres", entree: [123456, 7890], attendu: 6 },
  ],
};
