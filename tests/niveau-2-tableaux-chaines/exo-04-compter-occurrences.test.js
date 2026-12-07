// tests/niveau-2-tableaux-chaines/exo-04-compter-occurrences.test.js
export default {
  fonction: "compterOccurrences",
  exemple: [[1,2,1,3,1],1],
  tests: [
    { nom: "Trois fois", entree: [[1,2,1,3,1],1], attendu: 3 },
    { nom: "Tableau vide", entree: [[],5], attendu: 0 },
    { nom: "Chaînes", entree: [["a","b","a"],"a"], attendu: 2 },
    { nom: "Absent", entree: [[1,2,3],4], attendu: 0 },
    { nom: "Comparaison stricte", entree: [[1,"1",1],1], attendu: 2 },
    { nom: "Booléens", entree: [[true,false,true],true], attendu: 2 },
    { nom: "Que des zéros", entree: [[0,0,0],0], attendu: 3 },
    { nom: "Un seul élément égal", entree: [[9],9], attendu: 1 },
  ],
};
