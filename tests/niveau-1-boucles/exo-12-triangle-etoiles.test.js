export default {
  fonction: "triangleEtoiles",
  exemple: [3],
  tests: [
    { nom: "Trois lignes", entree: [3], attendu: "*\n**\n***" },
    { nom: "Une ligne", entree: [1], attendu: "*" },
    { nom: "Deux lignes", entree: [2], attendu: "*\n**" },
    { nom: "Cinq lignes", entree: [5], attendu: "*\n**\n***\n****\n*****" },
    { nom: "Zéro", entree: [0], attendu: "" },
    { nom: "Négatif", entree: [-2], attendu: "" },
    { nom: "Pas de saut de ligne final", executer: (exo) => exo.triangleEtoiles(4).endsWith("\n"), attendu: false },
    { nom: "Longueur pour n = 10", executer: (exo) => exo.triangleEtoiles(10).split("\n").length, attendu: 10 },
  ],
};
