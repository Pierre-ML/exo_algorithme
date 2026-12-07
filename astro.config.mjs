import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Le serveur Node (serveur.js, port 5050) fournit l'API, les évènements de sauvegarde,
// les cours/exos/tests et le moteur d'exécution. En `npm run dev`, Vite le joint par proxy.
const cible = `http://localhost:${process.env.PORT || 5050}`;
const proxy = Object.fromEntries(["/api", "/niveaux", "/tests", "/site"].map((p) => [p, { target: cible, changeOrigin: true }]));

export default defineConfig({
  output: "static",
  vite: {
    plugins: [tailwindcss()],
    server: { proxy },
  },
});
