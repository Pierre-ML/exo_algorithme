export default {
  fonction: "parcoursProfondeur",
  exemple: [{ A: ["B", "C"], B: ["D"], C: ["E"], D: [], E: [] }, "A"],
  delaiMs: 2000,
  tests: [
    { nom: "Petit arbre", entree: [{ A: ["B", "C"], B: ["D"], C: ["E"], D: [], E: [] }, "A"], attendu: ["A", "B", "D", "C", "E"] },
    { nom: "Trois voisins dans l'ordre", entree: [{ A: ["B", "C", "D"], B: ["E"], C: [], D: [], E: [] }, "A"], attendu: ["A", "B", "E", "C", "D"] },
    { nom: "Cycle", entree: [{ A: ["B"], B: ["C"], C: ["A"] }, "A"], attendu: ["A", "B", "C"] },
    { nom: "Losange : D visité une seule fois", entree: [{ A: ["B", "C"], B: ["D"], C: ["D"], D: [] }, "A"], attendu: ["A", "B", "D", "C"] },
    { nom: "Voisin déjà visité plus tard dans la liste", entree: [{ A: ["C", "B"], B: ["D"], C: ["B"], D: [] }, "A"], attendu: ["A", "C", "B", "D"] },
    { nom: "Départ sans voisin", entree: [{ X: [] }, "X"], attendu: ["X"] },
    { nom: "Nœud absent des clés", entree: [{ A: ["B"] }, "A"], attendu: ["A", "B"] },
    { nom: "Départ au milieu du graphe", entree: [{ A: ["B"], B: ["C"], C: [] }, "B"], attendu: ["B", "C"] },
  ],
};
