// npm run dev : serveur.js (API, évènements, niveaux, tests, moteur) à côté d'astro dev,
// qui le joint par un proxy Vite (voir astro.config.mjs).
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const enfants = [
  spawn(process.execPath, [path.join(RACINE, "serveur.js"), "--no-open"], { cwd: RACINE, stdio: "inherit" }),
  spawn(process.execPath, [path.join(RACINE, "node_modules", "astro", "bin", "astro.mjs"), "dev", ...process.argv.slice(2)], {
    cwd: RACINE,
    stdio: "inherit",
  }),
];
const arreter = () => enfants.forEach((e) => e.kill());
process.on("SIGINT", arreter);
process.on("SIGTERM", arreter);
process.on("exit", arreter);
enfants.forEach((e) =>
  e.on("exit", (code) => {
    arreter();
    process.exit(code ?? 0);
  }),
);
