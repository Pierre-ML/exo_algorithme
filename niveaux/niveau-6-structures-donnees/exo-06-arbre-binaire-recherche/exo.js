/*
 * ═══ Niveau 6 · Exo 06 · Arbre binaire de recherche ═══
 *
 * OBJECTIF
 *   Écris la classe ArbreBinaireRecherche. Chaque nœud est
 *   { valeur, gauche, droite } ; this.racine est le nœud du haut
 *   (null si l'arbre est vide). À gauche : valeurs plus petites ;
 *   à droite : valeurs plus grandes.
 *
 * EXEMPLES
 *   const a = new ArbreBinaireRecherche();
 *   a.inserer(5); a.inserer(3); a.inserer(8); a.inserer(3);
 *   a.versTableau() → [3, 5, 8]
 *   a.contient(8)   → true
 *   a.minimum()     → 3
 *
 * CONTRAINTES
 *   - Les doublons sont ignorés.
 *   - versTableau() fait un parcours infixe (gauche, nœud, droite) : résultat trié.
 *   - minimum() renvoie null si l'arbre est vide.
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export class ArbreBinaireRecherche {
  constructor() {
    // Ton code ici (pense à this.racine)
  }

  /** Insère une valeur à sa place (ignore les doublons). */
  inserer(valeur) {
    // Ton code ici
  }

  /** Renvoie true si la valeur est dans l'arbre. */
  contient(valeur) {
    // Ton code ici
  }

  /** Renvoie les valeurs triées (parcours infixe). */
  versTableau() {
    // Ton code ici
  }

  /** Renvoie la plus petite valeur (null si l'arbre est vide). */
  minimum() {
    // Ton code ici
  }
}
