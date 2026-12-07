/*
 * ═══ Niveau 6 · Exo 04 · Liste chaînée ═══
 *
 * OBJECTIF
 *   Écris la classe ListeChainee. Chaque élément est un nœud
 *   { valeur, suivant } ; this.tete pointe vers le premier nœud
 *   (null si la liste est vide). Le dernier nœud a suivant = null.
 *
 * EXEMPLES
 *   const l = new ListeChainee();
 *   l.ajouterFin(1); l.ajouterFin(2); l.ajouterDebut(0);
 *   l.versTableau()  → [0, 1, 2]
 *   l.supprimer(1)   → true
 *   l.contient(1)    → false
 *
 * CONTRAINTES
 *   - Interdit de stocker les valeurs dans un tableau interne : uniquement des nœuds.
 *   - supprimer(v) retire la première occurrence et renvoie true, ou false si absente.
 *
 * Avant de coder : lis ressource.md (onglet « Cours » du site).
 * Pour vérifier : npm start, puis ouvre l'exo sur le site.
 */

export class ListeChainee {
  constructor() {
    // Ton code ici (pense à this.tete)
  }

  /** Ajoute une valeur au début de la liste. */
  ajouterDebut(valeur) {
    // Ton code ici
  }

  /** Ajoute une valeur à la fin de la liste. */
  ajouterFin(valeur) {
    // Ton code ici
  }

  /** Renvoie true si la valeur est dans la liste. */
  contient(valeur) {
    // Ton code ici
  }

  /** Supprime la première occurrence de la valeur ; renvoie true si elle existait. */
  supprimer(valeur) {
    // Ton code ici
  }

  /** Renvoie les valeurs de la liste sous forme de tableau, dans l'ordre. */
  versTableau() {
    // Ton code ici
  }

  /** Renvoie le nombre de nœuds. */
  taille() {
    // Ton code ici
  }
}
