// Grand tableau : les nombres 0 à 199 999, seule la toute dernière paire convient.
const N = 200000;
const grand = Array.from({ length: N }, (_, i) => i);

export default {
  fonction: "paireSommeTriee",
  exemple: [[1, 2, 3, 4, 6], 6],
  delaiMs: 2000,
  tests: [
    { nom: "Paire au milieu", entree: [[1, 2, 3, 4, 6], 6], attendu: [1, 3] },
    { nom: "Paire au début", entree: [[2, 7, 11, 15], 9], attendu: [0, 1] },
    { nom: "Paire à la fin", entree: [[1, 3, 5, 7], 12], attendu: [2, 3] },
    { nom: "Avec des négatifs", entree: [[-4, -1, 0, 3, 10], 2], attendu: [1, 3] },
    { nom: "Deux valeurs égales", entree: [[3, 3], 6], attendu: [0, 1] },
    { nom: "Aucune paire", entree: [[1, 2, 3], 10], attendu: null },
    { nom: "Tableau vide", entree: [[], 5], attendu: null },
    { nom: "Un seul élément", entree: [[5], 5], attendu: null },
    { nom: "Grand tableau (200 000 éléments)", entree: [grand, 2 * N - 3], attendu: [N - 2, N - 1] },
  ],
};
