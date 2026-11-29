// Version : 1.3
// =====================================================================
// ONGLET « PRÉPARATIONS AUX AUTRES MATIÈRES » de la page Pratiquer (pratiquer.js).
//
// Deux pages, choisies par le petit menu en tête de l'onglet :
//   - Sources : les fiches, rangées par matière, avec leurs schémas redessinés en SVG
//     (aucune photo de cahier n'est publiée), leur transcription
//     (réponses de l'élève en bleu, annotations du prof en rouge) et leurs liens
//     (codes QR décodés et adresses imprimées), données de autres-matieres-data.js et autres-matieres-figures.js ;
//   - Évaluations : la date de création puis, par matière, deux liens Quiz-<Matière> et
//     Exercices-<Matière>, données de autres-matieres-evaluations.js.
// Le quiz se corrige dans la page (score, bonne réponse, explication, fiche source) ; la note est
// enregistrée sous le prénom de l'élève (Worker « routinesite-suivi », route /am/quiz, code ZF du verrou).
// Les exercices se rédigent dans une zone de réponse puis « Rendre » : Claude les corrige (note sur 20,
// points forts, manquements, environ 2 minutes, route /am/envoyer) ; le corrigé officiel s'ouvre après le rendu.
// Pas de compte à rebours ni de limite de temps. Page « Mes résultats » : notes des quiz et des exercices (/am/etat).
// À charger après pratiquer.js (remplace loadPreparationsAutresMatieres) et avant nav-history.js.
// =====================================================================

const AM_URL = "https://routinesite-suivi.mikhub-dev.workers.dev";
const am = { sondage: null, finSondage: 0, etat: null };
const AM_MATIERES = [
  { cle: "maths", nom: "Maths", long: "Mathématiques" },
  { cle: "svt", nom: "SVT", long: "Sciences de la vie et de la Terre" },
  { cle: "latin", nom: "Latin", long: "Latin" }
];

function amFigures(fiche) {
  const t = window.AUTRES_MATIERES_FIGURES || [];
  return fiche ? t.filter(x => x.fiche === fiche) : t;
}
// Schémas SVG : vignettes cliquables (le SVG s'ouvre en grand dans un nouvel onglet).
function amBlocFigures(figs) {
  if (!figs.length) return "";
  return `<div class="am-figures">${figs.map(x => `
    <a href="${escapeHtml(x.src)}" target="_blank" rel="noopener" title="Ouvrir le schéma en grand">
      <img src="${escapeHtml(x.src)}" alt="${escapeHtml(x.titre)}" loading="lazy"><span>${escapeHtml(x.titre)}</span></a>`).join("")}</div>`;
}

function amFiches() { return window.AUTRES_MATIERES_FICHES || []; }
function amEvals() { return window.AUTRES_MATIERES_EVALUATIONS || { matieres: [] }; }
function amFiche(id) { return amFiches().find(f => f.id === id); }
function amDate(iso) {
  const [a, m, j] = String(iso || "").split("-");
  const mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  return j ? `${Number(j)} ${mois[Number(m) - 1]} ${a}` : "";
}

// Point d'entrée de l'onglet : vue = "sources" | "evaluations" | "quiz" | "exercices".
function loadPreparationsAutresMatieres(vue, arg) {
  entrerPratiquer("autres-matieres");
  const c = document.getElementById("content");
  if (!c) return;
  clearTimeout(am.sondage); am.sondage = null;
  const v = ["sources", "evaluations", "quiz", "exercices", "resultats"].includes(vue) ? vue : "evaluations";
  const page = v === "sources" ? amPageSources(arg)
    : v === "resultats" ? amPageResultats()
    : v === "quiz" ? amPageQuiz(arg)
    : v === "exercices" ? amPageExercices(arg)
    : amPageEvaluations();
  const actif = v === "sources" ? "sources" : v === "resultats" ? "resultats" : "evaluations";
  c.innerHTML = `
    <div class="am">
      <h1>Préparations aux autres matières</h1>
      <nav class="am-menu" aria-label="Pages de Préparations aux autres matières">
        <a href="#" class="${actif === "evaluations" ? "active" : ""}" onclick="loadPreparationsAutresMatieres('evaluations'); return false;">Évaluations</a>
        <a href="#" class="${actif === "sources" ? "active" : ""}" onclick="loadPreparationsAutresMatieres('sources'); return false;">Sources</a>
        <a href="#" class="${actif === "resultats" ? "active" : ""}" onclick="loadPreparationsAutresMatieres('resultats'); return false;">Mes résultats</a>
      </nav>
      ${page}
    </div>`;
  c.scrollTop = 0;
  if (arg && v === "sources") {
    const el = document.getElementById("am-fiche-" + arg);
    if (el) { el.open = true; setTimeout(() => el.scrollIntoView({ block: "start" }), 50); }
  }
  if (v === "exercices") amChargerExercices(arg);
  if (v === "resultats") amChargerResultats();
}

// --- Liaison avec le Worker : l'élève est reconnu par le verrou FamZakSites (code ZF), jamais affiché ---
function amAcces() {
  try { return window.FamZakVerrou && FamZakVerrou.lire ? FamZakVerrou.lire() : null; } catch (e) { return null; }
}
async function amAppel(route, corps) {
  const a = amAcces();
  if (!a || !a.code) throw new Error("sans code ZF");
  const r = await fetch(AM_URL + route, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ classe: a.classe, code: a.code, ...(corps || {}) }) });
  let d = {};
  try { d = await r.json(); } catch (e) { /* réponse vide */ }
  if (!r.ok) throw new Error(d.erreur || `Erreur ${r.status}`);
  return d;
}
const amNote = n => String(n).replace(".", ",");
function amDateHeure(iso) {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) + " à " + d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

// --- Page Sources : répertoire des fiches par matière ---
function amPageSources() {
  const fiches = amFiches();
  const liens = fiches.reduce((n, f) => n + f.liens.length, 0);
  const qr = fiches.reduce((n, f) => n + f.liens.filter(l => l.type === "qr").length, 0);
  return `
    <p class="subtitle">${fiches.length} fiches transcrites et classées par matière, ${amFigures().length} schémas redessinés.
      ${liens} liens à ouvrir${qr ? `, dont ${qr} venant de codes QR` : " (aucun code QR sur les fiches : les liens sont ceux imprimés)"}.</p>
    <p class="am-legende"><span class="am-eleve">réponse de l'élève</span> <span class="am-prof">annotation du professeur</span>
      <a class="prat-lien" href="autres-matieres/transcriptions.docx" download>Transcription complète (Word) ↓</a></p>
    ${AM_MATIERES.map(m => {
      const fs = fiches.filter(f => f.matiere === m.cle);
      if (!fs.length) return "";
      return `
        <section class="am-matiere">
          <h2>${escapeHtml(m.long)} <span class="search-group-count">${fs.length}</span></h2>
          ${fs.map(amCarteFiche).join("")}
        </section>`;
    }).join("")}`;
}

function amCarteFiche(f) {
  const liens = f.liens.length ? `
    <div class="am-liens">
      ${f.liens.map(l => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" class="am-lien">
        <span class="card-niveau-tag ${l.type === "qr" ? "tag-formules" : "tag-theme"}">${l.type === "qr" ? "Code QR" : amTypeLien(l.url)}</span>
        ${escapeHtml(amLibelleLien(l.url))} ↗</a>`).join("")}
    </div>` : "";
  return `
    <details class="am-fiche" id="am-fiche-${f.id}">
      <summary>
        ${amFigures(f.id)[0] ? `<img src="${escapeHtml(amFigures(f.id)[0].src)}" alt="" loading="lazy">` : `<span class="am-vignette">${escapeHtml(f.titre.slice(0, 1))}</span>`}
        <span class="am-fiche-titre">${escapeHtml(f.titre)}
          <span class="search-menu-path">${amFigures(f.id).length} schéma${amFigures(f.id).length > 1 ? "s" : ""}${f.liens.length ? ` · ${f.liens.length} lien${f.liens.length > 1 ? "s" : ""}` : ""}</span></span>
      </summary>
      ${liens}
      ${amBlocFigures(amFigures(f.id))}
      <div class="am-transcription">${f.html}</div>
    </details>`;
}

function amTypeLien(url) {
  if (/youtu\.?be/.test(url)) return "Vidéo";
  if (/sketchfab/.test(url)) return "3D";
  return "Lien";
}
function amLibelleLien(url) {
  if (/youtu\.?be/.test(url)) return "YouTube : " + url.replace(/^https:\/\/youtu\.be\//, "").replace(/\?.*$/, "");
  if (/sketchfab/.test(url)) return "Sketchfab : villosité intestinale en 3D";
  return url.replace(/^https?:\/\//, "");
}

// --- Page Évaluations : date de création puis Quiz-X / Exercices-X ---
// Liens des codes QR des fiches sources d'une matière : proposés comme une évaluation à faire.
function amLiensQR(m) {
  const vus = new Set();
  return m.sources.flatMap(id => {
    const f = amFiche(id);
    return f ? f.liens.filter(l => l.type === "qr" && !vus.has(l.url) && vus.add(l.url)).map(l => ({ url: l.url, fiche: f.titre })) : [];
  });
}

function amPageEvaluations() {
  const E = amEvals();
  return `
    <p class="am-date">Évaluations créées le <strong>${escapeHtml(amDate(E.creeLe))}</strong></p>
    <div class="am-evals">
      ${E.matieres.map(m => `
        <div class="am-eval">
          <h2>${escapeHtml(m.nom)}</h2>
          <p class="search-menu-path">${escapeHtml(m.titre)}</p>
          <div class="am-eval-liens">
            ${m.quiz.map((qz, k) => `<a href="#" class="am-bouton" onclick="loadPreparationsAutresMatieres('quiz','${m.cle}:${k + 1}'); return false;" title="${escapeHtml(qz.titre)}"><span class="am-nw">Quiz-${escapeHtml(m.nom)} ${k + 1}</span> <small>${escapeHtml(qz.titre)}<span class="am-nw"> · ${qz.questions.length} q.</span></small></a>`).join("")}
            <a href="#" class="am-bouton am-bouton-2" onclick="loadPreparationsAutresMatieres('exercices','${m.cle}'); return false;">Exercices-${escapeHtml(m.nom)} <small>${m.exercices.length} exercices</small></a>
            ${amLiensQR(m).map((l, i, t) => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" class="am-bouton am-bouton-qr" title="Code QR de la fiche « ${escapeHtml(l.fiche)} » : ${escapeHtml(l.url)}">Code QR-${escapeHtml(m.nom)}${t.length > 1 ? " " + (i + 1) : ""} ↗ <small>ressources en ligne</small></a>`).join("")}
            ${(m.animations || []).map(a => `<a href="${escapeHtml(a.url)}" target="_blank" rel="noopener" class="am-bouton am-bouton-qr" title="${escapeHtml(a.titre)} : ouvrir les animations">${escapeHtml(a.titre)} ↗ <small>${escapeHtml(a.sousTitre || "animations")}</small></a>`).join("")}
          </div>
          <p class="am-sources">Fiches : ${m.sources.map(id => { const f = amFiche(id); return f ? `<a href="#" onclick="loadPreparationsAutresMatieres('sources','${id}'); return false;" title="${escapeHtml(f.titre)}">${escapeHtml(amCourt(f.titre))}</a>` : ""; }).join(" · ")}</p>
        </div>`).join("")}
    </div>`;
}

// Titre court d'une fiche (avant le premier tiret) pour la liste des fiches d'une évaluation.
function amCourt(titre) { return String(titre).split(/ [–—] /)[0]; }

// Schémas utiles d'une évaluation (ceux des fiches de la matière), repliés par défaut.
function amSchemasMatiere(m) {
  const figs = m.sources.flatMap(id => amFigures(id));
  return figs.length ? `<details class="am-schemas"><summary>Schémas utiles (${figs.length})</summary>${amBlocFigures(figs)}</details>` : "";
}

function amMatiere(cle) { return amEvals().matieres.find(m => m.cle === cle); }
// « maths:3 » → la matière et son 3e quiz (le 1er si le numéro manque).
function amQuizDe(arg) {
  const [cle, num] = String(arg || "").split(":");
  const m = amMatiere(cle);
  if (!m || !m.quiz.length) return null;
  const k = Math.min(Math.max(Number(num) || 1, 1), m.quiz.length);
  return { m, k, qz: m.quiz[k - 1], ref: `${m.cle}:${k}` };
}

function amRetourEvals() {
  return `<button class="back-btn" onclick="loadPreparationsAutresMatieres('evaluations')">← Évaluations</button>`;
}

// --- Quiz ---
// Les choix sont mélangés à chaque affichage (la bonne réponse n'est jamais toujours à la même place).
function amMelange(n) {
  const t = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [t[i], t[k]] = [t[k], t[i]]; }
  return t;
}

function amPageQuiz(arg) {
  const Q = amQuizDe(arg);
  if (!Q) return amPageEvaluations();
  const { m, k, qz } = Q;
  const nav = m.quiz.map((x, i) => `<a href="#" class="${i + 1 === k ? "active" : ""}" onclick="loadPreparationsAutresMatieres('quiz','${m.cle}:${i + 1}'); return false;" title="${escapeHtml(x.titre)}">${i + 1}</a>`).join("");
  return `
    ${amRetourEvals()}
    <h2 class="am-titre-page">Quiz-${escapeHtml(m.nom)} ${k} : ${escapeHtml(qz.titre)}</h2>
    <p class="subtitle">${escapeHtml(m.titre)} · ${qz.questions.length} questions · une seule bonne réponse par question.</p>
    <nav class="am-quiz-nav" aria-label="Les quiz de ${escapeHtml(m.nom)}">Quiz : ${nav}</nav>
    ${amSchemasMatiere(m)}
    <form class="am-quiz" id="am-quiz" onsubmit="amCorrigerQuiz('${Q.ref}'); return false;">
      ${qz.questions.map((q, i) => `
        <fieldset class="am-q" id="am-q-${i}">
          <legend><span class="am-num">${i + 1}</span> ${escapeHtml(q.q)}</legend>
          ${amMelange(q.c.length).map(j => `<label data-choix="${j}"><input type="radio" name="q${i}" value="${j}"> ${escapeHtml(q.c[j])}</label>`).join("")}
          <div class="am-explication" hidden></div>
        </fieldset>`).join("")}
      <div class="am-quiz-pied">
        <button type="submit" class="am-bouton">Corriger mon quiz</button>
        <button type="button" class="back-btn" onclick="loadPreparationsAutresMatieres('quiz','${Q.ref}')">Recommencer</button>
        ${k < m.quiz.length ? `<button type="button" class="back-btn" onclick="loadPreparationsAutresMatieres('quiz','${m.cle}:${k + 1}')">Quiz suivant →</button>` : ""}
        <span id="am-score" class="am-score"></span>
      </div>
    </form>`;
}

function amCorrigerQuiz(arg) {
  const Q = amQuizDe(arg);
  const form = document.getElementById("am-quiz");
  if (!Q || !form) return;
  const liste = Q.qz.questions;
  let bon = 0, vides = 0;
  liste.forEach((q, i) => {
    const fs = document.getElementById("am-q-" + i);
    const choix = form.querySelector(`input[name="q${i}"]:checked`);
    const rep = choix ? Number(choix.value) : -1;
    if (rep === -1) vides++;
    const ok = rep === q.r;
    if (ok) bon++;
    fs.classList.remove("am-ok", "am-ko");
    fs.classList.add(ok ? "am-ok" : "am-ko");
    fs.querySelectorAll("label").forEach(l => l.classList.toggle("am-bonne", Number(l.dataset.choix) === q.r));
    const f = amFiche(q.f);
    const ex = fs.querySelector(".am-explication");
    ex.hidden = false;
    ex.innerHTML = `<strong>${ok ? "Bravo !" : rep === -1 ? "Pas de réponse." : "À revoir."}</strong> ${escapeHtml(q.e)}
      ${f ? `<a href="#" onclick="loadPreparationsAutresMatieres('sources','${f.id}'); return false;">Revoir la fiche ↗</a>` : ""}`;
  });
  const note20 = Math.round(bon / liste.length * 200) / 10;
  const s = document.getElementById("am-score");
  s.innerHTML = `${bon} / ${liste.length} bonnes réponses, soit <strong>${String(note20).replace(".", ",")} / 20</strong>${vides ? ` (${vides} sans réponse)` : ""}.
    <span id="am-enregistre" class="am-enregistre"></span>`;
  s.scrollIntoView({ block: "center", behavior: "smooth" });
  // Note gardée dans « Mes résultats » : un seul enregistrement par passage du quiz (identifiant d'envoi fixe).
  form.dataset.envoi = form.dataset.envoi || String(Date.now());
  const erreurs = liste.map((q, i) => { const c = form.querySelector(`input[name="q${i}"]:checked`); return c && Number(c.value) === q.r ? 0 : i + 1; }).filter(Boolean);
  const info = document.getElementById("am-enregistre");
  if (!amAcces()) { info.textContent = "Note non enregistrée : ouvre le site avec ton code ZF pour la garder dans Mes résultats."; return; }
  info.textContent = "Enregistrement…";
  amAppel("/am/quiz", { matiere: Q.m.cle, quiz: Q.k, titre: Q.qz.titre, justes: bon, total: liste.length, erreurs, envoi: form.dataset.envoi })
    .then(() => { info.innerHTML = `Note enregistrée dans <a href="#" onclick="loadPreparationsAutresMatieres('resultats'); return false;">Mes résultats</a>.`; })
    .catch(e => { info.textContent = "Note non enregistrée (" + e.message + "). Réessaie en cliquant encore sur « Corriger mon quiz »."; });
}

// --- Exercices : zone de réponse, « Rendre », correction de Claude, puis corrigé officiel ---
function amPageExercices(cle) {
  const m = amMatiere(cle);
  if (!m) return amPageEvaluations();
  const acces = amAcces();
  return `
    ${amRetourEvals()}
    <h2 class="am-titre-page">Exercices-${escapeHtml(m.nom)}</h2>
    <p class="subtitle">${escapeHtml(m.titre)} · ${m.exercices.length} exercices. Prends ton temps : il n'y a pas de limite de temps.
      ${acces ? "Écris ta réponse dans la zone, puis clique sur « Rendre » : Claude te corrige en 2 minutes environ, avec une note sur 20 et ce qu'il te manque. Le corrigé s'ouvre ensuite."
        : "Ouvre le site avec ton code ZF pour rendre tes réponses et être noté. Sans code ZF, fais-les sur le cahier et ouvre le corrigé après."}</p>
    <p class="am-astuce">Pour une construction, écris les étapes avec des mots (« je trace la droite (AO), je reporte la longueur AO… »).</p>
    ${amSchemasMatiere(m)}
    ${m.exercices.map((x, i) => `
      <article class="am-exo" id="am-exo-${i + 1}">
        <h3>Exercice ${i + 1} — ${escapeHtml(x.titre)}</h3>
        <div class="am-enonce">${x.enonce}</div>
        ${acces ? `
        <label class="am-zone-titre" for="am-rep-${i + 1}">Ma réponse</label>
        <textarea id="am-rep-${i + 1}" class="am-zone" rows="7" maxlength="6000" placeholder="1. …&#10;2. …" oninput="amBrouillon('${m.cle}', ${i + 1})"></textarea>
        <div class="am-rendre">
          <button type="button" class="am-bouton" id="am-btn-${i + 1}" onclick="amRendre('${m.cle}', ${i + 1})">Rendre</button>
          <span class="am-statut" id="am-statut-${i + 1}"></span>
        </div>
        <div class="am-retour" id="am-retour-${i + 1}"></div>
        <div class="am-verrou-corr" id="am-verrou-${i + 1}">🔒 Le corrigé s'ouvre quand tu as rendu ta réponse.</div>
        <details class="am-correction" id="am-corr-${i + 1}" hidden><summary>Voir le corrigé</summary>${x.correction}</details>`
        : `<details class="am-correction"><summary>Voir la correction</summary>${x.correction}</details>`}
      </article>`).join("")}`;
}

// Brouillon gardé dans ce navigateur (confort seulement : rien n'est perdu si on change de page avant de rendre).
function amCleBrouillon(cle, n) { return `am-brouillon:${cle}:${n}`; }
function amBrouillon(cle, n) {
  const t = document.getElementById("am-rep-" + n);
  try { localStorage.setItem(amCleBrouillon(cle, n), t.value); } catch (e) { /* stockage indisponible */ }
}

// Correction de Claude : note, texte, points forts, manquements, détail par question.
function amHtmlCorrection(c, valide) {
  const liste = (t, cls) => t && t.length ? `<ul class="${cls}">${t.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>` : "";
  const verdicts = { juste: "✓ juste", partiel: "≈ en partie", faux: "✗ faux", vide: "— non traité" };
  return `
    <div class="am-note"><strong>${amNote(c.note)} / 20</strong><span>${valide ? "correction relue par ton professeur" : "corrigé par Claude"}</span></div>
    ${c.texte ? `<p class="am-texte">${escapeHtml(c.texte)}</p>` : ""}
    ${c.pointsForts && c.pointsForts.length ? `<h4>Ce qui est réussi</h4>${liste(c.pointsForts, "am-forts")}` : ""}
    ${c.manquements && c.manquements.length ? `<h4>Ce qui manque</h4>${liste(c.manquements, "am-manques")}` : `<h4>Ce qui manque</h4><p>Rien : tout y est !</p>`}
    ${c.questions && c.questions.length ? `<details class="am-detail"><summary>Détail par question</summary><table>
      ${c.questions.map(q => `<tr class="am-v-${escapeHtml(q.verdict || "")}"><td>${escapeHtml(q.question)}</td><td>${verdicts[q.verdict] || escapeHtml(q.verdict || "")}</td><td>${escapeHtml(q.commentaire || "")}</td></tr>`).join("")}
    </table></details>` : ""}`;
}

function amHtmlEnvoi(e) {
  const quand = `Rendu ${amDateHeure(e.date)}${e.essai > 1 ? ` (essai ${e.essai})` : ""}`;
  if (e.statut === "corrige" && e.correction) return `<p class="am-quand">${quand}</p>${amHtmlCorrection(e.correction, e.valide)}`;
  if (e.statut === "en_cours") return `<p class="am-quand">${quand}</p><p class="am-attente">⏳ Claude corrige ta réponse (environ 2 minutes). Tu peux rester sur la page ou revenir plus tard dans Mes résultats.</p>`;
  if (e.statut === "en_retard") return `<p class="am-quand">${quand}</p><p class="am-attente">La correction prend plus de temps que prévu. Ton professeur peut la relancer ; ta réponse est bien enregistrée.</p>`;
  return `<p class="am-quand">${quand}</p><p class="am-attente">Ta réponse est enregistrée, mais la correction automatique n'a pas pu démarrer. Ton professeur la verra.</p>`;
}

// Affiche, pour chaque exercice, le dernier rendu et sa correction ; relance la lecture tant qu'une correction est en cours.
function amAfficherEnvois(cle, envois) {
  const m = amMatiere(cle);
  if (!m) return false;
  let attente = false;
  m.exercices.forEach((x, i) => {
    const n = i + 1, zone = document.getElementById("am-retour-" + n);
    if (!zone) return;
    const miens = envois.filter(e => e.matiere === cle && e.exercice === n);
    const dernier = miens[miens.length - 1];
    if (!dernier) return;
    if (dernier.statut === "en_cours") attente = true;
    zone.innerHTML = amHtmlEnvoi(dernier);
    document.getElementById("am-verrou-" + n).hidden = true;
    document.getElementById("am-corr-" + n).hidden = false;
    document.getElementById("am-btn-" + n).textContent = "Rendre une nouvelle version";
    const t = document.getElementById("am-rep-" + n);
    if (t && !t.value) t.value = dernier.reponse || "";
  });
  return attente;
}

function amSonder(cle) {
  clearTimeout(am.sondage);
  if (Date.now() > am.finSondage) return;
  am.sondage = setTimeout(async () => {
    if (!document.getElementById("am-exo-1")) return;   // l'élève a quitté la page
    try {
      const d = await amAppel("/am/etat");
      if (amAfficherEnvois(cle, d.exercices || [])) amSonder(cle);
    } catch (e) { amSonder(cle); }
  }, 15000);
}

async function amChargerExercices(cle) {
  const m = amMatiere(cle);
  if (!m || !amAcces()) return;
  m.exercices.forEach((x, i) => {
    const t = document.getElementById("am-rep-" + (i + 1));
    try { const b = localStorage.getItem(amCleBrouillon(cle, i + 1)); if (t && b) t.value = b; } catch (e) { /* stockage indisponible */ }
  });
  try {
    const d = await amAppel("/am/etat");
    if (amAfficherEnvois(cle, d.exercices || [])) { am.finSondage = Date.now() + 20 * 60000; amSonder(cle); }
  } catch (e) { /* hors ligne : les zones restent utilisables */ }
}

async function amRendre(cle, n) {
  const m = amMatiere(cle), t = document.getElementById("am-rep-" + n), st = document.getElementById("am-statut-" + n), b = document.getElementById("am-btn-" + n);
  const reponse = (t.value || "").trim();
  if (reponse.length < 3) { st.textContent = "Écris ta réponse avant de la rendre."; t.focus(); return; }
  b.disabled = true; st.textContent = "Envoi…";
  try {
    const d = await amAppel("/am/envoyer", { matiere: cle, exercice: n, titre: m.exercices[n - 1].titre, reponse, envoi: String(Date.now()) });
    st.textContent = "Réponse rendue.";
    try { localStorage.removeItem(amCleBrouillon(cle, n)); } catch (e) { /* stockage indisponible */ }
    amAfficherEnvois(cle, [d.envoi]);
    if (d.envoi.statut === "en_cours") { am.finSondage = Date.now() + 20 * 60000; amSonder(cle); }
  } catch (e) { st.textContent = "Pas rendu : " + e.message; }
  b.disabled = false;
}

// --- Mes résultats : notes des quiz et des exercices de l'élève ---
function amPageResultats() {
  if (!amAcces()) return `<p class="subtitle">Ouvre le site avec ton code ZF pour voir tes résultats.</p>`;
  return `<div id="am-resultats"><p class="subtitle">Chargement de tes résultats…</p></div>`;
}

async function amChargerResultats() {
  const z = document.getElementById("am-resultats");
  if (!z) return;
  let d;
  try { d = await amAppel("/am/etat"); } catch (e) { z.innerHTML = `<p class="subtitle">Résultats indisponibles (${escapeHtml(e.message)}). Réessaie dans un moment.</p>`; return; }
  if (!document.getElementById("am-resultats")) return;
  const nom = c => (amMatiere(c) || {}).nom || c;
  const quiz = (d.quiz || []).slice().reverse(), exos = (d.exercices || []).slice().reverse();
  const notes = quiz.map(q => q.note).concat(exos.filter(e => e.statut === "corrige" && e.correction).map(e => e.correction.note));
  const moyenne = notes.length ? Math.round(notes.reduce((a, b) => a + b, 0) / notes.length * 10) / 10 : null;
  const statut = e => e.statut === "corrige" && e.correction ? `<strong>${amNote(e.correction.note)} / 20</strong>` : e.statut === "en_cours" ? "⏳ en correction" : "en attente";
  z.innerHTML = `
    <p class="subtitle">${d.prenom ? escapeHtml(d.prenom) + " · " : ""}${notes.length ? `${notes.length} note${notes.length > 1 ? "s" : ""}, moyenne <strong>${amNote(moyenne)} / 20</strong>` : "Pas encore de note : fais un quiz ou rends un exercice."}</p>
    <h2 class="am-titre-page">Quiz</h2>
    ${quiz.length ? `<table class="am-tableau"><thead><tr><th>Date</th><th>Quiz</th><th>Score</th><th>Note</th><th>À revoir</th></tr></thead><tbody>
      ${quiz.map(q => `<tr><td>${amDateHeure(q.date)}</td><td><a href="#" onclick="loadPreparationsAutresMatieres('quiz','${escapeHtml(q.matiere)}:${q.quiz}'); return false;">${escapeHtml(nom(q.matiere))} ${q.quiz}</a> <small>${escapeHtml(q.titre || "")}</small></td><td>${q.justes} / ${q.total}</td><td><strong>${amNote(q.note)} / 20</strong></td><td>${q.erreurs && q.erreurs.length ? "questions " + q.erreurs.join(", ") : "rien"}</td></tr>`).join("")}
    </tbody></table>` : `<p>Aucun quiz enregistré.</p>`}
    <h2 class="am-titre-page">Exercices</h2>
    ${exos.length ? exos.map(e => `
      <details class="am-exo am-res-exo">
        <summary><span>${escapeHtml(nom(e.matiere))} · exercice ${e.exercice} — ${escapeHtml(e.titre || "")}</span><span class="am-res-note">${statut(e)}</span></summary>
        ${amHtmlEnvoi(e)}
        <h4>Ma réponse</h4><pre class="am-ma-reponse">${escapeHtml(e.reponse || "")}</pre>
        <p><a href="#" onclick="loadPreparationsAutresMatieres('exercices','${escapeHtml(e.matiere)}'); setTimeout(() => { const x = document.getElementById('am-exo-${e.exercice}'); if (x) x.scrollIntoView({ block: 'start' }); }, 80); return false;">Revoir l'exercice et le corrigé ↗</a></p>
      </details>`).join("") : `<p>Aucun exercice rendu.</p>`}`;
  if (exos.some(e => e.statut === "en_cours")) am.sondage = setTimeout(() => { if (document.getElementById("am-resultats")) amChargerResultats(); }, 15000);
}
