// tests/niveau-6-structures-donnees/exo-06-arbre-binaire-recherche.test.js
function construire(exo, valeurs) {
  const a = new exo.ArbreBinaireRecherche();
  for (const v of valeurs) a.inserer(v);
  return a;
}

export default {
  fonction: "ArbreBinaireRecherche",
  exemple: [],
  tests: [
    {
      nom: "Arbre neuf",
      executer: (exo) => { const a = new exo.ArbreBinaireRecherche(); return [a.racine, a.versTableau(), a.minimum(), a.contient(1)]; },
      attendu: [null, [], null, false],
    },
    {
      nom: "Parcours infixe : valeurs triées",
      executer: (exo) => construire(exo, [5, 3, 8, 1, 4, 7, 9]).versTableau(),
      attendu: [1, 3, 4, 5, 7, 8, 9],
    },
    {
      nom: "Doublons ignorés",
      executer: (exo) => construire(exo, [2, 1, 2, 3, 1, 3]).versTableau(),
      attendu: [1, 2, 3],
    },
    {
      nom: "contient",
      executer: (exo) => { const a = construire(exo, [5, 3, 8, 1]); return [a.contient(5), a.contient(1), a.contient(8), a.contient(4), a.contient(100)]; },
      attendu: [true, true, true, false, false],
    },
    {
      nom: "minimum",
      executer: (exo) => [construire(exo, [5, 3, 8, 1, 4]).minimum(), construire(exo, [1, 2, 3]).minimum(), construire(exo, [-2]).minimum()],
      attendu: [1, 1, -2],
    },
    {
      nom: "Forme des nœuds { valeur, gauche, droite }",
      executer: (exo) => construire(exo, [5, 3, 8]).racine,
      attendu: {
        valeur: 5,
        gauche: { valeur: 3, gauche: null, droite: null },
        droite: { valeur: 8, gauche: null, droite: null },
      },
    },
    {
      nom: "Valeurs négatives et zéro",
      executer: (exo) => { const a = construire(exo, [0, -5, 5, -1]); return [a.versTableau(), a.minimum(), a.contient(0), a.contient(-1)]; },
      attendu: [[-5, -1, 0, 5], -5, true, true],
    },
    {
      nom: "Insertion dans l'ordre croissant (arbre en peigne)",
      executer: (exo) => {
        const vals = Array.from({ length: 200 }, (_, i) => i);
        const a = construire(exo, vals);
        return [a.versTableau().length, a.minimum(), a.contient(199), a.contient(200)];
      },
      attendu: [200, 0, true, false],
    },
  ],
};
