/*
 * ═══ Niveau 7 · Exo 08 · Parcours en profondeur (DFS) ═══
 *
 * OBJECTIF
 *   Écris la fonction parcoursProfondeur(graphe, depart) qui renvoie le
 *   tableau des nœuds dans leur ordre de visite d'un parcours en profondeur.
 *   Le graphe est un objet de listes d'adjacence : { A: ["B", "C"], B: ["D"] }.
 *
 * ORDRE EXACT ATTENDU
 *   On visite un nœud dès qu'on y arrive, puis on explore ses voisins DANS
 *   L'ORDRE DE LA LISTE, chacun jusqu'au bout (en profondeur) avant de passer
 *   au suivant. Un nœud déjà visité est ignoré (cela gère les cycles).
 *   Un nœud absent des clés du graphe est un nœud sans voisin.
 *
 * EXEMPLES
 *   parcoursProfondeur({ A: ["B", "C"], B: ["D"], C: ["E"], D: [], E: [] }, "A")
 *     → ["A", "B", "D", "C", "E"]
 *   parcoursProfondeur({ A: ["B"], B: ["C"], C: ["A"] }, "A")
 *     → ["A", "B", "C"]
 *
 * CONTRAINTES
 *   - Récursif, ou itératif avec une pile (attention à l'ordre des voisins !).
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export function parcoursProfondeur(graphe, depart) {
  // Ton code ici
}
