// Accueil : bouton « Tout vérifier » (lance toutes les suites l'une après l'autre).
import { donneesParcours } from "./progression.js";
import { verifier, enregistrer } from "./verifier.js";

const bouton = document.getElementById("btn-tout");
const etat = document.getElementById("etat-verif");
const barre = document.getElementById("barre-verif");
const messageInitial = etat.textContent;

bouton.addEventListener("click", async () => {
  const liste = donneesParcours().flatMap((n) => n.exos.filter((e) => e.test).map((e) => [n, e]));
  bouton.disabled = true;
  barre.classList.remove("hidden");
  barre.max = liste.length || 1;
  barre.value = 0;
  etat.textContent = "Démarrage…";
  for (let i = 0; i < liste.length; i++) {
    const [n, e] = liste[i];
    etat.textContent = `Vérification ${i + 1}/${liste.length} : ${e.titre}`;
    const rep = await verifier(e).promesse;
    enregistrer(n.id, e.id, rep);
    barre.value = i + 1;
  }
  barre.classList.add("hidden");
  etat.textContent = `Terminé : ${liste.length} suites vérifiées.`;
  bouton.disabled = false;
  setTimeout(() => {
    if (!bouton.disabled) etat.textContent = messageInitial;
  }, 8000);
});
