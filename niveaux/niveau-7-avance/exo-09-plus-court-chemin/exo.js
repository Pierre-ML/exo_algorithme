/*
 * ═══ Niveau 7 · Exo 09 · Plus court chemin (BFS) ═══
 *
 * OBJECTIF
 *   Écris la fonction plusCourtChemin(graphe, depart, arrivee) qui renvoie le
 *   NOMBRE D'ARÊTES du plus court chemin de depart à arrivee. Le graphe est un
 *   objet de listes d'adjacence : { A: ["B", "C"], B: ["D"] } (les arêtes sont
 *   orientées comme écrit). Renvoie 0 si depart === arrivee, et -1 si
 *   arrivee est inaccessible.
 *
 * EXEMPLES
 *   plusCourtChemin({ A: ["B", "C"], B: ["D"], C: ["D"], D: ["E"], E: [] }, "A", "E")  → 3
 *   plusCourtChemin({ A: ["B"], B: [] }, "A", "A")  → 0
 *   plusCourtChemin({ A: ["B"], B: [], C: [] }, "A", "C")  → -1
 *
 * CONTRAINTES
 *   - Technique attendue : parcours en largeur (BFS) avec une file.
 *   - Un test « grand » (2^40 chemins possibles) fait échouer l'exploration
 *     de tous les chemins.
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export function plusCourtChemin(graphe, depart, arrivee) {
  // Ton code ici
}
