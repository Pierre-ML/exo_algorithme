/*
 * ═══ Niveau 6 · Exo 03 · File ═══
 *
 * OBJECTIF
 *   Écris la classe File : une structure FIFO (le premier arrivé est le premier sorti).
 *
 * EXEMPLES
 *   const f = new File();
 *   f.enfiler(1); f.enfiler(2);
 *   f.premier()  → 1
 *   f.defiler()  → 1
 *   f.taille()   → 1
 *   new File().defiler() → null
 *
 * CONTRAINTES
 *   - Sur une file vide, defiler() et premier() renvoient null.
 *   - Chaque file a ses propres données.
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export class File {
  constructor() {
    // Ton code ici
  }

  /** Ajoute la valeur à la fin de la file. */
  enfiler(valeur) {
    // Ton code ici
  }

  /** Retire et renvoie la valeur du début (null si la file est vide). */
  defiler() {
    // Ton code ici
  }

  /** Renvoie la valeur du début sans la retirer (null si la file est vide). */
  premier() {
    // Ton code ici
  }

  /** Renvoie true si la file ne contient rien. */
  estVide() {
    // Ton code ici
  }

  /** Renvoie le nombre d'éléments de la file. */
  taille() {
    // Ton code ici
  }
}
