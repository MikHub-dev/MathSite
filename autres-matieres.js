// Version : 1.1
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
// Le quiz se corrige dans la page (score, bonne réponse, explication, fiche source).
// Les exercices se font sur le cahier ; la correction s'ouvre exercice par exercice.
// À charger après pratiquer.js (remplace loadPreparationsAutresMatieres) et avant nav-history.js.
// =====================================================================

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
  const v = ["sources", "evaluations", "quiz", "exercices"].includes(vue) ? vue : "evaluations";
  const page = v === "sources" ? amPageSources(arg)
    : v === "quiz" ? amPageQuiz(arg)
    : v === "exercices" ? amPageExercices(arg)
    : amPageEvaluations();
  const actif = v === "sources" ? "sources" : "evaluations";
  c.innerHTML = `
    <div class="am">
      <h1>Préparations aux autres matières</h1>
      <nav class="am-menu" aria-label="Pages de Préparations aux autres matières">
        <a href="#" class="${actif === "evaluations" ? "active" : ""}" onclick="loadPreparationsAutresMatieres('evaluations'); return false;">Évaluations</a>
        <a href="#" class="${actif === "sources" ? "active" : ""}" onclick="loadPreparationsAutresMatieres('sources'); return false;">Sources</a>
      </nav>
      ${page}
    </div>`;
  c.scrollTop = 0;
  if (arg && v === "sources") {
    const el = document.getElementById("am-fiche-" + arg);
    if (el) { el.open = true; setTimeout(() => el.scrollIntoView({ block: "start" }), 50); }
  }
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
  s.innerHTML = `${bon} / ${liste.length} bonnes réponses, soit <strong>${String(note20).replace(".", ",")} / 20</strong>${vides ? ` (${vides} sans réponse)` : ""}.`;
  s.scrollIntoView({ block: "center", behavior: "smooth" });
}

// --- Exercices ---
function amPageExercices(cle) {
  const m = amMatiere(cle);
  if (!m) return amPageEvaluations();
  return `
    ${amRetourEvals()}
    <h2 class="am-titre-page">Exercices-${escapeHtml(m.nom)}</h2>
    <p class="subtitle">${escapeHtml(m.titre)} · ${m.exercices.length} exercices à faire sur le cahier, en rédigeant. Ouvre la correction seulement après avoir fini.</p>
    ${amSchemasMatiere(m)}
    ${m.exercices.map((x, i) => `
      <article class="am-exo">
        <h3>Exercice ${i + 1} — ${escapeHtml(x.titre)}</h3>
        <div class="am-enonce">${x.enonce}</div>
        <details class="am-correction"><summary>Voir la correction</summary>${x.correction}</details>
      </article>`).join("")}`;
}
