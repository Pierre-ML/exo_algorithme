export default {
  fonction: "estMajeur",
  exemple: [18],
  tests: [
    { nom: "Adulte", entree: [25], attendu: true },
    { nom: "Enfant", entree: [10], attendu: false },
    { nom: "Juste majeur (18)", entree: [18], attendu: true },
    { nom: "Presque majeur (17)", entree: [17], attendu: false },
    { nom: "Bébé (0)", entree: [0], attendu: false },
    { nom: "Senior", entree: [90], attendu: true },
    { nom: "Lendemain de l'anniversaire", entree: [19], attendu: true },
  ],
};
