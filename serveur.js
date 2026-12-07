import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { listerExos as lireExos } from "./src/lib/exos.js";

const RACINE = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(RACINE, "dist");
const PORT = Number(process.env.PORT) || 5050;
const SANS_OUVERTURE = process.argv.includes("--no-open");
// Servis depuis la racine du dépôt : moteur d'exécution, cours, exos et tests.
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
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".map": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const aplatir = (p) => p.split(path.sep).join("/");
const listerExos = () => lireExos(RACINE);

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

function introuvable(res) {
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
  res.end("Introuvable");
}

// Sert un fichier ; `siAbsent` remplace la réponse 404 par défaut.
function servirFichier(req, res, fichier, siAbsent = introuvable) {
  fs.stat(fichier, (err, st) => {
    if (err || !st.isFile()) return siAbsent(req, res);
    const type = MIME[path.extname(fichier).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type, "Content-Length": st.size, "Cache-Control": "no-store" });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(fichier).on("error", () => res.destroy()).pipe(res);
  });
}

// 404 propre : la page 404 du build si elle existe.
function page404(req, res) {
  fs.readFile(path.join(DIST, "404.html"), (err, contenu) => {
    res.writeHead(404, {
      "Content-Type": err ? "text/plain; charset=utf-8" : "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    });
    res.end(req.method === "HEAD" ? undefined : err ? "Introuvable" : contenu);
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

  if (PREFIXES.some((p) => pathname.startsWith(p))) {
    const fichier = path.resolve(RACINE, "." + pathname);
    if (!fichier.startsWith(RACINE + path.sep)) {
      res.writeHead(403).end("Interdit");
      return;
    }
    servirFichier(req, res, fichier);
    return;
  }

  // Interface : le build Astro (dist/). Une URL de dossier sert son index.html.
  if (!fs.existsSync(path.join(DIST, "index.html"))) {
    res.writeHead(503, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    res.end("Le site n'est pas construit. Lance : npm run build");
    return;
  }
  const fichier = path.resolve(DIST, "." + pathname);
  if (fichier !== DIST && !fichier.startsWith(DIST + path.sep)) {
    res.writeHead(403).end("Interdit");
    return;
  }
  fs.stat(fichier, (err, st) => {
    if (!err && st.isDirectory()) {
      if (!pathname.endsWith("/")) {
        res.writeHead(301, { Location: pathname + "/", "Cache-Control": "no-store" }).end();
        return;
      }
      return servirFichier(req, res, path.join(fichier, "index.html"), page404);
    }
    servirFichier(req, res, fichier, page404);
  });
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
