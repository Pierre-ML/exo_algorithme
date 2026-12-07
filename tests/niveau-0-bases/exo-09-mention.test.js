export default {
  fonction: "mention",
  exemple: [13],
  tests: [
    { nom: "0 : Ajourné", entree: [0], attendu: "Ajourné" },
    { nom: "9.99 : Ajourné", entree: [9.99], attendu: "Ajourné" },
    { nom: "10 : Passable", entree: [10], attendu: "Passable" },
    { nom: "12 : Assez bien", entree: [12], attendu: "Assez bien" },
    { nom: "14 : Bien", entree: [14], attendu: "Bien" },
    { nom: "16 : Très bien", entree: [16], attendu: "Très bien" },
    { nom: "20 : Très bien", entree: [20], attendu: "Très bien" },
    { nom: "-1 : invalide", entree: [-1], attendu: "Note invalide" },
    { nom: "21 : invalide", entree: [21], attendu: "Note invalide" },
  ],
};
