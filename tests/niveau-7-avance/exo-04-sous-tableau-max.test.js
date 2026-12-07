// Grand tableau : 200 000 fois -1, sauf cinq valeurs [3, -1, 4, -1, 5] au milieu.
const grand = Array.from({ length: 200000 }, () => -1);
grand.splice(100000, 5, 3, -1, 4, -1, 5);

export default {
  fonction: "sousTableauMax",
  exemple: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]],
  delaiMs: 2000,
  tests: [
    { nom: "Exemple classique", entree: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], attendu: 6 },
    { nom: "Tout positif", entree: [[1, 2, 3]], attendu: 6 },
    { nom: "Tout négatif", entree: [[-3, -1, -2]], attendu: -1 },
    { nom: "Un seul élément", entree: [[5]], attendu: 5 },
    { nom: "Un seul élément négatif", entree: [[-7]], attendu: -7 },
    { nom: "Repartir de zéro vaut mieux", entree: [[5, -9, 6]], attendu: 6 },
    { nom: "Tableau vide", entree: [[]], attendu: null },
    { nom: "Grand tableau (200 000 éléments)", entree: [grand], attendu: 10 },
  ],
};
