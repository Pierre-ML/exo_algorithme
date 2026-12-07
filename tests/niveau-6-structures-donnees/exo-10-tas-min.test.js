// tests/niveau-6-structures-donnees/exo-10-tas-min.test.js
export default {
  fonction: "TasMin",
  exemple: [],
  tests: [
    {
      nom: "Tas neuf",
      executer: (exo) => { const t = new exo.TasMin(); return [t.taille(), t.voirMin(), t.extraireMin()]; },
      attendu: [0, null, null],
    },
    {
      nom: "voirMin suit le plus petit",
      executer: (exo) => { const t = new exo.TasMin(); const r = []; for (const v of [5, 3, 8, 1, 9]) { t.inserer(v); r.push(t.voirMin()); } return [r, t.taille()]; },
      attendu: [[5, 3, 3, 1, 1], 5],
    },
    {
      nom: "extraireMin donne l'ordre croissant",
      executer: (exo) => { const t = new exo.TasMin(); for (const v of [5, 3, 8, 1, 9, 2]) t.inserer(v); return [1, 2, 3, 4, 5, 6].map(() => t.extraireMin()); },
      attendu: [1, 2, 3, 5, 8, 9],
    },
    {
      nom: "extraireMin réduit la taille",
      executer: (exo) => { const t = new exo.TasMin(); t.inserer(4); t.inserer(2); const a = t.extraireMin(); return [a, t.taille(), t.voirMin(), t.extraireMin(), t.extraireMin()]; },
      attendu: [2, 1, 4, 4, null],
    },
    {
      nom: "Doublons et négatifs",
      executer: (exo) => { const t = new exo.TasMin(); for (const v of [2, -1, 2, 0, -1]) t.inserer(v); return [0, 1, 2, 3, 4].map(() => t.extraireMin()); },
      attendu: [-1, -1, 0, 2, 2],
    },
    {
      nom: "Stockage dans un tableau donnees dont la case 0 est le minimum",
      executer: (exo) => { const t = new exo.TasMin(); for (const v of [7, 3, 9, 1]) t.inserer(v); return [Array.isArray(t.donnees), t.donnees[0], t.donnees.length]; },
      attendu: [true, 1, 4],
    },
    {
      nom: "Propriété de tas : chaque parent ≤ ses enfants",
      executer: (exo) => {
        const t = new exo.TasMin();
        for (let i = 0; i < 40; i++) t.inserer((i * 17) % 40);
        const d = t.donnees;
        if (!Array.isArray(d) || d.length !== 40) return false;
        for (let i = 1; i < d.length; i++) if (d[Math.floor((i - 1) / 2)] > d[i]) return false;
        return true;
      },
      attendu: true,
    },
    {
      nom: "50 valeurs mélangées, tout extraire : trié",
      executer: (exo) => {
        const t = new exo.TasMin();
        for (let i = 0; i < 50; i++) t.inserer((i * 37) % 50);
        const r = [];
        while (t.taille() > 0) r.push(t.extraireMin());
        return r;
      },
      attendu: Array.from({ length: 50 }, (_, i) => i),
    },
  ],
};
