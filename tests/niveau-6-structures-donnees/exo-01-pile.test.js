// tests/niveau-6-structures-donnees/exo-01-pile.test.js
export default {
  fonction: "Pile",
  exemple: [],
  tests: [
    {
      nom: "Pile neuve",
      executer: (exo) => { const p = new exo.Pile(); return [p.estVide(), p.taille(), p.sommet(), p.depiler()]; },
      attendu: [true, 0, null, null],
    },
    {
      nom: "Empiler puis sommet",
      executer: (exo) => { const p = new exo.Pile(); p.empiler(1); p.empiler(2); p.empiler(3); return [p.sommet(), p.taille(), p.estVide()]; },
      attendu: [3, 3, false],
    },
    {
      nom: "Ordre LIFO",
      executer: (exo) => { const p = new exo.Pile(); p.empiler(1); p.empiler(2); p.empiler(3); return [p.depiler(), p.depiler(), p.depiler()]; },
      attendu: [3, 2, 1],
    },
    {
      nom: "Dépiler change le sommet",
      executer: (exo) => { const p = new exo.Pile(); p.empiler("a"); p.empiler("b"); return [p.depiler(), p.sommet(), p.taille()]; },
      attendu: ["b", "a", 1],
    },
    {
      nom: "Dépiler une pile vidée",
      executer: (exo) => { const p = new exo.Pile(); p.empiler(1); const x = p.depiler(); return [x, p.depiler(), p.estVide(), p.taille()]; },
      attendu: [1, null, true, 0],
    },
    {
      nom: "Empiler et dépiler en alternance",
      executer: (exo) => { const p = new exo.Pile(); p.empiler(1); p.empiler(2); const a = p.depiler(); p.empiler(3); return [a, p.depiler(), p.depiler(), p.depiler()]; },
      attendu: [2, 3, 1, null],
    },
    {
      nom: "Valeurs fausses (0 et chaîne vide)",
      executer: (exo) => { const p = new exo.Pile(); p.empiler(0); const a = [p.estVide(), p.sommet()]; p.empiler(""); return [...a, p.sommet(), p.taille()]; },
      attendu: [false, 0, "", 2],
    },
    {
      nom: "Deux piles indépendantes",
      executer: (exo) => { const a = new exo.Pile(); const b = new exo.Pile(); a.empiler(1); return [a.taille(), b.taille(), b.estVide()]; },
      attendu: [1, 0, true],
    },
  ],
};
