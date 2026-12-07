export default {
  fonction: "sommeDesChiffres",
  exemple: [1234],
  tests: [
    { nom: "1234", entree: [1234], attendu: 10 },
    { nom: "Un chiffre", entree: [7], attendu: 7 },
    { nom: "Zéro", entree: [0], attendu: 0 },
    { nom: "Négatif", entree: [-905], attendu: 14 },
    { nom: "Avec des zéros", entree: [1000], attendu: 1 },
    { nom: "Que des neuf", entree: [99999], attendu: 45 },
    { nom: "Grand nombre", entree: [123456789], attendu: 45 },
    { nom: "Sans conversion en chaîne", executer: (exo) => !/String\s*\(|\.toString\s*\(|\.length/.test(exo.sommeDesChiffres.toString()), attendu: true },
  ],
};
