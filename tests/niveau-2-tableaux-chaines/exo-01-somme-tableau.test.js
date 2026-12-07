// tests/niveau-2-tableaux-chaines/exo-01-somme-tableau.test.js
export default {
  fonction: "sommeTableau",
  exemple: [[1,2,3]],
  tests: [
    { nom: "Trois nombres", entree: [[1,2,3]], attendu: 6 },
    { nom: "Tableau vide", entree: [[]], attendu: 0 },
    { nom: "Un seul élément", entree: [[5]], attendu: 5 },
    { nom: "Avec des négatifs", entree: [[-1,-2,3]], attendu: 0 },
    { nom: "Tout négatif", entree: [[-4,-6]], attendu: -10 },
    { nom: "Quatre nombres", entree: [[10,20,30,40]], attendu: 100 },
    { nom: "Grands nombres", entree: [[1000000,2000000]], attendu: 3000000 },
    { nom: "Décimaux", entree: [[0.5,0.25]], attendu: 0.75 },
  ],
};
