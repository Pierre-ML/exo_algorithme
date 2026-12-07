// tests/niveau-5-recursivite/exo-03-fibonacci.test.js
const appelsRecursifs = (f, nom) => (f.toString().match(new RegExp(nom + "[(]", "g")) || []).length;

export default {
  fonction: "fibonacci",
  exemple: [10],
  delaiMs: 2000,
  tests: [
    { nom: "fib(0)", entree: [0], attendu: 0 },
    { nom: "fib(1)", entree: [1], attendu: 1 },
    { nom: "fib(2)", entree: [2], attendu: 1 },
    { nom: "fib(10)", entree: [10], attendu: 55 },
    { nom: "fib(30)", entree: [30], attendu: 832040 },
    { nom: "fib(50) : trop lent en version naïve", entree: [50], attendu: 12586269025 },
    { nom: "fib(70) : trop lent en version naïve", entree: [70], attendu: 190392490709135 },
    { nom: "Fonction récursive", executer: (exo) => appelsRecursifs(exo.fibonacci, "fibonacci") >= 2, attendu: true },
    { nom: "Sans boucle for/while", executer: (exo) => !/\bfor\b|\bwhile\b/.test(exo.fibonacci.toString()), attendu: true },
  ],
};
