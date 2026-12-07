export default {
  fonction: "inverserNombre",
  exemple: [1234],
  tests: [
    { nom: "1234", entree: [1234], attendu: 4321 },
    { nom: "Zéros finaux", entree: [1200], attendu: 21 },
    { nom: "Négatif", entree: [-56], attendu: -65 },
    { nom: "Zéro", entree: [0], attendu: 0 },
    { nom: "Un chiffre", entree: [8], attendu: 8 },
    { nom: "Palindrome", entree: [12321], attendu: 12321 },
    { nom: "Grand nombre", entree: [1234567890], attendu: 987654321 },
    { nom: "Sans conversion en chaîne", executer: (exo) => !/String\s*\(|\.toString\s*\(|\.length/.test(exo.inverserNombre.toString()), attendu: true },
  ],
};
