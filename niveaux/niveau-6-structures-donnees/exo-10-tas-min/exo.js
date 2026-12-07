/*
 * ═══ Niveau 6 · Exo 10 · Tas min ═══
 *
 * OBJECTIF
 *   Écris la classe TasMin : un tas dont la plus petite valeur est toujours
 *   en haut. Les valeurs sont rangées dans le tableau this.donnees :
 *   parent de l'indice i = Math.floor((i - 1) / 2) ; enfants = 2i + 1 et 2i + 2.
 *
 * EXEMPLES
 *   const t = new TasMin();
 *   t.inserer(5); t.inserer(1); t.inserer(3);
 *   t.voirMin()     → 1
 *   t.extraireMin() → 1
 *   t.extraireMin() → 3
 *
 * CONTRAINTES
 *   - Stocke les valeurs dans this.donnees (un tableau), sans le trier à chaque fois.
 *   - extraireMin() et voirMin() renvoient null si le tas est vide.
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export class TasMin {
  constructor() {
    // Ton code ici (pense à this.donnees)
  }

  /** Ajoute une valeur et la fait remonter à sa place. */
  inserer(valeur) {
    // Ton code ici
  }

  /** Retire et renvoie la plus petite valeur (null si le tas est vide). */
  extraireMin() {
    // Ton code ici
  }

  /** Renvoie la plus petite valeur sans la retirer (null si le tas est vide). */
  voirMin() {
    // Ton code ici
  }

  /** Renvoie le nombre de valeurs du tas. */
  taille() {
    // Ton code ici
  }
}
