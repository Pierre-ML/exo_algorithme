// Exécution des tests dans un Web Worker (/site/executeur.js), lecture du cours et des fichiers.
// Tout est lu à l'exécution dans le navigateur : pas de rebuild quand tu sauvegardes exo.js.
import { ecrireProg } from "./progression.js";

export const abs = (p) => new URL("/" + p, location.origin).href;

export async function texte(url) {
  const r = await fetch(url + "?t=" + Date.now(), { cache: "no-store" });
  if (!r.ok) throw new Error(`${url} : ${r.status}`);
  return r.text();
}

// Lit le fichier de test de l'exo : fonction, exemple, délai, noms des tests.
export async function meta(exo) {
  if (!exo.test) return null;
  const m = await import(/* @vite-ignore */ abs(exo.test) + "?t=" + Date.now());
  const s = m.default;
  return {
    fonction: s.fonction,
    exemple: s.exemple,
    delaiMs: s.delaiMs ?? 2000,
    noms: s.tests.map((t) => t.nom),
  };
}

// Lance un worker ; le tue (et il sera recréé au prochain appel) en cas de délai ou d'annulation.
export function executerWorker(demande, delaiMs, surMessage) {
  let worker;
  let termine = false;
  let fin;
  const promesse = new Promise((resolve) => {
    let minuteur = null;
    fin = (msg) => {
      if (termine) return;
      termine = true;
      clearTimeout(minuteur);
      clearTimeout(securite);
      worker.terminate();
      resolve(msg);
    };
    worker = new Worker("/site/executeur.js", { type: "module" });
    const securite = setTimeout(() => fin({ type: "delai" }), delaiMs + 5000);
    worker.onmessage = (e) => {
      const m = e.data;
      if (m.type === "debut") minuteur = setTimeout(() => fin({ type: "delai" }), delaiMs);
      surMessage?.(m);
      if (m.type === "fin" || m.type === "erreur" || m.type === "essai") fin(m);
    };
    worker.onerror = (e) => fin({ type: "erreur", message: e.message || "Erreur dans le worker" });
    worker.postMessage(demande);
  });
  return { promesse, annuler: () => fin({ type: "annule" }) };
}

// Exécute la suite d'un exo. Résout { statut, resultats, message, total }.
export function verifier(exo, surProgres) {
  let annuleur = null;
  let annule = false;
  const promesse = (async () => {
    let m;
    try {
      m = await meta(exo);
    } catch (e) {
      return { statut: "erreur", message: `Fichier de test illisible : ${e.message}`, resultats: [], total: 0 };
    }
    const partiels = [];
    const run = executerWorker(
      { mode: "tests", exoUrl: abs(exo.chemin + "exo.js"), testUrl: abs(exo.test) },
      m.delaiMs,
      (msg) => {
        if (msg.type === "resultat") {
          partiels.push(msg.resultat);
          surProgres?.(partiels, m.noms.length);
        }
      },
    );
    annuleur = run.annuler;
    if (annule) run.annuler();
    const rep = await run.promesse;
    const total = m.noms.length;
    if (rep.type === "fin") return { statut: "fini", resultats: rep.resultats, total };
    if (rep.type === "annule") return { statut: "annule", resultats: partiels, total };
    if (rep.type === "delai") {
      const res = [...partiels];
      m.noms.slice(res.length).forEach((nom, k) =>
        res.push({
          nom,
          ok: false,
          entree: null,
          attendu: null,
          obtenu: null,
          dureeMs: 0,
          logs: [],
          erreur: k === 0 ? "Temps dépassé : boucle infinie ?" : "Non exécuté (temps dépassé)",
        }),
      );
      return { statut: "fini", resultats: res, total, delai: true };
    }
    return { statut: "erreur", message: rep.message, resultats: [], total };
  })();
  return {
    promesse,
    annuler: () => {
      annule = true;
      annuleur?.();
    },
  };
}

// Enregistre le résultat dans la progression (format conservé : { reussi, passes, total, date }).
export function enregistrer(niveauId, exoId, rep) {
  if (rep.statut === "annule") return;
  const passes = rep.resultats.filter((r) => r.ok).length;
  ecrireProg(niveauId, exoId, {
    reussi: rep.statut === "fini" && rep.total > 0 && passes === rep.total,
    passes,
    total: rep.total,
  });
}
