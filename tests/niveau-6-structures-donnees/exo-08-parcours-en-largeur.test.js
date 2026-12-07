// tests/niveau-6-structures-donnees/exo-08-parcours-en-largeur.test.js
function n(valeur, gauche = null, droite = null) {
  return { valeur, gauche, droite };
}

export default {
  fonction: "parcoursEnLargeur",
  exemple: [{ valeur: 1, gauche: { valeur: 2, gauche: null, droite: null }, droite: { valeur: 3, gauche: null, droite: null } }],
  tests: [
    { nom: "Arbre vide", executer: (exo) => exo.parcoursEnLargeur(null), attendu: [] },
    { nom: "Une feuille", executer: (exo) => exo.parcoursEnLargeur(n(9)), attendu: [9] },
    { nom: "Racine et deux enfants", executer: (exo) => exo.parcoursEnLargeur(n(1, n(2), n(3))), attendu: [1, 2, 3] },
    {
      nom: "Arbre complet de 7 nœuds",
      executer: (exo) => exo.parcoursEnLargeur(n(1, n(2, n(4), n(5)), n(3, n(6), n(7)))),
      attendu: [1, 2, 3, 4, 5, 6, 7],
    },
    {
      nom: "Niveau par niveau (pas en profondeur)",
      executer: (exo) => exo.parcoursEnLargeur(n(1, n(2, n(4, n(8))), n(3, null, n(7)))),
      attendu: [1, 2, 3, 4, 7, 8],
    },
    { nom: "Chaîne à gauche", executer: (exo) => exo.parcoursEnLargeur(n(1, n(2, n(3)))), attendu: [1, 2, 3] },
    { nom: "Chaîne à droite", executer: (exo) => exo.parcoursEnLargeur(n(1, null, n(2, null, n(3)))), attendu: [1, 2, 3] },
    {
      nom: "Valeurs non triées",
      executer: (exo) => exo.parcoursEnLargeur(n("a", n("z", n("m")), n("b", n("k"), n("c")))),
      attendu: ["a", "z", "b", "m", "k", "c"],
    },
  ],
};
