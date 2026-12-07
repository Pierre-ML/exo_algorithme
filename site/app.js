import { rendreMarkdown, rendreInline, colorerJs, echapper as esc } from "./markdown.js";
import { enLitteral } from "./moteur.js";

const $ = (s, r = document) => r.querySelector(s);
const nav = $("#nav");
const contenu = $("#contenu");

const etat = {
  niveaux: [],
  ouverts: new Set(),
  onglet: "cours",
  indices: {},
  page: null, // exo affiché
  verif: null, // état de « Tout vérifier »
};

// ───────────── Progression ─────────────
const cleProg = (n, e) => `exo-algo:${n}/${e}`;
function lireProg(n, e) {
  try {
    return JSON.parse(localStorage.getItem(cleProg(n, e)));
  } catch {
    return null;
  }
}
function ecrireProg(n, e, p) {
  try {
    localStorage.setItem(cleProg(n, e), JSON.stringify({ ...p, date: new Date().toISOString() }));
  } catch {}
}
const reussi = (n, e) => !!lireProg(n.id, e.id)?.reussi;
const statsNiveau = (n) => ({ ok: n.exos.filter((e) => reussi(n, e)).length, total: n.exos.length });

// ───────────── Données ─────────────
async function chargerExos() {
  const r = await fetch("/api/exos", { cache: "no-store" });
  etat.niveaux = await r.json();
}
const abs = (p) => new URL("/" + p, location.origin).href;
async function texte(url) {
  const r = await fetch(url + "?t=" + Date.now(), { cache: "no-store" });
  if (!r.ok) throw new Error(`${url} : ${r.status}`);
  return r.text();
}
async function meta(exo) {
  if (!exo.test) return null;
  const m = await import(abs(exo.test) + "?t=" + Date.now());
  const s = m.default;
  return {
    fonction: s.fonction,
    exemple: s.exemple,
    delaiMs: s.delaiMs ?? 2000,
    noms: s.tests.map((t) => t.nom),
  };
}

// ───────────── Worker ─────────────
function executerWorker(demande, delaiMs, surMessage) {
  let worker;
  let termine;
  const promesse = new Promise((resolve) => {
    let minuteur = null;
    const fin = (msg) => {
      if (termine) return;
      termine = true;
      clearTimeout(minuteur);
      clearTimeout(securite);
      worker.terminate();
      resolve(msg);
    };
    worker = new Worker(new URL("./executeur.js", import.meta.url), { type: "module" });
    const securite = setTimeout(() => fin({ type: "delai" }), delaiMs + 5000);
    worker.onmessage = (e) => {
      const m = e.data;
      if (m.type === "debut") minuteur = setTimeout(() => fin({ type: "delai" }), delaiMs);
      surMessage?.(m);
      if (m.type === "fin" || m.type === "erreur" || m.type === "essai") fin(m);
    };
    worker.onerror = (e) => fin({ type: "erreur", message: e.message || "Erreur dans le worker" });
    worker.postMessage(demande);
    worker.__annuler = () => fin({ type: "annule" });
  });
  return { promesse, annuler: () => worker.__annuler() };
}

// Exécute la suite d'un exo. Résout { statut, resultats, message, total }.
function verifier(exo, surProgres) {
  let annuleur = null;
  let annule = false;
  const promesse = (async () => {
    let m;
    try {
      m = await meta(exo);
    } catch (e) {
      return { statut: "erreur", message: `Fichier de test illisible : ${e.message}`, resultats: [], total: 0 };
    }
    const partiels = [];
    const run = executerWorker(
      { mode: "tests", exoUrl: abs(exo.chemin + "exo.js"), testUrl: abs(exo.test) },
      m.delaiMs,
      (msg) => {
        if (msg.type === "resultat") {
          partiels.push(msg.resultat);
          surProgres?.(partiels, m.noms.length);
        }
      },
    );
    annuleur = run.annuler;
    if (annule) run.annuler();
    const rep = await run.promesse;
    const total = m.noms.length;
    if (rep.type === "fin") return { statut: "fini", resultats: rep.resultats, total };
    if (rep.type === "annule") return { statut: "annule", resultats: partiels, total };
    if (rep.type === "delai") {
      const res = [...partiels];
      m.noms.slice(res.length).forEach((nom, k) =>
        res.push({
          nom, ok: false, entree: null, attendu: null, obtenu: null, dureeMs: 0, logs: [],
          erreur: k === 0 ? "Temps dépassé : boucle infinie ?" : "Non exécuté (temps dépassé)",
        }),
      );
      return { statut: "fini", resultats: res, total, delai: true };
    }
    return { statut: "erreur", message: rep.message, resultats: [], total };
  })();
  return { promesse, annuler: () => { annule = true; annuleur?.(); } };
}

function enregistrer(niv, exo, rep) {
  if (rep.statut === "annule") return;
  const passes = rep.resultats.filter((r) => r.ok).length;
  ecrireProg(niv.id, exo.id, {
    reussi: rep.statut === "fini" && rep.total > 0 && passes === rep.total,
    passes,
    total: rep.total,
  });
}

// ───────────── Navigation latérale et progression globale ─────────────
function rendreNav() {
  const actif = routeCourante();
  nav.innerHTML = etat.niveaux
    .map((n) => {
      const s = statsNiveau(n);
      const ouvert = etat.ouverts.has(n.id) || actif.niveau === n.id;
      return `<details class="niveau" data-id="${esc(n.id)}" ${ouvert ? "open" : ""}>
        <summary><span class="num">${n.numero}</span><span class="nom">${esc(n.titre)}</span><span class="prog">${s.ok}/${s.total}</span></summary>
        <ul>${n.exos
          .map(
            (e) => `<li><a href="#/${encodeURIComponent(n.id)}/${encodeURIComponent(e.id)}" class="${actif.niveau === n.id && actif.exo === e.id ? "actif" : ""}">
            <span class="pastille">${reussi(n, e) ? "✓" : ""}</span><span>${esc(e.titre)}</span></a></li>`,
          )
          .join("")}</ul></details>`;
    })
    .join("");
  nav.querySelectorAll("details").forEach((d) =>
    d.addEventListener("toggle", () => (d.open ? etat.ouverts.add(d.dataset.id) : etat.ouverts.delete(d.dataset.id))),
  );
  const tous = etat.niveaux.flatMap((n) => n.exos.map((e) => reussi(n, e)));
  const ok = tous.filter(Boolean).length;
  $("#jauge-globale").style.width = tous.length ? `${(100 * ok) / tous.length}%` : "0";
  $("#texte-global").textContent = `${ok}/${tous.length} exos réussis`;
}

function routeCourante() {
  const [niveau, exo] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  return { niveau, exo };
}

// ───────────── Accueil ─────────────
function rendreAccueil() {
  etat.page = null;
  const v = etat.verif;
  contenu.innerHTML = `<section class="accueil">
    <h1>Entraîne-toi à l'algorithmique</h1>
    <p class="intro">Un parcours de huit niveaux pour rattraper ton retard, des bases jusqu'aux structures de données. Tu codes dans VS Code, ce site lit ton cours, lance tes tests et te montre ton algorithme en train de tourner.</p>
    <ol class="etapes">
      <li><strong>Choisis un exo</strong><br>Dans la liste de gauche ou dans les cartes ci-dessous.</li>
      <li><strong>Lis le cours</strong><br>L'onglet Cours explique la notion avec des exemples.</li>
      <li><strong>Code dans VS Code</strong><br>Complète exo.js puis sauvegarde le fichier.</li>
      <li><strong>Regarde les tests</strong><br>Le site se met à jour tout seul à chaque sauvegarde.</li>
    </ol>
    <div class="verif">
      <button class="btn btn-primaire" id="btn-tout" ${v ? "disabled" : ""}>Tout vérifier</button>
      <span id="etat-verif">${v ? esc(v.texte) : "Lance toutes les suites d'un coup pour mettre ta progression à jour."}</span>
    </div>
    <h2>Les niveaux</h2>
    <div class="cartes">${etat.niveaux
      .map((n) => {
        const s = statsNiveau(n);
        const premier = n.exos[0];
        const lien = premier ? `#/${encodeURIComponent(n.id)}/${encodeURIComponent(premier.id)}` : "#/";
        return `<a class="carte" href="${lien}"><h3><span>${n.numero}</span> ${esc(n.titre)}</h3><p>${esc(n.description)}</p>
          <div class="jauge"><div style="width:${s.total ? (100 * s.ok) / s.total : 0}%"></div></div><small>${s.ok}/${s.total} exos réussis</small></a>`;
      })
      .join("")}</div>
  </section>`;
  $("#btn-tout").addEventListener("click", toutVerifier);
}

async function toutVerifier() {
  const liste = etat.niveaux.flatMap((n) => n.exos.filter((e) => e.test).map((e) => [n, e]));
  etat.verif = { texte: "Démarrage…" };
  rendreAccueil();
  for (let i = 0; i < liste.length; i++) {
    const [n, e] = liste[i];
    etat.verif.texte = `Vérification ${i + 1}/${liste.length} : ${e.titre}`;
    const el = $("#etat-verif");
    if (el) el.textContent = etat.verif.texte;
    const rep = await verifier(e).promesse;
    enregistrer(n, e, rep);
    rendreNav();
  }
  etat.verif = null;
  if (!etat.page) rendreAccueil();
}

// ───────────── Page d'un exo ─────────────
function plat() {
  return etat.niveaux.flatMap((n) => n.exos.map((e) => ({ n, e })));
}

function rendreExo(niv, exo) {
  if (etat.page?.run) etat.page.run.annuler();
  const liste = plat();
  const i = liste.findIndex((x) => x.n === niv && x.e === exo);
  const prec = liste[i - 1];
  const suiv = liste[i + 1];
  const lien = (x) => `#/${encodeURIComponent(x.n.id)}/${encodeURIComponent(x.e.id)}`;
  const page = (etat.page = { niv, exo, tests: { statut: "attente", resultats: [] }, meta: null, run: null, seq: 0 });

  contenu.innerHTML = `<article class="exo">
    <div class="exo-entete">
      <div><p class="fil">Niveau ${niv.numero} · ${esc(niv.titre)}</p><h1>${esc(exo.titre)}</h1></div>
      <div class="exo-actions">
        <span id="badge" class="badge"></span>
        <button class="btn btn-primaire" id="btn-tests" ${exo.test ? "" : "disabled"}>Lancer les tests</button>
        <a class="btn" href="vscode://file/${esc(exo.cheminAbsolu)}">Ouvrir dans VS Code</a>
      </div>
    </div>
    <div class="onglets" role="tablist">
      ${[["cours", "Cours"], ["enonce", "Énoncé"], ["tests", "Tests"], ["jeu", "Terrain de jeu"]]
        .map(([k, t]) => `<button role="tab" data-onglet="${k}">${t}</button>`)
        .join("")}
    </div>
    <section id="p-cours" class="cours" data-p="cours"></section>
    <section id="p-enonce" data-p="enonce"></section>
    <section id="p-tests" data-p="tests"></section>
    <section id="p-jeu" class="jeu" data-p="jeu"></section>
    <nav class="pager">
      ${prec ? `<a class="btn" href="${lien(prec)}">← ${esc(prec.e.titre)}</a>` : "<span></span>"}
      ${suiv ? `<a class="btn" href="${lien(suiv)}">${esc(suiv.e.titre)} →</a>` : "<span></span>"}
    </nav>
  </article>`;

  contenu.querySelectorAll("[data-onglet]").forEach((b) => b.addEventListener("click", () => choisirOnglet(b.dataset.onglet)));
  $("#btn-tests").addEventListener("click", () => lancerTests());
  choisirOnglet(etat.onglet);
  majBadge();
  chargerCours();
  chargerEnonce();
  preparerJeu();
  rendreTests();
  if (exo.test) lancerTests();
}

function choisirOnglet(nom) {
  etat.onglet = nom;
  contenu.querySelectorAll("[data-onglet]").forEach((b) => b.classList.toggle("actif", b.dataset.onglet === nom));
  contenu.querySelectorAll("[data-p]").forEach((s) => (s.hidden = s.dataset.p !== nom));
}

function majBadge() {
  const p = etat.page;
  if (!p) return;
  const b = $("#badge");
  const prog = lireProg(p.niv.id, p.exo.id);
  b.className = "badge";
  if (!p.exo.test) b.textContent = "Pas de test";
  else if (!prog) b.textContent = "Pas encore lancé";
  else if (prog.reussi) { b.textContent = "Réussi"; b.classList.add("ok"); }
  else { b.textContent = prog.total ? `${prog.passes} sur ${prog.total}` : "Erreur"; b.classList.add("ko"); }
}

async function chargerCours() {
  const p = etat.page;
  const el = $("#p-cours");
  let md;
  try {
    md = await texte("/" + p.exo.chemin + "ressource.md");
  } catch {
    el.innerHTML = `<p class="vide">Pas de fichier ressource.md pour cet exo.</p>`;
    return;
  }
  if (etat.page !== p) return;
  const coupe = /^##\s+Indices\s*$/m.exec(md);
  const principal = coupe ? md.slice(0, coupe.index) : md;
  let html = rendreMarkdown(principal);
  let indices = [];
  if (coupe) {
    const reste = md.slice(coupe.index + coupe[0].length);
    for (const l of reste.split(/\r?\n/)) {
      const m = /^\s*\d+\.\s+(.*)$/.exec(l);
      if (m) indices.push(m[1]);
      else if (indices.length && /^\s+\S/.test(l)) indices[indices.length - 1] += " " + l.trim();
    }
  }
  el.innerHTML = html + (indices.length ? `<div class="indices"><h2>Indices</h2>
    <p class="note">Ne regarde un indice qu'après avoir vraiment cherché. Ils se révèlent un par un.</p>
    <div id="liste-indices"></div><button class="btn" id="btn-indice"></button></div>` : "");
  if (!indices.length) return;
  const cle = p.niv.id + "/" + p.exo.id;
  const maj = () => {
    const n = etat.indices[cle] ?? 0;
    $("#liste-indices").innerHTML = indices
      .slice(0, n)
      .map((t, k) => `<div class="indice"><strong>Indice ${k + 1}.</strong> ${rendreInline(t)}</div>`)
      .join("");
    const b = $("#btn-indice");
    b.hidden = n >= indices.length;
    b.textContent = `Voir l'indice suivant (${n + 1}/${indices.length})`;
  };
  $("#btn-indice").addEventListener("click", () => {
    etat.indices[cle] = (etat.indices[cle] ?? 0) + 1;
    maj();
  });
  maj();
}

async function chargerEnonce() {
  const p = etat.page;
  const el = $("#p-enonce");
  try {
    const src = await texte("/" + p.exo.chemin + "exo.js");
    if (etat.page === p) {
      el.innerHTML = `<p class="note fil">Lecture seule : ouvre le fichier dans VS Code pour le modifier.</p><pre class="code"><code>${colorerJs(src)}</code></pre>`;
    }
  } catch {
    el.innerHTML = `<p class="vide">Impossible de lire exo.js.</p>`;
  }
}

// ───────────── Tests ─────────────
function rendreCas(r) {
  const ligne = (nom, v) => (v == null ? "" : `<div class="ligne"><span>${nom}</span><code class="val">${esc(v)}</code></div>`);
  const ouvert = !r.ok || r.logs.length;
  return `<details class="cas ${r.ok ? "ok" : "ko"}" ${ouvert ? "open" : ""}>
    <summary><span class="icone">${r.ok ? "✓" : "✗"}</span><span class="cas-nom">${esc(r.nom)}</span><span class="cas-duree">${r.dureeMs} ms</span></summary>
    <div class="cas-corps">
      ${ligne("Entrée", r.entree)}${ligne("Attendu", r.attendu)}${ligne("Obtenu", r.obtenu)}
      ${r.erreur ? `<div class="erreur">${esc(r.erreur)}</div>` : ""}
      ${r.logs.length ? `<div class="console">${esc(r.logs.join("\n"))}</div>` : ""}
    </div></details>`;
}

function rendreTests() {
  const p = etat.page;
  if (!p) return;
  const el = $("#p-tests");
  if (!p.exo.test) {
    el.innerHTML = `<p class="vide">Cet exo n'a pas encore de fichier de test (tests/${esc(p.niv.id)}/${esc(p.exo.id)}.test.js). Tu peux quand même lire le cours et essayer ton code dans le terrain de jeu.</p>`;
    return;
  }
  const t = p.tests;
  if (t.statut === "attente") {
    el.innerHTML = `<p class="vide">Les tests n'ont pas encore été lancés.</p>`;
    return;
  }
  if (t.statut === "erreur") {
    el.innerHTML = `<div class="erreur">${esc(t.message)}</div>`;
    return;
  }
  const ok = t.resultats.filter((r) => r.ok).length;
  const total = t.total || t.resultats.length;
  const titre =
    t.statut === "cours"
      ? `Exécution… ${t.resultats.length}/${total}`
      : ok === total
        ? `Bravo, ${ok} sur ${total} tests réussis`
        : `${ok} sur ${total} tests réussis`;
  el.innerHTML = `<div class="resume"><strong>${titre}</strong></div>${t.resultats.map(rendreCas).join("")}`;
}

function lancerTests() {
  const p = etat.page;
  if (!p || !p.exo.test) return;
  p.run?.annuler();
  p.tests = { statut: "cours", resultats: [], total: 0 };
  rendreTests();
  const btn = $("#btn-tests");
  btn.disabled = true;
  const run = verifier(p.exo, (partiels, total) => {
    if (etat.page !== p || p.run !== run) return;
    p.tests = { statut: "cours", resultats: [...partiels], total };
    rendreTests();
  });
  p.run = run;
  run.promesse.then((rep) => {
    if (p.run !== run) return;
    btn.disabled = false;
    if (rep.statut === "annule") return;
    p.tests = { statut: rep.statut === "erreur" ? "erreur" : "fini", resultats: rep.resultats, total: rep.total, message: rep.message };
    enregistrer(p.niv, p.exo, rep);
    if (etat.page === p) {
      rendreTests();
      majBadge();
    }
    rendreNav();
  });
}

// ───────────── Terrain de jeu ─────────────
async function preparerJeu() {
  const p = etat.page;
  const el = $("#p-jeu");
  if (!p.exo.test) {
    el.innerHTML = `<p class="vide">Le terrain de jeu a besoin d'un fichier de test pour connaître la fonction à appeler.</p>`;
    return;
  }
  let m;
  try {
    m = await meta(p.exo);
  } catch (e) {
    el.innerHTML = `<div class="erreur">${esc("Fichier de test illisible : " + e.message)}</div>`;
    return;
  }
  if (etat.page !== p) return;
  p.meta = m;
  const exemple = Array.isArray(m.exemple) ? m.exemple : m.exemple === undefined ? [] : [m.exemple];
  el.innerHTML = `<p>Écris les arguments sous forme d'un tableau JavaScript, puis exécute ta fonction.</p>
    <div class="appel">${esc(m.fonction)}(...arguments)</div>
    <textarea id="args" rows="3" spellcheck="false">${esc(enLitteral(exemple))}</textarea>
    <p><button class="btn btn-primaire" id="btn-essai">Exécuter</button> <small class="fil">Ctrl + Entrée</small></p>
    <div class="sortie" id="sortie-essai"></div>`;
  const lancer = async () => {
    const sortie = $("#sortie-essai");
    sortie.innerHTML = `<p class="fil">Exécution…</p>`;
    const run = executerWorker(
      { mode: "essai", exoUrl: abs(p.exo.chemin + "exo.js"), testUrl: abs(p.exo.test), fonction: m.fonction, code: $("#args").value },
      m.delaiMs,
    );
    const rep = await run.promesse;
    let html;
    if (rep.type === "delai") html = `<div class="erreur">Temps dépassé : boucle infinie ?</div>`;
    else if (rep.type === "erreur") html = `<div class="erreur">${esc(rep.message)}</div>`;
    else {
      html =
        (rep.erreur
          ? `<div class="erreur">${esc(rep.erreur)}</div>`
          : `<div class="ligne"><span>Renvoie</span><code class="val">${esc(rep.valeur)}</code></div>`) +
        (rep.logs.length ? `<div class="console">${esc(rep.logs.join("\n"))}</div>` : "") +
        `<div class="fil">Durée : ${rep.dureeMs} ms</div>`;
    }
    sortie.innerHTML = html;
  };
  $("#btn-essai").addEventListener("click", lancer);
  $("#args").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) lancer();
  });
}

// ───────────── Routage et évènements ─────────────
function router() {
  const { niveau, exo } = routeCourante();
  const niv = etat.niveaux.find((n) => n.id === niveau);
  const e = niv?.exos.find((x) => x.id === exo);
  if (niv && e) rendreExo(niv, e);
  else rendreAccueil();
  rendreNav();
  window.scrollTo(0, 0);
}

let minuteurEvt = null;
function surEvenement(chemin) {
  clearTimeout(minuteurEvt);
  minuteurEvt = setTimeout(async () => {
    const avant = JSON.stringify(etat.niveaux);
    try {
      await chargerExos();
    } catch {
      return;
    }
    const p = etat.page;
    if (JSON.stringify(etat.niveaux) !== avant) rendreNav();
    if (!p) return;
    // Retrouver l'exo (objets recréés par le rechargement)
    const niv = etat.niveaux.find((n) => n.id === p.niv.id);
    const exo = niv?.exos.find((x) => x.id === p.exo.id);
    if (!niv || !exo) return router();
    p.niv = niv;
    p.exo = exo;
    const concerne = chemin.startsWith(exo.chemin) || chemin === `tests/${niv.id}/${exo.id}.test.js`;
    if (!concerne) return;
    if (chemin.endsWith("ressource.md")) chargerCours();
    chargerEnonce();
    if (exo.test) lancerTests();
    else rendreTests();
  }, 100);
}

async function demarrer() {
  try {
    await chargerExos();
  } catch {
    contenu.innerHTML = `<p class="erreur">Impossible de joindre le serveur. Lance npm start.</p>`;
    return;
  }
  window.addEventListener("hashchange", router);
  router();
  const src = new EventSource("/api/evenements");
  src.onmessage = (e) => {
    try {
      surEvenement(JSON.parse(e.data).chemin);
    } catch {}
  };
}

demarrer();
