export default {
  fonction: "maximumDeTrois",
  exemple: [1, 5, 3],
  tests: [
    { nom: "Le max est au milieu", entree: [1, 5, 3], attendu: 5 },
    { nom: "Le max est le premier", entree: [9, 2, 4], attendu: 9 },
    { nom: "Le max est le dernier", entree: [2, 4, 9], attendu: 9 },
    { nom: "Tous négatifs", entree: [-1, -5, -3], attendu: -1 },
    { nom: "Tous égaux", entree: [4, 4, 4], attendu: 4 },
    { nom: "Égalité au sommet", entree: [7, 7, 2], attendu: 7 },
    { nom: "Avec zéro", entree: [-3, 0, -8], attendu: 0 },
    {
      nom: "Sans Math.max",
      executer: (exo) => !/Math\s*\.\s*max/.test(exo.maximumDeTrois.toString()),
      attendu: true,
    },
  ],
};
