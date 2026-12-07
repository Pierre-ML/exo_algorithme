// tests/niveau-6-structures-donnees/exo-03-file.test.js
export default {
  fonction: "File",
  exemple: [],
  tests: [
    {
      nom: "File neuve",
      executer: (exo) => { const f = new exo.File(); return [f.estVide(), f.taille(), f.premier(), f.defiler()]; },
      attendu: [true, 0, null, null],
    },
    {
      nom: "Enfiler puis premier",
      executer: (exo) => { const f = new exo.File(); f.enfiler(1); f.enfiler(2); f.enfiler(3); return [f.premier(), f.taille(), f.estVide()]; },
      attendu: [1, 3, false],
    },
    {
      nom: "Ordre FIFO",
      executer: (exo) => { const f = new exo.File(); f.enfiler(1); f.enfiler(2); f.enfiler(3); return [f.defiler(), f.defiler(), f.defiler()]; },
      attendu: [1, 2, 3],
    },
    {
      nom: "Défiler change le premier",
      executer: (exo) => { const f = new exo.File(); f.enfiler("a"); f.enfiler("b"); return [f.defiler(), f.premier(), f.taille()]; },
      attendu: ["a", "b", 1],
    },
    {
      nom: "Défiler une file vidée",
      executer: (exo) => { const f = new exo.File(); f.enfiler(7); const x = f.defiler(); return [x, f.defiler(), f.estVide(), f.taille()]; },
      attendu: [7, null, true, 0],
    },
    {
      nom: "Alternance enfiler / défiler",
      executer: (exo) => { const f = new exo.File(); f.enfiler(1); f.enfiler(2); const a = f.defiler(); f.enfiler(3); return [a, f.defiler(), f.defiler(), f.defiler()]; },
      attendu: [1, 2, 3, null],
    },
    {
      nom: "Valeurs fausses (0 et chaîne vide)",
      executer: (exo) => { const f = new exo.File(); f.enfiler(0); f.enfiler(""); return [f.estVide(), f.premier(), f.defiler(), f.premier()]; },
      attendu: [false, 0, 0, ""],
    },
    {
      nom: "Réutiliser la file après l'avoir vidée",
      executer: (exo) => { const f = new exo.File(); f.enfiler(1); f.defiler(); f.enfiler(2); return [f.taille(), f.premier(), f.defiler(), f.estVide()]; },
      attendu: [1, 2, 2, true],
    },
  ],
};
