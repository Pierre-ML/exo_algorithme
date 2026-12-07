// Web Worker (module). Reçoit { exoUrl, testUrl, mode: "tests" | "essai", code?, fonction? }.
import { traiterDemande } from "./moteur.js";

self.onmessage = async (e) => {
  try {
    await traiterDemande(e.data, (message) => self.postMessage(message));
  } catch (err) {
    self.postMessage({ type: "erreur", message: `Erreur interne : ${err && err.message ? err.message : err}` });
  }
};
