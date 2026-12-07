/*
 * ═══ Niveau 6 · Exo 09 · Notation polonaise inverse ═══
 *
 * OBJECTIF
 *   Écris la fonction evaluerNPI(expr) qui évalue une expression en
 *   notation polonaise inverse (l'opérateur vient APRÈS ses deux opérandes).
 *   Les jetons sont séparés par des espaces ; opérateurs : + - * /.
 *   La division est entière : Math.trunc(a / b).
 *
 * EXEMPLES
 *   evaluerNPI("3 4 + 2 *")  → 14     ((3 + 4) * 2)
 *   evaluerNPI("10 4 -")     → 6
 *   evaluerNPI("7 2 /")      → 3
 *   evaluerNPI("1 +")        → null   (expression invalide)
 *
 * CONTRAINTES
 *   - Renvoie null si l'expression est invalide (opérandes manquants ou en trop,
 *     jeton inconnu, division par zéro, chaîne vide).
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export function evaluerNPI(expr) {
  // Ton code ici
}
