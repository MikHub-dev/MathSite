// Version : 1.4
// =====================================================================
// PAGE « PRATIQUER » — ouverte par l'item « DM (Devoirs de Maison) » du menu horizontal.
//
// La page a sa propre barre (elle remplace la barre du site tant qu'on est dans Pratiquer) :
//   - deux retours : « ← MathSite » (accueil du site) et « ← FamZakSites » (portail) ;
//   - un menu horizontal : Exercices (par défaut), Évaluations, Concours,
//     Préparations aux concours, Préparations aux autres matières ;
//   - une barre de recherche identique à celle de l'accueil (loupe, + = ET, espace = OU),
//     limitée aux contenus de Pratiquer et à leurs sous-contenus.
//
// Les onglets réutilisent les écrans existants (loadExosFondamentauxHome, loadEvaluationsPage,
// concours.html) : ils s'affichent dans #content comme avant. Le mode Pratiquer est une simple
// classe sur <body> (body.mode-pratiquer, voir pratiquer.css) : la barre du site et le menu de
// gauche sont masqués, la barre de Pratiquer est affichée.
// Les fonctions load…() d'ici sont accrochées par nav-history.js (bouton Retour des fiches).
// À charger après exercices.js et evaluations.js, et AVANT nav-history.js.
// =====================================================================

const PRATIQUER_ONGLETS = [
  { key: "exercices", label: "Exercices", desc: "Les exercices fondamentaux de chaque fiche, avec leur correction." },
  { key: "evaluations", label: "Évaluations", desc: "Les évaluations notées de chaque classe." },
  { key: "concours", label: "Concours", desc: "Les archives du championnat FFJM : sujets, fiches et quiz." },
  { key: "preparations-concours", label: "Préparations aux concours", desc: "L'examen FFJM chronométré : deux sujets par jour, 20 minutes chacun." },
  { key: "autres-matieres", label: "Préparations aux autres matières", desc: "Maths, SVT, Latin : les fiches du cours (Sources) et leurs quiz et exercices (Évaluations)." }
];

let pratiquerOnglet = "exercices";

// --- Barre de la page (créée une fois, juste avant #layout) ---
// Logo animé de Pratiquer (à droite de la barre) : un élève passe un examen sur un banc, le cartable à
// ses pieds, une goutte de sueur au front ; en face, le prof répète ses trois conseils en bulles (cycle de 9 s).
const PRATIQUER_LOGO = `
  <div class="prat-logo">
    <svg viewBox="0 0 330 118" role="img" aria-labelledby="prat-logo-titre">
      <title id="prat-logo-titre">Pratiquer, Devoirs de Maison : un élève passe un examen pendant que son prof lui dit « Pratiquer, pratiquer, pratiquer », « Répéter, répéter, répéter », « Find a way or find excuses »</title>
      <line x1="4" y1="113" x2="326" y2="113" class="pl-sol"/>
      <!-- chaise -->
      <path d="M30 46 V112 M30 80 H62 M60 80 V112" class="pl-chaise"/>
      <!-- cartable aux pieds -->
      <g class="pl-cartable">
        <rect x="92" y="94" width="22" height="18" rx="4"/>
        <path d="M92 101 H114" class="pl-rabat"/>
        <path d="M98 94 v-4 h10 v4" class="pl-poignee"/>
      </g>
      <!-- banc d'examen -->
      <path d="M78 74 H150 M86 76 V112 M142 76 V112" class="pl-banc"/>
      <rect x="100" y="70" width="30" height="4" rx="1" class="pl-copie"/>
      <!-- élève -->
      <g class="pl-eleve">
        <path d="M48 52 L52 80" class="pl-buste"/>
        <path d="M52 80 H82 V111 H90" class="pl-jambe"/>
        <g class="pl-bras"><path d="M50 58 L74 66 L104 69"/><path d="M104 69 L110 61" class="pl-crayon"/></g>
        <circle cx="48" cy="38" r="11" class="pl-tete"/>
        <path d="M37 35 Q42 24 56 28 Q60 31 59 36" class="pl-cheveux"/>
        <circle cx="54" cy="39" r="1.4" class="pl-oeil"/>
        <path d="M51 44 q3 1.5 5 -0.5" class="pl-bouche"/>
        <path class="pl-goutte" d="M57 31 q2.2 3.2 0 4.6 q-2.2 -1.4 0 -4.6z"/>
      </g>
      <!-- prof -->
      <g class="pl-prof">
        <path d="M286 54 V86 M286 86 L278 112 M286 86 L294 112" class="pl-corps"/>
        <path d="M286 62 L300 78" class="pl-bras-repos"/>
        <g class="pl-index"><path d="M286 62 L268 54 L262 44"/></g>
        <circle cx="286" cy="40" r="11" class="pl-tete-prof"/>
        <path d="M276 36 h8 M276 36 a3 3 0 1 0 6 0" class="pl-lunettes"/>
        <path d="M277 46 q3 2 6 0" class="pl-bouche-prof"/>
      </g>
      <!-- bulles -->
      <g class="pl-bulle">
        <path d="M76 2 H266 a8 8 0 0 1 8 8 V26 a8 8 0 0 1 -8 8 H262 L272 46 L246 34 H76 a8 8 0 0 1 -8 -8 V10 a8 8 0 0 1 8 -8z"/>
        <text x="171" y="23" class="pl-mot pl-m1">Pratiquer, pratiquer, pratiquer !</text>
        <text x="171" y="23" class="pl-mot pl-m2">Répéter, répéter, répéter !</text>
        <text x="171" y="23" class="pl-mot pl-m3">Find a way or find excuses.</text>
      </g>
    </svg>
  </div>`;

function pratiquerBarre() {
  let bar = document.getElementById("pratiquer-bar");
  if (bar) return bar;
  bar = document.createElement("header");
  bar.id = "pratiquer-bar";
  bar.innerHTML = `
    <div class="prat-gauche">
      <div class="prat-retours">
        <a href="#" class="prat-retour" onclick="quitterPratiquer(); return false;" title="Retour à l'accueil de MathSite">&larr; MathSite</a>
        <a href="https://famzak.github.io/" class="prat-retour" title="Retour à FamZakSites">&larr; FamZakSites</a>
      </div>
      <nav class="prat-onglets" aria-label="Rubriques de Pratiquer">
        ${PRATIQUER_ONGLETS.map(o => `<a href="#" data-prat="${o.key}" onclick="loadPratiquer('${o.key}'); return false;">${escapeHtml(o.label)}</a>`).join("")}
        <div class="nav-search open" id="prat-search-box">
          <button type="button" id="prat-search-toggle" class="search-toggle" onclick="document.getElementById('prat-search').focus()" aria-controls="prat-search" aria-label="Rechercher dans Pratiquer" title="Rechercher dans Pratiquer">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>
          </button>
          <input id="prat-search" placeholder="Rechercher dans Pratiquer…" title="+ = ET, espace = OU" aria-label="Rechercher dans Pratiquer" autocomplete="off" />
        </div>
      </nav>
    </div>
    ${PRATIQUER_LOGO}`;
  const layout = document.getElementById("layout");
  layout.parentNode.insertBefore(bar, layout);
  return bar;
}

function entrerPratiquer(onglet) {
  pratiquerBarre();
  document.body.classList.add("mode-pratiquer");
  if (onglet) pratiquerOnglet = onglet;
  const bar = document.getElementById("pratiquer-bar");
  if (bar) document.documentElement.style.setProperty("--prat-h", bar.offsetHeight + "px");
  document.querySelectorAll("#pratiquer-bar [data-prat]").forEach(a =>
    a.classList.toggle("active", a.dataset.prat === pratiquerOnglet));
  if (typeof setActiveNav === "function") setActiveNav("dm");
}

function sortirPratiquer() {
  document.body.classList.remove("mode-pratiquer");
}

function quitterPratiquer() {
  sortirPratiquer();
  if (typeof setApp === "function") setApp("mathsite");
  if (typeof sidebarForNav === "function") sidebarForNav("home");
  loadHome();
}

// --- Onglets ---
function loadPratiquer(onglet) {
  const o = PRATIQUER_ONGLETS.find(x => x.key === onglet) ? onglet : "exercices";
  entrerPratiquer(o);
  pratiquerFermerRecherche();
  if (o === "exercices") loadExosFondamentauxHome();
  else if (o === "evaluations") loadEvaluationsPage();
  else if (o === "concours") loadPratiquerConcours();
  else if (o === "preparations-concours") loadPreparationsConcours();
  else loadPreparationsAutresMatieres();
  // Les écrans réutilisés marquent leur propre rubrique : on garde l'onglet de Pratiquer.
  entrerPratiquer(o);
}

// Concours : la page des archives FFJM, affichée dans Pratiquer (cadre pleine hauteur).
// `url` (facultatif) ouvre directement une page ou une partie de page de concours/.
function loadPratiquerConcours(url) {
  entrerPratiquer("concours");
  const c = document.getElementById("content");
  if (!c) return;
  const src = /^concours(\.html|\/[\w.-]+\.html)(#[\w-]*)?$/.test(url || "") ? url : "concours.html";
  c.innerHTML = `
    <div class="prat-concours">
      <div class="prat-concours-head">
        <h1>Concours</h1>
        <a class="prat-lien" href="${escapeHtml(src)}" target="_blank" rel="noopener">Ouvrir dans un nouvel onglet ↗</a>
      </div>
      <iframe class="prat-cadre" src="${escapeHtml(src)}" title="Archives des concours FFJM" onload="pratiquerCadreCharge(this)"></iframe>
    </div>`;
}

// Dans le cadre, l'en-tête de concours.html (« Alpha Omega Math », « ← Retour au site ») ferait
// doublon avec la barre de Pratiquer : on le masque. Un lien vers l'accueil du site, depuis
// concours.html ou une fiche de concours/, ramène à MathSite dans la fenêtre principale.
function pratiquerCadreCharge(frame) {
  let doc;
  try { doc = frame.contentDocument; } catch (err) { return; }
  if (!doc || !doc.body) return;
  if (/\/concours\.html$/.test(doc.location.pathname)) {
    const h = doc.querySelector("body > header");
    if (h) h.style.display = "none";
  }
  doc.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || !/(^|\/)index\.html(#.*)?$/.test(a.getAttribute("href"))) return;
    e.preventDefault();
    quitterPratiquer();
  });
}

// Préparations aux concours : l'examen FFJM (examen-ffjm.js) quand il est chargé.
function loadPreparationsConcours() {
  entrerPratiquer("preparations-concours");
  if (typeof afficherExamenFFJM === "function") { afficherExamenFFJM(); return; }
  const c = document.getElementById("content");
  if (!c) return;
  c.innerHTML = `
    <h1>Préparations aux concours</h1>
    <p class="subtitle">L'examen FFJM chronométré arrive ici : deux sujets par jour, 20 minutes chacun.</p>`;
}

function loadPreparationsAutresMatieres() {
  entrerPratiquer("autres-matieres");
  const c = document.getElementById("content");
  if (!c) return;
  c.innerHTML = `
    <h1>Préparations aux autres matières</h1>
    <p class="subtitle">Aucune préparation n'est encore publiée ici.</p>
    <div class="prat-vide">Les préparations des autres matières apparaîtront dans cette rubrique.</div>`;
}

// --- Sortie automatique du mode quand un écran du site est rouvert (Retour, liens internes) ---
["loadHome", "loadMscPage", "loadEtudes", "loadCorrespondanceTable", "loadBanqueImages",
 "loadAxiomesPage", "loadSpecialisation", "loadDictionnaires"].forEach(nom => {
  const f = window[nom];
  if (typeof f !== "function") return;
  window[nom] = function () { sortirPratiquer(); return f.apply(this, arguments); };
});

// =====================================================================
// RECHERCHE LIMITÉE À PRATIQUER
// Même règle que la barre du site (parseSearchQuery : espace = OU, + = ET) et même affichage
// (extraits surlignés, groupes, « Afficher plus »). Familles cherchées : les onglets, les
// exercices (titre de la fiche + énoncés), les évaluations (titre, chapitre, consignes), les pages
// de concours (recherche-pages.json) et les préparations.
// =====================================================================
let pratiquerIndex = null;

function pratiquerEntree(list, e) {
  e.n = list.length;
  e.hay = normalizeForSearch(e.label);
  e.deep = normalizeForSearch([e.label].concat((e.fields || []).map(f => f.text)).join("\n"));
  list.push(e);
}

function pratiquerTexte(html) {
  return String(html || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

function construirePratiquerIndex() {
  const list = [];

  // 1) Les onglets
  PRATIQUER_ONGLETS.forEach(o => pratiquerEntree(list, {
    group: "onglets", kind: "onglet", label: o.label, tag: "Pratiquer", tagClass: "tag-theme",
    path: o.desc, run: () => loadPratiquer(o.key)
  }));

  // 2) Exercices : fiches d'Études, chapitres de Spécialisation, notions complémentaires
  const enonces = exos => (exos || []).map((x, i) => ({ label: "Exercice " + (i + 1), text: pratiquerTexte(x.enonce) }));
  try {
    const E = exofCollecteEtudes();
    const FE = window.FICHE_EXERCICES || {};
    E.niveaux.forEach(niv => niv.classes.forEach(cl => cl.chapitres.forEach(ch => ch.items.forEach(it => {
      pratiquerEntree(list, {
        group: "exercices", label: it.title, tag: niv.label, tagClass: niveauTagClass(niv.key),
        path: `Exercices › ${cl.label} › ${ch.label}`,
        fields: enonces(FE[mathsiteFicheKey(niv.key, it.id)]),
        run: () => { entrerPratiquer("exercices"); goToExosFicheEtudes(niv.key, cl.key, ch.key, it.id, it.title); }
      });
    }))));
  } catch (err) { console.warn("Pratiquer : index des fiches d'exercices incomplet", err); }
  (window.FORMULES_CHAPTERS || []).forEach(ch => {
    const exos = (window.CHAPTER_EXERCICES || {})[ch.id];
    if (!exofNbExos(exos)) return;
    pratiquerEntree(list, {
      group: "exercices", label: `Ch. ${ch.num} — ${ch.title}`, tag: "Spécialisation", tagClass: "tag-formules",
      path: "Exercices › Spécialisation", fields: enonces(exos),
      run: () => { entrerPratiquer("exercices"); goToExosFiche("chapter", ch.id); }
    });
  });
  (typeof notions !== "undefined" ? notions : []).forEach(n => {
    const exos = (window.NOTION_EXERCICES || {})[n.id];
    if (!exofNbExos(exos)) return;
    pratiquerEntree(list, {
      group: "exercices", label: n.title, tag: NIVEAU_LABELS[n.niveau] || "Notion", tagClass: niveauTagClass(n.niveau),
      path: `Exercices › Notions complémentaires › ${n.category || ""}`, fields: enonces(exos),
      run: () => { entrerPratiquer("exercices"); goToExosFiche("notion", n.id); }
    });
  });

  // 3) Évaluations : titre, chapitre et consignes (jamais les questions : certaines ne sont pas
  // encore ouvertes, et leur contenu ne s'affiche que dans l'espace de la classe).
  const EV = window.EVALUATIONS || {};
  Object.keys(EV).sort().reverse().forEach(annee => Object.keys(EV[annee]).forEach(classe => {
    (EV[annee][classe] || []).forEach(ev => pratiquerEntree(list, {
      group: "evaluations", label: ev.titre, tag: classe, tagClass: "tag-theme",
      path: `Évaluations › ${annee} › ${classe}${ev.chapitre ? " › " + ev.chapitre : ""}`,
      fields: [{ label: "Chapitre", text: ev.chapitre || "" }, { label: "Consignes", text: pratiquerTexte(ev.consignes) }],
      run: () => { entrerPratiquer("evaluations"); openEvaluation(annee, classe, ev.id); }
    }));
  }));

  // 4) Préparations aux concours (description publique de l'examen, jamais ses sujets)
  pratiquerEntree(list, {
    group: "preparations", label: "Examen FFJM chronométré", tag: "Préparations", tagClass: "tag-theme",
    path: "Préparations aux concours",
    fields: [{ label: "Texte", text: "Examen FFJM 5e et Seconde : deux sujets par jour, 20 minutes chronométrées, correction par Claude, méthodes Claude, Gemini et Copilot, profil de raisonnement." }],
    run: () => loadPratiquer("preparations-concours")
  });

  // 5) Préparations aux autres matières : fiches (titre + transcription) et évaluations
  (window.AUTRES_MATIERES_FICHES || []).forEach(f => pratiquerEntree(list, {
    group: "preparations", label: f.titre, tag: { maths: "Maths", svt: "SVT", latin: "Latin" }[f.matiere] || "Autre", tagClass: "tag-theme",
    path: "Préparations aux autres matières › Sources",
    fields: [{ label: "Transcription", text: pratiquerTexte(f.html) }],
    run: () => loadPreparationsAutresMatieres("sources", f.id)
  }));
  ((window.AUTRES_MATIERES_EVALUATIONS || {}).matieres || []).forEach(m => {
    m.quiz.forEach((qz, k) => pratiquerEntree(list, {
      group: "preparations", label: `Quiz-${m.nom} ${k + 1} : ${qz.titre}`, tag: m.nom, tagClass: "tag-theme",
      path: "Préparations aux autres matières › Évaluations",
      fields: [{ label: "Thème", text: m.titre }, { label: "Questions", text: qz.questions.map(q => q.q).join(" ") }],
      run: () => loadPreparationsAutresMatieres("quiz", `${m.cle}:${k + 1}`)
    }));
    pratiquerEntree(list, {
      group: "preparations", label: "Exercices-" + m.nom, tag: m.nom, tagClass: "tag-theme",
      path: "Préparations aux autres matières › Évaluations", fields: m.exercices.map(x => ({ label: x.titre, text: pratiquerTexte(x.enonce) })),
      run: () => loadPreparationsAutresMatieres("exercices", m.cle)
    });
  });
  if ((window.AUTRES_MATIERES_EVALUATIONS || {}).matieres) pratiquerEntree(list, {
    group: "preparations", label: "Mes résultats (quiz et exercices notés)", tag: "Notes", tagClass: "tag-theme",
    path: "Préparations aux autres matières › Mes résultats", fields: [{ label: "Contenu", text: "notes sur 20, corrections de Claude, points forts, manquements" }],
    run: () => loadPreparationsAutresMatieres("resultats")
  });
  return list;
}

function pratiquerGetIndex() {
  if (!pratiquerIndex) pratiquerIndex = construirePratiquerIndex();
  return pratiquerIndex;
}

let pratiquerPagers = {};

function pratiquerLigne(e, parsed) {
  const snippet = parsed ? buildDeepSnippet(e, parsed) : "";
  const attrs = e.url
    ? `onclick="loadPratiquerConcours('${escapeHtml(e.url)}')"`
    : `onclick="pratiquerOuvrir(${e.n})"`;
  return `
    <div class="search-menu-item" ${attrs}>
      <span class="card-niveau-tag ${e.tagClass || "tag-theme"}">${escapeHtml(e.tag)}</span>
      <span class="search-menu-text">
        <span class="search-menu-label">${escapeHtml(e.label)}</span>
        ${e.path ? `<span class="search-menu-path">${escapeHtml(e.path)}</span>` : ""}
        ${snippet ? `<span class="search-menu-snippet">${snippet}</span>` : ""}
      </span>
    </div>`;
}

function pratiquerGroupe(id, titre, hits, parsed) {
  const shown = Math.min(SEARCH_PAGE_SIZE, hits.length);
  pratiquerPagers[id] = { hits, shown, parsed };
  return `
    <h2 class="search-group-title" id="prat-grp-${id}">${escapeHtml(titre)} <span class="search-group-count">${hits.length}</span></h2>
    <div class="search-menu-list" id="prat-list-${id}">${hits.slice(0, shown).map(h => pratiquerLigne(h, parsed)).join("")}</div>
    ${hits.length > shown ? `<button class="back-btn search-more" id="prat-more-${id}" onclick="pratiquerPlus('${id}')">Afficher plus (${hits.length - shown} restants)</button>` : ""}`;
}

function pratiquerPlus(id) {
  const p = pratiquerPagers[id];
  const list = document.getElementById(`prat-list-${id}`);
  if (!p || !list) return;
  const next = Math.min(p.shown + SEARCH_PAGE_SIZE, p.hits.length);
  list.insertAdjacentHTML("beforeend", p.hits.slice(p.shown, next).map(h => pratiquerLigne(h, p.parsed)).join(""));
  p.shown = next;
  const btn = document.getElementById(`prat-more-${id}`);
  if (btn) { if (next >= p.hits.length) btn.remove(); else btn.textContent = `Afficher plus (${p.hits.length - next} restants)`; }
}

function pratiquerOuvrir(n) {
  const e = pratiquerGetIndex()[n];
  if (e && e.run) e.run();
}

function pratiquerAller(id) {
  const el = document.getElementById(`prat-grp-${id}`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showPratiquerResults(rawQuery) {
  const c = document.getElementById("content");
  if (!c) return;
  entrerPratiquer();
  const q = rawQuery.trim();
  const parsed = parseSearchQuery(q);
  const idx = pratiquerGetIndex();
  const par = g => searchFicheEntries(idx.filter(e => e.group === g), parsed);
  const concours = pageSearchIndex
    ? searchFicheEntries(pageSearchIndex.filter(e => /^concours/.test(e.url)), parsed)
    : [];
  if (!pageSearchIndex) {
    loadPageSearchIndex().then(() => {
      const input = document.getElementById("prat-search");
      if (input && input.value === rawQuery) showPratiquerResults(rawQuery);
    });
  }
  const groupes = [
    ["onglets", "Rubriques de Pratiquer", searchMenuEntries(idx.filter(e => e.group === "onglets"), parsed)],
    ["exercices", "Exercices", par("exercices")],
    ["evaluations", "Évaluations", par("evaluations")],
    ["concours", "Concours", concours],
    ["preparations", "Préparations", par("preparations")]
  ].filter(g => g[2].length);
  pratiquerPagers = {};
  const total = groupes.reduce((s, g) => s + g[2].length, 0);
  let body = groupes.map(g => pratiquerGroupe(g[0], g[1], g[2], parsed)).join("");
  if (!total) body = `<div id="results"><p class="empty">${pageSearchIndex ? "Aucun résultat" : "Recherche en cours dans les concours… Aucun résultat pour l'instant"} pour « ${escapeHtml(q)} » dans Pratiquer.</p></div>`;
  else if (!pageSearchIndex) body += `<p class="subtitle">Recherche en cours dans les concours…</p>`;
  const jumps = groupes.length > 1
    ? `<p class="search-jumps">Aller à : ${groupes.map(g => `<a href="#" onclick="pratiquerAller('${g[0]}'); return false;">${escapeHtml(g[1])} (${g[2].length})</a>`).join("")}</p>`
    : "";
  c.innerHTML = `
    <h1>Résultats de recherche dans Pratiquer</h1>
    <p class="subtitle">« ${escapeHtml(q)} » — ${total} résultat(s)</p>
    ${jumps}
    ${body}`;
  c.scrollTop = 0;
}

// --- Loupe de Pratiquer (même comportement que celle du site) ---
function pratiquerSetRecherche(open) {
  const box = document.getElementById("prat-search-box");
  const btn = document.getElementById("prat-search-toggle");
  const input = document.getElementById("prat-search");
  if (!box || !btn || !input) return;
  // La barre de recherche reste toujours visible (juste après le dernier onglet).
  box.classList.add("open");
  if (open) input.focus();
}
function pratiquerToggleRecherche() {
  const box = document.getElementById("prat-search-box");
  pratiquerSetRecherche(!(box && box.classList.contains("open")));
}
function pratiquerFermerRecherche() {
  const input = document.getElementById("prat-search");
  if (input) input.value = "";
  pratiquerSetRecherche(false);
}

document.addEventListener("input", e => {
  if (e.target.id !== "prat-search") return;
  const raw = e.target.value;
  if (!raw.trim()) { loadPratiquer(pratiquerOnglet); pratiquerSetRecherche(true); return; }
  showPratiquerResults(raw);
});
document.addEventListener("pointerdown", e => {
  const input = document.getElementById("prat-search");
  if (!input || (e.target.closest && e.target.closest("#prat-search-box"))) return;
  input.value = "";
  pratiquerSetRecherche(false);
});
document.addEventListener("keydown", e => {
  if (e.target.id !== "prat-search") return;
  if (e.key === "Escape") {
    pratiquerFermerRecherche();
    const btn = document.getElementById("prat-search-toggle");
    if (btn) btn.focus();
  }
});

// Hauteur de la barre de Pratiquer (elle varie avec la largeur) : la zone de contenu prend le reste de l'écran.
window.addEventListener("resize", () => {
  const bar = document.getElementById("pratiquer-bar");
  if (bar && document.body.classList.contains("mode-pratiquer")) document.documentElement.style.setProperty("--prat-h", bar.offsetHeight + "px");
});
