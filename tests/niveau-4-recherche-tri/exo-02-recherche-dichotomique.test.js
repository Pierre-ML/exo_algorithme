// tests/niveau-4-recherche-tri/exo-02-recherche-dichotomique.test.js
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
const grand = Array.from({ length: 1024 }, (_, i) => i * 2);

export default {
  fonction: "rechercheDichotomique",
  exemple: [[1, 3, 5, 8, 12], 8],
  tests: [
    { nom: "Valeur présente", entree: [[1, 3, 5, 8, 12], 8], attendu: 3 },
    { nom: "Valeur absente", entree: [[1, 3, 5, 8, 12], 4], attendu: -1 },
    { nom: "Tableau vide", entree: [[], 4], attendu: -1 },
    { nom: "Un seul élément trouvé", entree: [[7], 7], attendu: 0 },
    { nom: "Un seul élément absent", entree: [[7], 8], attendu: -1 },
    { nom: "Premier et dernier", executer: (exo) => [exo.rechercheDichotomique([2, 4, 6, 8], 2), exo.rechercheDichotomique([2, 4, 6, 8], 8)], attendu: [0, 3] },
    { nom: "Plus petit / plus grand que tout", executer: (exo) => [exo.rechercheDichotomique([2, 4, 6], -5), exo.rechercheDichotomique([2, 4, 6], 99)], attendu: [-1, -1] },
    { nom: "Grand tableau (1024)", executer: (exo) => [exo.rechercheDichotomique([...grand], 1000), exo.rechercheDichotomique([...grand], 1001)], attendu: [500, -1] },
    {
      nom: "Au plus 25 accès sur 1024 éléments",
      executer: (exo) => {
        let max = 0;
        for (const x of [0, 2046, 1000, 1001, -1, 5000]) {
          const { proxy, compteur } = tableauCompte([...grand]);
          exo.rechercheDichotomique(proxy, x);
          max = Math.max(max, compteur.acces);
        }
        return max <= 25;
      },
      attendu: true,
    },
  ],
};
