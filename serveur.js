import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const RACINE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 5050;
const SANS_OUVERTURE = process.argv.includes("--no-open");
const PREFIXES = ["/site/", "/niveaux/", "/tests/"];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const aplatir = (p) => p.split(path.sep).join("/");

function lireJson(fichier) {
  try {
    return JSON.parse(fs.readFileSync(fichier, "utf8"));
  } catch {
    return null;
  }
}

function listerExos() {
  const dossierNiveaux = path.join(RACINE, "niveaux");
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
        test: fs.existsSync(path.join(RACINE, test)) ? test : null,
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

// ───── Évènements (SSE) ─────
const clients = new Set();

function diffuser(chemin) {
  const ligne = `data: ${JSON.stringify({ chemin })}\n\n`;
  for (const res of clients) res.write(ligne);
}

function surveiller(dossier) {
  const abs = path.join(RACINE, dossier);
  const minuteurs = new Map();
  try {
    const w = fs.watch(abs, { recursive: true }, (_type, nom) => {
      if (!nom) return;
      const chemin = `${dossier}/${aplatir(String(nom))}`;
      clearTimeout(minuteurs.get(chemin));
      minuteurs.set(
        chemin,
        setTimeout(() => {
          minuteurs.delete(chemin);
          diffuser(chemin);
        }, 150),
      );
    });
    w.on("error", () => {});
  } catch {
    setTimeout(() => surveiller(dossier), 2000).unref();
  }
}

function servirFichier(req, res, fichier) {
  fs.stat(fichier, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
      res.end("Introuvable");
      return;
    }
    const type = MIME[path.extname(fichier).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type, "Content-Length": st.size, "Cache-Control": "no-store" });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(fichier).on("error", () => res.destroy()).pipe(res);
  });
}

const serveur = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405).end();
    return;
  }
  const brut = req.url || "/";
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(brut, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end("Requête invalide");
    return;
  }
  if (brut.split("?")[0].includes("..") || pathname.includes("..") || pathname.includes("\0")) {
    res.writeHead(403, { "Cache-Control": "no-store" }).end("Interdit");
    return;
  }

  if (pathname === "/api/exos") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(JSON.stringify(listerExos()));
    return;
  }
  if (pathname === "/api/evenements") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-store",
      Connection: "keep-alive",
    });
    res.write(": connecte\n\n");
    clients.add(res);
    const battement = setInterval(() => res.write(": ping\n\n"), 25000);
    req.on("close", () => {
      clearInterval(battement);
      clients.delete(res);
    });
    return;
  }

  if (pathname === "/") pathname = "/site/index.html";
  if (!PREFIXES.some((p) => pathname.startsWith(p))) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    res.end("Introuvable");
    return;
  }
  const fichier = path.resolve(RACINE, "." + pathname);
  if (!fichier.startsWith(RACINE + path.sep)) {
    res.writeHead(403).end("Interdit");
    return;
  }
  servirFichier(req, res, fichier);
});

serveur.on("error", (e) => {
  if (e.code === "EADDRINUSE") {
    console.error(`Le port ${PORT} est déjà utilisé. Lance avec un autre port : PORT=5051 npm start`);
  } else {
    console.error(e);
  }
  process.exit(1);
});

serveur.listen(PORT, () => {
  const url = `http://localhost:${PORT}/`;
  console.log(`Exo Algorithme est prêt : ${url}`);
  surveiller("niveaux");
  surveiller("tests");
  if (SANS_OUVERTURE) return;
  const [cmd, args] =
    process.platform === "win32"
      ? ["cmd", ["/c", "start", "", url]]
      : process.platform === "darwin"
        ? ["open", [url]]
        : ["xdg-open", [url]];
  try {
    const p = spawn(cmd, args, { detached: true, stdio: "ignore" });
    p.on("error", () => {});
    p.unref();
  } catch {}
});
