// tests/niveau-4-recherche-tri/exo-08-tri-rapide.test.js
// Générateur pseudo-aléatoire déterministe (mêmes valeurs à chaque exécution).
function aleatoires(n, graine) {
  const res = [];
  let s = graine;
  for (let i = 0; i < n; i++) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    res.push(Math.floor(s / 4294967296 * 20000) - 10000);
  }
  return res;
}
const gros = aleatoires(10000, 12345);
const grosTrie = [...gros].sort((a, b) => a - b);

export default {
  fonction: "triRapide",
  exemple: [[5, 3, 8, 1, 9, 2]],
  tests: [
    { nom: "Tableau désordonné", entree: [[5, 3, 8, 1]], attendu: [1, 3, 5, 8] },
    { nom: "Tableau vide", entree: [[]], attendu: [] },
    { nom: "Un seul élément", entree: [[7]], attendu: [7] },
    { nom: "Déjà trié", entree: [[1, 2, 3, 4]], attendu: [1, 2, 3, 4] },
    { nom: "Ordre inverse", entree: [[9, 7, 5, 3, 1]], attendu: [1, 3, 5, 7, 9] },
    { nom: "Doublons", entree: [[4, 2, 4, 1, 2]], attendu: [1, 2, 2, 4, 4] },
    { nom: "Négatifs et zéro", entree: [[3, -1, 0, -7, 2]], attendu: [-7, -1, 0, 2, 3] },
    { nom: "Ne modifie pas l'entrée", executer: (exo) => { const t = [3, 1, 2]; exo.triRapide(t); return t; }, attendu: [3, 1, 2] },
    { nom: "Sans .sort()", executer: (exo) => !/\.sort\s*\(/.test(exo.triRapide.toString()), attendu: true },
    { nom: "10 000 nombres aléatoires", entree: [gros], attendu: grosTrie },
    { nom: "Beaucoup de doublons", entree: [Array.from({ length: 500 }, (_, i) => i % 3)], attendu: Array.from({ length: 500 }, (_, i) => i % 3).sort((a, b) => a - b) },
    { nom: "Gros tableau déjà trié", entree: [grosTrie], attendu: grosTrie },
  ],
};
