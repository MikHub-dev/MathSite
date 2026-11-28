// Version : 1.0
// =====================================================================
// EXAMEN FFJM CHRONOMÉTRÉ — onglet « Préparations aux concours » de la page Pratiquer (pratiquer.js).
// Marc (5e) et Mikaël (Seconde) : 21 sujets, deux s'ouvrent chaque jour (du n°21 au n°1), 20 minutes
// chacun. Tout passe par le Worker « routinesite-suivi » (routes /examen/…) : le chrono est tenu par le
// serveur, le verdict (Bravo / À refaire) est donné par le serveur, la bonne réponse n'arrive jamais dans
// cette page, et les méthodes Claude, Gemini et Copilot ne sont envoyées qu'après un Bravo. Le retour
// détaillé et le profil de raisonnement sont rédigés par Claude (environ 2 minutes après le rendu).
// L'élève est reconnu par le verrou FamZakSites (code ZF) ; seul son prénom est affiché.
// =====================================================================

const EXAM_URL = "https://routinesite-suivi.mikhub-dev.workers.dev";
const EXAM_COULEURS = { claude: "#e08a63", gemini: "#7fa2ff", copilot: "#4fd1c0" };
const EXAM_NOMS = { claude: "Claude", gemini: "Gemini", copilot: "Copilot" };
const exam = { acces: null, etat: null, sujet: null, timer: null, sauvegarde: null, sondage: null, envoi: false };

function examAcces() {
  try { return window.FamZakVerrou && FamZakVerrou.lire ? FamZakVerrou.lire() : null; } catch (e) { return null; }
}

async function examAppel(route, corps) {
  const a = exam.acces;
  const r = await fetch(EXAM_URL + route, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ classe: a.classe, code: a.code, ...(corps || {}) }) });
  let d = {};
  try { d = await r.json(); } catch (e) { /* réponse vide */ }
  if (!r.ok) { const err = new Error(d.erreur || `Erreur ${r.status}`); err.statut = r.status; err.donnees = d; throw err; }
  return d;
}

function examArreter() {
  clearInterval(exam.timer); clearInterval(exam.sauvegarde); clearTimeout(exam.sondage);
  exam.timer = exam.sauvegarde = exam.sondage = null;
}
// La page a changé d'écran (autre onglet, Retour…) : plus de minuterie en arrière-plan.
function examEcranActif(id) { return !!document.getElementById(id); }

function examStyle() {
  if (document.getElementById("exam-style")) return;
  const s = document.createElement("style");
  s.id = "exam-style";
  s.textContent = `
  .exam{display:flex;flex-direction:column;gap:18px;max-width:1000px}
  .exam h1{margin:0}.exam h2{margin:0;font-size:20px}.exam h3{margin:0;font-size:16px}
  .exam-tete{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;align-items:flex-end;background:#1a1d24;border:1px solid #2a2d35;border-radius:14px;padding:18px 20px}
  .exam-sur{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#9a9a9a;font-weight:600}
  .exam-compte{display:flex;gap:8px}
  .exam-compte div{background:#14213d;border-radius:10px;padding:6px 10px;text-align:center;min-width:58px}
  .exam-compte b{display:block;font-size:22px;color:#7aa2ff;font-variant-numeric:tabular-nums}
  .exam-compte span{font-size:11px;color:#9a9a9a}
  .exam-barre{height:10px;border-radius:99px;background:#22262f;overflow:hidden;display:flex;margin-top:12px}
  .exam-barre i{display:block;height:100%}
  .exam-legende{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:13px;color:#9a9a9a;margin-top:6px}
  .exam-pt{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:middle}
  .exam-cartes{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
  .exam-cartes.petites{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
  .exam-carte{display:flex;flex-direction:column;gap:6px;text-align:left;background:#1a1d24;color:#e6e6e6;border:1px solid #2a2d35;border-radius:12px;padding:12px;font:inherit;cursor:pointer;min-width:0}
  .exam-carte:hover{border-color:#7aa2ff}
  .exam-carte .num{font-size:12px;color:#9a9a9a;font-variant-numeric:tabular-nums}
  .exam-carte .t{font-weight:600;line-height:1.3}
  .exam-carte.a_faire,.exam-carte.en_cours{border:2px solid #7aa2ff}
  .exam-carte.a_refaire{border-color:#f0a36a}
  .exam-carte.verrouille{background:transparent;border-style:dashed;color:#5c6782;cursor:default;padding:8px 10px}
  .exam-pill{align-self:flex-start;font-size:12px;font-weight:600;border-radius:99px;padding:2px 9px}
  .p-a_faire,.p-en_cours{background:#1f2a4d;color:#8ea8ff}.p-a_refaire{background:#3a2617;color:#f0a36a}
  .p-attente{background:#22262f;color:#9a9a9a}.p-bravo{background:#15302a;color:#5fd39b}
  .exam-boite{background:#1a1d24;border:1px solid #2a2d35;border-radius:14px;padding:18px 20px;display:flex;flex-direction:column;gap:12px}
  .exam-boite p{margin:0;line-height:1.6}
  .exam-btn{border:0;border-radius:10px;padding:10px 16px;font:inherit;font-weight:700;background:#7aa2ff;color:#0f1116;cursor:pointer}
  .exam-btn.discret{background:transparent;color:#7aa2ff;border:1px solid #2a2d35}
  .exam-btn:disabled{opacity:.5;cursor:default}
  .exam-ligne{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
  .exam-chrono{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;background:#1a1d24;border:1px solid #2a2d35;border-radius:12px;padding:10px 14px}
  .exam-horloge{font-size:32px;font-weight:800;font-variant-numeric:tabular-nums;color:#7aa2ff}
  .exam-horloge.bas{color:#f0a36a}
  .exam-enonce{line-height:1.65;max-width:72ch}
  .exam-enonce table.ffjm-grille{border-collapse:collapse;margin:8px 0}
  .exam-enonce table.ffjm-grille td{width:28px;height:28px;border:1px solid #7aa2ff;background:#1f2a4d}
  .exam-enonce table:not(.ffjm-grille){border-collapse:collapse}.exam-enonce table:not(.ffjm-grille) td,.exam-enonce table:not(.ffjm-grille) th{border:1px solid #2a2d35;padding:4px 8px}
  .exam-regle{font-size:13px;color:#9a9a9a;border-left:3px solid #2a2d35;padding-left:10px}
  .exam-champ{display:flex;flex-direction:column;gap:6px}
  .exam-champ label{font-weight:700}
  .exam-champ input,.exam-champ textarea{font:inherit;color:#fff;background:#14161c;border:1px solid #2a2d35;border-radius:10px;padding:10px 12px;width:100%;box-sizing:border-box}
  .exam-champ textarea{min-height:150px;resize:vertical}
  .exam-verdict{display:flex;gap:14px;align-items:center;border-radius:14px;padding:16px 20px}
  .exam-verdict.bravo{background:#15302a;color:#5fd39b}.exam-verdict.a_refaire{background:#3a2617;color:#f0a36a}
  .exam-verdict h2{font-size:26px}.exam-verdict .m{font-size:40px;line-height:1}
  .exam-attente{display:flex;gap:10px;align-items:center;color:#9a9a9a}
  .exam-roue{width:16px;height:16px;border-radius:50%;border:2px solid #2a2d35;border-top-color:#7aa2ff;animation:examtour 1s linear infinite}
  @keyframes examtour{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){.exam-roue{animation:none}}
  .exam-methodes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
  @media (max-width:900px){.exam-methodes{grid-template-columns:1fr}}
  .exam-methode{border:1px solid #2a2d35;border-top:4px solid var(--c);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.55;min-width:0;overflow-x:auto}
  .exam-methode h3{color:var(--c)}
  .exam-methode table{border-collapse:collapse}.exam-methode td,.exam-methode th{border:1px solid #2a2d35;padding:2px 6px}
  .exam-profil{display:flex;flex-direction:column;gap:8px}
  .exam-prow{display:grid;grid-template-columns:72px 1fr 48px;gap:10px;align-items:center;font-size:14px}
  .exam-prow .piste{height:14px;border-radius:99px;background:#22262f;overflow:hidden}
  .exam-prow .piste i{display:block;height:100%;border-radius:99px}
  .exam-prow b{text-align:right;font-variant-numeric:tabular-nums}
  .exam-note{font-size:13px;color:#9a9a9a}
  .exam-erreur{color:#f0a36a}
  .exam ul{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px}`;
  document.head.appendChild(s);
}

const examEsc = s => (typeof escapeHtml === "function" ? escapeHtml(String(s ?? "")) : String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));
const examParas = s => String(s || "").split(/\n+/).filter(x => x.trim()).map(x => `<p>${examEsc(x)}</p>`).join("");
const MOIS_EXAM = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const JOURS_EXAM = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
const examJour = iso => { const d = new Date(iso + "T12:00:00Z"); return `${JOURS_EXAM[d.getUTCDay()]} ${d.getUTCDate()} ${MOIS_EXAM[d.getUTCMonth()]}`; };
const examMinSec = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };

function examContenu(html) {
  const c = document.getElementById("content");
  if (!c) return null;
  examStyle();
  c.innerHTML = `<div class="exam" id="exam-racine">${html}</div>`;
  c.scrollTop = 0;
  return c;
}

// ----- Point d'entrée (onglet « Préparations aux concours ») -----
async function afficherExamenFFJM() {
  examArreter();
  exam.acces = examAcces();
  if (!exam.acces) {
    examContenu(`<h1>Préparations aux concours</h1><div class="exam-boite"><p>Entre ton code ZF (en haut à droite, « Mon code ZF ») pour ouvrir ton examen FFJM.</p></div>`);
    return;
  }
  if (exam.acces.classe !== "5e" && exam.acces.classe !== "seconde") {
    examContenu(`<h1>Préparations aux concours</h1><div class="exam-boite"><p>L'examen FFJM chronométré est ouvert pour la 5e et la Seconde. Rien à préparer ici pour le moment.</p></div>`);
    return;
  }
  examContenu(`<h1>Examen FFJM</h1><div class="exam-attente"><span class="exam-roue"></span>Chargement de ton examen…</div>`);
  try { exam.etat = await examAppel("/examen/etat"); }
  catch (e) { examContenu(`<h1>Examen FFJM</h1><div class="exam-boite"><p class="exam-erreur">${examEsc(e.message)}</p><div class="exam-ligne"><button class="exam-btn" onclick="afficherExamenFFJM()">Réessayer</button></div></div>`); return; }
  examTableau();
}

function examProfilHtml(p, titre, note) {
  if (!p) return "";
  const lignes = Object.keys(EXAM_NOMS).filter(k => typeof p[k] === "number").sort((a, b) => p[b] - p[a]);
  const phrase = `Tu es plutôt ${EXAM_NOMS[lignes[0]]} : ${lignes.map(k => `${p[k]} % ${EXAM_NOMS[k]}`).join(", ")}.`;
  const neutre = typeof p.copilot !== "number" ? `<p class="exam-note">Copilot est neutre, il est en phase avec Claude et Gémini.</p>` : "";
  return `<div class="exam-boite exam-profil"><h3>${examEsc(titre)}</h3>
    ${lignes.map(k => `<div class="exam-prow"><span>${EXAM_NOMS[k]}</span><span class="piste"><i style="width:${p[k]}%;background:${EXAM_COULEURS[k]}"></i></span><b>${p[k]} %</b></div>`).join("")}
    <p><strong>${examEsc(phrase)}</strong></p>${neutre}${note ? `<p class="exam-note">${examEsc(note)}</p>` : ""}</div>`;
}

function examTableau() {
  const E = exam.etat;
  const prenom = E.prenom || (FamZakVerrou.nom ? FamZakVerrou.nom() : "") || "";
  const reste = Math.max(0, Date.parse(E.fin) - Date.parse(E.maintenant));
  const j = Math.floor(reste / 864e5), hh = Math.floor(reste % 864e5 / 36e5), mm = Math.floor(reste % 36e5 / 6e4);
  const par = k => E.sujets.filter(s => s.statut === k);
  const bravo = par("bravo"), premier = bravo.filter(s => !s.apresReprise).length;
  const aFaire = par("en_cours").concat(par("a_faire"), par("a_refaire")), attente = par("attente"), ferme = par("verrouille");
  const pill = s => ({ a_faire: `<span class="exam-pill p-a_faire">À faire · 20 min</span>`, en_cours: `<span class="exam-pill p-en_cours">Chrono en cours · ${examMinSec(s.resteMs)}</span>`,
    a_refaire: `<span class="exam-pill p-a_refaire">À refaire</span>`, attente: `<span class="exam-pill p-attente">Revient le ${examJour(s.revient)}</span>`,
    bravo: `<span class="exam-pill p-bravo">Bravo${s.apresReprise ? " après reprise" : ""}</span>` })[s.statut] || "";
  const carte = s => s.statut === "verrouille"
    ? `<div class="exam-carte verrouille"><span class="num">Sujet n°${s.n}</span><span>S'ouvre le ${examJour(s.ouvre)}</span></div>`
    : `<button type="button" class="exam-carte ${s.statut}" onclick="examOuvrirCarte(${s.n})"><span class="num">Sujet n°${s.n}</span><span class="t">${examEsc(s.titre)}</span>${pill(s)}</button>`;
  const fin = new Date(E.fin);
  examContenu(`
    <div class="exam-tete">
      <div><p class="exam-sur">Examen FFJM · ${E.classe === "5e" ? "5e" : "Seconde"}</p><h1>Bonjour ${examEsc(prenom)}</h1>
        <p class="exam-note">${E.termine ? "L'examen est terminé." : `Fin de l'examen le ${fin.toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" })} à 23 h 59.`} Deux sujets s'ouvrent chaque jour à minuit. Un sujet à refaire revient le lendemain.</p></div>
      <div class="exam-compte" aria-label="Temps restant"><div><b>${j}</b><span>jours</span></div><div><b>${String(hh).padStart(2, "0")}</b><span>heures</span></div><div><b>${String(mm).padStart(2, "0")}</b><span>minutes</span></div></div>
    </div>
    <div>
      <div class="exam-barre" role="img" aria-label="${bravo.length} sujets réussis sur 21"><i style="width:${premier / 21 * 100}%;background:#5fd39b"></i><i style="width:${(bravo.length - premier) / 21 * 100}%;background:#5fd39b;opacity:.55"></i><i style="width:${(par("a_refaire").length + attente.length) / 21 * 100}%;background:#f0a36a"></i><i style="width:${(par("a_faire").length + par("en_cours").length) / 21 * 100}%;background:#7aa2ff"></i></div>
      <div class="exam-legende"><span><i class="exam-pt" style="background:#5fd39b"></i>${bravo.length} / 21 réussis (${premier} du premier coup)</span><span><i class="exam-pt" style="background:#f0a36a"></i>${par("a_refaire").length + attente.length} à refaire</span><span><i class="exam-pt" style="background:#7aa2ff"></i>${par("a_faire").length + par("en_cours").length} à faire</span><span><i class="exam-pt" style="background:#5c6782"></i>${ferme.length} pas encore ouverts</span></div>
    </div>
    ${aFaire.length && !E.termine ? `<section class="exam"><h2>À faire</h2><div class="exam-cartes">${aFaire.map(carte).join("")}</div></section>` : ""}
    ${attente.length ? `<section class="exam"><h2>En attente de demain</h2><div class="exam-cartes">${attente.map(carte).join("")}</div></section>` : ""}
    ${bravo.length ? `<section class="exam"><h2>Réussis</h2><div class="exam-cartes">${bravo.map(carte).join("")}</div></section>` : ""}
    ${examProfilHtml(E.profil, `Ton profil de raisonnement (${E.nbProfils} sujet${E.nbProfils > 1 ? "s" : ""} réussi${E.nbProfils > 1 ? "s" : ""})`, "Calculé par Claude d'après tes raisonnements écrits, comparés aux méthodes de Claude, Gemini et Copilot.")}
    ${ferme.length ? `<section class="exam"><h2>Pas encore ouverts</h2><div class="exam-cartes petites">${ferme.map(carte).join("")}</div></section>` : ""}`);
}

function examOuvrirCarte(n) {
  const s = exam.etat.sujets.find(x => x.n === n);
  if (!s) return;
  if (s.statut === "a_faire" || s.statut === "a_refaire") examIntro(s);
  else if (s.statut === "en_cours") examCommencer(n);
  else examResultat(n);
}

function examIntro(s) {
  examArreter();
  examContenu(`<div class="exam-boite">
    <p class="exam-sur">Sujet n°${s.n} · 20 minutes${s.statut === "a_refaire" ? " · nouvel essai" : ""}</p><h1>${examEsc(s.titre)}</h1>
    <ul><li>Le chrono démarre dès que tu cliques. Il continue même si tu fermes la page.</li>
      <li>Écris ta réponse ET ton raisonnement (au moins deux lignes) : c'est ton raisonnement qui sert aux pistes et à ton profil.</li>
      <li>Ton brouillon est enregistré toutes les 20 secondes. À la fin des 20 minutes, ta copie part toute seule en correction.</li></ul>
    <div class="exam-ligne"><button class="exam-btn" onclick="examCommencer(${s.n})">Commencer le chrono</button><button class="exam-btn discret" onclick="afficherExamenFFJM()">Retour</button></div></div>`);
}

async function examCommencer(n) {
  examArreter();
  let d;
  try { d = await examAppel("/examen/commencer", { n }); }
  catch (e) {
    examContenu(`<div class="exam-boite"><p class="exam-erreur">${examEsc(e.message)}</p><div class="exam-ligne"><button class="exam-btn" onclick="afficherExamenFFJM()">Retour à l'examen</button></div></div>`);
    return;
  }
  exam.sujet = { n, finChrono: Date.parse(d.finChrono), decalage: Date.now() - Date.parse(d.maintenant), dernierEnvoi: "" };
  examContenu(`
    <div class="exam-chrono"><div><p class="exam-sur">Sujet n°${n} · essai ${d.essai}</p><div class="exam-horloge" id="exam-horloge">20:00</div></div>
      <div class="exam-ligne"><span class="exam-note" id="exam-sauve">Brouillon enregistré</span><button class="exam-btn" id="exam-fini" onclick="examRendre()">J'ai fini</button></div></div>
    <div class="exam-boite exam-enonce"><h2>${examEsc(d.titre)}</h2>${d.enonce}${d.regle ? `<p class="exam-regle">${examEsc(d.regle)}</p>` : ""}</div>
    <div class="exam-boite">
      <div class="exam-champ"><label for="exam-reponse">Ma réponse</label><input id="exam-reponse" autocomplete="off" maxlength="300" placeholder="Ta réponse finale, par exemple : 12" value="${examEsc(d.brouillon.reponse)}"></div>
      <div class="exam-champ"><label for="exam-raisonnement">Mon raisonnement (obligatoire, au moins deux lignes)</label><textarea id="exam-raisonnement" maxlength="4000" placeholder="Explique comment tu as trouvé : ce que tu as compté, dessiné, essayé, vérifié…">${examEsc(d.brouillon.raisonnement)}</textarea></div>
      <p class="exam-note" id="exam-msg"></p>
    </div>`);
  examTic();
  exam.timer = setInterval(examTic, 500);
  exam.sauvegarde = setInterval(examSauver, 20000);
}

function examReste() { return exam.sujet ? exam.sujet.finChrono - (Date.now() - exam.sujet.decalage) : 0; }

function examTic() {
  if (!examEcranActif("exam-horloge")) { examArreter(); return; }
  const r = examReste(), h = document.getElementById("exam-horloge");
  h.textContent = examMinSec(r);
  h.classList.toggle("bas", r < 120000);
  if (r <= 0) examRendre(true);
}

async function examSauver() {
  if (!examEcranActif("exam-reponse") || !exam.sujet) return;
  const reponse = document.getElementById("exam-reponse").value, raisonnement = document.getElementById("exam-raisonnement").value;
  const cle = reponse + "\u0000" + raisonnement;
  if (cle === exam.sujet.dernierEnvoi) return;
  try {
    await examAppel("/examen/brouillon", { n: exam.sujet.n, reponse, raisonnement });
    exam.sujet.dernierEnvoi = cle;
    const t = 1200000 - examReste(), z = document.getElementById("exam-sauve");
    if (z) z.textContent = `Brouillon enregistré à ${Math.floor(t / 60000)} min ${String(Math.floor(t % 60000 / 1000)).padStart(2, "0")} s`;
  } catch (e) { const z = document.getElementById("exam-sauve"); if (z) z.textContent = "Brouillon non enregistré (réseau) : on réessaie"; }
}

async function examRendre(auto) {
  if (exam.envoi || !exam.sujet) return;
  const n = exam.sujet.n;
  const reponse = (document.getElementById("exam-reponse") || {}).value || "";
  const raisonnement = (document.getElementById("exam-raisonnement") || {}).value || "";
  const msg = document.getElementById("exam-msg");
  if (!auto) {
    if (!reponse.trim()) { if (msg) msg.textContent = "Écris ta réponse finale avant de rendre."; return; }
    if (raisonnement.trim().length < 30 || raisonnement.trim().split(/\n|\.\s/).filter(x => x.trim()).length < 2) {
      if (msg) msg.textContent = "Le raisonnement est obligatoire : explique en au moins deux lignes comment tu as trouvé.";
      return;
    }
  }
  exam.envoi = true;
  examArreter();
  const b = document.getElementById("exam-fini");
  if (b) b.disabled = true;
  try {
    await examAppel("/examen/rendre", { n, reponse, raisonnement });
  } catch (e) { /* le serveur clôt la copie avec le dernier brouillon de toute façon */ }
  exam.envoi = false;
  examResultat(n);
}

async function examResultat(n) {
  examArreter();
  let d;
  try { d = await examAppel("/examen/resultat", { n }); }
  catch (e) { examContenu(`<div class="exam-boite"><p class="exam-erreur">${examEsc(e.message)}</p><div class="exam-ligne"><button class="exam-btn" onclick="afficherExamenFFJM()">Retour à l'examen</button></div></div>`); return; }
  const ok = d.verdict === "bravo";
  const r = d.retour || {};
  let detail = "";
  if (r.statut === "en_cours") detail = `<div class="exam-boite"><div class="exam-attente"><span class="exam-roue"></span>Claude rédige ton explication… (environ 2 minutes, la page se met à jour toute seule)</div>${!ok && r.pattern ? `<p><strong>Le pattern de l'exercice :</strong> ${examEsc(r.pattern)}</p>` : ""}</div>`;
  else if (r.statut !== "pret") detail = `<div class="exam-boite"><p>L'explication n'est pas disponible pour le moment. Ton enseignant peut la redemander à Claude.</p></div>`;
  else if (ok) detail = `<div class="exam-boite"><h3>Pourquoi c'est juste</h3>${examParas(r.texte)}</div>`;
  else detail = `<div class="exam-boite">
      ${r.erreurs ? `<h3>Ce qui ne va pas</h3>${examParas(r.erreurs)}` : ""}
      <h3>Le pattern de l'exercice</h3><p>${examEsc(r.pattern)}</p>
      ${(r.methodesPossibles || []).length ? `<h3>Les méthodes possibles</h3><ul>${r.methodesPossibles.map(x => `<li>${examEsc(x)}</li>`).join("")}</ul>` : ""}
      ${(r.pistes || []).length ? `<h3>Pistes</h3><ul>${r.pistes.map(x => `<li>${examEsc(x)}</li>`).join("")}</ul>` : ""}
      ${r.texte ? examParas(r.texte) : ""}</div>`;
  const methodes = d.methodes ? `<section class="exam"><h2>Comparer avec les trois méthodes</h2>${d.reponseOfficielle ? `<p><strong>Réponse attendue :</strong> ${examEsc(d.reponseOfficielle)}</p>` : ""}<div class="exam-methodes">
      ${["claude", "gemini", "copilot"].map(k => d.methodes[k]
        ? `<div class="exam-methode" style="--c:${EXAM_COULEURS[k]}"><h3>${examEsc((d.titresMethodes || {})[k] || "Méthode " + EXAM_NOMS[k])}</h3>${d.methodes[k]}</div>`
        : `<div class="exam-methode" style="--c:${EXAM_COULEURS[k]}"><h3>Méthode Copilot</h3><p>Copilot est neutre, il est en phase avec Claude et Gémini.</p></div>`).join("")}
    </div></section>` : "";
  const dureeTxt = d.dureeMs ? `Copie rendue après ${Math.floor(d.dureeMs / 60000)} min ${String(Math.floor(d.dureeMs % 60000 / 1000)).padStart(2, "0")} s${d.auto ? " (fin du chrono)" : ""}.` : "";
  examContenu(`
    <div class="exam-verdict ${ok ? "bravo" : "a_refaire"}"><span class="m" aria-hidden="true">${ok ? "✓" : "↻"}</span><div><h2>${ok ? "Bravo !" : "À refaire"}</h2><p>${examEsc(d.titre)} · essai ${d.essai}. ${dureeTxt}${!ok ? " Ce sujet revient demain." : ""}</p></div></div>
    <div class="exam-boite"><p><strong>Ta réponse :</strong> ${examEsc(d.reponse || "(vide)")}</p>${d.raisonnement ? `<details><summary>Ton raisonnement</summary>${examParas(d.raisonnement)}</details>` : ""}</div>
    ${detail}
    ${ok && r.statut === "pret" ? examProfilHtml(r.profil, "Ton raisonnement sur ce sujet ressemble à…", "") : ""}
    ${methodes}
    <div class="exam-ligne" id="exam-resultat-fin"><button class="exam-btn discret" onclick="afficherExamenFFJM()">Retour au tableau de bord</button></div>`);
  if (r.statut === "en_cours") exam.sondage = setTimeout(() => { if (examEcranActif("exam-resultat-fin")) examResultat(n); }, 15000);
}
