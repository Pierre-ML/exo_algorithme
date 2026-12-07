/*
 * ═══ Niveau 6 · Exo 01 · Pile ═══
 *
 * OBJECTIF
 *   Écris la classe Pile : une structure LIFO (le dernier arrivé est le premier sorti).
 *
 * EXEMPLES
 *   const p = new Pile();
 *   p.empiler(1); p.empiler(2);
 *   p.sommet()   → 2
 *   p.depiler()  → 2
 *   p.taille()   → 1
 *   new Pile().depiler() → null
 *
 * CONTRAINTES
 *   - Sur une pile vide, depiler() et sommet() renvoient null.
 *   - Chaque pile a ses propres données (pas de variable globale).
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export class Pile {
  constructor() {
    // Ton code ici
  }

  /** Ajoute la valeur au sommet de la pile. */
  empiler(valeur) {
    // Ton code ici
  }

  /** Retire et renvoie la valeur du sommet (null si la pile est vide). */
  depiler() {
    // Ton code ici
  }

  /** Renvoie la valeur du sommet sans la retirer (null si la pile est vide). */
  sommet() {
    // Ton code ici
  }

  /** Renvoie true si la pile ne contient rien. */
  estVide() {
    // Ton code ici
  }

  /** Renvoie le nombre d'éléments de la pile. */
  taille() {
    // Ton code ici
  }
}
