// tests/niveau-6-structures-donnees/exo-05-inverser-liste.test.js
function construireListe(valeurs) {
  let tete = null;
  for (let i = valeurs.length - 1; i >= 0; i--) tete = { valeur: valeurs[i], suivant: tete };
  return tete;
}
function listeVersTableau(tete) {
  const r = [];
  let n = tete;
  while (n && r.length < 10000) { r.push(n.valeur); n = n.suivant; }
  return r;
}

export default {
  fonction: "inverserListe",
  exemple: [{ valeur: 1, suivant: { valeur: 2, suivant: { valeur: 3, suivant: null } } }],
  tests: [
    { nom: "Liste vide", executer: (exo) => exo.inverserListe(null), attendu: null },
    { nom: "Un seul nœud", executer: (exo) => listeVersTableau(exo.inverserListe(construireListe([7]))), attendu: [7] },
    { nom: "Deux nœuds", executer: (exo) => listeVersTableau(exo.inverserListe(construireListe([1, 2]))), attendu: [2, 1] },
    { nom: "Cinq nœuds", executer: (exo) => listeVersTableau(exo.inverserListe(construireListe([1, 2, 3, 4, 5]))), attendu: [5, 4, 3, 2, 1] },
    { nom: "Valeurs en double", executer: (exo) => listeVersTableau(exo.inverserListe(construireListe([1, 1, 2, 1]))), attendu: [1, 2, 1, 1] },
    {
      nom: "Le dernier nœud pointe vers null",
      executer: (exo) => { let n = exo.inverserListe(construireListe([1, 2, 3])); while (n && n.suivant) n = n.suivant; return n; },
      attendu: { valeur: 1, suivant: null },
    },
    {
      nom: "Inverser deux fois redonne l'original",
      executer: (exo) => listeVersTableau(exo.inverserListe(exo.inverserListe(construireListe([4, 5, 6, 7])))),
      attendu: [4, 5, 6, 7],
    },
    {
      nom: "Grande liste (5000 nœuds)",
      executer: (exo) => {
        const vals = Array.from({ length: 5000 }, (_, i) => i);
        const r = listeVersTableau(exo.inverserListe(construireListe(vals)));
        return [r.length, r[0], r[4999]];
      },
      attendu: [5000, 4999, 0],
    },
  ],
};
