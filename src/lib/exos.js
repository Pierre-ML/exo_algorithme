// Lecture de niveaux/ (partagée entre le build Astro et serveur.js).
import fs from "node:fs";
import path from "node:path";

const aplatir = (p) => p.split(path.sep).join("/");

function lireJson(fichier) {
  try {
    return JSON.parse(fs.readFileSync(fichier, "utf8"));
  } catch {
    return null;
  }
}

export function listerExos(racine = process.cwd()) {
  const dossierNiveaux = path.join(racine, "niveaux");
  let entrees = [];
  try {
    entrees = fs.readdirSync(dossierNiveaux, { withFileTypes: true });
  } catch {
    return [];
  }
  const niveaux = [];
  for (const n of entrees) {
    if (!n.isDirectory()) continue;
    const meta = lireJson(path.join(dossierNiveaux, n.name, "niveau.json"));
    if (!meta) continue;
    const exos = [];
    let sous = [];
    try {
      sous = fs.readdirSync(path.join(dossierNiveaux, n.name), { withFileTypes: true });
    } catch {}
    sous.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const e of sous) {
      if (!e.isDirectory()) continue;
      const dossier = path.join(dossierNiveaux, n.name, e.name);
      const fichierExo = path.join(dossier, "exo.js");
      if (!fs.existsSync(fichierExo)) continue;
      let titre = e.name;
      try {
        const md = fs.readFileSync(path.join(dossier, "ressource.md"), "utf8");
        const m = /^# (.+)$/m.exec(md);
        if (m) titre = m[1].trim();
      } catch {}
      const test = `tests/${n.name}/${e.name}.test.js`;
      exos.push({
        id: e.name,
        titre,
        chemin: `niveaux/${n.name}/${e.name}/`,
        test: fs.existsSync(path.join(racine, test)) ? test : null,
        cheminAbsolu: aplatir(fichierExo),
      });
    }
    niveaux.push({
      id: n.name,
      numero: Number(meta.numero) || 0,
      titre: meta.titre ?? n.name,
      description: meta.description ?? "",
      exos,
    });
  }
  niveaux.sort((a, b) => a.numero - b.numero);
  return niveaux;
}
