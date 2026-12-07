// Page d'un exo : cours, énoncé, tests, terrain de jeu, rechargement à la sauvegarde.
import { rendreMarkdown, rendreInline, colorerJs, echapper as esc } from "./markdown.js";
import { enLitteral } from "../../site/moteur.js";
import { lireProg } from "./progression.js";
import { abs, texte, meta, executerWorker, verifier, enregistrer } from "./verifier.js";

const $ = (s, r = document) => r.querySelector(s);
const racine = $("#exo");

const exo = {
  id: racine.dataset.exoId,
  chemin: racine.dataset.chemin,
  test: racine.dataset.test || null,
};
const niv = { id: racine.dataset.niveau };

const page = { tests: { statut: "attente", resultats: [] }, run: null };
const indicesVus = {};
const CLE_ONGLET = "exo-algo:onglet";

// Le chemin absolu du fichier peut changer si le dossier est déplacé : le serveur le connaît.
fetch("/api/exos", { cache: "no-store" })
  .then((r) => r.json())
  .then((liste) => {
    const e = liste.find((n) => n.id === niv.id)?.exos.find((x) => x.id === exo.id);
    if (e) $("#lien-vscode").href = `vscode://file/${e.cheminAbsolu}`;
  })
  .catch(() => {});

// ───────────── Onglets ─────────────
function choisirOnglet(nom) {
  try {
    sessionStorage.setItem(CLE_ONGLET, nom);
  } catch {}
  racine.querySelectorAll("[data-onglet]").forEach((b) => {
    const actif = b.dataset.onglet === nom;
    b.classList.toggle("tab-active", actif);
    b.setAttribute("aria-selected", String(actif));
  });
  racine.querySelectorAll("[data-p]").forEach((s) => (s.hidden = s.dataset.p !== nom));
}
racine.querySelectorAll("[data-onglet]").forEach((b) => b.addEventListener("click", () => choisirOnglet(b.dataset.onglet)));
let ongletInitial = "cours";
try {
  ongletInitial = sessionStorage.getItem(CLE_ONGLET) || "cours";
} catch {}
choisirOnglet(ongletInitial);

// ───────────── Badge d'état ─────────────
const CLASSES_BADGE = ["badge-ghost", "badge-success", "badge-error", "badge-warning"];
function majBadge() {
  const b = $("#badge");
  const prog = lireProg(niv.id, exo.id);
  b.classList.remove(...CLASSES_BADGE);
  if (!exo.test) {
    b.textContent = "Pas de test";
    b.classList.add("badge-ghost");
  } else if (!prog) {
    b.textContent = "Pas encore lancé";
    b.classList.add("badge-ghost");
  } else if (prog.reussi) {
    b.textContent = "✓ Réussi";
    b.classList.add("badge-success");
  } else {
    b.textContent = prog.total ? `${prog.passes} sur ${prog.total}` : "Erreur";
    b.classList.add("badge-error");
  }
}

const vide = (msg) => `<div class="border-base-300 text-base-content/60 rounded-box border border-dashed p-6">${msg}</div>`;
const alerteErreur = (msg) =>
  `<div role="alert" class="alert alert-error alert-soft whitespace-pre-wrap font-mono text-sm">${esc(msg)}</div>`;

// ───────────── Cours et indices ─────────────
async function chargerCours() {
  const el = $("#p-cours");
  let md;
  try {
    md = await texte("/" + exo.chemin + "ressource.md");
  } catch {
    el.innerHTML = vide("Pas de fichier ressource.md pour cet exo.");
    return;
  }
  const coupe = /^##\s+Indices\s*$/m.exec(md);
  // Le titre (premiere ligne « # ») est deja dans l'en-tete de la page.
  const principal = (coupe ? md.slice(0, coupe.index) : md).replace(/^\s*# .+\r?\n/, "");
  const indices = [];
  if (coupe) {
    const reste = md.slice(coupe.index + coupe[0].length);
    for (const l of reste.split(/\r?\n/)) {
      const m = /^\s*\d+\.\s+(.*)$/.exec(l);
      if (m) indices.push(m[1]);
      else if (indices.length && /^\s+\S/.test(l)) indices[indices.length - 1] += " " + l.trim();
    }
  }
  el.innerHTML =
    `<div class="cours prose prose-invert max-w-none">${rendreMarkdown(principal)}</div>` +
    (indices.length
      ? `<section class="bg-base-200 border-base-300 rounded-box mt-10 border border-dashed p-5">
          <h2 class="text-xl font-bold">Indices</h2>
          <p class="text-base-content/60 mt-1 text-sm">Ne regarde un indice qu'après avoir vraiment cherché. Ils se révèlent un par un.</p>
          <div id="liste-indices" class="mt-3 grid gap-2"></div>
          <button type="button" class="btn btn-sm mt-3" id="btn-indice"></button>
        </section>`
      : "");
  if (!indices.length) return;
  const maj = () => {
    const n = indicesVus[exo.id] ?? 0;
    $("#liste-indices").innerHTML = indices
      .slice(0, n)
      .map(
        (t, k) =>
          `<div role="alert" class="alert alert-soft border-l-primary border-l-4"><span><strong>Indice ${k + 1}.</strong> ${rendreInline(t)}</span></div>`,
      )
      .join("");
    const b = $("#btn-indice");
    b.hidden = n >= indices.length;
    b.textContent = `Voir l'indice suivant (${n + 1}/${indices.length})`;
  };
  $("#btn-indice").addEventListener("click", () => {
    indicesVus[exo.id] = (indicesVus[exo.id] ?? 0) + 1;
    maj();
  });
  maj();
}

// ───────────── Énoncé ─────────────
async function chargerEnonce() {
  const el = $("#p-enonce");
  try {
    const src = await texte("/" + exo.chemin + "exo.js");
    el.innerHTML = `<p class="text-base-content/60 mb-3 text-sm">Lecture seule : ouvre le fichier dans VS Code pour le modifier.</p><pre class="code"><code>${colorerJs(src)}</code></pre>`;
  } catch {
    el.innerHTML = vide("Impossible de lire exo.js.");
  }
}

// ───────────── Tests ─────────────
function rendreLigne(nom, v) {
  if (v == null) return "";
  return `<div class="grid items-baseline gap-2 sm:grid-cols-[6rem_1fr]">
    <span class="text-base-content/60 text-sm">${nom}</span>
    <code class="bg-base-300 rounded-md px-2 py-1 font-mono text-[13px] break-all whitespace-pre-wrap">${esc(v)}</code></div>`;
}

function rendreCas(r) {
  const ouvert = !r.ok || r.logs.length;
  return `<details class="collapse collapse-arrow bg-base-200 border-base-300 ${r.ok ? "border-l-success" : "border-l-error"} border border-l-4" ${ouvert ? "open" : ""}>
    <summary class="collapse-title flex items-center gap-3 pe-12">
      <span class="${r.ok ? "text-success" : "text-error"} w-4 text-center font-bold">${r.ok ? "✓" : "✗"}</span>
      <span class="min-w-0 flex-1 truncate font-medium">${esc(r.nom)}</span>
      <span class="text-base-content/50 font-mono text-xs">${r.dureeMs} ms</span>
    </summary>
    <div class="collapse-content grid gap-2">
      ${rendreLigne("Entrée", r.entree)}${rendreLigne("Attendu", r.attendu)}${rendreLigne("Obtenu", r.obtenu)}
      ${r.erreur ? alerteErreur(r.erreur) : ""}
      ${
        r.logs.length
          ? `<div class="bg-base-100 border-base-300 rounded-field border p-3 font-mono text-[13px] break-all whitespace-pre-wrap">
              <div class="text-base-content/50 mb-1 text-[11px] tracking-wider uppercase">console</div>${esc(r.logs.join("\n"))}</div>`
          : ""
      }
    </div></details>`;
}

function rendreTests() {
  const el = $("#p-tests");
  if (!exo.test) {
    el.innerHTML = vide(
      `Cet exo n'a pas encore de fichier de test (tests/${esc(niv.id)}/${esc(exo.id)}.test.js). Tu peux quand même lire le cours et essayer ton code dans le terrain de jeu.`,
    );
    return;
  }
  const t = page.tests;
  if (t.statut === "attente") {
    el.innerHTML = vide("Les tests n'ont pas encore été lancés.");
    return;
  }
  if (t.statut === "erreur") {
    el.innerHTML = alerteErreur(t.message);
    return;
  }
  const ok = t.resultats.filter((r) => r.ok).length;
  const total = t.total || t.resultats.length;
  let titre;
  let classe;
  if (t.statut === "cours") {
    titre = `Exécution… ${t.resultats.length}/${total}`;
    classe = "alert-info";
  } else if (ok === total) {
    titre = `Bravo, ${ok} sur ${total} tests réussis`;
    classe = "alert-success";
  } else {
    titre = `${ok} sur ${total} tests réussis`;
    classe = "alert-error";
  }
  el.innerHTML = `<div role="alert" class="alert ${classe} alert-soft mb-4">
      <strong class="text-lg">${titre}</strong>
      <progress class="progress ${ok === total ? "progress-success" : "progress-error"} w-40" value="${ok}" max="${total || 1}"></progress>
    </div>
    <div class="grid gap-2">${t.resultats.map(rendreCas).join("")}</div>`;
}

function lancerTests() {
  if (!exo.test) return;
  page.run?.annuler();
  page.tests = { statut: "cours", resultats: [], total: 0 };
  rendreTests();
  const btn = $("#btn-tests");
  btn.disabled = true;
  const run = verifier(exo, (partiels, total) => {
    if (page.run !== run) return;
    page.tests = { statut: "cours", resultats: [...partiels], total };
    rendreTests();
  });
  page.run = run;
  run.promesse.then((rep) => {
    if (page.run !== run) return;
    btn.disabled = false;
    if (rep.statut === "annule") return;
    page.tests = { statut: rep.statut === "erreur" ? "erreur" : "fini", resultats: rep.resultats, total: rep.total, message: rep.message };
    enregistrer(niv.id, exo.id, rep);
    rendreTests();
    majBadge();
  });
}
$("#btn-tests").addEventListener("click", lancerTests);

// ───────────── Terrain de jeu ─────────────
async function preparerJeu() {
  const el = $("#p-jeu");
  if (!exo.test) {
    el.innerHTML = vide("Le terrain de jeu a besoin d'un fichier de test pour connaître la fonction à appeler.");
    return;
  }
  let m;
  try {
    m = await meta(exo);
  } catch (e) {
    el.innerHTML = alerteErreur("Fichier de test illisible : " + e.message);
    return;
  }
  const exemple = Array.isArray(m.exemple) ? m.exemple : m.exemple === undefined ? [] : [m.exemple];
  const ancien = $("#args")?.value;
  el.innerHTML = `<p class="text-base-content/70">Écris les arguments sous forme d'un tableau JavaScript, puis exécute ta fonction.</p>
    <div class="text-base-content/60 mt-3 mb-2 font-mono text-sm">${esc(m.fonction)}(...arguments)</div>
    <textarea id="args" rows="3" spellcheck="false" class="textarea textarea-bordered w-full font-mono text-sm leading-relaxed">${esc(ancien ?? enLitteral(exemple))}</textarea>
    <div class="mt-3 flex flex-wrap items-center gap-3">
      <button type="button" class="btn btn-primary" id="btn-essai">Exécuter</button>
      <span class="text-base-content/60 text-sm"><kbd class="kbd kbd-sm">Ctrl</kbd> + <kbd class="kbd kbd-sm">Entrée</kbd></span>
    </div>
    <div class="mt-6 grid gap-3" id="sortie-essai" aria-live="polite"></div>`;
  const lancer = async () => {
    const sortie = $("#sortie-essai");
    sortie.innerHTML = `<p class="text-base-content/60 flex items-center gap-2"><span class="loading loading-spinner loading-sm"></span>Exécution…</p>`;
    const run = executerWorker(
      { mode: "essai", exoUrl: abs(exo.chemin + "exo.js"), testUrl: abs(exo.test), fonction: m.fonction, code: $("#args").value },
      m.delaiMs,
    );
    const rep = await run.promesse;
    let html;
    if (rep.type === "delai") html = alerteErreur("Temps dépassé : boucle infinie ?");
    else if (rep.type === "erreur") html = alerteErreur(rep.message);
    else {
      html =
        (rep.erreur ? alerteErreur(rep.erreur) : rendreLigne("Renvoie", rep.valeur)) +
        (rep.logs.length
          ? `<div class="bg-base-200 border-base-300 rounded-field border p-3 font-mono text-[13px] break-all whitespace-pre-wrap">
              <div class="text-base-content/50 mb-1 text-[11px] tracking-wider uppercase">console</div>${esc(rep.logs.join("\n"))}</div>`
          : "") +
        `<div class="text-base-content/60 text-sm">Durée : ${rep.dureeMs} ms</div>`;
    }
    sortie.innerHTML = html;
  };
  $("#btn-essai").addEventListener("click", lancer);
  $("#args").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) lancer();
  });
}

// ───────────── Rechargement à la sauvegarde ─────────────
let minuteurEvt = null;
function surEvenement(chemin) {
  const concerne = chemin.startsWith(exo.chemin) || chemin === exo.test;
  if (!concerne) return;
  clearTimeout(minuteurEvt);
  minuteurEvt = setTimeout(() => {
    if (chemin.endsWith("ressource.md")) chargerCours();
    chargerEnonce();
    if (chemin === exo.test) preparerJeu();
    if (exo.test) lancerTests();
    else rendreTests();
  }, 100);
}

// ───────────── Démarrage ─────────────
majBadge();
chargerCours();
chargerEnonce();
preparerJeu();
rendreTests();
if (exo.test) lancerTests();

const source = new EventSource("/api/evenements");
source.onmessage = (e) => {
  try {
    surEvenement(JSON.parse(e.data).chemin);
  } catch {}
};
window.addEventListener("pagehide", () => {
  page.run?.annuler();
  source.close();
});
