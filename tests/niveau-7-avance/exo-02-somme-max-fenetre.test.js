// Grand tableau : 200 000 uns, sauf une valeur 1001 à l'indice 150 000.
const grand = Array.from({ length: 200000 }, (_, i) => (i === 150000 ? 1001 : 1));

export default {
  fonction: "sommeMaxFenetre",
  exemple: [[2, 1, 5, 1, 3, 2], 3],
  delaiMs: 2000,
  tests: [
    { nom: "Exemple classique", entree: [[2, 1, 5, 1, 3, 2], 3], attendu: 9 },
    { nom: "Fenêtre de 2", entree: [[1, 2, 3, 4, 5], 2], attendu: 9 },
    { nom: "Fenêtre de taille 1", entree: [[4, 9, 2], 1], attendu: 9 },
    { nom: "Fenêtre = tout le tableau", entree: [[4, 2], 2], attendu: 6 },
    { nom: "Nombres négatifs", entree: [[-1, -2, -3, -4], 2], attendu: -3 },
    { nom: "k trop grand", entree: [[1, 2], 3], attendu: null },
    { nom: "Tableau vide", entree: [[], 1], attendu: null },
    { nom: "Grand tableau (200 000, k = 100 000)", entree: [grand, 100000], attendu: 101000 },
  ],
};
