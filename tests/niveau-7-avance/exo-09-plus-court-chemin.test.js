// Grand graphe : 40 « losanges » enchaînés S → (a1|b1) → (a2|b2) → … → T.
// Il y a 2^40 chemins différents, tous de longueur 41 : seul un BFS s'en sort.
const grand = { S: ["a1", "b1"], T: [] };
for (let i = 1; i <= 40; i++) {
  const suivants = i === 40 ? ["T"] : [`a${i + 1}`, `b${i + 1}`];
  grand[`a${i}`] = suivants;
  grand[`b${i}`] = suivants;
}

export default {
  fonction: "plusCourtChemin",
  exemple: [{ A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] }, "A", "E"],
  delaiMs: 2000,
  tests: [
    { nom: "Chemin de 3 arêtes", entree: [{ A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] }, "A", "E"], attendu: 3 },
    { nom: "Départ = arrivée", entree: [{ A: ["B"], B: [] }, "A", "A"], attendu: 0 },
    { nom: "Inaccessible", entree: [{ A: ["B"], B: [], C: [] }, "A", "C"], attendu: -1 },
    { nom: "Le premier chemin trouvé n'est pas le plus court", entree: [{ A: ["B", "C"], B: ["C"], C: ["D"], D: [] }, "A", "D"], attendu: 2 },
    { nom: "Graphe avec cycle", entree: [{ A: ["B"], B: ["A", "C"], C: [] }, "A", "C"], attendu: 2 },
    { nom: "Arrivée absente du graphe", entree: [{ A: ["B"], B: [] }, "A", "Z"], attendu: -1 },
    { nom: "Voisin direct", entree: [{ A: ["B"], B: [] }, "A", "B"], attendu: 1 },
    { nom: "Grand graphe (2^40 chemins)", entree: [grand, "S", "T"], attendu: 41 },
  ],
};
