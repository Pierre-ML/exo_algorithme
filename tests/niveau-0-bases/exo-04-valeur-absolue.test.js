export default {
  fonction: "valeurAbsolue",
  exemple: [-5],
  tests: [
    { nom: "Positif inchangé", entree: [5], attendu: 5 },
    { nom: "Négatif devient positif", entree: [-5], attendu: 5 },
    { nom: "Zéro", entree: [0], attendu: 0 },
    { nom: "Petit négatif", entree: [-1], attendu: 1 },
    { nom: "Décimal négatif", entree: [-2.5], attendu: 2.5 },
    { nom: "Grand négatif", entree: [-1000000], attendu: 1000000 },
    {
      nom: "Sans Math.abs",
      executer: (exo) => !/Math\s*\.\s*abs/.test(exo.valeurAbsolue.toString()),
      attendu: true,
    },
  ],
};
