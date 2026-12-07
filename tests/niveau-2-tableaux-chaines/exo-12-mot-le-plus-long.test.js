// tests/niveau-2-tableaux-chaines/exo-12-mot-le-plus-long.test.js
export default {
  fonction: "motLePlusLong",
  exemple: ["le chat dort"],
  tests: [
    { nom: "Phrase simple", entree: ["le chat dort"], attendu: "chat" },
    { nom: "Phrase vide", entree: [""], attendu: "" },
    { nom: "Un seul mot", entree: ["bonjour"], attendu: "bonjour" },
    { nom: "Le dernier est le plus long", entree: ["un deux trois"], attendu: "trois" },
    { nom: "Égalité : le premier gagne", entree: ["abc def"], attendu: "abc" },
    { nom: "Égalité au milieu", entree: ["a bb cc d"], attendu: "bb" },
    { nom: "Mot long à la fin", entree: ["chat chien"], attendu: "chien" },
    { nom: "Quatre mots", entree: ["je suis grand ici"], attendu: "grand" },
  ],
};
