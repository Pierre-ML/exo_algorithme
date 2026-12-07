// tests/niveau-4-recherche-tri/exo-09-premiere-occurrence.test.js
function tableauCompte(tab) {
  const compteur = { acces: 0 };
  const proxy = new Proxy(tab, {
    get(cible, cle, recepteur) {
      if (typeof cle === "string" && /^\d+$/.test(cle)) compteur.acces++;
      return Reflect.get(cible, cle, recepteur);
    },
  });
  return { proxy, compteur };
}

const memes = new Array(1024).fill(7);
const paires = Array.from({ length: 1024 }, (_, i) => Math.floor(i / 2)); // 0,0,1,1,2,2...

export default {
  fonction: "premiereOccurrence",
  exemple: [[1, 2, 2, 2, 5], 2],
  tests: [
    { nom: "Plusieurs occurrences", entree: [[1, 2, 2, 2, 5], 2], attendu: 1 },
    { nom: "Une seule occurrence", entree: [[1, 3, 5, 8], 5], attendu: 2 },
    { nom: "Valeur absente", entree: [[1, 2, 2, 2, 5], 3], attendu: -1 },
    { nom: "Tableau vide", entree: [[], 3], attendu: -1 },
    { nom: "Tout identique", entree: [[7, 7, 7, 7], 7], attendu: 0 },
    { nom: "Doublons en fin de tableau", entree: [[1, 4, 9, 9, 9], 9], attendu: 2 },
    { nom: "Valeur hors bornes", executer: (exo) => [exo.premiereOccurrence([2, 2, 3], 1), exo.premiereOccurrence([2, 2, 3], 9)], attendu: [-1, -1] },
    { nom: "Doublons par paires (1024)", executer: (exo) => [exo.premiereOccurrence([...paires], 300), exo.premiereOccurrence([...paires], 511)], attendu: [600, 1022] },
    {
      nom: "Au plus 25 accès (1024 valeurs identiques)",
      executer: (exo) => {
        const { proxy, compteur } = tableauCompte([...memes]);
        const r = exo.premiereOccurrence(proxy, 7);
        return r === 0 && compteur.acces <= 25;
      },
      attendu: true,
    },
  ],
};
