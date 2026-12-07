// Moteur pur partagé entre le navigateur (Web Worker) et Node (outils/verifier.js).
// Aucune dépendance, aucun accès au DOM.

const MAX_LOGS = 200;

// ───────────────────────── Formatage ─────────────────────────

const RE_IDENT = /^[A-Za-z_$][\w$]*$/;

function nomClasse(valeur) {
  const proto = Object.getPrototypeOf(valeur);
  if (proto === null) return "Object";
  const nom = proto.constructor && proto.constructor.name;
  return nom || "Object";
}

export function formater(valeur, profondeur = 0, vus = new Set()) {
  switch (typeof valeur) {
    case "undefined":
      return "undefined";
    case "string":
      return JSON.stringify(valeur);
    case "number":
      return Object.is(valeur, -0) ? "-0" : String(valeur);
    case "bigint":
      return `${valeur}n`;
    case "boolean":
      return String(valeur);
    case "symbol":
      return valeur.toString();
    case "function": {
      const src = Function.prototype.toString.call(valeur);
      const nom = valeur.name || "anonyme";
      return /^class\b/.test(src) ? `[classe ${nom}]` : `[fonction ${nom}]`;
    }
  }
  if (valeur === null) return "null";
  if (vus.has(valeur)) return "[circulaire]";
  if (profondeur > 6) return "…";
  vus.add(valeur);
  try {
    const f = (v) => formater(v, profondeur + 1, vus);
    if (Array.isArray(valeur)) {
      const max = 200;
      const items = valeur.slice(0, max).map(f);
      if (valeur.length > max) items.push(`… (+${valeur.length - max})`);
      return `[${items.join(", ")}]`;
    }
    if (valeur instanceof Map) {
      const items = [...valeur].slice(0, 200).map(([k, v]) => `${f(k)} => ${f(v)}`);
      return `Map(${valeur.size}) {${items.length ? " " + items.join(", ") + " " : ""}}`;
    }
    if (valeur instanceof Set) {
      const items = [...valeur].slice(0, 200).map(f);
      return `Set(${valeur.size}) {${items.length ? " " + items.join(", ") + " " : ""}}`;
    }
    if (valeur instanceof Date) return `Date(${valeur.toISOString?.() ?? "invalide"})`;
    if (valeur instanceof Error) return `${valeur.name}: ${valeur.message}`;
    const nom = nomClasse(valeur);
    const cles = Object.keys(valeur);
    const corps = cles
      .slice(0, 100)
      .map((k) => `${RE_IDENT.test(k) ? k : JSON.stringify(k)}: ${f(valeur[k])}`)
      .join(", ");
    const prefixe = nom === "Object" ? "" : nom + " ";
    return cles.length ? `${prefixe}{ ${corps} }` : `${prefixe}{}`;
  } finally {
    vus.delete(valeur);
  }
}

// Texte JS qui recrée la valeur (pour pré-remplir le terrain de jeu).
export function enLitteral(valeur) {
  if (Array.isArray(valeur)) return `[${valeur.map(enLitteral).join(", ")}]`;
  if (valeur instanceof Map) {
    return `new Map([${[...valeur].map(([k, v]) => `[${enLitteral(k)}, ${enLitteral(v)}]`).join(", ")}])`;
  }
  if (valeur instanceof Set) return `new Set([${[...valeur].map(enLitteral).join(", ")}])`;
  if (valeur && typeof valeur === "object") {
    const parts = Object.keys(valeur).map(
      (k) => `${RE_IDENT.test(k) ? k : JSON.stringify(k)}: ${enLitteral(valeur[k])}`,
    );
    return parts.length ? `{ ${parts.join(", ")} }` : "{}";
  }
  if (typeof valeur === "string") return JSON.stringify(valeur);
  return formater(valeur);
}

// ───────────────────────── Comparaison ─────────────────────────

function egal(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return a === b || (a !== a && b !== b);
  }
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a === null || b === null || typeof a !== "object") return false;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!egal(a[i], b[i])) return false;
    return true;
  }
  if (a instanceof Map || b instanceof Map) {
    if (!(a instanceof Map) || !(b instanceof Map) || a.size !== b.size) return false;
    for (const [k, v] of a) {
      if (b.has(k)) {
        if (!egal(v, b.get(k))) return false;
      } else {
        let trouve = false;
        for (const [k2, v2] of b) {
          if (egal(k, k2) && egal(v, v2)) { trouve = true; break; }
        }
        if (!trouve) return false;
      }
    }
    return true;
  }
  if (a instanceof Set || b instanceof Set) {
    if (!(a instanceof Set) || !(b instanceof Set) || a.size !== b.size) return false;
    for (const x of a) {
      if (b.has(x)) continue;
      let trouve = false;
      for (const y of b) if (egal(x, y)) { trouve = true; break; }
      if (!trouve) return false;
    }
    return true;
  }
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (const k of ka) {
    if (!Object.prototype.hasOwnProperty.call(b, k) || !egal(a[k], b[k])) return false;
  }
  return true;
}

function approx(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return egal(a, b) || Math.abs(a - b) <= 1e-9;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((x, i) => approx(x, b[i]));
  }
  return egal(a, b);
}

function cleTri(x) {
  try {
    const s = JSON.stringify(x);
    return s === undefined ? String(x) : s;
  } catch {
    return formater(x);
  }
}

function ordreLibre(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  const trier = (t) =>
    t
      .map((x) => [cleTri(x), x])
      .sort((p, q) => (p[0] < q[0] ? -1 : p[0] > q[0] ? 1 : 0))
      .map((p) => p[1]);
  return egal(trier(a), trier(b));
}

export function comparer(obtenu, attendu, mode = "egal") {
  if (mode === "approx") return approx(obtenu, attendu);
  if (mode === "ordre-libre") return ordreLibre(obtenu, attendu);
  return egal(obtenu, attendu);
}

// ───────────────────────── Console ─────────────────────────

export function capturerConsole(surLog) {
  const niveaux = ["log", "info", "warn", "error", "debug"];
  const origine = {};
  for (const n of niveaux) {
    origine[n] = console[n];
    console[n] = (...args) => {
      const texte = args.map((a) => (typeof a === "string" ? a : formater(a))).join(" ");
      surLog(texte, n);
    };
  }
  return () => {
    for (const n of niveaux) console[n] = origine[n];
  };
}

function prefixeLog(niveau) {
  return niveau === "warn" ? "[warn] " : niveau === "error" ? "[error] " : "";
}

// ───────────────────────── Exécution ─────────────────────────

function messageErreur(e, exo) {
  const nom = e && e.name ? e.name : "Erreur";
  const msg = e && e.message !== undefined ? e.message : String(e);
  const m = /exo\.(\w+) is not a (?:constructor|function)/.exec(msg) || /^(\w+) is not a constructor$/.exec(msg);
  if (m && exo) {
    if (!(m[1] in exo)) return `« ${m[1]} » n'est pas exporté par exo.js`;
    return `« ${m[1]} » est exporté par exo.js mais n'est pas du bon type (${nom} : ${msg})`;
  }
  return `${nom} : ${msg}`;
}

export async function executerSuite(exo, suite, { surLog, surResultat } = {}) {
  const resultats = [];
  for (const test of suite.tests) {
    const logs = [];
    const restaurer = capturerConsole((texte, niveau) => {
      if (logs.length < MAX_LOGS) logs.push(prefixeLog(niveau) + texte);
      else if (logs.length === MAX_LOGS) logs.push("… (trop de lignes, la suite est ignorée)");
      surLog?.(texte, niveau, test.nom);
    });
    const debut = performance.now();
    let ok = false;
    let erreur = null;
    let obtenu;
    let entreeTxt = null;
    try {
      if (typeof test.executer === "function") {
        obtenu = await test.executer(exo);
      } else {
        const fn = exo[suite.fonction];
        if (!(suite.fonction in exo)) {
          throw new ErreurClaire(`La fonction ${suite.fonction} n'est pas exportée par exo.js`);
        }
        if (typeof fn !== "function") {
          throw new ErreurClaire(`${suite.fonction} est exporté par exo.js mais ce n'est pas une fonction`);
        }
        const args = structuredClone(test.entree ?? []);
        entreeTxt = args.map((a) => formater(a)).join(", ");
        obtenu = await fn(...args);
      }
      ok = comparer(obtenu, test.attendu, test.comparer);
      if (!ok && obtenu === undefined) {
        erreur = "Rien n'est renvoyé (undefined) : as-tu écrit return ?";
      }
    } catch (e) {
      ok = false;
      erreur = e instanceof ErreurClaire ? e.message : messageErreur(e, exo);
    } finally {
      restaurer();
    }
    const resultat = {
      nom: test.nom,
      ok,
      entree: entreeTxt,
      attendu: formater(test.attendu),
      obtenu: erreur && obtenu === undefined && !ok && !/^Rien/.test(erreur) ? null : formater(obtenu),
      erreur,
      dureeMs: Math.round((performance.now() - debut) * 100) / 100,
      logs,
    };
    resultats.push(resultat);
    surResultat?.(resultat, resultats.length - 1);
  }
  return resultats;
}

class ErreurClaire extends Error {}

function messageImport(e, fichier) {
  if (e instanceof SyntaxError) return `Erreur de syntaxe dans ${fichier} : ${e.message}`;
  const msg = e && e.message ? e.message : String(e);
  return `Impossible de charger ${fichier} (${e && e.name ? e.name : "Erreur"} : ${msg})`;
}

function avecHorodatage(url, t) {
  return url + (url.includes("?") ? "&" : "?") + "t=" + t;
}

// Point d'entrée commun aux deux travailleurs (navigateur et Node).
// `envoyer` reçoit des messages { type: "debut" | "resultat" | "fin" | "essai" | "erreur", ... }.
export async function traiterDemande(demande, envoyer) {
  const { exoUrl, testUrl, mode = "tests", code } = demande;
  const t = Date.now();
  let exo;
  let suite = null;
  try {
    exo = await import(avecHorodatage(exoUrl, t));
  } catch (e) {
    envoyer({ type: "erreur", message: messageImport(e, "exo.js") });
    return;
  }
  if (testUrl) {
    try {
      suite = (await import(avecHorodatage(testUrl, t))).default;
    } catch (e) {
      envoyer({ type: "erreur", message: messageImport(e, "le fichier de test") });
      return;
    }
  }

  if (mode === "essai") {
    const fonction = demande.fonction ?? suite?.fonction;
    const logs = [];
    const reponse = { type: "essai", ok: false, valeur: null, erreur: null, logs, dureeMs: 0 };
    if (!fonction || !(fonction in exo)) {
      reponse.erreur = `La fonction ${fonction ?? "?"} n'est pas exportée par exo.js`;
      envoyer(reponse);
      return;
    }
    let args;
    try {
      args = new Function(`"use strict"; return (${code}\n);`)();
    } catch (e) {
      reponse.erreur = `Arguments invalides : ${e.message}`;
      envoyer(reponse);
      return;
    }
    if (!Array.isArray(args)) {
      reponse.erreur = "Les arguments doivent former un tableau, par exemple [2, 3]";
      envoyer(reponse);
      return;
    }
    envoyer({ type: "debut" });
    const restaurer = capturerConsole((texte, niveau) => {
      if (logs.length < MAX_LOGS) logs.push(prefixeLog(niveau) + texte);
    });
    const debut = performance.now();
    try {
      if (typeof exo[fonction] !== "function") {
        throw new ErreurClaire(`${fonction} est exporté par exo.js mais ce n'est pas une fonction`);
      }
      const valeur = await exo[fonction](...args);
      reponse.ok = true;
      reponse.valeur = formater(valeur);
    } catch (e) {
      reponse.erreur = e instanceof ErreurClaire ? e.message : messageErreur(e, exo);
    } finally {
      restaurer();
    }
    reponse.dureeMs = Math.round((performance.now() - debut) * 100) / 100;
    envoyer(reponse);
    return;
  }

  if (!suite || !Array.isArray(suite.tests)) {
    envoyer({ type: "erreur", message: "Le fichier de test n'exporte pas de suite valide (export default { tests: [...] })" });
    return;
  }
  envoyer({ type: "debut" });
  const resultats = await executerSuite(exo, suite, {
    surResultat: (resultat, index) => envoyer({ type: "resultat", resultat, index }),
  });
  envoyer({ type: "fin", resultats });
}
