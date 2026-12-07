// npm start : construit le site (Astro) si dist/ manque ou est plus ancien que les sources,
// puis lance serveur.js (les arguments, comme --no-open, lui sont transmis).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(RACINE, "dist");
const ASTRO = path.join(RACINE, "node_modules", "astro", "bin", "astro.mjs");

// Date de modification la plus récente d'un fichier ou d'un dossier (récursif si `profondeur` > 0).
function plusRecent(chemin, profondeur = 99) {
  let st;
  try {
    st = fs.statSync(chemin);
  } catch {
    return 0;
  }
  let max = st.mtimeMs;
  if (st.isDirectory() && profondeur > 0) {
    for (const nom of fs.readdirSync(chemin)) max = Math.max(max, plusRecent(path.join(chemin, nom), profondeur - 1));
  }
  return max;
}

// Sources du site : src/, configuration, dépendances, et la structure des niveaux
// (niveau.json, ressource.md et noms des dossiers : ils fabriquent les pages).
function dateSources() {
  let max = Math.max(
    plusRecent(path.join(RACINE, "src")),
    plusRecent(path.join(RACINE, "public")),
    plusRecent(path.join(RACINE, "astro.config.mjs"), 0),
    plusRecent(path.join(RACINE, "package.json"), 0),
    plusRecent(path.join(RACINE, "niveaux"), 0),
  );
  const dossierNiveaux = path.join(RACINE, "niveaux");
  let niveaux = [];
  try {
    niveaux = fs.readdirSync(dossierNiveaux, { withFileTypes: true }).filter((n) => n.isDirectory());
  } catch {}
  for (const n of niveaux) {
    const d = path.join(dossierNiveaux, n.name);
    max = Math.max(max, plusRecent(d, 0), plusRecent(path.join(d, "niveau.json"), 0));
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) max = Math.max(max, plusRecent(path.join(d, e.name, "ressource.md"), 0));
    }
  }
  return max;
}

const construit = fs.existsSync(path.join(DIST, "index.html"));
const aJour = construit && plusRecent(path.join(DIST, "index.html"), 0) >= dateSources();

if (!aJour) {
  if (!fs.existsSync(ASTRO)) {
    console.error("Les dépendances ne sont pas installées. Lance d'abord : npm install");
    process.exit(1);
  }
  console.log(construit ? "Les sources ont changé : construction du site…" : "Première construction du site…");
  const r = spawnSync(process.execPath, [ASTRO, "build"], { cwd: RACINE, stdio: "inherit" });
  if (r.status !== 0) {
    if (!construit) {
      console.error("La construction a échoué. Voir les messages ci-dessus.");
      process.exit(r.status || 1);
    }
    console.warn("La construction a échoué : démarrage avec l'ancienne version du site.");
  }
}

const s = spawnSync(process.execPath, [path.join(RACINE, "serveur.js"), ...process.argv.slice(2)], {
  cwd: RACINE,
  stdio: "inherit",
});
process.exit(s.status ?? 0);
