export default {
  fonction: "maximumDeDeux",
  exemple: [3, 8],
  tests: [
    { nom: "Le second est plus grand", entree: [3, 8], attendu: 8 },
    { nom: "Le premier est plus grand", entree: [10, 2], attendu: 10 },
    { nom: "Deux négatifs", entree: [-2, -9], attendu: -2 },
    { nom: "Valeurs égales", entree: [5, 5], attendu: 5 },
    { nom: "Négatif et positif", entree: [-7, 4], attendu: 4 },
    { nom: "Avec zéro", entree: [0, -1], attendu: 0 },
    { nom: "Décimaux", entree: [2.5, 2.4], attendu: 2.5 },
    {
      nom: "Sans Math.max",
      executer: (exo) => !/Math\s*\.\s*max/.test(exo.maximumDeDeux.toString()),
      attendu: true,
    },
  ],
};
