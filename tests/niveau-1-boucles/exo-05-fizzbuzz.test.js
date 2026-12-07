export default {
  fonction: "fizzBuzz",
  exemple: [15],
  tests: [
    { nom: "Jusqu'à 5", entree: [5], attendu: [1, 2, "Fizz", 4, "Buzz"] },
    { nom: "Jusqu'à 15", entree: [15], attendu: [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"] },
    { nom: "Jusqu'à 1", entree: [1], attendu: [1] },
    { nom: "Zéro", entree: [0], attendu: [] },
    { nom: "Négatif", entree: [-4], attendu: [] },
    { nom: "Les nombres sont de type number", executer: (exo) => typeof exo.fizzBuzz(2)[0], attendu: "number" },
    { nom: "30 est FizzBuzz", executer: (exo) => exo.fizzBuzz(30)[29], attendu: "FizzBuzz" },
    { nom: "Longueur 100", executer: (exo) => exo.fizzBuzz(100).length, attendu: 100 },
  ],
};
