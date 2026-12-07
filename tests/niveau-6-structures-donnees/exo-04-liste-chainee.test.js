// tests/niveau-6-structures-donnees/exo-04-liste-chainee.test.js
function construire(exo, valeurs) {
  const l = new exo.ListeChainee();
  for (const v of valeurs) l.ajouterFin(v);
  return l;
}

export default {
  fonction: "ListeChainee",
  exemple: [],
  tests: [
    {
      nom: "Liste neuve",
      executer: (exo) => { const l = new exo.ListeChainee(); return [l.taille(), l.versTableau(), l.contient(1), l.tete]; },
      attendu: [0, [], false, null],
    },
    {
      nom: "ajouterDebut empile à l'avant",
      executer: (exo) => { const l = new exo.ListeChainee(); l.ajouterDebut(1); l.ajouterDebut(2); l.ajouterDebut(3); return l.versTableau(); },
      attendu: [3, 2, 1],
    },
    {
      nom: "ajouterFin ajoute à l'arrière",
      executer: (exo) => { const l = new exo.ListeChainee(); l.ajouterFin(1); l.ajouterFin(2); l.ajouterDebut(0); l.ajouterFin(3); return [l.versTableau(), l.taille()]; },
      attendu: [[0, 1, 2, 3], 4],
    },
    {
      nom: "contient",
      executer: (exo) => { const l = construire(exo, [5, 0, 8]); return [l.contient(5), l.contient(0), l.contient(8), l.contient(9)]; },
      attendu: [true, true, true, false],
    },
    {
      nom: "supprimer la tête, le milieu, la fin",
      executer: (exo) => {
        const l = construire(exo, [1, 2, 3, 4]);
        const r = [l.supprimer(1), l.supprimer(3), l.supprimer(4)];
        return [...r, l.versTableau(), l.taille()];
      },
      attendu: [true, true, true, [2], 1],
    },
    {
      nom: "supprimer une valeur absente",
      executer: (exo) => { const l = construire(exo, [1, 2]); const a = l.supprimer(9); const v = new exo.ListeChainee(); return [a, l.versTableau(), v.supprimer(1)]; },
      attendu: [false, [1, 2], false],
    },
    {
      nom: "supprimer ne retire que la première occurrence",
      executer: (exo) => { const l = construire(exo, [2, 1, 2, 2]); return [l.supprimer(2), l.versTableau(), l.taille()]; },
      attendu: [true, [1, 2, 2], 3],
    },
    {
      nom: "Les nœuds ont la forme { valeur, suivant }",
      executer: (exo) => { const l = new exo.ListeChainee(); l.ajouterFin(1); l.ajouterFin(2); return l.tete; },
      attendu: { valeur: 1, suivant: { valeur: 2, suivant: null } },
    },
    {
      nom: "Pas de tableau stocké en interne",
      executer: (exo) => {
        const l = construire(exo, [1, 2, 3]);
        const pasDeTableau = !Object.values(l).some((x) => Array.isArray(x));
        return [pasDeTableau, l.tete !== null && typeof l.tete === "object" && "suivant" in l.tete];
      },
      attendu: [true, true],
    },
  ],
};
