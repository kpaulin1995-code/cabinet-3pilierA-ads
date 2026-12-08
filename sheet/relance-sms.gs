/**
 * RELANCE SMS DES LEADS « Pas de réponse » (Twilio, expéditeur « MonPilier3 »)
 *
 * Onglet SUIVI_COMMERCIAL :
 *   B Nom prénom · C Téléphone · H Statut · I/J/K Appel 1/2/3
 *   R « SMS envoyés » (rempli par le script) · S « STOP » (case à cocher)
 *
 * Règles :
 *   - seulement si Statut = « Pas de réponse » et STOP non coché ;
 *   - SMS 1, 2 ou 3 selon le dernier appel coché (un seul envoi par niveau) ;
 *   - du lundi au samedi, 8 h - 20 h (heure de Genève), sinon au créneau suivant ;
 *   - numéros suisses (+41) et français (+33) uniquement ;
 *   - au moins JOURS_MIN_ENTRE_SMS jours entre deux SMS au même lead ;
 *   - au plus MAX_SMS_PAR_PASSAGE envois par passage (sécurité).
 *
 * Identifiants Twilio : JAMAIS dans ce code.
 *   Apps Script > Paramètres du projet > Propriétés du script :
 *     TWILIO_SID    = Account SID (commence par AC…)
 *     TWILIO_TOKEN  = Auth Token
 *
 * Mise en route (dans cet ordre) :
 *   1. envoyerSmsTest()            -> les 4 textes arrivent sur NUMERO_TEST
 *   2. lancerRattrapageEtActiver() -> 1 SMS de rattrapage aux leads déjà en
 *                                     « Pas de réponse », puis relance auto
 *                                     toutes les 15 minutes
 */

const SMS_EXPEDITEUR = "MonPilier3";
const NUMERO_TEST = "+41783164943";
const LIEN_CALENDLY = "https://calendly.com/tellancia-info/30min";
const CONTACT = "WhatsApp +41 78 316 49 43";
const MAX_SMS_PAR_PASSAGE = 40;
const JOURS_MIN_ENTRE_SMS = 2;   // délai minimum entre deux SMS au même lead

const COL_SMS = 18;   // R
const COL_STOP = 19;  // S

function textesSms_(prenom) {
  const bonjour = prenom ? "Bonjour " + prenom + ", " : "Bonjour, ";
  return {
    RATTRAPAGE: bonjour + "ici Kevin de Mon Pilier 3.ch. Vous avez demandé sur Facebook ou Instagram " +
      "une analyse gratuite de votre 3ème pilier A, mais nous n'avons pas réussi à vous joindre. " +
      "Toujours intéressé(e) ? Réservez 30 min : " + LIEN_CALENDLY + " ou écrivez-moi : " + CONTACT,
    SMS1: bonjour + "ici Kevin de Mon Pilier 3.ch. Vous avez demandé sur Facebook ou Instagram " +
      "une analyse gratuite de votre 3ème pilier A. Je n'ai pas réussi à vous joindre. " +
      "Choisissez quand je vous rappelle : " + LIEN_CALENDLY + " ou écrivez-moi : " + CONTACT,
    SMS2: bonjour + "Kevin de Mon Pilier 3.ch. Pour votre 3ème pilier A, l'analyse gratuite dure " +
      "30 min au téléphone : frais, souplesse des versements, valeur de rachat. Sans engagement. " +
      "Votre créneau : " + LIEN_CALENDLY + " ou écrivez-moi : " + CONTACT,
    SMS3: bonjour + "dernier message de ma part pour l'analyse gratuite de votre 3ème pilier A. " +
      "Pour que je vous rappelle, réservez 30 min : " + LIEN_CALENDLY + " ou écrivez-moi : " +
      CONTACT + ". Kevin, Mon Pilier 3.ch"
  };
}

/** Prénom = 1er mot du nom, seulement s'il y a au moins 2 mots et pas d'initiale. */
function prenom_(nomComplet) {
  const mots = String(nomComplet || "").trim().split(/\s+/).filter(Boolean);
  if (mots.length < 2) return "";
  const m = mots[0];
  if (m.length < 2 || /[.\d@]/.test(m)) return "";
  return m.charAt(0).toUpperCase() + m.slice(1).toLowerCase();
}

/** Renvoie un numéro +41… ou +33… valide, sinon "". */
function numero_(brut) {
  let n = String(brut || "").replace(/^p:/i, "").replace(/[\s.\-()]/g, "");
  if (n.startsWith("00")) n = "+" + n.slice(2);
  return /^\+(41|33)\d{9}$/.test(n) ? n : "";
}

function dansLesHoraires_() {
  const maintenant = new Date();
  const jour = Number(Utilities.formatDate(maintenant, "Europe/Zurich", "u")); // 1 = lundi, 7 = dimanche
  const heure = Number(Utilities.formatDate(maintenant, "Europe/Zurich", "H"));
  return jour <= 6 && heure >= 8 && heure < 20;
}

function horodatage_() {
  return Utilities.formatDate(new Date(), "Europe/Zurich", "dd.MM HH:mm");
}

function envoyerSms_(numero, texte) {
  const props = PropertiesService.getScriptProperties();
  const sid = props.getProperty("TWILIO_SID");
  const token = props.getProperty("TWILIO_TOKEN");
  if (!sid || !token) throw new Error("Propriétés TWILIO_SID / TWILIO_TOKEN manquantes.");
  const reponse = UrlFetchApp.fetch(
    "https://api.twilio.com/2010-04-01/Accounts/" + sid + "/Messages.json",
    {
      method: "post",
      headers: { Authorization: "Basic " + Utilities.base64Encode(sid + ":" + token) },
      payload: { From: SMS_EXPEDITEUR, To: numero, Body: texte, SmartEncoded: "true" },
      muteHttpExceptions: true
    }
  );
  const ok = reponse.getResponseCode() === 201;
  if (!ok) Logger.log("Erreur Twilio vers " + numero + " : " + reponse.getContentText());
  return ok;
}

function feuille_() {
  const f = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("SUIVI_COMMERCIAL");
  if (!f) throw new Error("L'onglet SUIVI_COMMERCIAL est introuvable.");
  if (!f.getRange(1, COL_SMS).getValue()) f.getRange(1, COL_SMS).setValue("SMS envoyés");
  if (!f.getRange(1, COL_STOP).getValue()) {
    f.getRange(1, COL_STOP).setValue("STOP");
    f.getRange(2, COL_STOP, Math.max(f.getMaxRows() - 1, 1), 1).insertCheckboxes();
  }
  return f;
}

/** Lit les lignes utiles. niveau = dernier appel coché (0 à 3). */
function lignes_(f) {
  const derniere = f.getLastRow();
  if (derniere < 2) return [];
  return f.getRange(2, 1, derniere - 1, COL_STOP).getValues().map((l, i) => {
    const journal = String(l[COL_SMS - 1] || "");
    const rattrapage = journal.match(/RATTRAPAGE[^/]*niveau (\d)/);
    return {
      ligne: i + 2,
      nom: l[1],
      numero: numero_(l[2]),
      statut: String(l[7] || "").trim(),
      niveau: l[10] === true ? 3 : l[9] === true ? 2 : l[8] === true ? 1 : 0,
      journal: journal,
      niveauRattrapage: rattrapage ? Number(rattrapage[1]) : -1,
      stop: l[COL_STOP - 1] === true
    };
  });
}

/** Date du dernier SMS noté en colonne R (format « dd.MM HH:mm »), ou null. */
function dernierEnvoi_(journal) {
  const dates = String(journal || "").match(/\d{2}\.\d{2} \d{2}:\d{2}/g);
  if (!dates) return null;
  const m = dates[dates.length - 1].match(/(\d{2})\.(\d{2}) (\d{2}):(\d{2})/);
  const maintenant = new Date();
  let d = new Date(maintenant.getFullYear(), Number(m[2]) - 1, Number(m[1]), Number(m[3]), Number(m[4]));
  if (d > maintenant) d.setFullYear(d.getFullYear() - 1);  // passage d'année
  return d;
}

function tropTot_(lead) {
  const d = dernierEnvoi_(lead.journal);
  return d !== null && (new Date() - d) < JOURS_MIN_ENTRE_SMS * 24 * 3600 * 1000;
}

function noter_(f, lead, texte) {
  const valeur = lead.journal ? lead.journal + " / " + texte : texte;
  f.getRange(lead.ligne, COL_SMS).setValue(valeur);
}

/** Relance automatique (déclencheur toutes les 15 min). */
function relancerSms() {
  if (!dansLesHoraires_()) return;
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const f = feuille_();
    let envois = 0;
    lignes_(f).forEach(lead => {
      if (envois >= MAX_SMS_PAR_PASSAGE) return;
      if (lead.statut !== "Pas de réponse" || lead.stop || lead.niveau === 0) return;
      const code = "SMS" + lead.niveau;
      if (lead.journal.indexOf(code) !== -1 || lead.niveau <= lead.niveauRattrapage) return;
      if (tropTot_(lead)) return;  // le SMS partira au passage suivant le délai
      if (!lead.numero) { Logger.log("Ligne " + lead.ligne + " : numéro non valide, pas d'envoi."); return; }
      if (envoyerSms_(lead.numero, textesSms_(prenom_(lead.nom))[code])) {
        noter_(f, lead, code + " " + horodatage_());
        envois++;
      }
    });
    if (envois) Logger.log(envois + " SMS de relance envoyé(s).");
  } finally {
    lock.releaseLock();
  }
}

/** Étape 1 : envoie les 4 textes sur le numéro de test, rien d'autre. */
function envoyerSmsTest() {
  const textes = textesSms_("Kevin");
  ["RATTRAPAGE", "SMS1", "SMS2", "SMS3"].forEach(code => {
    const ok = envoyerSms_(NUMERO_TEST, textes[code]);
    Logger.log(code + " (" + textes[code].length + " caractères) : " + (ok ? "envoyé" : "ÉCHEC, voir l'erreur ci-dessus"));
  });
}

/** Étape 2 : rattrapage des « Pas de réponse » existants, puis relance automatique. */
function lancerRattrapageEtActiver() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const f = feuille_();
    let envois = 0;
    lignes_(f).forEach(lead => {
      if (lead.statut !== "Pas de réponse" || lead.stop || lead.journal.indexOf("RATTRAPAGE") !== -1) return;
      if (envois >= MAX_SMS_PAR_PASSAGE) return;
      if (!lead.numero) { Logger.log("Ligne " + lead.ligne + " : numéro non valide, pas d'envoi."); return; }
      if (envoyerSms_(lead.numero, textesSms_(prenom_(lead.nom)).RATTRAPAGE)) {
        noter_(f, lead, "RATTRAPAGE " + horodatage_() + " (niveau " + lead.niveau + ")");
        envois++;
      }
    });
    Logger.log(envois + " SMS de rattrapage envoyé(s).");
  } finally {
    lock.releaseLock();
  }
  const fonction = "relancerSms";
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === fonction)
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger(fonction).timeBased().everyMinutes(15).create();
  Logger.log("Relance automatique activée : toutes les 15 minutes.");
}
