// tests/niveau-6-structures-donnees/exo-07-hauteur-arbre.test.js
function n(valeur, gauche = null, droite = null) {
  return { valeur, gauche, droite };
}

export default {
  fonction: "hauteur",
  exemple: [{ valeur: 1, gauche: { valeur: 2, gauche: null, droite: null }, droite: null }],
  tests: [
    { nom: "Arbre vide", executer: (exo) => exo.hauteur(null), attendu: 0 },
    { nom: "Une feuille", executer: (exo) => exo.hauteur(n(1)), attendu: 1 },
    { nom: "Racine et deux enfants", executer: (exo) => exo.hauteur(n(1, n(2), n(3))), attendu: 2 },
    { nom: "Chaîne à gauche", executer: (exo) => exo.hauteur(n(1, n(2, n(3, n(4))))), attendu: 4 },
    { nom: "Chaîne à droite", executer: (exo) => exo.hauteur(n(1, null, n(2, null, n(3)))), attendu: 3 },
    {
      nom: "Arbre complet de 7 nœuds",
      executer: (exo) => exo.hauteur(n(1, n(2, n(4), n(5)), n(3, n(6), n(7)))),
      attendu: 3,
    },
    {
      nom: "Déséquilibré : la branche la plus profonde compte",
      executer: (exo) => exo.hauteur(n(1, n(2), n(3, n(4, null, n(5))))),
      attendu: 4,
    },
    {
      nom: "Profondeur à gauche et à droite égales",
      executer: (exo) => exo.hauteur(n(1, n(2, null, n(3)), n(4, n(5), null))),
      attendu: 3,
    },
  ],
};
