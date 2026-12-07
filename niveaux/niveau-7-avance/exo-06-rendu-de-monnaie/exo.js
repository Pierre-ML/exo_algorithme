/*
 * ═══ Niveau 7 · Exo 06 · Rendu de monnaie ═══
 *
 * OBJECTIF
 *   Écris la fonction renduMonnaie(pieces, montant) qui renvoie le NOMBRE
 *   MINIMAL de pièces nécessaires pour obtenir exactement montant. Chaque
 *   valeur de pièce peut être utilisée autant de fois que voulu. Renvoie -1
 *   si c'est impossible. Pour un montant de 0, renvoie 0.
 *
 * EXEMPLES
 *   renduMonnaie([1, 2, 5], 11)  → 3    (5 + 5 + 1)
 *   renduMonnaie([1, 3, 4], 6)   → 2    (3 + 3 ; le glouton donnerait 4+1+1)
 *   renduMonnaie([2], 3)         → -1
 *
 * CONTRAINTES
 *   - Technique attendue : programmation dynamique, O(montant × nbPièces).
 *   - Le glouton (« toujours la plus grosse pièce ») est faux ici, et la
 *     récursion sans mémoire est trop lente pour le test à 10 000.
 *   - Les pièces ne sont pas forcément triées.
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export function renduMonnaie(pieces, montant) {
  // Ton code ici
}
