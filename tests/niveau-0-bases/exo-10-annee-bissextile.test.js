export default {
  fonction: "estBissextile",
  exemple: [2024],
  tests: [
    { nom: "2024 (divisible par 4)", entree: [2024], attendu: true },
    { nom: "2023 (impaire)", entree: [2023], attendu: false },
    { nom: "1900 (siècle non divisible par 400)", entree: [1900], attendu: false },
    { nom: "2000 (divisible par 400)", entree: [2000], attendu: true },
    { nom: "2100 (siècle)", entree: [2100], attendu: false },
    { nom: "1600 (divisible par 400)", entree: [1600], attendu: true },
    { nom: "2022", entree: [2022], attendu: false },
    { nom: "1996", entree: [1996], attendu: true },
  ],
};
