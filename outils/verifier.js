import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { traiterDemande } from "../site/moteur.js";

if (!isMainThread) {
  try {
    await traiterDemande(workerData, (m) => parentPort.postMessage(m));
  } catch (e) {
    parentPort.postMessage({ type: "erreur", message: `Erreur interne : ${e && e.message ? e.message : e}` });
  }
} else {
  await principal();
}

function lancer(demande, delaiMs) {
  return new Promise((resolve) => {
    const w = new Worker(fileURLToPath(import.meta.url), { workerData: demande });
    const partiels = [];
    let fini = false;
    let minuteur = null;
    const terminer = (msg) => {
      if (fini) return;
      fini = true;
      clearTimeout(minuteur);
      clearTimeout(securite);
      w.terminate();
      resolve({ ...msg, partiels });
    };
    const securite = setTimeout(() => terminer({ type: "delai" }), delaiMs + 5000);
    w.on("message", (m) => {
      if (m.type === "debut") minuteur = setTimeout(() => terminer({ type: "delai" }), delaiMs);
      else if (m.type === "resultat") partiels.push(m.resultat);
      else if (m.type === "fin" || m.type === "erreur") terminer(m);
    });
    w.on("error", (e) => terminer({ type: "erreur", message: `Erreur : ${e.message}` }));
    w.on("exit", () => terminer({ type: "erreur", message: "Le travailleur s'est arrêté sans résultat" }));
  });
}

async function principal() {
  const depot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const args = process.argv.slice(2);
  const details = args.includes("--details");
  const json = args.includes("--json");
  let racine = null;
  const filtres = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--racine") racine = path.resolve(args[++i] ?? "");
    else if (!args[i].startsWith("--")) filtres.push(args[i]);
  }
  const couleur = process.stdout.isTTY && !json;
  const c = (code, s) => (couleur ? `\x1b[${code}m${s}\x1b[0m` : s);

  const dossierTests = path.join(depot, "tests");
  const niveauxDirs = fs.existsSync(dossierTests)
    ? fs.readdirSync(dossierTests, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
    : [];
  niveauxDirs.sort((a, b) => a.localeCompare(b, "fr", { numeric: true }));

  const sortie = { niveaux: [], total: { exos: 0, exosReussis: 0, tests: 0, testsReussis: 0 } };
  for (const niveau of niveauxDirs) {
    const fichiers = fs
      .readdirSync(path.join(dossierTests, niveau))
      .filter((f) => f.endsWith(".test.js"))
      .sort();
    const bloc = { niveau, exos: [] };
    for (const f of fichiers) {
      const exo = f.replace(/\.test\.js$/, "");
      if (filtres.length && !filtres.some((x) => `${niveau}/${exo}`.includes(x))) continue;
      const fichierExo = racine ? path.join(racine, niveau, exo, "exo.js") : path.join(depot, "niveaux", niveau, exo, "exo.js");
      const rec = { exo, reussi: false, passes: 0, total: 0, erreur: null, tests: [] };
      bloc.exos.push(rec);
      let suite;
      try {
        suite = (await import(pathToFileURL(path.join(dossierTests, niveau, f)).href)).default;
        rec.total = suite.tests.length;
      } catch (e) {
        rec.erreur = `Fichier de test illisible : ${e.message}`;
        continue;
      }
      if (!fs.existsSync(fichierExo)) {
        rec.erreur = `exo.js introuvable : ${fichierExo}`;
        continue;
      }
      const rep = await lancer(
        { mode: "tests", exoUrl: pathToFileURL(fichierExo).href, testUrl: pathToFileURL(path.join(dossierTests, niveau, f)).href },
        suite.delaiMs ?? 2000,
      );
      let resultats = [];
      if (rep.type === "fin") resultats = rep.resultats;
      else if (rep.type === "delai") {
        resultats = [...rep.partiels];
        suite.tests.slice(resultats.length).forEach((t, k) =>
          resultats.push({
            nom: t.nom, ok: false, entree: null, attendu: null, obtenu: null, dureeMs: 0, logs: [],
            erreur: k === 0 ? "Temps dépassé (boucle infinie ?)" : "Non exécuté (temps dépassé)",
          }),
        );
        rec.erreur = "Temps dépassé (boucle infinie ?)";
      } else rec.erreur = rep.message;
      rec.tests = resultats;
      rec.passes = resultats.filter((r) => r.ok).length;
      rec.reussi = rec.total > 0 && rec.passes === rec.total && !rec.erreur;
    }
    if (bloc.exos.length) sortie.niveaux.push(bloc);
  }

  for (const n of sortie.niveaux) {
    for (const e of n.exos) {
      sortie.total.exos++;
      sortie.total.tests += e.total;
      sortie.total.testsReussis += e.passes;
      if (e.reussi) sortie.total.exosReussis++;
    }
  }

  if (json) {
    console.log(JSON.stringify(sortie, null, 2));
    return;
  }
  if (!sortie.niveaux.length) {
    console.log("Aucun test trouvé" + (filtres.length ? ` pour le filtre « ${filtres.join(" ")} »` : "") + ".");
    return;
  }
  for (const n of sortie.niveaux) {
    const ok = n.exos.filter((e) => e.reussi).length;
    console.log(c(1, `\n${n.niveau}`) + c(90, `  (${ok}/${n.exos.length} exos)`));
    for (const e of n.exos) {
      const marque = e.reussi ? c(32, "✓") : c(31, "✗");
      console.log(`  ${marque} ${e.exo}  ${c(90, `${e.passes}/${e.total} tests`)}`);
      if (e.erreur) console.log(c(31, `      ${e.erreur}`));
      if (details) {
        for (const t of e.tests.filter((x) => !x.ok)) {
          console.log(c(31, `      ✗ ${t.nom}`));
          if (t.entree != null) console.log(`          entrée  : ${t.entree}`);
          if (t.attendu != null) console.log(`          attendu : ${t.attendu}`);
          if (t.obtenu != null) console.log(`          obtenu  : ${t.obtenu}`);
          if (t.erreur) console.log(c(33, `          erreur  : ${t.erreur}`));
        }
      }
    }
  }
  const t = sortie.total;
  console.log(`\nTotal : ${t.exosReussis}/${t.exos} exos réussis, ${t.testsReussis}/${t.tests} tests passés.`);
}
