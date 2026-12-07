export default {
  fonction: "regrouperAnagrammes",
  exemple: [["eat", "tea", "tan", "ate", "nat", "bat"]],
  tests: [
    { nom: "Exemple de l'énoncé", entree: [["eat", "tea", "tan", "ate", "nat", "bat"]], attendu: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]] },
    { nom: "Tableau vide", entree: [[]], attendu: [] },
    { nom: "Un seul mot", entree: [["chat"]], attendu: [["chat"]] },
    { nom: "Aucun anagramme", entree: [["a", "b", "c"]], attendu: [["a"], ["b"], ["c"]] },
    { nom: "Tous anagrammes", entree: [["abc", "cab", "bca"]], attendu: [["abc", "cab", "bca"]] },
    { nom: "Ordre des groupes", entree: [["zz", "ab", "ba", "zz"]], attendu: [["zz", "zz"], ["ab", "ba"]] },
    { nom: "Longueurs différentes", entree: [["a", "aa", "a"]], attendu: [["a", "a"], ["aa"]] },
    { nom: "Mots vides", entree: [["", "a", ""]], attendu: [["", ""], ["a"]] },
  ],
};
