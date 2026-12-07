export default {
  fonction: "inverserObjet",
  exemple: [{ a: "x", b: "y" }],
  tests: [
    { nom: "Deux paires", entree: [{ a: "x", b: "y" }], attendu: { x: "a", y: "b" } },
    { nom: "Objet vide", entree: [{}], attendu: {} },
    { nom: "Une seule paire", entree: [{ fr: "France" }], attendu: { France: "fr" } },
    { nom: "Codes pays", entree: [{ fr: "France", es: "Espagne", it: "Italie" }], attendu: { France: "fr", Espagne: "es", Italie: "it" } },
    { nom: "Valeurs qui ressemblent à des nombres", entree: [{ un: "1", deux: "2" }], attendu: { 1: "un", 2: "deux" } },
    { nom: "Valeur vide", entree: [{ k: "" }], attendu: { "": "k" } },
    {
      nom: "L'original n'est pas modifié",
      executer: (exo) => { const o = { a: "x" }; exo.inverserObjet(o); return JSON.stringify(o); },
      attendu: '{"a":"x"}',
    },
  ],
};
