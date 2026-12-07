// Données du parcours pour les pages (build) et pour les scripts du navigateur.
import { listerExos } from "./exos.js";

export const urlExo = (n, e) => `/exo/${n.id}/${e.id}/`;

export function chargerParcours() {
  const niveaux = listerExos(process.cwd());
  const liste = niveaux.flatMap((n) => n.exos.map((e) => ({ n, e })));
  const total = liste.length;
  return { niveaux, liste, total };
}

// Version minimale injectée dans chaque page (<script type="application/json">).
export function donneesClient(niveaux) {
  return niveaux.map((n) => ({
    id: n.id,
    numero: n.numero,
    titre: n.titre,
    exos: n.exos.map((e) => ({ id: e.id, titre: e.titre, chemin: e.chemin, test: e.test, url: urlExo(n, e) })),
  }));
}
