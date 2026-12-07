// Progression dans localStorage (clé `exo-algo:<niveau>/<exo>` = { reussi, passes, total, date })
// et mise à jour de tous les compteurs de la page.

export const donneesParcours = () => {
  try {
    return JSON.parse(document.getElementById("donnees-exos").textContent);
  } catch {
    return [];
  }
};

const cleProg = (n, e) => `exo-algo:${n}/${e}`;

export function lireProg(n, e) {
  try {
    return JSON.parse(localStorage.getItem(cleProg(n, e)));
  } catch {
    return null;
  }
}

export function ecrireProg(n, e, p) {
  try {
    localStorage.setItem(cleProg(n, e), JSON.stringify({ ...p, date: new Date().toISOString() }));
  } catch {}
  majProgression();
}

const texte = (selecteur, valeur) => document.querySelectorAll(selecteur).forEach((el) => (el.textContent = valeur));

export function majProgression() {
  const niveaux = donneesParcours();
  const lignes = new Map();
  document.querySelectorAll("[data-exo]").forEach((el) => {
    const cle = el.dataset.exo;
    if (!lignes.has(cle)) lignes.set(cle, []);
    lignes.get(cle).push(el);
  });

  let ok = 0;
  let total = 0;
  let testsOk = 0;
  let testsTotal = 0;
  let courant = null;
  let prochain = null;

  for (const n of niveaux) {
    let nOk = 0;
    for (const e of n.exos) {
      const p = lireProg(n.id, e.id);
      const reussi = !!p?.reussi;
      if (reussi) nOk++;
      if (p) {
        testsOk += p.passes || 0;
        testsTotal += p.total || 0;
      }
      if (!reussi && !prochain) prochain = { n, e };
      for (const el of lignes.get(`${n.id}/${e.id}`) ?? []) {
        const etat = reussi ? "reussi" : p ? "echec" : "nouveau";
        el.dataset.etat = etat;
        const marque = el.querySelector("[data-marque]");
        if (!marque) continue;
        marque.textContent = reussi ? "✓" : p?.total ? `${p.passes}/${p.total}` : "";
        marque.className = marque.className.replace(/\btext-(success|error)\b|\bfont-bold\b/g, "").trim();
        if (reussi) marque.classList.add("text-success", "font-bold");
        else if (p) marque.classList.add("text-error");
      }
    }
    ok += nOk;
    total += n.exos.length;
    if (!courant && nOk < n.exos.length) courant = n;
    const pct = n.exos.length ? Math.round((100 * nOk) / n.exos.length) : 0;
    texte(`[data-niveau-ok="${n.id}"]`, `${nOk}/${n.exos.length}`);
    texte(`[data-niveau-pct="${n.id}"]`, `${pct}%`);
    document.querySelectorAll(`[data-niveau-barre="${n.id}"]`).forEach((b) => {
      b.value = nOk;
      b.max = n.exos.length || 1;
    });
    document.querySelectorAll(`[data-niveau-badge="${n.id}"]`).forEach((b) => {
      b.hidden = !(n.exos.length && nOk === n.exos.length);
    });
  }

  const pct = total ? Math.round((100 * ok) / total) : 0;
  texte('[data-champ="ok"]', String(ok));
  texte('[data-champ="total"]', String(total));
  texte('[data-champ="pct"]', String(pct));
  texte('[data-champ="restants"]', String(total - ok));
  texte('[data-champ="tests-ok"]', String(testsOk));
  texte('[data-champ="tests-total"]', String(testsTotal));
  document.querySelectorAll("[data-barre-globale]").forEach((b) => {
    b.value = ok;
    b.max = total || 1;
  });
  document.querySelectorAll("[data-radial-global]").forEach((r) => {
    r.style.setProperty("--value", String(pct));
    r.setAttribute("aria-valuenow", String(pct));
    r.textContent = `${pct}%`;
  });
  const fini = total > 0 && ok === total;
  texte('[data-champ="niveau-numero"]', fini ? "Terminé" : courant ? `Niveau ${courant.numero}` : "");
  texte('[data-champ="niveau-titre"]', fini ? "Tous les exos sont réussis" : (courant?.titre ?? ""));
  document.querySelectorAll("[data-reprendre]").forEach((a) => {
    a.hidden = !prochain;
    if (prochain) a.href = prochain.e.url;
    const nom = a.querySelector("[data-reprendre-nom]");
    if (nom && prochain) nom.textContent = prochain.e.titre;
    const debut = ok === 0 && testsTotal === 0;
    const mot = a.querySelector("[data-reprendre-mot]");
    if (mot) mot.textContent = debut ? "Commencer" : "Reprendre";
  });
}
