// Version : 3.0
// --- Page « Évaluations » (menu horizontal) ---
// Données : evaluations-data.js, généré par outils/compiler-evaluations.mjs à partir des dossiers
// evaluations/, notes/ et eleves/, fournit window.EVALUATIONS, window.EVAL_NOTES et window.EVAL_ELEVES.
// Les évaluations n'ont pas de date limite. Statuts : « Ouverte » (pas de copie à corriger),
// « En attente » (copie reçue, pas encore corrigée), « Fermée » (copies corrigées, corrigé publié).
// Les copies sont corrigées quand l'enseignant le demande (espace enseignant, skill
// correction-evaluation) ; l'évaluation est fermée dès que tous les élèves inscrits sont corrigés.
// L'élève voit alors sa note, le détail par question (sa réponse, les points, une remarque) et le corrigé.
// Les résultats de classe (moyenne, répartition) ne s'affichent qu'à partir de EVAL_MIN_STATS inscrits.
// Chaque élève a un code personnel remis à la main ; le site ne publie que les EMPREINTES SHA-256
// des codes, jamais les noms ni les codes eux-mêmes. L'empreinte est calculée avec la classe
// (sel + classe + ":" + code) : un code n'est valable que dans la classe pour laquelle il a été créé.
// Envoi (réponses et demandes d'amélioration) : si EVAL_CONFIG.workerUrl est renseigné, les envois
// partent vers le Worker Cloudflare (dossier worker/), protégé par Turnstile ; sinon le site ouvre
// la messagerie de l'élève (mailto:) avec le message déjà rédigé.
// Page d'accueil : deux vignettes indépendantes (5e, Seconde), chacune avec la moyenne de la classe
// dans son titre et son propre champ de code. Le code est mémorisé par classe ; une fois accepté, la
// vignette de la classe occupe toute la largeur et devient l'espace de travail de l'élève.
// Page « Méthode de correction » (loadMethodeCorrectionPage) : méthode française appliquée par
// le skill correction-evaluation, méthode américaine pour comparaison.
// La page n'utilise pas le menu de gauche : il est rétracté, comme pour MSC ou Correspondances.
// Espace enseignant (loadAdministrationPage) : lance l'agent via le Worker (mot de passe + Turnstile)
// et affiche ses derniers passages ; le mot de passe n'est gardé que pour la session du navigateur.
// Depuis le 01/12/2026, MathSite n'a plus de bouton « Espace enseignant » : cet outil s'ouvre dans l'espace
// enseignant unique de FamZakSites (RoutineSite/espace-enseignant.html, lien du menu du portail), qui charge
// ce fichier, evaluations-data.js et evaluations.css. Garder ces fonctions globales (loadAdministrationPage,
// openEvaluation, evalImprimerCopie, evalMotDePasseAdmin, evalEcrireMotDePasseAdmin, loadEvaluationsPage).
// Impression (evalImprimerCopie) : bouton « Imprimer » de l'espace enseignant, en face de chaque copie
// corrigée ; ouvre la fenêtre d'impression du navigateur. Mise en page : evalImpressionHtml.

const EVAL_CONFIG = {
  depot: "MikHub-dev/MathSite",                // Dépôt GitHub : liens vers les réponses des élèves (issues)
  emailContact: "",                           // Mode sans Worker uniquement : adresse qui reçoit les messages
  workerUrl: "https://mathsite-formulaires.mikhub-dev.workers.dev",  // Worker Cloudflare (dossier worker/)
  turnstileSiteKey: "0x4AAAAAAFETfuoUgTaETXuv",  // Clé de site Cloudflare Turnstile (publique)
  sel: "mathsite:",                            // Identique à SEL dans outils/creer-codes.mjs et dans le Worker
};

const EVAL_CLASSES = [
  { key: "5e", label: "5e", niveau: "Collège" },
  { key: "seconde", label: "Seconde", niveau: "Lycée" },
];

const EVAL_STORAGE_CODE = "mathsite-code-eleve";
// Rappel affiché au début de chaque fiche d'évaluation (texte de l'enseignant).
const EVAL_RAPPEL_METHODE = "Pour des exercices de niveau 3, pensez à mettre le problème en contexte, justifiez les calculs surtout lorsque plusieurs notions sont combinées, rédigez correctement, citez des propriétés, montrez la cohérence de votre raisonnement.";
const EVAL_NIVEAUX = { 1: "N1 - Application directe", 2: "N2 - Entraînement", 3: "N3 - Approfondissement" };
const EVAL_MIN_STATS = 3;   // en dessous, la moyenne de classe révélerait les notes individuelles
const EVAL_STORAGE_ENVOIS = "mathsite-envois-evaluations";

let evalEtat = { annee: null, classe: "5e" };
let evalTurnstileJeton = null;
let evalTurnstileWidget = null;
let evalRendu = 0;         // numéro du dernier affichage demandé : un affichage asynchrone dépassé s'abandonne
let evalApresCode = null;   // ce qu'il faut réafficher une fois un code validé
let evalTurnstileEnAttente = null;   // conteneur à remplir dès que le script Turnstile est chargé

// ---------- Données ----------
function evalAnnees() {
  return Object.keys(window.EVALUATIONS || {}).sort().reverse();
}
function evalAnneeCourante() {
  const annees = evalAnnees();
  if (!evalEtat.annee || !annees.includes(evalEtat.annee)) evalEtat.annee = annees[0] || null;
  return evalEtat.annee;
}
function evalListe(annee, classe) {
  return ((window.EVALUATIONS || {})[annee] || {})[classe] || [];
}
function evalTrouver(annee, classe, id) {
  return evalListe(annee, classe).find(e => e.id === id) || null;
}
function evalNotes(annee, classe, id) {
  const n = (((window.EVAL_NOTES || {})[annee] || {})[classe] || {})[id];
  return n && n.notes && Object.keys(n.notes).length ? n : null;
}
function evalStatsVisibles(annee, classe) {
  return evalInscrits(annee, classe).length >= EVAL_MIN_STATS;
}
function evalLabelClasse(classe) {
  const k = EVAL_CLASSES.find(c => c.key === classe);
  return k ? k.label : classe;
}
function evalAujourdhui() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
// ouverte : réponses acceptées (pas de date limite) ; cloturee : fermée, corrigé publié,
// plus de réponses acceptées. (« En attente » dépend des copies reçues : espace enseignant et KPI.)
function evalStatut(annee, classe, ev) {
  return ev.cloturee === true || ev.corrige ? "cloturee" : "ouverte";
}
// Statistiques d'une évaluation, en notes ramenées sur 20 (bonus compris).
function evalStats(n, total) {
  const vals = Object.values(n.notes).map(x => evalNoteCopie20(x, total));
  const tranches = [0, 0, 0, 0];
  vals.forEach(v => { tranches[Math.min(3, Math.floor(v / 20 * 4))]++; });
  return {
    n: vals.length,
    moyenne: vals.reduce((a, b) => a + b, 0) / vals.length,
    min: Math.min(...vals),
    max: Math.max(...vals),
    tranches,
  };
}

// ---------- Formats ----------
function evalDate(iso, avecAnnee) {
  const [y, m, d] = iso.split("-").map(Number);
  const opts = avecAnnee ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" };
  const texte = new Date(y, m - 1, d).toLocaleDateString("fr-FR", opts);
  return d === 1 ? texte.replace(/^1 /, "1er ") : texte;
}
function evalNombre(x) {
  return String(Math.round(x * 100) / 100).replace(".", ",");
}
// Toutes les notes s'affichent sur 20 : la note enregistrée (sur le barème de l'évaluation, 10 points
// en général) est ramenée sur 20, soit doublée pour un barème de 10. Les points par question restent
// ceux du barème.
function evalSur20(note, total) {
  return Math.round(note * 20 / total * 10) / 10;
}
function evalNote20(note, total) {
  return `${evalNombre(evalSur20(note, total))}/20`;
}
// Question bonus : un QCM facultatif (« bonus »: true), hors barème, qui ajoute EVAL_BONUS point à la
// note sur 20 s'il est juste (20,5/20 possible). Ses points obtenus sont dans la note, champ « bonus ».
const EVAL_BONUS = 0.5;
function evalBonusObtenu(n) {
  return n && n.bonus && typeof n.bonus.points === "number" ? n.bonus.points : 0;
}
// Note d'une copie ramenée sur 20, bonus compris.
function evalNoteCopie20(n, total) {
  return Math.round((n.note * 20 / total + evalBonusObtenu(n)) * 10) / 10;
}
function evalNoteCopieTexte(n, total) {
  return `${evalNombre(evalNoteCopie20(n, total))}/20`;
}
// Numéro affiché des questions : le bonus n'est pas numéroté.
function evalNumeroQuestion(ev, q) {
  return q.bonus ? "Question bonus" : `Question ${ev.questions.filter(x => !x.bonus).indexOf(q) + 1}`;
}
function evalPoints(p) {
  return `${evalNombre(p)} point${p > 1 ? "s" : ""}`;
}

// ---------- Codes ZF ----------
function evalNormaliserCode(s) {
  return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}
function evalFormaterCode(n) {
  // Codes aléatoires de 8 caractères affichés ABCD-EFGH ; les codes choisis (ex. MARCZA) tels quels.
  return n.length === 8 ? n.slice(0, 4) + "-" + n.slice(4) : n;
}
// Nom affiché à la place du code ZF : le prénom déchiffré par famzak-verrou.js (jamais le code lui-même).
function evalNomAffiche(code) {
  const V = window.FamZakVerrou;
  return (V && V.nom && code && V.nom(code)) || null;
}
async function evalEmpreinte(code, classe) {
  const texte = `${EVAL_CONFIG.sel}${classe}:${evalNormaliserCode(code)}`;
  if (window.crypto && crypto.subtle) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) { /* contexte non sécurisé : calcul en JavaScript ci-dessous */ }
  }
  return evalSha256(texte);
}
function evalInscrits(annee, classe) {
  return (((window.EVAL_ELEVES || {})[annee] || {})[classe]) || [];
}
// Le code est-il valable dans cette classe ? Renvoie son empreinte, ou null.
async function evalEmpreinteDansClasse(annee, classe, code) {
  const h = await evalEmpreinte(code, classe);
  return evalInscrits(annee, classe).includes(h) ? h : null;
}
// Classe pour laquelle ce code a été créé (null si aucune).
async function evalClasseDuCode(annee, code) {
  for (const k of EVAL_CLASSES) {
    if (await evalEmpreinteDansClasse(annee, k.key, code)) return k.key;
  }
  return null;
}
// Codes mémorisés par classe : un même appareil peut servir à l'élève de 5e et à celui de Seconde.
function evalCleCode(classe) {
  return `${EVAL_STORAGE_CODE}:${classe}`;
}
function evalLireCode(classe) {
  try { return localStorage.getItem(evalCleCode(classe)) || ""; } catch (e) { return ""; }
}
function evalEcrireCode(classe, code) {
  try { code ? localStorage.setItem(evalCleCode(classe), code) : localStorage.removeItem(evalCleCode(classe)); } catch (e) {}
}
// Versions précédentes : un seul code mémorisé, sans classe ; on le range dans sa classe.
async function evalMigrerCode(annee) {
  let ancien = "";
  try {
    ancien = localStorage.getItem(EVAL_STORAGE_CODE) || "";
    if (ancien) localStorage.removeItem(EVAL_STORAGE_CODE);
  } catch (e) { return; }
  if (!ancien) return;
  const classe = await evalClasseDuCode(annee, ancien);
  if (classe && !evalLireCode(classe)) evalEcrireCode(classe, ancien);
}
function evalEnvoi(annee, classe, id) {
  try { return (JSON.parse(localStorage.getItem(EVAL_STORAGE_ENVOIS)) || {})[`${annee}/${classe}/${id}`] || null; }
  catch (e) { return null; }
}
function evalMarquerEnvoi(annee, classe, id) {
  try {
    const envois = JSON.parse(localStorage.getItem(EVAL_STORAGE_ENVOIS)) || {};
    envois[`${annee}/${classe}/${id}`] = new Date().toISOString();
    localStorage.setItem(EVAL_STORAGE_ENVOIS, JSON.stringify(envois));
  } catch (e) {}
}

// SHA-256 en JavaScript pur, utilisé si crypto.subtle est indisponible (certaines ouvertures en file://).
function evalSha256(message) {
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const H = [], K = [];
  const frac = x => ((x - Math.floor(x)) * 4294967296) >>> 0;
  const estPremier = p => { for (let d = 2; d * d <= p; d++) if (p % d === 0) return false; return true; };
  for (let n = 2, i = 0; i < 64; n++) {
    if (!estPremier(n)) continue;
    if (i < 8) H[i] = frac(Math.pow(n, 1 / 2));
    K[i++] = frac(Math.pow(n, 1 / 3));
  }
  const octets = Array.from(new TextEncoder().encode(message));
  const bits = octets.length * 8;
  octets.push(0x80);
  while (octets.length % 64 !== 56) octets.push(0);
  const haut = Math.floor(bits / 4294967296), bas = bits >>> 0;
  for (let i = 3; i >= 0; i--) octets.push((haut >>> (i * 8)) & 255);
  for (let i = 3; i >= 0; i--) octets.push((bas >>> (i * 8)) & 255);
  for (let off = 0; off < octets.length; off += 64) {
    const w = new Array(64);
    for (let i = 0; i < 16; i++) {
      const j = off + 4 * i;
      w[i] = ((octets[j] << 24) | (octets[j + 1] << 16) | (octets[j + 2] << 8) | octets[j + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i] + v) >>> 0; });
  }
  return H.map(x => x.toString(16).padStart(8, "0")).join("");
}

// ---------- Page liste ----------
// classe : "5e" ou "seconde" ouvre l'espace de cette classe (si son code est mémorisé) ;
// "" revient aux deux vignettes ; sans argument, l'affichage en cours est conservé.
async function loadEvaluationsPage(classe) {
  const c = document.getElementById("content");
  if (!c) return;
  if (typeof setSidebarCollapsed === "function") setSidebarCollapsed(true);
  if (typeof setActiveNav === "function") setActiveNav("evaluations");

  const annee = evalAnneeCourante();
  if (!annee) {
    c.innerHTML = `<div class="eval-page"><h1 class="eval-title">Évaluations</h1>
      <p class="eval-vide">Aucune évaluation publiée. Vérifiez que evaluations-data.js est bien chargé dans index.html, avant evaluations.js.</p></div>`;
    return;
  }
  const rendu = ++evalRendu;
  await evalMigrerCode(annee);
  if (classe !== undefined) evalEtat.actif = classe || null;

  // L'espace d'une classe ne s'ouvre qu'avec un code mémorisé et toujours valable pour elle.
  let actif = evalEtat.actif && evalLireCode(evalEtat.actif) ? evalEtat.actif : null;
  let empreinte = null;
  if (actif) {
    empreinte = await evalEmpreinteDansClasse(annee, actif, evalLireCode(actif));
    if (!empreinte) { evalEcrireCode(actif, ""); actif = null; }
  }
  if (rendu !== evalRendu) return;   // l'utilisateur a déjà changé de page
  evalEtat.actif = actif;
  if (actif) evalEtat.classe = actif;

  c.innerHTML = `
    <div class="eval-page">
      <header class="eval-head">
        <div>
          <h1 class="eval-title">Évaluations</h1>
          <p class="subtitle">${actif
            ? "Votre espace de travail : les évaluations à faire, puis celles déjà corrigées."
            : "Chaque classe a son espace : entrez votre code ZF dans la vignette de votre classe."}</p>
        </div>
        <label class="eval-annee">Année scolaire
          <select class="eval-input" onchange="evalChangerAnnee(this.value)">
            ${evalAnnees().map(a => `<option value="${a}"${a === annee ? " selected" : ""}>${a}</option>`).join("")}
          </select>
        </label>
      </header>

      <p class="eval-desactivee" role="status">Évaluations désactivées pour non-respect de la routine initiale (2 évaluations à faire par week-end).</p>

      <div class="eval-vignettes${actif ? " eval-vignettes--une" : ""}">
        ${actif ? evalEspaceHtml(annee, actif, empreinte) : EVAL_CLASSES.map(k => evalVignetteHtml(annee, k)).join("")}
      </div>

      <footer class="eval-pied">
        <p><button type="button" class="eval-lien" onclick="loadMethodeCorrectionPage()">Méthode de correction</button>
          <span class="eval-pied-sep">·</span>
          Une idée ou une erreur à signaler ?
          <button type="button" class="eval-lien" onclick="loadDemandeAmelioration()">Proposer une amélioration</button></p>
      </footer>
    </div>`;
  c.scrollTop = 0;
}

function evalChangerAnnee(annee) {
  evalEtat.annee = annee;
  loadEvaluationsPage();
}

// Moyenne sur 20 des notes publiées des élèves inscrits dans la classe (chaque note ramenée sur 20),
// ou null. Les notes d'anciens codes (démonstration, code remplacé) ne comptent pas.
function evalMoyenneClasse(annee, classe) {
  const inscrits = new Set(evalInscrits(annee, classe));
  const valeurs = [];
  for (const ev of evalListe(annee, classe)) {
    const n = evalNotes(annee, classe, ev.id);
    if (!n) continue;
    Object.entries(n.notes).forEach(([h, x]) => { if (inscrits.has(h)) valeurs.push(evalNoteCopie20(x, ev.total)); });
  }
  return valeurs.length ? valeurs.reduce((a, b) => a + b, 0) / valeurs.length : null;
}
function evalMoyenneHtml(annee, classe) {
  const m = evalMoyenneClasse(annee, classe);
  return m === null
    ? `<span class="eval-vignette-moyenne eval-vignette-moyenne--vide">Pas encore de note</span>`
    : `<span class="eval-vignette-moyenne">Moyenne ${evalNombre(Math.round(m * 10) / 10)}<small>/20</small></span>`;
}

function evalVignetteHtml(annee, k) {
  const liste = evalListe(annee, k.key);
  const pluriel = n => (n > 1 ? "s" : "");
  const kpi = (((window.EVAL_KPI || {}).annees || {})[annee] || {})[k.key];
  const fermees = kpi ? kpi.fermees : liste.filter(ev => evalStatut(annee, k.key, ev) === "cloturee").length;
  const detail = [
    kpi ? `${kpi.ouvertes} ouverte${pluriel(kpi.ouvertes)}` : "",
    kpi && kpi.enAttente ? `${kpi.enAttente} en attente` : "",
    fermees ? `${fermees} fermée${pluriel(fermees)}` : "",
  ].filter(Boolean).join(", ");
  return `
    <section class="eval-vignette" aria-labelledby="vignette-${k.key}">
      <div class="eval-vignette-titre">
        <h2 id="vignette-${k.key}">${k.label}</h2>
        ${evalMoyenneHtml(annee, k.key)}
      </div>
      <p class="eval-vignette-niveau">${k.niveau}, ${kpi ? kpi.total : liste.length} évaluation${pluriel(kpi ? kpi.total : liste.length)}${detail ? ` : ${detail}` : ""}</p>
      ${evalLireCode(k.key)
        ? `<button type="button" class="eval-btn" onclick="loadEvaluationsPage('${k.key}')">Accéder à mon espace</button>`
        : `<label class="eval-vignette-code" for="eval-code-${k.key}">Mon code</label>
           <div class="eval-champ-ligne">
             <input id="eval-code-${k.key}" class="eval-input" placeholder="Votre code ZF" autocomplete="off" spellcheck="false" disabled>
             <button type="button" class="eval-btn" disabled aria-disabled="true" title="Évaluations désactivées">Entrer</button>
           </div>
           <p class="eval-erreur" id="eval-code-erreur-${k.key}" role="alert"></p>`}
    </section>`;
}

// Espace de travail de l'élève : la vignette de sa classe, sur toute la largeur.
function evalEspaceHtml(annee, classe, empreinte) {
  const k = EVAL_CLASSES.find(x => x.key === classe) || { label: classe, niveau: "" };
  const liste = evalListe(annee, classe);
  const noteDe = ev => { const n = evalNotes(annee, classe, ev.id); return (n && n.notes[empreinte]) || null; };
  const corrigees = liste.filter(noteDe);
  evalPublierSurLeMur(annee, classe, corrigees, noteDe);
  evalPublierAvancement(annee, classe, liste, noteDe);
  const aFaire = liste.filter(ev => !noteDe(ev) && evalStatut(annee, classe, ev) === "ouverte");
  const sansCopie = liste.filter(ev => !noteDe(ev) && evalStatut(annee, classe, ev) === "cloturee");
  const groupe = (titre, evs, vide) => `
    <div class="eval-groupe">
      <h3>${titre} <span class="eval-groupe-nombre">${evs.length}</span></h3>
      ${evs.length
        ? `<div class="eval-liste">${evs.map(ev => evalLigne(annee, classe, ev, noteDe(ev))).join("")}</div>`
        : `<p class="eval-vide">${vide}</p>`}
    </div>`;
  return `
    <section class="eval-vignette eval-vignette--active" aria-labelledby="vignette-${classe}">
      <div class="eval-vignette-titre">
        <h2 id="vignette-${classe}">${k.label}</h2>
        ${evalMoyenneHtml(annee, classe)}
      </div>
      <div class="eval-espace-barre">
        <p class="eval-vignette-niveau">${k.niveau}, ${escapeHtml(evalNomAffiche(evalLireCode(classe)) || "code ZF enregistré")}</p>
        <div class="eval-espace-actions">
          <button type="button" class="eval-lien" onclick="loadEvaluationsPage('')">Revenir aux deux classes</button>
          <button type="button" class="eval-lien" onclick="evalOublierCode('${classe}')">Oublier mon code</button>
        </div>
      </div>
      ${evalProgressionHtml(corrigees, noteDe)}
      ${groupe("À faire", aFaire, "Rien à faire pour le moment : les nouvelles évaluations arrivent le dimanche matin.")}
      ${groupe("Corrigées", corrigees, "Aucune copie corrigée pour l'instant. Votre enseignant corrige les copies reçues.")}
      ${sansCopie.length ? groupe("Fermées sans copie", sansCopie, "") : ""}
    </section>`;
}

// ---------- Mur des réussites de la famille (famzak-mur.js, chargé par le verrou) ----------
// Toute note d'au moins 10/20 est publiée sur le mur à la date de l'évaluation, une seule fois
// (le serveur s'en souvient), au nom de l'élève de cet espace : le mur n'affiche que son prénom.
const evalMurEnvoyees = new Set();
function evalPublierSurLeMur(annee, classe, corrigees, noteDe) {
  const code = evalLireCode(classe);
  if (!code) return;
  const k = EVAL_CLASSES.find(x => x.key === classe) || { label: classe };
  corrigees.forEach(ev => {
    const n20 = evalNoteCopie20(noteDe(ev), ev.total);
    const cle = `eval:${annee}:${classe}:${ev.id}`;
    if (!(n20 >= 10) || evalMurEnvoyees.has(code + cle)) return;
    evalMurEnvoyees.add(code + cle);
    (window.FamZakMurAttente = window.FamZakMurAttente || []).push(["mathsite", cle,
      `a obtenu [[${evalNombre(n20)}/20]] à l'évaluation « ${ev.titre} »`, `${k.label}${ev.chapitre ? " · " + ev.chapitre : ""}`, n20 >= 16, { classe, code }, ev.date || ""]);
  });
}

// Avancement : un palier de 10 % d'évaluations faites (corrigées) sur le total donné à la classe.
// Le total grandit chaque dimanche : on rejoue l'historique, date de correction par date de correction,
// avec le total connu à ce jour-là. Un palier n'est publié que s'il dépasse le plus haut déjà atteint :
// une baisse du pourcentage le dimanche n'efface rien et ne fait rien publier deux fois.
// Les paliers ne comptent qu'à partir de EVAL_MUR_MIN évaluations données (évite « 1 / 1 = 100 % »).
const EVAL_MUR_MIN = 5;
function evalPaliersAvancement(liste, noteDe, notesDe) {
  const faits = liste.filter(noteDe).map(ev => { const n = notesDe(ev); return (n && n.publieLe) || ev.date || ""; }).filter(Boolean).sort();
  const paliers = [];
  let max = 0;
  for (const d of [...new Set(faits)]) {
    const f = faits.filter(x => x <= d).length, t = liste.filter(ev => (ev.date || "") <= d).length;
    if (t < EVAL_MUR_MIN) continue;
    const p = Math.min(100, Math.floor(f / t * 10) * 10);
    if (p > max) { max = p; paliers.push({ p, f, t, date: d }); }
  }
  return paliers;
}
function evalPublierAvancement(annee, classe, liste, noteDe) {
  const code = evalLireCode(classe);
  if (!code) return;
  const k = EVAL_CLASSES.find(x => x.key === classe) || { label: classe };
  evalPaliersAvancement(liste, noteDe, ev => evalNotes(annee, classe, ev.id)).forEach(x => {
    const cle = `avancement:${annee}:${classe}:${x.p}`;
    if (evalMurEnvoyees.has(code + cle)) return;
    evalMurEnvoyees.add(code + cle);
    (window.FamZakMurAttente = window.FamZakMurAttente || []).push(["mathsite", cle,
      `a fait [[${x.p} %]] des évaluations : ${x.f} sur ${x.t} à faire`, `${k.label} · Avancement des évaluations`, x.p % 50 === 0, { classe, code }, x.date]);
  });
}

// ---------- Ma progression : courbe des notes et badges par chapitre (espace de l'élève) ----------
// Paliers d'un chapitre, d'après la meilleure note sur 20 obtenue dans ce chapitre.
const EVAL_PALIERS = [
  { min: 16, icone: "🥇", nom: "Or" },
  { min: 13, icone: "🥈", nom: "Argent" },
  { min: 10, icone: "🥉", nom: "Bronze" }
];
function evalPalier(n20) { return EVAL_PALIERS.find(p => n20 >= p.min) || null; }
function evalCourbeSvg(points) {
  // points : [{ date, n20, titre }] dans l'ordre des dates
  const W = 640, H = 200, g = 34, d = 14, h = 16, b = 26;
  const x = i => points.length === 1 ? (g + W - d) / 2 : g + i * (W - g - d) / (points.length - 1);
  const y = v => h + (20 - Math.min(20, v)) * (H - h - b) / 20;
  const lignes = [0, 5, 10, 15, 20].map(v => `<line x1="${g}" x2="${W - d}" y1="${y(v)}" y2="${y(v)}" class="eval-courbe-grille${v === 10 ? " eval-courbe-moyenne" : ""}"/><text x="${g - 6}" y="${y(v) + 4}" text-anchor="end" class="eval-courbe-axe">${v}</text>`).join("");
  const chemin = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.n20).toFixed(1)}`).join(" ");
  const pts = points.map((p, i) => `<g><circle cx="${x(i).toFixed(1)}" cy="${y(p.n20).toFixed(1)}" r="5" class="eval-courbe-point"/><title>${escapeHtml(evalDate(p.date))} · ${escapeHtml(p.titre)} : ${evalNombre(p.n20)}/20</title>`
    + `<text x="${x(i).toFixed(1)}" y="${(y(p.n20) - 10).toFixed(1)}" text-anchor="middle" class="eval-courbe-val">${evalNombre(p.n20)}</text>`
    + `<text x="${x(i).toFixed(1)}" y="${H - 6}" text-anchor="${points.length > 1 && i === 0 ? "start" : points.length > 1 && i === points.length - 1 ? "end" : "middle"}" class="eval-courbe-axe">${escapeHtml(evalDate(p.date).replace(/ (\S{3})\S*$/, " $1."))}</text></g>`).join("");
  return `<svg class="eval-courbe" viewBox="0 0 ${W} ${H}" role="img" aria-label="Courbe de mes notes sur 20">${lignes}<path d="${chemin}" class="eval-courbe-ligne"/>${pts}</svg>`;
}
function evalProgressionHtml(corrigees, noteDe) {
  if (!corrigees.length) return "";
  const points = corrigees.map(ev => ({ date: ev.date, titre: ev.titre, chapitre: ev.chapitre, n20: evalNoteCopie20(noteDe(ev), ev.total) }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const moy = points.reduce((s, p) => s + p.n20, 0) / points.length;
  const chapitres = {};
  points.forEach(p => { const c = chapitres[p.chapitre] || (chapitres[p.chapitre] = { meilleure: 0, n: 0 }); c.meilleure = Math.max(c.meilleure, p.n20); c.n++; });
  const badges = Object.keys(chapitres).sort((a, b) => chapitres[b].meilleure - chapitres[a].meilleure).map(nom => {
    const c = chapitres[nom], pal = evalPalier(c.meilleure);
    const suite = pal === EVAL_PALIERS[0] ? "palier le plus haut" : `prochain palier à ${(pal ? EVAL_PALIERS[EVAL_PALIERS.indexOf(pal) - 1] : EVAL_PALIERS[2]).min}/20`;
    return `<span class="eval-badge-chap${pal ? " eval-badge-chap--" + pal.nom.toLowerCase() : ""}" title="Meilleure note : ${evalNombre(c.meilleure)}/20 (${c.n} évaluation${c.n > 1 ? "s" : ""}) · ${suite}">
      <i aria-hidden="true">${pal ? pal.icone : "🔒"}</i>${escapeHtml(nom)}<b>${evalNombre(c.meilleure)}</b></span>`;
  }).join("");
  const derniere = points[points.length - 1].n20, avant = points.length > 1 ? points[points.length - 2].n20 : null;
  const tendance = avant === null ? "" : derniere > avant ? ` · en hausse (+${evalNombre(Math.round((derniere - avant) * 10) / 10)}) 📈` : derniere < avant ? " · un peu en baisse : relis le commentaire de la dernière copie" : " · stable";
  const nbOr = Object.values(chapitres).filter(c => c.meilleure >= EVAL_PALIERS[0].min).length;
  return `
    <div class="eval-groupe eval-progression">
      <h3>Ma progression <span class="eval-groupe-nombre">${points.length}</span></h3>
      <p class="eval-progression-resume">Ma moyenne : <b>${evalNombre(Math.round(moy * 10) / 10)}/20</b>${tendance}</p>
      ${points.length > 1 ? evalCourbeSvg(points) : `<p class="eval-vide">La courbe apparaîtra à partir de deux copies corrigées.</p>`}
      <h4 class="eval-progression-titre">Mes badges par chapitre <small>${nbOr} en or · 🥉 dès 10/20, 🥈 dès 13/20, 🥇 dès 16/20 (meilleure note du chapitre)</small></h4>
      <div class="eval-badges-chap">${badges}</div>
    </div>`;
}

async function evalEntrerCode(classe) {
  const input = document.getElementById(`eval-code-${classe}`);
  const err = document.getElementById(`eval-code-erreur-${classe}`);
  if (!input || !err) return;
  const code = evalNormaliserCode(input.value);
  if (code.length < 6) {
    err.textContent = "Le code comporte au moins 6 caractères : saisissez celui remis par votre enseignant.";
    input.focus();
    return;
  }
  const annee = evalAnneeCourante();
  if (!(await evalEmpreinteDansClasse(annee, classe, code))) {
    const autre = await evalClasseDuCode(annee, code);
    err.textContent = autre
      ? `Ce code est celui d'un élève de ${evalLabelClasse(autre)} : utilisez la vignette ${evalLabelClasse(autre)}.`
      : "Ce code ne correspond à aucun élève de cette classe. Vérifiez-le auprès de votre enseignant.";
    input.focus();
    return;
  }
  evalEcrireCode(classe, code);
  loadEvaluationsPage(classe);
}

function evalOublierCode(classe) {
  evalEcrireCode(classe, "");
  if (window.FamZakVerrou && FamZakVerrou.deconnecter) return FamZakVerrou.deconnecter();   // déconnecte tous les sites et le portail
  loadEvaluationsPage("");
}

function evalBadge(annee, classe, ev) {
  const notes = evalNotes(annee, classe, ev.id);
  if (evalStatut(annee, classe, ev) === "ouverte") return `<span class="eval-badge eval-badge--ouverte">Ouverte</span>`;
  if (!notes || !evalStatsVisibles(annee, classe)) return `<span class="eval-badge eval-badge--corrigee">Fermée</span>`;
  const st = evalStats(notes, ev.total);
  return `<span class="eval-badge eval-badge--corrigee">Fermée, moyenne ${evalNombre(Math.round(st.moyenne * 10) / 10)}/20</span>`;
}

// Ligne d'évaluation dans l'espace de l'élève, avec son état personnel.
function evalLigne(annee, classe, ev, note) {
  const envoye = evalEnvoi(annee, classe, ev.id);
  let etat, badge;
  if (note) {
    etat = "cloturee";
    badge = `<span class="eval-badge eval-badge--corrigee">${evalNoteCopieTexte(note, ev.total)}</span>`;
  } else if (evalStatut(annee, classe, ev) === "cloturee") {
    etat = "cloturee";
    badge = `<span class="eval-badge eval-badge--corrigee">Fermée</span>`;
  } else if (envoye) {
    etat = "attente";
    badge = `<span class="eval-badge eval-badge--correction">Envoyée, en attente de correction</span>`;
  } else {
    etat = "ouverte";
    badge = `<span class="eval-badge eval-badge--ouverte">À faire</span>`;
  }
  return `<button type="button" class="eval-row eval-row--${etat}" onclick="openEvaluation('${annee}','${classe}','${ev.id}')">
    <span class="eval-row-date">${evalDate(ev.date)}</span>
    <span class="eval-row-main">
      <span class="eval-row-titre">${escapeHtml(ev.titre)}</span>
      <span class="eval-row-chap">${escapeHtml(ev.chapitre)}, noté sur 20${ev.dureeMinutes ? `, ${ev.dureeMinutes} min conseillées` : ""}</span>
    </span>
    ${badge}
  </button>`;
}

// ---------- Saisie du code sur la fiche d'une évaluation ----------
function evalSaisieCodeHtml(intro) {
  return `<p>${intro}</p>
    <div class="eval-champ-ligne">
      <input id="eval-code-saisie" class="eval-input" placeholder="Votre code ZF" autocomplete="off" spellcheck="false"
             aria-label="Code ZF" onkeydown="if (event.key === 'Enter') evalValiderCode()" oninput="document.getElementById('eval-code-erreur').textContent = ''">
      <button type="button" class="eval-btn" onclick="evalValiderCode()">Afficher</button>
    </div>
    <p class="eval-erreur" id="eval-code-erreur" role="alert"></p>`;
}

async function evalValiderCode() {
  const input = document.getElementById("eval-code-saisie");
  const err = document.getElementById("eval-code-erreur");
  if (!input || !err) return;
  const code = evalNormaliserCode(input.value);
  if (code.length < 6) {
    err.textContent = "Le code comporte au moins 6 caractères : saisissez celui remis par votre enseignant.";
    input.focus();
    return;
  }
  const classe = await evalClasseDuCode(evalAnneeCourante(), code);
  if (!classe) {
    err.textContent = "Ce code ne correspond à aucun élève. Vérifiez-le auprès de votre enseignant.";
    input.focus();
    return;
  }
  evalEcrireCode(classe, code);
  if (typeof evalApresCode === "function") evalApresCode();
}

function evalChangerCodeFiche(classe) {
  evalEcrireCode(classe, "");
  if (window.FamZakVerrou && FamZakVerrou.deconnecter) return FamZakVerrou.deconnecter();   // déconnecte tous les sites et le portail
  if (typeof evalApresCode === "function") evalApresCode();
}

// ---------- Page d'une évaluation ----------
// empreinteCopie (facultatif) : vue enseignant de la copie de cet élève, depuis l'espace enseignant.
async function openEvaluation(annee, classe, id, empreinteCopie) {
  const c = document.getElementById("content");
  const ev = evalTrouver(annee, classe, id);
  if (!c) return;
  if (!ev) { loadEvaluationsPage(); return; }
  evalEtat.annee = annee;
  evalEtat.classe = classe;
  if (typeof setSidebarCollapsed === "function") setSidebarCollapsed(true);
  if (typeof setActiveNav === "function") setActiveNav("evaluations");

  const statut = evalStatut(annee, classe, ev);
  const label = escapeHtml(evalLabelClasse(classe));
  const notes = evalNotes(annee, classe, id);
  const vueEnseignant = !!empreinteCopie;
  // Copie affichée : celle choisie par l'enseignant, ou celle de l'élève dont le code est mémorisé
  const rendu = ++evalRendu;
  const code = vueEnseignant ? "" : evalLireCode(classe);
  const emp = vueEnseignant ? empreinteCopie : (code ? await evalEmpreinteDansClasse(annee, classe, code) : null);
  if (rendu !== evalRendu) return;
  const entree = emp && notes ? notes.notes[emp] || null : null;
  const envoye = evalEnvoi(annee, classe, id);

  let corps;
  if (statut === "cloturee" || entree) {
    const fermee = statut === "cloturee";
    const bloc = entree
      ? `<section class="eval-resultats">${evalNoteHtml(ev, entree, vueEnseignant)}</section>`
      : `<section class="eval-resultats"><div id="eval-ma-note" class="eval-ma-note eval-ma-note--seule"></div></section>`;
    const stats = notes && evalStatsVisibles(annee, classe) ? `<section class="eval-resultats">${evalStatsHtml(ev, notes, statut)}</section>` : "";
    const info = fermee
      ? "Évaluation fermée : le corrigé est affiché sous chaque question."
      : "Copie corrigée. Le corrigé détaillé sera publié quand l'évaluation sera fermée.";
    corps = bloc + stats + `<p class="eval-info eval-info--neutre">${info}</p>`
      + (entree && entree.details ? evalCopieHtml(ev, entree, fermee) : evalQuestionsLectureHtml(ev, fermee));
  } else {
    corps = (envoye ? `<p class="eval-info eval-info--neutre">Réponses envoyées le ${evalDate(envoye.slice(0, 10), true)}. Votre enseignant les corrigera ; d'ici là, un nouvel envoi remplace le précédent.</p>` : "")
      + evalFormulaireHtml(annee, classe, ev);
  }
  const retour = vueEnseignant
    ? `<div class="eval-retour eval-retour--actions"><button type="button" class="eval-lien" onclick="loadAdministrationPage()">Retour à l'espace enseignant</button>
        ${entree ? `<button type="button" class="eval-btn eval-btn--secondaire" onclick="evalImprimerCopie('${annee}','${classe}','${id}','${empreinteCopie}')">Imprimer la copie</button>` : ""}</div>`
    : `<button type="button" class="eval-lien eval-retour" onclick="loadEvaluationsPage('${classe}')">Retour aux évaluations de ${label}</button>`;

  c.innerHTML = `
    <div class="eval-page eval-detail">
      ${retour}
      <header class="eval-detail-head">
        <p class="eval-detail-chap">${label}, ${escapeHtml(ev.chapitre)}</p>
        <h1 class="eval-title">${escapeHtml(ev.titre)}</h1>
        <p class="eval-detail-meta">Publiée le ${evalDate(ev.date, true)}. Barème : ${evalPoints(ev.total)}, note ramenée sur 20.</p>
        <div class="eval-detail-etiquettes">
          ${evalBadge(annee, classe, ev)}
          ${ev.dureeMinutes ? `<span class="eval-duree">Durée conseillée : ${ev.dureeMinutes} minutes</span>` : ""}
        </div>
      </header>
      <div class="eval-rappel" role="note">
        <p class="eval-rappel-lib">Méthode de rédaction recommandée</p>
        <p>${escapeHtml(ev.rappelMethode || EVAL_RAPPEL_METHODE)}</p>
      </div>
      ${ev.consignes ? `<div class="eval-consignes">${ev.consignes}</div>` : ""}
      ${corps}
    </div>`;

  if (statut === "ouverte" && !entree) evalRenderTurnstile("eval-turnstile");
  if (document.getElementById("eval-ma-note")) {
    evalApresCode = () => openEvaluation(annee, classe, id);
    evalAfficherMaNote(annee, classe, ev);
  }
  c.scrollTop = 0;
}

function evalQuestionTete(q, i, ev) {
  if (q.bonus) {
    return `<div class="eval-q-tete"><span class="eval-q-num">Question bonus${q.domaine ? ` <span class="eval-q-niveau eval-q-niveau--bonus">${escapeHtml(q.domaine)}</span>` : ""}</span><span class="eval-q-pts eval-q-pts--bonus">+${evalNombre(EVAL_BONUS)} point sur 20</span></div>
    <div class="eval-q-enonce">${q.enonce}</div>`;
  }
  const repere = [EVAL_NIVEAUX[q.niveau], q.tempsMinutes ? `${q.tempsMinutes} min` : ""].filter(Boolean).join(" · ");
  const numero = ev ? evalNumeroQuestion(ev, q) : `Question ${i + 1}`;
  return `<div class="eval-q-tete"><span class="eval-q-num">${numero}${repere ? ` <span class="eval-q-niveau eval-q-niveau--${q.niveau || 0}">${repere}</span>` : ""}</span><span class="eval-q-pts">${evalPoints(q.points)}</span></div>
    <div class="eval-q-enonce">${q.enonce}</div>`;
}
function evalClasseQuestion(q) {
  return q.bonus ? "eval-question eval-question--bonus" : "eval-question";
}

function evalQuestionsLectureHtml(ev, avecCorrige) {
  return `<ol class="eval-questions">${ev.questions.map((q, i) => `
    <li class="${evalClasseQuestion(q)}">
      ${evalQuestionTete(q, i, ev)}
      ${q.type === "qcm" ? `<ul class="eval-choix-lecture">${q.choix.map(ch => `<li>${escapeHtml(ch)}</li>`).join("")}</ul>` : ""}
      ${avecCorrige && ev.corrige && ev.corrige[q.id]
        ? `<div class="eval-corrige"><p class="eval-corrige-lib">Correction</p>${ev.corrige[q.id]}</div>` : ""}
    </li>`).join("")}</ol>`;
}

function evalStatsHtml(ev, notes, statut) {
  const st = evalStats(notes, ev.total);
  const haut = Math.max(...st.tranches, 1);
  const pas = 20 / 4;   // tranches affichées sur 20
  const libelles = [0, 1, 2, 3].map(i => `${evalNombre(i * pas)} à ${evalNombre((i + 1) * pas)}`);
  const resume = st.tranches.map((n, i) => `${n} entre ${libelles[i]}`).join(", ");
  return `
    <h2>Résultats de la classe <small>(${st.n} copie${st.n > 1 ? "s" : ""} corrigée${st.n > 1 ? "s" : ""}${statut === "ouverte" ? ", résultats provisoires" : ""})</small></h2>
    <div class="eval-resultats-corps">
      <dl class="eval-stats">
        <div><dt>Moyenne</dt><dd>${evalNombre(Math.round(st.moyenne * 10) / 10)}<small>/20</small></dd></div>
        <div><dt>Plus basse</dt><dd>${evalNombre(st.min)}<small>/20</small></dd></div>
        <div><dt>Plus haute</dt><dd>${evalNombre(st.max)}<small>/20</small></dd></div>
        <div><dt>Copies</dt><dd>${st.n}</dd></div>
      </dl>
      <div class="eval-histo" role="img" aria-label="Répartition des notes : ${resume}">
        ${st.tranches.map((n, i) => `
          <div class="eval-histo-col">
            <span class="eval-histo-n">${n}</span>
            <span class="eval-histo-piste"><span class="eval-histo-barre" style="height:${Math.round(n / haut * 100)}%"></span></span>
            <span class="eval-histo-lib">${libelles[i]}</span>
          </div>`).join("")}
      </div>
    </div>`;
}

// Note d'une copie : valeur, dates, commentaire ; en vue enseignant, lien vers les réponses envoyées.
function evalNoteHtml(ev, n, vueEnseignant) {
  const lienReponses = n.issue && EVAL_CONFIG.depot
    ? `<a class="eval-lien" href="https://github.com/${EVAL_CONFIG.depot}/issues/${n.issue}" target="_blank" rel="noopener">Réponses envoyées par l'élève</a>` : "";
  return `<div class="eval-ma-note eval-ma-note--seule">
      <h3>${vueEnseignant ? "Note de l'élève" : "Ma note"}</h3>
      <p class="eval-ma-note-val">${evalNombre(evalNoteCopie20(n, ev.total))}<small>/20</small></p>${evalBonusObtenu(n) > 0 ? `<p class="eval-ma-note-bonus">dont +${evalNombre(evalBonusObtenu(n))} de bonus</p>` : ""}
      ${n.reponduLe ? `<p class="eval-ma-note-date">Répondu le ${evalDate(n.reponduLe.slice(0, 10), true)}${n.corrigeLe ? `, corrigé le ${evalDate(n.corrigeLe, true)}` : ""}.</p>` : ""}
      ${n.commentaire ? `<p class="eval-ma-note-com">${escapeHtml(n.commentaire)}</p>` : ""}
      <p class="eval-ma-note-liens">${vueEnseignant ? lienReponses : ""}
        <button type="button" class="eval-lien" onclick="loadMethodeCorrectionPage()">Comment les copies sont corrigées</button></p>
    </div>`;
}

// Copie corrigée : pour chaque question, la réponse de l'élève, les points obtenus, la remarque de
// correction et, si l'évaluation est fermée, le corrigé.
function evalCopieHtml(ev, n, avecCorrige) {
  const details = n.details || {};
  const reponses = n.reponses || {};
  return `<ol class="eval-questions">${ev.questions.map((q, i) => {
    const d = (q.bonus ? n.bonus : details[q.id]) || {};
    const r = reponses[q.id];
    const max = q.bonus ? EVAL_BONUS : q.points;
    const niveau = typeof d.points !== "number" ? "" : d.points >= max ? "juste" : d.points > 0 ? "partiel" : "faux";
    return `
    <li class="${evalClasseQuestion(q)}">
      ${evalQuestionTete(q, i, ev)}
      ${q.type === "qcm" ? `<ul class="eval-choix-lecture">${q.choix.map(ch => `<li>${escapeHtml(ch)}</li>`).join("")}</ul>` : ""}
      <div class="eval-copie eval-copie--${niveau || "neutre"}">
        <p class="eval-copie-lib">Réponse de l'élève${typeof d.points === "number" ? ` <span class="eval-copie-points">${q.bonus ? `+${evalNombre(d.points)} sur 20` : `${evalNombre(d.points)}/${evalNombre(q.points)}`}</span>` : ""}</p>
        <p class="eval-copie-reponse">${r ? escapeHtml(r).replace(/\n/g, "<br>") : "<em>Sans réponse</em>"}</p>
        ${d.remarque ? `<p class="eval-copie-remarque">${escapeHtml(d.remarque)}</p>` : ""}
      </div>
      ${avecCorrige && ev.corrige && ev.corrige[q.id]
        ? `<div class="eval-corrige"><p class="eval-corrige-lib">Corrigé</p>${ev.corrige[q.id]}</div>` : ""}
    </li>`;
  }).join("")}</ol>`;
}

async function evalAfficherMaNote(annee, classe, ev) {
  const zone = document.getElementById("eval-ma-note");
  if (!zone) return;
  const code = evalLireCode(classe);
  if (!code) {
    zone.innerHTML = `<h3>Ma note</h3>${evalSaisieCodeHtml("Saisissez votre code ZF pour afficher votre note et le commentaire.")}`;
    return;
  }
  const emp = await evalEmpreinteDansClasse(annee, classe, code);
  const n = emp ? evalNotes(annee, classe, ev.id).notes[emp] : null;
  const autreClasse = !emp;
  zone.innerHTML = `<h3>Ma note</h3>
    ${autreClasse
      ? `<p>Ce code ZF n'appartient pas à la classe de ${escapeHtml(evalLabelClasse(classe))}.</p>`
      : n
        ? `<p class="eval-ma-note-val">${evalNombre(evalNoteCopie20(n, ev.total))}<small>/20</small></p>${evalBonusObtenu(n) > 0 ? `<p class="eval-ma-note-bonus">dont +${evalNombre(evalBonusObtenu(n))} de bonus</p>` : ""}
           ${n.reponduLe ? `<p class="eval-ma-note-date">Répondu le ${evalDate(n.reponduLe.slice(0, 10), true)}${n.corrigeLe ? `, corrigé le ${evalDate(n.corrigeLe, true)}` : ""}.</p>` : ""}
           ${n.commentaire ? `<p class="eval-ma-note-com">${escapeHtml(n.commentaire)}</p>` : ""}`
        : `<p>Pas encore de copie corrigée pour ${escapeHtml(evalNomAffiche(code) || "ce code ZF")}.</p>`}
    <button type="button" class="eval-lien" onclick="evalChangerCodeFiche('${classe}')">Changer de code</button>`;
}

// ---------- Formulaire de réponse ----------
function evalChampHtml(q) {
  if (q.type === "qcm") {
    return `<div class="eval-choix" role="radiogroup">${q.choix.map((ch, j) => `
      <label class="eval-choix-item"><input type="radio" name="${q.id}" value="${j}"><span>${escapeHtml(ch)}</span></label>`).join("")}
    </div>`;
  }
  if (q.type === "numerique") {
    return `<input class="eval-input eval-input--court" name="${q.id}" inputmode="decimal" autocomplete="off" aria-label="Votre réponse">`;
  }
  return `<textarea class="eval-input" name="${q.id}" rows="4" aria-label="Votre réponse"></textarea>`;
}

function evalFormulaireHtml(annee, classe, ev) {
  const code = evalLireCode(classe);
  return `
    <form id="eval-form" class="eval-form" novalidate
          onsubmit="event.preventDefault(); evalEnvoyerReponses('${annee}','${classe}','${ev.id}')">
      <ol class="eval-questions">${ev.questions.map((q, i) => `
        <li class="${evalClasseQuestion(q)}">${evalQuestionTete(q, i, ev)}${evalChampHtml(q)}</li>`).join("")}
      </ol>
      <fieldset class="eval-identite">
        <legend>Vos informations</legend>
        <label>Prénom<input name="prenom" class="eval-input" autocomplete="given-name"></label>
        <label>Code ZF<input name="code" class="eval-input" placeholder="Votre code ZF" autocomplete="off" spellcheck="false"
               type="${code ? "password" : "text"}" value="${code ? evalFormaterCode(code) : ""}"></label>
      </fieldset>
      <div id="eval-turnstile" class="eval-turnstile"></div>
      <div class="eval-actions">
        <button type="submit" class="eval-btn">Envoyer mes réponses</button>
        ${EVAL_CONFIG.workerUrl ? "" : `<p class="eval-mode">L'envoi ouvre votre messagerie avec vos réponses déjà rédigées.</p>`}
      </div>
      <p class="eval-erreur" id="eval-form-erreur" role="alert"></p>
      <p class="eval-succes" id="eval-form-succes" role="status"></p>
    </form>`;
}

function evalErreurChamp(zone, message, champ) {
  zone.textContent = message;
  if (champ) champ.focus();
}

async function evalEnvoyerReponses(annee, classe, id) {
  const ev = evalTrouver(annee, classe, id);
  const form = document.getElementById("eval-form");
  const err = document.getElementById("eval-form-erreur");
  const ok = document.getElementById("eval-form-succes");
  if (!ev || !form) return;
  err.textContent = "";
  ok.textContent = "";

  const prenom = form.elements.prenom.value.trim();
  const code = evalNormaliserCode(form.elements.code.value);
  if (!prenom) return evalErreurChamp(err, "Indiquez votre prénom.", form.elements.prenom);
  if (code.length < 6) return evalErreurChamp(err, "Indiquez votre code ZF (au moins 6 caractères), remis par votre enseignant.", form.elements.code);

  if (evalInscrits(annee, classe).length && !(await evalEmpreinteDansClasse(annee, classe, code))) {
    const classeCode = await evalClasseDuCode(annee, code);
    return evalErreurChamp(err, classeCode
      ? `Ce code a été créé pour la classe de ${evalLabelClasse(classeCode)} : il n'est pas valable en ${evalLabelClasse(classe)}.`
      : "Ce code ne correspond à aucun élève. Vérifiez-le auprès de votre enseignant.", form.elements.code);
  }

  const reponses = ev.questions.map(q => {
    let valeur = "";
    if (q.type === "qcm") {
      const coche = form.querySelector(`input[name="${q.id}"]:checked`);
      valeur = coche ? q.choix[Number(coche.value)] : "";
    } else {
      valeur = form.elements[q.id].value.trim();
    }
    return { question: q.id, reponse: valeur };
  });
  const vides = reponses.filter(r => !r.reponse && !ev.questions.find(q => q.id === r.question).bonus).length;
  if (vides && !confirm(`${vides} question${vides > 1 ? "s" : ""} sans réponse. Envoyer quand même ?`)) return;

  const message = {
    type: "reponse-evaluation",
    annee, classe, evaluation: id, titre: ev.titre,
    prenom, code: evalFormaterCode(code),
    reponses,
    envoyeLe: new Date().toISOString(),
  };
  const corps = [
    `Évaluation : ${ev.titre} (${id})`,
    `Classe : ${evalLabelClasse(classe)}, année ${annee}`,
    `Prénom : ${prenom}`,
    "",
    ...reponses.map(r => `${evalNumeroQuestion(ev, ev.questions.find(q => q.id === r.question))} : ${r.reponse || "(sans réponse)"}`),
  ].join("\n");

  const bouton = form.querySelector("button[type=submit]");
  bouton.disabled = true;
  try {
    const mode = await evalExpedier(message, `[MathSite] Réponses ${evalLabelClasse(classe)}, ${ev.titre}, ${prenom}`, corps);
    evalEcrireCode(classe, code);
    if (mode === "mail") {
      ok.textContent = "Votre messagerie s'ouvre avec vos réponses : relisez le message puis cliquez sur Envoyer.";
    } else {
      evalMarquerEnvoi(annee, classe, id);
      ok.textContent = "Réponses envoyées. Votre enseignant les corrigera ; votre note apparaîtra ensuite sur cette page.";
    }
  } catch (e) {
    err.textContent = e.message;
  } finally {
    bouton.disabled = false;
  }
}

// ---------- Demande d'amélioration ----------
function loadDemandeAmelioration() {
  const c = document.getElementById("content");
  if (!c) return;
  evalRendu++;
  if (typeof setSidebarCollapsed === "function") setSidebarCollapsed(true);
  if (typeof setActiveNav === "function") setActiveNav("evaluations");
  c.innerHTML = `
    <div class="eval-page eval-detail">
      <button type="button" class="eval-lien eval-retour" onclick="loadEvaluationsPage()">Retour aux évaluations</button>
      <h1 class="eval-title">Proposer une amélioration</h1>
      <p class="subtitle">Une erreur dans une fiche, une notion qui manque, une idée de page : décrivez-la en quelques lignes.</p>
      <form id="amelio-form" class="eval-form eval-form--etroit" novalidate onsubmit="event.preventDefault(); evalEnvoyerAmelioration()">
        <label>Type de demande
          <select name="categorie" class="eval-input">
            <option>Idée d'amélioration</option>
            <option>Erreur à corriger</option>
            <option>Autre</option>
          </select>
        </label>
        <label>Page ou notion concernée (facultatif)
          <input name="page" class="eval-input" placeholder="Par exemple : fiche sur le théorème de Pythagore">
        </label>
        <label>Votre message
          <textarea name="message" class="eval-input" rows="7"></textarea>
        </label>
        <label>Prénom (facultatif)
          <input name="prenom" class="eval-input" autocomplete="given-name">
        </label>
        <div id="amelio-turnstile" class="eval-turnstile"></div>
        <div class="eval-actions">
          <button type="submit" class="eval-btn">Envoyer la demande</button>
          ${EVAL_CONFIG.workerUrl ? "" : `<p class="eval-mode">L'envoi ouvre votre messagerie avec le message déjà rédigé.</p>`}
        </div>
        <p class="eval-erreur" id="amelio-erreur" role="alert"></p>
        <p class="eval-succes" id="amelio-succes" role="status"></p>
      </form>
    </div>`;
  evalRenderTurnstile("amelio-turnstile");
  c.scrollTop = 0;
}

async function evalEnvoyerAmelioration() {
  const form = document.getElementById("amelio-form");
  const err = document.getElementById("amelio-erreur");
  const ok = document.getElementById("amelio-succes");
  if (!form) return;
  err.textContent = "";
  ok.textContent = "";
  const texte = form.elements.message.value.trim();
  if (texte.length < 10) return evalErreurChamp(err, "Décrivez votre demande en une phrase au moins.", form.elements.message);

  const message = {
    type: "amelioration",
    categorie: form.elements.categorie.value,
    page: form.elements.page.value.trim(),
    message: texte,
    prenom: form.elements.prenom.value.trim(),
    envoyeLe: new Date().toISOString(),
  };
  const corps = [
    `Type : ${message.categorie}`,
    message.page ? `Page concernée : ${message.page}` : "",
    message.prenom ? `Prénom : ${message.prenom}` : "",
    "",
    texte,
  ].filter((l, i) => l || i === 3).join("\n");

  const bouton = form.querySelector("button[type=submit]");
  bouton.disabled = true;
  try {
    const mode = await evalExpedier(message, `[MathSite] ${message.categorie}${message.page ? ` : ${message.page}` : ""}`, corps);
    if (mode === "mail") {
      ok.textContent = "Votre messagerie s'ouvre avec la demande : relisez-la puis cliquez sur Envoyer.";
    } else {
      form.reset();
      ok.textContent = "Demande envoyée. Merci !";
    }
  } catch (e) {
    err.textContent = e.message;
  } finally {
    bouton.disabled = false;
  }
}

function evalOuvrirLien(url) {
  window.location.href = url;
}

// ---------- Expédition : messagerie (étape 1) ou Worker Cloudflare (étape 2) ----------
async function evalExpedier(message, sujet, corps) {
  if (!EVAL_CONFIG.workerUrl) {
    evalOuvrirLien(`mailto:${EVAL_CONFIG.emailContact}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`);
    return "mail";
  }
  if (EVAL_CONFIG.turnstileSiteKey && !evalTurnstileJeton) {
    throw new Error("Attendez la fin de la vérification anti-robot (ou cochez la case) avant d'envoyer.");
  }
  let res;
  try {
    res = await fetch(EVAL_CONFIG.workerUrl.replace(/\/$/, "") + "/envoyer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...message, jeton: evalTurnstileJeton }),
    });
  } catch (e) {
    throw new Error("Envoi impossible : vérifiez votre connexion Internet puis réessayez.");
  } finally {
    // Un jeton Turnstile ne sert qu'une fois : on en redemande un pour l'envoi suivant.
    if (window.turnstile && evalTurnstileWidget !== null) {
      evalTurnstileJeton = null;
      window.turnstile.reset(evalTurnstileWidget);
    }
  }
  if (!res.ok) {
    let detail = "";
    try { detail = (await res.json()).erreur || ""; } catch (e) {}
    throw new Error(detail || `L'envoi a échoué (erreur ${res.status}). Réessayez dans quelques minutes.`);
  }
  return "worker";
}

function evalRenderTurnstile(idConteneur) {
  evalTurnstileJeton = null;
  evalTurnstileWidget = null;
  if (!EVAL_CONFIG.workerUrl || !EVAL_CONFIG.turnstileSiteKey) return;
  // Le script Turnstile est chargé en asynchrone (index.html) : s'il n'est pas encore prêt,
  // evalTurnstilePret() fera le rendu à son arrivée.
  if (!window.turnstile) {
    evalTurnstileEnAttente = idConteneur;
    evalChargerTurnstile();
    return;
  }
  evalTurnstileEnAttente = null;
  evalTurnstileWidget = window.turnstile.render("#" + idConteneur, {
    sitekey: EVAL_CONFIG.turnstileSiteKey,
    theme: "dark",
    language: "fr",
    callback: jeton => { evalTurnstileJeton = jeton; },
    "expired-callback": () => { evalTurnstileJeton = null; },
  });
}

// Appelée par le script Turnstile une fois chargé (paramètre onload dans index.html).
function evalTurnstilePret() {
  if (evalTurnstileEnAttente && document.getElementById(evalTurnstileEnAttente)) evalRenderTurnstile(evalTurnstileEnAttente);
}

// Charge le script Turnstile s'il n'est pas déjà dans la page (index.html peut l'omettre).
function evalChargerTurnstile() {
  if (document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) return;
  const script = document.createElement("script");
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=evalTurnstilePret";
  script.async = true;
  script.onerror = () => {
    const zone = document.getElementById(evalTurnstileEnAttente || "");
    if (zone) zone.innerHTML = `<p class="eval-erreur">La vérification anti-robot n'a pas pu se charger. Désactivez un éventuel bloqueur de publicités pour ce site, puis rechargez la page.</p>`;
  };
  document.head.appendChild(script);
}

// ---------- Espace enseignant : lancer l'agent sans passer par GitHub ----------
const EVAL_STORAGE_ADMIN = "mathsite-admin";
let evalSuiviAgent = 0;   // identifiant de la boucle de suivi en cours (0 = aucune)

function evalMotDePasseAdmin() {
  try { return sessionStorage.getItem(EVAL_STORAGE_ADMIN) || ""; } catch (e) { return ""; }
}
function evalEcrireMotDePasseAdmin(m) {
  try { m ? sessionStorage.setItem(EVAL_STORAGE_ADMIN, m) : sessionStorage.removeItem(EVAL_STORAGE_ADMIN); } catch (e) {}
}

async function evalAppelWorker(chemin, corps) {
  let res;
  try {
    res = await fetch(EVAL_CONFIG.workerUrl.replace(/\/$/, "") + chemin, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corps),
    });
  } catch (e) {
    throw new Error("Le serveur est injoignable : vérifiez votre connexion Internet.");
  }
  let donnees = {};
  try { donnees = await res.json(); } catch (e) {}
  if (!res.ok) {
    const err = new Error(donnees.erreur || `Erreur ${res.status}.`);
    err.statut = res.status;
    throw err;
  }
  return donnees;
}

function loadAdministrationPage() {
  const c = document.getElementById("content");
  if (!c) return;
  evalRendu++;
  evalSuiviAgent = 0;
  if (typeof setSidebarCollapsed === "function") setSidebarCollapsed(true);
  if (typeof setActiveNav === "function") setActiveNav("evaluations");
  const entete = `
    <button type="button" class="eval-lien eval-retour" onclick="loadEvaluationsPage()">Retour aux évaluations</button>
    <h1 class="eval-title">Espace enseignant</h1>
    <p class="subtitle">Lancer l'agent de correction sans passer par GitHub et suivre ses passages.</p>`;

  if (!EVAL_CONFIG.workerUrl) {
    c.innerHTML = `<div class="eval-page eval-detail">${entete}<p class="eval-info">Le Worker n'est pas configuré (EVAL_CONFIG.workerUrl).</p></div>`;
    return;
  }
  if (!evalMotDePasseAdmin()) {
    c.innerHTML = `
      <div class="eval-page eval-detail">${entete}
        <form id="admin-connexion" class="eval-form eval-form--etroit" novalidate onsubmit="event.preventDefault(); evalConnexionAdmin()">
          <label>Mot de passe
            <input name="motDePasse" type="password" class="eval-input" autocomplete="current-password">
          </label>
          <div class="eval-actions"><button type="submit" class="eval-btn">Se connecter</button></div>
          <p class="eval-erreur" id="admin-erreur" role="alert"></p>
        </form>
      </div>`;
    const champ = document.querySelector("#admin-connexion input");
    if (champ) champ.focus();
    c.scrollTop = 0;
    return;
  }

  c.innerHTML = `
    <div class="eval-page">${entete}
      <div id="admin-turnstile" class="eval-turnstile"></div>
      <p class="eval-erreur" id="admin-erreur" role="alert"></p>
      <p class="eval-succes" id="admin-succes" role="status"></p>

      <section class="eval-admin-bloc">
        <div class="eval-admin-titre">
          <h2>Évaluations</h2>
          <button type="button" id="admin-corriger" class="eval-btn" onclick="evalLancerAgent('correction')" disabled>Corriger la sélection</button>
        </div>
        <p class="eval-admin-aide">« En attente » : une copie a été reçue et n'est pas encore corrigée. Cochez une ou plusieurs de ces évaluations puis lancez la correction ; une évaluation corrigée passe à « Fermée », avec la note en face.</p>
        <div id="admin-evaluations"><p class="eval-admin-aide">Chargement…</p></div>
      </section>

      <section class="eval-admin-bloc">
        <h2>Créer des évaluations</h2>
        <p class="eval-admin-aide">Le lot de la semaine (4 évaluations par classe) est créé automatiquement chaque dimanche à 5 h. Vous pouvez aussi le créer tout de suite, ou ajouter une évaluation.</p>
        <div class="eval-admin-actions">
          <button type="button" class="eval-btn eval-btn--secondaire" onclick="evalLancerAgent('hebdomadaire')">Créer le lot de la semaine maintenant</button>
        </div>
        <form id="admin-creer" class="eval-admin-creer" novalidate onsubmit="event.preventDefault(); evalLancerAgent('creation')">
          <label>Classe
            <select name="generer_classe" class="eval-input">
              ${EVAL_CLASSES.map(k => `<option value="${k.key}">${k.label}</option>`).join("")}
            </select>
          </label>
          <label>Sujet (facultatif)
            <input name="generer_sujet" class="eval-input" maxlength="120" placeholder="Vide : la notion suivante de la progression">
          </label>
          <button type="submit" class="eval-btn eval-btn--secondaire">Créer une évaluation</button>
        </form>
      </section>

      <section class="eval-admin-bloc">
        <div class="eval-admin-titre">
          <h2>Derniers passages de l'agent</h2>
          <button type="button" class="eval-lien" onclick="evalAfficherPassages()">Actualiser</button>
        </div>
        <div id="admin-passages"><p class="eval-admin-aide">Chargement…</p></div>
      </section>
      <button type="button" class="eval-lien eval-lien--discret" onclick="evalDeconnexionAdmin()">Se déconnecter</button>
    </div>`;
  evalRenderTurnstile("admin-turnstile");
  evalAfficherPassages();
  c.scrollTop = 0;
}


async function evalConnexionAdmin() {
  const form = document.getElementById("admin-connexion");
  const err = document.getElementById("admin-erreur");
  const motDePasse = form.elements.motDePasse.value;
  err.textContent = "";
  if (!motDePasse) { err.textContent = "Saisissez le mot de passe."; return; }
  const bouton = form.querySelector("button");
  bouton.disabled = true;
  try {
    await evalAppelWorker("/agent/etat", { motDePasse });
    evalEcrireMotDePasseAdmin(motDePasse);
    loadAdministrationPage();
  } catch (e) {
    err.textContent = e.message;
    form.elements.motDePasse.select();
  } finally {
    bouton.disabled = false;
  }
}

function evalDeconnexionAdmin() {
  evalEcrireMotDePasseAdmin("");
  loadEvaluationsPage();
}

const evalSelection = new Set();   // évaluations cochées pour la correction (« annee/classe/id »)
let evalEtatAdmin = null;          // dernier état renvoyé par le Worker (passages, publication, copies en attente)

// mode : "correction" (évaluations cochées), "hebdomadaire" (lot de la semaine) ou "creation".
async function evalLancerAgent(mode) {
  const err = document.getElementById("admin-erreur");
  const ok = document.getElementById("admin-succes");
  if (!err || !ok) return;
  err.textContent = "";
  ok.textContent = "";
  if (EVAL_CONFIG.turnstileSiteKey && !evalTurnstileJeton) {
    err.textContent = "Attendez la fin de la vérification anti-robot (en haut de la page) avant de lancer.";
    return;
  }
  const corps = { motDePasse: evalMotDePasseAdmin(), jeton: evalTurnstileJeton, mode };
  if (mode === "correction") {
    corps.evaluations = [...evalSelection].map(cle => cle.split("/")[2]);
    if (!corps.evaluations.length) { err.textContent = "Cochez au moins une évaluation en attente."; return; }
  }
  if (mode === "creation") {
    const form = document.getElementById("admin-creer");
    corps.generer_classe = form.elements.generer_classe.value;
    corps.generer_sujet = form.elements.generer_sujet.value.trim();
  }
  const boutons = document.querySelectorAll(".eval-page button");
  boutons.forEach(b => { b.disabled = true; });
  try {
    await evalAppelWorker("/agent/lancer", corps);
    ok.textContent = {
      correction: `Correction lancée pour ${corps.evaluations.length} évaluation${corps.evaluations.length > 1 ? "s" : ""}. Comptez 5 à 15 minutes, puis la mise à jour du site.`,
      hebdomadaire: "Création du lot de la semaine lancée. Comptez 15 à 40 minutes, puis la mise à jour du site.",
      creation: "Création lancée. Comptez 5 à 10 minutes, puis la mise à jour du site.",
    }[mode];
    if (mode === "correction") evalSelection.clear();
    setTimeout(() => evalAfficherPassages(true), 4000);
  } catch (e) {
    if (e.statut === 401) { evalEcrireMotDePasseAdmin(""); loadAdministrationPage(); return; }
    err.textContent = e.message;
  } finally {
    boutons.forEach(b => { b.disabled = false; });
    evalMajBoutonCorriger();
    if (window.turnstile && evalTurnstileWidget !== null) {
      evalTurnstileJeton = null;
      window.turnstile.reset(evalTurnstileWidget);
    }
  }
}

function evalMajBoutonCorriger() {
  const bouton = document.getElementById("admin-corriger");
  if (!bouton) return;
  bouton.disabled = evalSelection.size === 0;
  bouton.textContent = evalSelection.size ? `Corriger la sélection (${evalSelection.size})` : "Corriger la sélection";
}

function evalCocher(cle, coche) {
  if (coche) evalSelection.add(cle); else evalSelection.delete(cle);
  evalMajBoutonCorriger();
}

// Tableaux des évaluations de l'année, un par classe : statut, note, liens vers les réponses et la
// copie corrigée. Les copies en attente viennent du Worker (/agent/etat, champ « attente »).
function evalAfficherTableau() {
  const zone = document.getElementById("admin-evaluations");
  if (!zone) return;
  const annee = evalAnneeCourante();
  // Un Worker antérieur à la version 2.0 ne renvoie pas « attente » : on le signale.
  const workerAJour = !evalEtatAdmin || Array.isArray(evalEtatAdmin.attente);
  const attente = (evalEtatAdmin && evalEtatAdmin.attente) || [];
  const avertissement = workerAJour ? "" : `<p class="eval-info">Le Worker Cloudflare n'est pas à jour : il ne transmet pas les copies reçues, donc aucune évaluation ne peut apparaître « En attente ». Remplacez son code par worker/src/index.js version 2.0 (Cloudflare, Edit code, Deploy).</p>`;

  const tableau = k => {
    const liste = evalListe(annee, k.key);
    if (!liste.length) return `<p class="eval-admin-aide">Aucune évaluation pour cette classe en ${annee}.</p>`;
    const compte = { ouverte: 0, attente: 0, fermee: 0 };
    const lignes = liste.map(ev => {
      const cle = `${annee}/${k.key}/${ev.id}`;
      const notes = evalNotes(annee, k.key, ev.id);
      const inscrits = new Set(evalInscrits(annee, k.key));
      const notees = notes ? Object.entries(notes.notes).filter(([h]) => !inscrits.size || inscrits.has(h)) : [];
      const recues = attente.filter(a => a.annee === annee && a.classe === k.key && a.evaluation === ev.id && !(notes && notes.notes[a.empreinte]));
      const fermee = evalStatut(annee, k.key, ev) === "cloturee";
      let statut;
      if (fermee) { statut = `<span class="eval-badge eval-badge--corrigee">Fermée</span>`; compte.fermee++; }
      else if (recues.length) { statut = `<span class="eval-badge eval-badge--correction">En attente</span>`; compte.attente++; }
      else { statut = `<span class="eval-badge eval-badge--ouverte">Ouverte</span>`; compte.ouverte++; evalSelection.delete(cle); }
      let note = notees.map(([, n]) => `<strong>${evalNoteCopieTexte(n, ev.total)}</strong>`).join(", ");
      if (!note && recues.length) note = `<span class="eval-admin-type">Reçue le ${evalDate(recues[0].recuLe.slice(0, 10))}</span>`;
      const liens = [];
      for (const [h, n] of notees) {
        if (n.issue && EVAL_CONFIG.depot) liens.push(`<a class="eval-lien" href="https://github.com/${EVAL_CONFIG.depot}/issues/${n.issue}" target="_blank" rel="noopener">Réponses</a>`);
        liens.push(`<button type="button" class="eval-lien" onclick="openEvaluation('${annee}','${k.key}','${ev.id}','${h}')">Copie corrigée</button>`);
        liens.push(`<button type="button" class="eval-lien" onclick="evalImprimerCopie('${annee}','${k.key}','${ev.id}','${h}')">Imprimer</button>`);
      }
      for (const r of recues) liens.push(`<a class="eval-lien" href="${escapeHtml(r.url)}" target="_blank" rel="noopener">Réponses reçues</a>`);
      return `<tr${recues.length && !fermee ? ` class="eval-admin-ligne--attente"` : ""}>
        <td>${recues.length && !fermee
          ? `<input type="checkbox" aria-label="Corriger ${escapeHtml(ev.titre)}" ${evalSelection.has(cle) ? "checked" : ""} onchange="evalCocher('${cle}', this.checked)">` : ""}</td>
        <td><span class="eval-admin-eval">${escapeHtml(ev.titre)}</span><span class="eval-admin-type">Publiée le ${evalDate(ev.date)}</span></td>
        <td>${statut}</td>
        <td>${note}</td>
        <td class="eval-admin-liens">${liens.join("")}</td>
      </tr>`;
    }).join("");
    const pl = n => (n > 1 ? "s" : "");
    return `<p class="eval-admin-resume">${liste.length} évaluation${pl(liste.length)} : ${compte.ouverte} ouverte${pl(compte.ouverte)}, ${compte.attente} en attente, ${compte.fermee} fermée${pl(compte.fermee)}</p>
      <div class="eval-admin-tableau"><table>
        <thead><tr><th><span class="eval-invisible">Sélection</span></th><th>Évaluation</th><th>Statut</th><th>Note</th><th>Liens</th></tr></thead>
        <tbody>${lignes}</tbody>
      </table></div>`;
  };

  zone.innerHTML = avertissement + EVAL_CLASSES.map(k => `
    <div class="eval-admin-classe">
      <div class="eval-admin-classe-titre"><h3>${escapeHtml(k.label)}</h3>${evalMoyenneHtml(annee, k.key)}</div>
      ${tableau(k)}
    </div>`).join("");
  evalMajBoutonCorriger();
}

function evalLibellePassage(p) {
  if (p.statut !== "completed") {
    return p.statut === "in_progress"
      ? `<span class="eval-badge eval-badge--ouverte">En cours</span>`
      : `<span class="eval-badge eval-badge--correction">En attente</span>`;
  }
  if (p.conclusion === "success") return `<span class="eval-badge eval-badge--corrigee">Réussi</span>`;
  if (p.conclusion === "cancelled" || p.conclusion === "skipped") return `<span class="eval-badge eval-badge--correction">Annulé</span>`;
  return `<span class="eval-badge eval-badge--echec">Échec</span>`;
}

// Affiche la dernière publication du site et les derniers passages de l'agent ; si l'un d'eux est
// en cours (ou si « suivre » vient d'un lancement), réinterroge toutes les 15 secondes tant que la
// page est affichée.
async function evalAfficherPassages(suivre) {
  const zone = document.getElementById("admin-passages");
  if (!zone) return;
  const boucle = ++evalSuiviAgent;
  let passages, publication;
  try {
    const etat = await evalAppelWorker("/agent/etat", { motDePasse: evalMotDePasseAdmin() });
    passages = etat.passages || [];
    publication = etat.publication || null;
    evalEtatAdmin = etat;
  } catch (e) {
    if (e.statut === 401) { evalEcrireMotDePasseAdmin(""); loadAdministrationPage(); return; }
    zone.innerHTML = `<p class="eval-erreur">${escapeHtml(e.message)}</p>`;
    return;
  }
  if (boucle !== evalSuiviAgent || !document.getElementById("admin-passages")) return;
  evalAfficherTableau();
  zone.innerHTML = evalPublicationHtml(publication) + (passages.length ? `<ul class="eval-admin-passages">${passages.map(p => `
    <li>
      <span class="eval-admin-quand">${new Date(p.debut).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</span>
      <span class="eval-admin-type">${p.declencheur === "schedule" ? "Passage planifié" : "Lancement manuel"}</span>
      ${evalLibellePassage(p)}
      <a class="eval-lien" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">Détail</a>
    </li>`).join("")}</ul>`
    : `<p class="eval-admin-aide">Aucun passage pour l'instant.</p>`);

  const enCours = passages.some(p => p.statut !== "completed") || (publication && publication.statut !== "completed");
  if (enCours || suivre) {
    setTimeout(() => { if (boucle === evalSuiviAgent) evalAfficherPassages(suivre && !enCours ? false : enCours); }, 15000);
  }
}

// Encadré « Publication du site » : après un passage réussi, l'agent lance static.yml. Une fois
// cette publication terminée, le cache de GitHub Pages peut encore servir l'ancienne version
// jusqu'à 10 minutes.
function evalPublicationHtml(p) {
  if (!p) return "";
  const heure = iso => new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  let badge, texte;
  if (p.statut !== "completed") {
    badge = `<span class="eval-badge eval-badge--ouverte">${p.statut === "in_progress" ? "En cours" : "En attente"}</span>`;
    texte = "Le site est en cours de publication. Comptez encore une à deux minutes, puis jusqu'à 10 minutes de cache.";
  } else if (p.conclusion === "success") {
    const fin = new Date(p.maj);
    const limite = new Date(fin.getTime() + 10 * 60000);
    badge = `<span class="eval-badge eval-badge--corrigee">Terminée à ${heure(p.maj)}</span>`;
    texte = Date.now() < limite.getTime()
      ? `Les changements seront visibles au plus tard vers ${heure(limite.toISOString())} (cache de GitHub Pages). Rechargez alors la page avec Ctrl + Maj + R.`
      : "Le site est à jour. Si une page affiche encore l'ancienne version, rechargez-la avec Ctrl + Maj + R.";
  } else {
    badge = `<span class="eval-badge eval-badge--echec">Échec</span>`;
    texte = "La dernière publication a échoué : le site n'a pas été mis à jour. Ouvrez le détail pour voir l'erreur.";
  }
  return `
    <div class="eval-admin-publication">
      <div class="eval-admin-publication-tete"><strong>Publication du site</strong>${badge}
        <a class="eval-lien" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">Détail</a></div>
      <p class="eval-admin-aide">${texte}</p>
    </div>`;
}

// ---------- Impression d'une copie corrigée (espace enseignant) ----------
// La copie est rendue dans un bloc #eval-impression ajouté à la page, puis le navigateur ouvre sa
// fenêtre d'impression (choix de l'imprimante, ou « Enregistrer au format PDF »). Pendant
// l'impression, evaluations.css (@media print) masque tout le site sauf ce bloc.
// FORMAT : toute la mise en page imprimée est dans evalImpressionHtml ci-dessous (et ses styles
// .imp-… dans evaluations.css) ; c'est le seul endroit à modifier pour changer le format.
// Couleurs d'origine (noir) ; en rouge seulement les lignes fausses ou incomplètes de la réponse de
// l'élève et la note finale.

// Mention selon la note sur 20, bonus compris.
function evalMention(note20) {
  if (note20 >= 18) return "Félicitations";
  if (note20 >= 16) return "Très bien";
  if (note20 >= 14) return "Bien";
  if (note20 >= 12) return "Assez bien";
  return "Échec";
}

// Réponse de l'élève, ligne par ligne. Champs facultatifs du détail d'une question, relevés par la
// correction (extraits exacts de la réponse) : « erreurs » (ce qui est faux : extrait barré, ligne en
// rouge) et « incompletes » (ligne incomplète : en rouge). Une réponse à 0 point est toute en rouge, barrée.
function evalReponseBarreeHtml(texte, d, toutFaux) {
  const liste = v => (Array.isArray(v) ? v : []).filter(e => typeof e === "string" && e.trim());
  const erreurs = liste(d.erreurs), incompletes = liste(d.incompletes);
  return texte.split("\n").map(l => {
    if (toutFaux && l.trim()) return `<span class="imp-ligne-fausse"><del class="imp-erreur">${escapeHtml(l)}</del></span>`;
    const fautes = erreurs.filter(e => l.includes(e));
    if (!fautes.length) {
      return incompletes.some(e => l.includes(e)) ? `<span class="imp-ligne-fausse">${escapeHtml(l)}</span>` : escapeHtml(l);
    }
    const plages = [];
    for (const e of fautes) for (let i = l.indexOf(e); i !== -1; i = l.indexOf(e, i + e.length)) plages.push([i, i + e.length]);
    plages.sort((a, b) => a[0] - b[0]);
    let html = "", pos = 0;
    for (const [debut, fin] of plages) {
      if (fin <= pos) continue;
      const x = Math.max(debut, pos);
      html += escapeHtml(l.slice(pos, x)) + `<del class="imp-erreur">${escapeHtml(l.slice(x, fin))}</del>`;
      pos = fin;
    }
    return `<span class="imp-ligne-fausse">${html}${escapeHtml(l.slice(pos))}</span>`;
  }).join("<br>");
}

function evalImpressionHtml(annee, classe, ev, n) {
  const details = n.details || {};
  const reponses = n.reponses || {};
  const fermee = evalStatut(annee, classe, ev) === "cloturee";
  const questions = ev.questions.map((q, i) => {
    const d = (q.bonus ? n.bonus : details[q.id]) || {};
    const r = reponses[q.id];
    const bareme = q.bonus ? `bonus, +${evalNombre(EVAL_BONUS)} sur 20` : evalPoints(q.points);
    const obtenu = typeof d.points !== "number" ? ""
      : q.bonus ? `+${evalNombre(d.points)} sur 20` : `${evalNombre(d.points)} / ${evalNombre(q.points)}`;
    const zero = typeof d.points === "number" && d.points === 0;
    return `
      <section class="imp-question">
        <h3>${evalNumeroQuestion(ev, q)} <span class="imp-bareme">(${bareme})</span>${obtenu ? `<span class="imp-obtenu">${obtenu}</span>` : ""}</h3>
        <div class="imp-enonce">${q.enonce}</div>
        ${q.type === "qcm" ? `<ol class="imp-choix" type="a">${q.choix.map(ch => `<li>${escapeHtml(ch)}</li>`).join("")}</ol>` : ""}
        <div class="imp-reponse"><p class="imp-lib">Réponse de l'élève</p>
          <p>${r ? evalReponseBarreeHtml(r, d, zero) : "<em>Sans réponse</em>"}</p></div>
        ${d.remarque ? `<div class="imp-remarque"><p class="imp-lib">Correction</p><p>${escapeHtml(d.remarque)}</p></div>` : ""}
        ${fermee && ev.corrige && ev.corrige[q.id] ? `<div class="imp-corrige"><p class="imp-lib">Corrigé</p>${ev.corrige[q.id]}</div>` : ""}
      </section>`;
  }).join("");
  const note20 = evalNoteCopie20(n, ev.total);
  return `
    <article class="imp-copie">
      <header class="imp-tete">
        <div>
          <p class="imp-site">Alpha Omega Math</p>
          <h1>${escapeHtml(ev.titre)}</h1>
          <p>${escapeHtml(evalLabelClasse(classe))}, ${escapeHtml(ev.chapitre)}. Publiée le ${evalDate(ev.date, true)}, année ${escapeHtml(annee)}.</p>
          <p class="imp-nom">Nom : ……………………………………</p>
        </div>
        <div class="imp-note">
          <p class="imp-note-val">${evalNombre(note20)}/20</p>
          <p class="imp-mention">${evalMention(note20)}</p>
          ${evalBonusObtenu(n) > 0 ? `<p>dont +${evalNombre(evalBonusObtenu(n))} de bonus</p>` : ""}
        </div>
      </header>
      <p class="imp-dates">${n.reponduLe ? `Répondu le ${evalDate(n.reponduLe.slice(0, 10), true)}` : ""}${n.corrigeLe ? `${n.reponduLe ? ", c" : "C"}orrigé le ${evalDate(n.corrigeLe, true)}` : ""}.</p>
      ${n.commentaire ? `<div class="imp-commentaire"><p class="imp-lib">Appréciation</p><p>${escapeHtml(n.commentaire)}</p></div>` : ""}
      ${questions}
    </article>`;
}

function evalImprimerCopie(annee, classe, id, empreinte) {
  const ev = evalTrouver(annee, classe, id);
  const notes = evalNotes(annee, classe, id);
  const n = notes && notes.notes[empreinte];
  if (!ev || !n) { alert("Cette copie corrigée est introuvable : rechargez la page puis réessayez."); return; }
  let zone = document.getElementById("eval-impression");
  if (!zone) {
    zone = document.createElement("div");
    zone.id = "eval-impression";
    document.body.appendChild(zone);
  }
  zone.innerHTML = evalImpressionHtml(annee, classe, ev, n);
  const titre = document.title;
  // Nom proposé pour « Enregistrer au format PDF »
  document.title = `${evalLabelClasse(classe)} ${id} copie corrigée`;
  document.body.classList.add("eval-impression-active");
  const fin = () => {
    window.removeEventListener("afterprint", fin);
    document.body.classList.remove("eval-impression-active");
    document.title = titre;
    zone.innerHTML = "";
  };
  window.addEventListener("afterprint", fin);
  window.print();
}

// ---------- Page « Méthode de correction » ----------
function loadMethodeCorrectionPage() {
  const c = document.getElementById("content");
  if (!c) return;
  evalRendu++;
  if (typeof setSidebarCollapsed === "function") setSidebarCollapsed(true);
  if (typeof setActiveNav === "function") setActiveNav("evaluations");
  c.innerHTML = `
    <div class="eval-page eval-methode">
      <button type="button" class="eval-lien eval-retour" onclick="loadEvaluationsPage()">Retour aux évaluations</button>
      <h1 class="eval-title">Méthode de correction</h1>
      <p class="subtitle">Comment les copies sont notées, et pourquoi la justification compte autant que le résultat.</p>

      <div class="eval-methodes">
        <section class="eval-methode-carte eval-methode-carte--appliquee" aria-labelledby="methode-fr">
          <p class="eval-methode-etiquette">Méthode appliquée sur ce site</p>
          <h2 id="methode-fr">Méthode française</h2>
          <p>La correction porte sur la façon dont le résultat est établi, pas seulement sur le résultat. Elle est centrée sur :</p>
          <ul>
            <li><strong>la justification des calculs</strong> : chaque étape est écrite et découle de la précédente ;</li>
            <li><strong>la rédaction correcte</strong> : phrases complètes, notations exactes, unités, phrase de conclusion ;</li>
            <li><strong>l'application des propriétés</strong> : la règle ou le théorème utilisé est le bon, et il est appliqué dans ses conditions ;</li>
            <li><strong>la cohérence du raisonnement</strong> : les étapes s'enchaînent logiquement jusqu'à la conclusion.</li>
          </ul>
        </section>

        <section class="eval-methode-carte" aria-labelledby="methode-us">
          <p class="eval-methode-etiquette">Pour comparaison</p>
          <h2 id="methode-us">Méthode américaine</h2>
          <p>La correction valorise surtout la démarche et la compréhension. Elle est centrée sur :</p>
          <ul>
            <li><strong>la méthode</strong> : la bonne stratégie est choisie pour résoudre le problème ;</li>
            <li><strong>la cohérence des étapes</strong> : la démarche suivie tient debout d'un bout à l'autre ;</li>
            <li><strong>la compréhension intuitive</strong> : l'élève montre qu'il a saisi le sens de ce qu'il calcule.</li>
          </ul>
          <p class="eval-methode-note">La forme de la rédaction et la citation des propriétés y pèsent moins.</p>
        </section>
      </div>

      <section class="eval-admin-bloc eval-methode-detail" aria-labelledby="methode-points">
        <h2 id="methode-points">Comment les points sont attribués</h2>
        <p>Chaque question a un barème en points, indiqué sur l'évaluation. La note finale est la somme des points, ramenée sur 20.</p>
        <dl class="eval-methode-types">
          <div>
            <dt>Questions à choix multiples</dt>
            <dd>Tous les points si la bonne réponse est choisie, aucun sinon.</dd>
          </div>
          <div>
            <dt>Questions à réponse numérique</dt>
            <dd>Tous les points si la valeur est juste, quelle que soit son écriture (22, 22,0 ou « = 22 »), aucun sinon.</dd>
          </div>
          <div>
            <dt>Questions à rédiger</dt>
            <dd>Les points sont répartis entre les quatre critères de la méthode française et le résultat, par demi-points :
              <ul>
                <li>un résultat juste sans justification n'obtient <strong>pas plus de la moitié</strong> des points ;</li>
                <li>une démarche juste avec une erreur de calcul garde les points de la méthode et de la rédaction ;</li>
                <li>une propriété mal choisie ou appliquée hors de ses conditions fait perdre les points qui en dépendent ;</li>
                <li>une réponse vide obtient 0.</li>
              </ul>
            </dd>
          </div>
        </dl>
        <p><strong>Question bonus.</strong> Chaque évaluation se termine par une question bonus facultative : un QCM à quatre
          choix sur une application concrète d'une formule de l'évaluation (sciences, économie, data, IA, transports…). Une bonne
          réponse ajoute ${evalNombre(EVAL_BONUS)} point à la note sur 20, même au-delà de 20 (20,5/20 possible) ; une réponse
          fausse ou vide n'enlève rien. Le corrigé explique la bonne réponse et le piège des autres choix.</p>
        <p>Pour chaque question, la copie corrigée indique les points obtenus et une remarque qui nomme ce qui manque :
          justification, rédaction, propriété ou raisonnement. Le commentaire général résume ce qui est réussi et ce qu'il faut retravailler.
          Le corrigé détaillé est publié quand l'évaluation est fermée.</p>
      </section>
      ${evalMethodeInfoHtml()}
    </div>`;
  c.scrollTop = 0;
}

// Texte d'information : comparaison des traditions de correction en France et aux États-Unis.
function evalMethodeInfoHtml() {
  const liste = items => `<ul>${items.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const lignes = [
    ["Objectif principal", "Rigueur, démonstration, logique", "Résolution de problèmes, compréhension"],
    ["Rédaction", "Très formelle, phrases complètes", "Moins formelle, étapes essentielles"],
    ["Hypothèses", "Toujours vérifiées et citées", "Souvent implicites"],
    ["Barème", "Raisonnement > résultat", "Résultat + méthode"],
    ["Erreurs", "Une erreur conceptuelle peut annuler", "Erreurs partielles souvent tolérées"],
    ["Style", "« Maths à la française »", "« Problem solving »"],
    ["Concours / examens", "Très théoriques", "Très appliqués"],
  ];
  return `
    <section class="eval-info-comparee" aria-labelledby="info-comparee">
      <p class="eval-methode-etiquette">Pour information</p>
      <h2 id="info-comparee">Corriger les mathématiques en France et aux États‑Unis</h2>

      <div class="eval-info-bloc eval-info-bloc--court">
        <h3>🎯 Réponse courte</h3>
        <p><strong>France (lycée + prépa)</strong> : correction rédactionnelle, rigoureuse, centrée sur le raisonnement, la justification, la structure logique, et la vérification des hypothèses. Une erreur de raisonnement peut annuler tout un résultat.</p>
        <p><strong>États‑Unis (high school + college)</strong> : correction procédurale, centrée sur la méthode employée, la cohérence des étapes, et la compréhension conceptuelle. La rédaction est moins formelle ; l'accent est mis sur la résolution de problèmes, les applications, et la pensée critique.</p>
      </div>

      <div class="eval-methodes">
        <div class="eval-methode-carte">
          <h3>🇫🇷 France : lycée et classes préparatoires</h3>
          <h4>🧩 Caractéristiques générales</h4>
          ${liste([
            "<strong>Rédaction complète obligatoire</strong> : phrases complètes, justification de chaque étape.",
            "<strong>Vérification systématique des hypothèses</strong> (continuité, dérivabilité, positivité…).",
            "<strong>Démonstrations formelles</strong> : structure logique, articulation des théorèmes.",
            "<strong>Barème sévère</strong> : une démonstration incomplète vaut souvent 0 point en prépa.",
            "<strong>Importance du raisonnement</strong> : le résultat seul ne vaut presque rien.",
            "<strong>Notation « à la française »</strong> : rigueur, élégance, précision.",
          ])}
          <h4>📘 En lycée</h4>
          <p>Correction centrée sur :</p>
          ${liste(["justification des calculs,", "rédaction correcte,", "application des propriétés,", "cohérence du raisonnement."])}
          <h4>🎓 En prépa (MPSI, PCSI, MP, etc.)</h4>
          <p>Correction très académique, héritée des concours (X, ENS, Mines, Centrale).</p>
          <p>Le correcteur cherche :</p>
          ${liste(["définitions parfaitement énoncées,", "théorèmes cités avec leurs hypothèses,", "enchaînement logique impeccable,", "rédaction fluide et lisible,", "absence d'erreurs conceptuelles."])}
          <p class="eval-info-cle">En prépa, la copie est évaluée comme un mini‑article mathématique.</p>
        </div>

        <div class="eval-methode-carte">
          <h3>🇺🇸 États‑Unis : high school et undergraduate</h3>
          <h4>🧩 Caractéristiques générales</h4>
          <p>Correction moins formelle, plus orientée vers :</p>
          ${liste(["la compréhension conceptuelle,", "la procédure,", "la résolution de problèmes,", "les applications (sciences, économie, data)."])}
          <p>La rédaction est beaucoup moins codifiée qu'en France.</p>
          <p>Les enseignants valorisent :</p>
          ${liste(["la pensée critique,", "la créativité,", "la capacité à modéliser un problème."])}
          <h4>📘 High school (équivalent lycée)</h4>
          <p>Beaucoup de QCM, exercices courts, problèmes appliqués.</p>
          <p>Correction centrée sur :</p>
          ${liste(["la méthode,", "la cohérence des étapes,", "la compréhension intuitive."])}
          <h4>🎓 Undergraduate (équivalent L1–L2)</h4>
          ${liste([
            "En analyse / algèbre : rédaction correcte mais moins formelle qu'en prépa.",
            "En calcul différentiel / intégral : importance de la procédure (techniques d'intégration, dérivation).",
            "En statistiques : importance de l'interprétation et de la justification.",
          ])}
          <p class="eval-info-cle">Aux États‑Unis, la copie est évaluée comme une résolution de problème, pas comme une démonstration académique.</p>
        </div>
      </div>

      <div class="eval-info-bloc">
        <h3>🆚 Comparaison synthétique</h3>
        <div class="eval-admin-tableau">
          <table class="eval-info-tableau">
            <thead><tr><th>Critère</th><th>🇫🇷 France (lycée + prépa)</th><th>🇺🇸 États‑Unis (high school + college)</th></tr></thead>
            <tbody>${lignes.map(l => `<tr><th scope="row">${l[0]}</th><td>${l[1]}</td><td>${l[2]}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      </div>

      <div class="eval-info-bloc">
        <h3>📌 Pourquoi cette différence ?</h3>
        ${liste([
          "La France a une tradition bourbakiste, centrée sur la structure logique et la démonstration.",
          "Les États‑Unis ont une tradition appliquée, influencée par l'ingénierie, l'économie, et les sciences expérimentales.",
        ])}
      </div>
    </section>`;
}
