export default {
  fonction: "compterChiffres",
  exemple: [1234],
  tests: [
    { nom: "Quatre chiffres", entree: [1234], attendu: 4 },
    { nom: "Un chiffre", entree: [7], attendu: 1 },
    { nom: "Zéro", entree: [0], attendu: 1 },
    { nom: "Négatif", entree: [-56], attendu: 2 },
    { nom: "Puissance de 10", entree: [1000], attendu: 4 },
    { nom: "Juste avant une puissance de 10", entree: [99999], attendu: 5 },
    { nom: "Grand nombre", entree: [123456789012], attendu: 12 },
    { nom: "Sans conversion en chaîne", executer: (exo) => !/String\s*\(|\.toString\s*\(|\.length/.test(exo.compterChiffres.toString()), attendu: true },
  ],
};
