export default {
  fonction: "frequenceMots",
  exemple: ["le chat et le chien"],
  tests: [
    { nom: "Mots répétés", entree: ["a b a"], attendu: new Map([["a", 2], ["b", 1]]) },
    { nom: "Texte vide", entree: [""], attendu: new Map() },
    { nom: "Un seul mot", entree: ["bonjour"], attendu: new Map([["bonjour", 1]]) },
    { nom: "Casse ignorée", entree: ["Le le LE"], attendu: new Map([["le", 3]]) },
    { nom: "Espaces multiples", entree: ["  un   deux  un "], attendu: new Map([["un", 2], ["deux", 1]]) },
    { nom: "Phrase", entree: ["le chat et le chien"], attendu: new Map([["le", 2], ["chat", 1], ["et", 1], ["chien", 1]]) },
    { nom: "Le résultat est une Map", executer: (exo) => exo.frequenceMots("a") instanceof Map, attendu: true },
  ],
};
