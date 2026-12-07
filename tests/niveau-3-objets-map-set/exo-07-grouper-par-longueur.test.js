export default {
  fonction: "grouperParLongueur",
  exemple: [["a", "bb", "c", "dd", "eee"]],
  tests: [
    { nom: "Exemple de l'énoncé", entree: [["a", "bb", "c", "dd", "eee"]], attendu: { 1: ["a", "c"], 2: ["bb", "dd"], 3: ["eee"] } },
    { nom: "Tableau vide", entree: [[]], attendu: {} },
    { nom: "Un seul mot", entree: [["chat"]], attendu: { 4: ["chat"] } },
    { nom: "Même longueur partout", entree: [["un", "de", "tr"]], attendu: { 2: ["un", "de", "tr"] } },
    { nom: "Ordre d'apparition conservé", entree: [["bbb", "a", "ccc", "aaa"]], attendu: { 3: ["bbb", "ccc", "aaa"], 1: ["a"] } },
    { nom: "Doublons conservés", entree: [["ab", "ab", "c"]], attendu: { 2: ["ab", "ab"], 1: ["c"] } },
    { nom: "Mot vide", entree: [["", "a", ""]], attendu: { 0: ["", ""], 1: ["a"] } },
  ],
};
