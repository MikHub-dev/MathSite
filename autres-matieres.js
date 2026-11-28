// Version : 1.0
// =====================================================================
// ONGLET « PRÉPARATIONS AUX AUTRES MATIÈRES » de la page Pratiquer (pratiquer.js).
//
// Deux pages, choisies par le petit menu en tête de l'onglet :
//   - Sources : les photos des fiches, rangées par matière, avec leur transcription
//     (réponses de l'élève en bleu, annotations du prof en rouge) et leurs liens
//     (codes QR décodés et adresses imprimées), données de autres-matieres-data.js ;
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
    <p class="subtitle">${fiches.length} fiches photographiées (${fiches.reduce((n, f) => n + f.photos.length, 0)} photos), transcrites et classées par matière.
      ${liens} liens à ouvrir${qr ? `, dont ${qr} venant de codes QR` : " (aucun code QR sur ces photos : les liens sont ceux imprimés sur les fiches)"}.</p>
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
        <img src="${escapeHtml(f.photos[0])}" alt="" loading="lazy">
        <span class="am-fiche-titre">${escapeHtml(f.titre)}
          <span class="search-menu-path">${f.photos.length} photo${f.photos.length > 1 ? "s" : ""}${f.liens.length ? ` · ${f.liens.length} lien${f.liens.length > 1 ? "s" : ""}` : ""}</span></span>
      </summary>
      ${liens}
      <div class="am-photos">
        ${f.photos.map((p, i) => `<a href="${escapeHtml(p)}" target="_blank" rel="noopener" title="Ouvrir la photo en grand"><img src="${escapeHtml(p)}" alt="Photo ${i + 1} : ${escapeHtml(f.titre)}" loading="lazy"><span>${escapeHtml(f.nomsPhotos[i])}.jpg</span></a>`).join("")}
      </div>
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
            <a href="#" class="am-bouton" onclick="loadPreparationsAutresMatieres('quiz','${m.cle}'); return false;">Quiz-${escapeHtml(m.nom)} <small>${m.quiz.length} questions</small></a>
            <a href="#" class="am-bouton am-bouton-2" onclick="loadPreparationsAutresMatieres('exercices','${m.cle}'); return false;">Exercices-${escapeHtml(m.nom)} <small>${m.exercices.length} exercices</small></a>
          </div>
          <p class="am-sources">Fiches : ${m.sources.map(id => { const f = amFiche(id); return f ? `<a href="#" onclick="loadPreparationsAutresMatieres('sources','${id}'); return false;" title="${escapeHtml(f.titre)}">${escapeHtml(amCourt(f.titre))}</a>` : ""; }).join(" · ")}</p>
        </div>`).join("")}
    </div>`;
}

// Titre court d'une fiche (avant le premier tiret) pour la liste des fiches d'une évaluation.
function amCourt(titre) { return String(titre).split(/ [–—] /)[0]; }

function amMatiere(cle) { return amEvals().matieres.find(m => m.cle === cle); }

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

function amPageQuiz(cle) {
  const m = amMatiere(cle);
  if (!m) return amPageEvaluations();
  return `
    ${amRetourEvals()}
    <h2 class="am-titre-page">Quiz-${escapeHtml(m.nom)}</h2>
    <p class="subtitle">${escapeHtml(m.titre)} · ${m.quiz.length} questions · une seule bonne réponse par question.</p>
    <form class="am-quiz" id="am-quiz" onsubmit="amCorrigerQuiz('${m.cle}'); return false;">
      ${m.quiz.map((q, i) => `
        <fieldset class="am-q" id="am-q-${i}">
          <legend><span class="am-num">${i + 1}</span> ${escapeHtml(q.q)}</legend>
          ${amMelange(q.c.length).map(j => `<label data-choix="${j}"><input type="radio" name="q${i}" value="${j}"> ${escapeHtml(q.c[j])}</label>`).join("")}
          <div class="am-explication" hidden></div>
        </fieldset>`).join("")}
      <div class="am-quiz-pied">
        <button type="submit" class="am-bouton">Corriger mon quiz</button>
        <button type="button" class="back-btn" onclick="loadPreparationsAutresMatieres('quiz','${m.cle}')">Recommencer</button>
        <span id="am-score" class="am-score"></span>
      </div>
    </form>`;
}

function amCorrigerQuiz(cle) {
  const m = amMatiere(cle);
  const form = document.getElementById("am-quiz");
  if (!m || !form) return;
  let bon = 0, vides = 0;
  m.quiz.forEach((q, i) => {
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
  const note20 = Math.round(bon / m.quiz.length * 200) / 10;
  const s = document.getElementById("am-score");
  s.innerHTML = `${bon} / ${m.quiz.length} bonnes réponses, soit <strong>${String(note20).replace(".", ",")} / 20</strong>${vides ? ` (${vides} sans réponse)` : ""}.`;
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
    ${m.exercices.map((x, i) => `
      <article class="am-exo">
        <h3>Exercice ${i + 1} — ${escapeHtml(x.titre)}</h3>
        <div class="am-enonce">${x.enonce}</div>
        <details class="am-correction"><summary>Voir la correction</summary>${x.correction}</details>
      </article>`).join("")}`;
}
