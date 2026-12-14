/**
 * RELANCE E-MAIL DES LEADS « Pas de réponse » — fichier EMAIL.gs du projet Apps Script du Sheet.
 * Expéditeur : info@tellancia.ch (boîte Outlook). Deux voies d'envoi :
 *   - Brevo si la propriété de script BREVO_API_KEY existe (domaine tellancia.ch authentifié dans Brevo) ;
 *   - sinon Gmail, avec info@tellancia.ch en alias « Envoyer des e-mails en tant que » (via le SMTP de la boîte Outlook).
 *   Dans les deux cas, les réponses arrivent dans la boîte Outlook info@tellancia.ch.
 *
 * Feuille SUIVI_COMMERCIAL : A Date · B Nom prénom · D Mail · G « 3P où ? » · H Statut ·
 *   S « STOP » · T « E-mails envoyés » (créée par le script).
 * Règles : Statut = « Pas de réponse », STOP non coché, G contient « assurance » ou « banque »
 *   (les « je n'en ai pas » ne reçoivent rien) ; e-mails 1 à 4 à J+1, J+3, J+6, J+10 ;
 *   au moins 2 jours entre deux e-mails ; lundi-samedi 8h-20h (Europe/Zurich).
 *   Leads plus anciens que l'activation : la séquence démarre le jour de l'activation (rattrapage).
 *
 * ÉTAPE 1 (seule autorisée pour l'instant) : envoyerEmailsTest() → 5 e-mails de test à ADRESSE_TEST.
 * ÉTAPE 2 (seulement après validation de Kevin) : lancerEmailsEtActiver().
 * Tous les noms commencent par EM_ / em pour ne pas entrer en conflit avec SMS.gs.
 */
const EM_EXPEDITEUR = "info@tellancia.ch";
const EM_NOM_EXPEDITEUR = "Kevin | Mon Pilier 3.ch";
const EM_ADRESSE_TEST = "info@tellancia.ch";   // où arrivent les e-mails de test
const EM_CALENDLY = "https://calendly.com/tellancia-info/30min";
const EM_WHATSAPP = "+41 78 316 49 43";
const EM_JOURS = [1, 3, 6, 10];                // E1, E2, E3, E4 (jours après le début)
const EM_JOURS_MIN_ENTRE = 2;
const EM_MAX_PAR_PASSAGE = 30;
const EM_COL_STOP = 19;   // S
const EM_COL_JOURNAL = 20; // T

// ---------------------------------------------------------------- TEXTES
// Blocs : {p: "texte"} paragraphe · {ul: [...]} liste · {btn: "libellé"} bouton Calendly ·
//         {note: "texte"} petit texte gris · {alerte: "texte"} encadré. **gras** autorisé.

function emTextes_(prenom, variante) {
  const bonjour = prenom ? "Bonjour " + prenom + "," : "Bonjour,";
  const assurance = variante === "A";
  const E = {};

  E.E1 = {
    objet: (prenom ? prenom + ", savez-vous" : "Savez-vous") + " combien votre 3ème pilier A vous coûte ?",
    blocs: [
      {p: bonjour},
      {p: "Vous nous avez demandé une analyse gratuite de votre 3ème pilier A. J'ai essayé de vous appeler, sans succès : je me permets donc de vous écrire."},
      {p: "Une question simple : **savez-vous combien votre 3ème pilier A vous coûte chaque année ?**"},
      {p: "La plupart des personnes que nous appelons ne le savent pas. Et c'est normal : les frais n'arrivent jamais sous forme de facture. Ils sont prélevés discrètement, année après année, directement sur votre épargne."},
      {p: "Le problème, c'est la durée. Sur 20 ou 30 ans, une différence de frais qui paraît minime peut représenter **des dizaines de milliers de francs en moins** le jour où vous toucherez votre capital."},
      assurance
        ? {p: "Avec un 3ème pilier A en assurance, s'y ajoutent souvent **une prime fixe à payer chaque année**, quoi qu'il arrive, et **une valeur de rachat** qui, les premières années, est inférieure à ce que vous avez versé."}
        : {p: "Même en banque, deux solutions de 3ème pilier A peuvent avoir **des frais et des stratégies de placement très différents**. Et personne ne vous prévient quand la vôtre n'est plus adaptée."},
      {p: "En 30 minutes au téléphone, on regarde votre contrat ensemble et vous savez enfin où vous en êtes. C'est gratuit et sans engagement."},
      {btn: "Je choisis mon créneau de 30 min"},
      {p: "À très vite,"}
    ]
  };

  E.E2 = assurance ? {
    objet: "Ce que les frais de votre 3ème pilier A vous coûtent vraiment",
    blocs: [
      {p: bonjour},
      {p: "Je vous ai écrit il y a deux jours au sujet de votre 3ème pilier A. Aujourd'hui, je voudrais vous montrer pourquoi ça vaut la peine de le vérifier, avec un exemple simple."},
      {alerte: "**7 000 CHF versés chaque année pendant 25 ans, c'est 175 000 CHF d'épargne.**<br>Si votre contrat prélève **1 % de frais de plus par an** qu'une autre solution, cela représente **près de 23 000 CHF de frais en plus** sur la durée.<br>Et c'est sans compter ce que cet argent aurait pu rapporter s'il était resté placé."},
      {note: "Exemple illustratif, calculé sur les seuls montants versés, sans hypothèse de rendement. Les chiffres réels dépendent de votre contrat : c'est justement ce que l'analyse permet de savoir."},
      {p: "Et les frais ne sont pas le seul point :"},
      {ul: [
        "**La prime fixe.** Si un jour vous ne pouvez plus la payer (perte d'emploi, naissance, achat immobilier), le contrat peut être réduit, avec des conséquences sur le capital final.",
        "**La valeur de rachat.** C'est ce que vous récupéreriez vraiment en cas de transfert. Beaucoup de personnes découvrent qu'elle est bien inférieure à ce qu'elles imaginaient.",
        "**La couverture décès / invalidité.** Elle a de la valeur, mais elle a aussi un coût. En avez-vous encore besoin, et à ce prix-là ?"
      ]},
      {p: "Chaque année qui passe sans vérifier, ce sont des frais qui continuent de tomber."},
      {alerte: "**Important :** ne résiliez jamais un contrat d'assurance sans l'avoir fait analyser. Une résiliation peut entraîner une perte (valeur de rachat) ou la fin d'une couverture dont vous avez peut-être besoin. Parfois, garder son contrat est la meilleure option, et nous vous le dirons."},
      {btn: "Je fais analyser mon contrat (30 min, gratuit)"},
      {p: "Bien à vous,"}
    ]
  } : {
    objet: "Votre 3ème pilier A en banque dort peut-être",
    blocs: [
      {p: bonjour},
      {p: "Je vous ai écrit il y a deux jours au sujet de votre 3ème pilier A. Il est déjà en banque : c'est une bonne base. Mais c'est souvent là que s'arrête la réflexion."},
      {p: "Beaucoup de 3ème pilier A bancaires restent des années **sur la même solution, sans que personne ne vérifie** si les frais sont raisonnables ou si la stratégie correspond encore à votre horizon jusqu'à la retraite."},
      {alerte: "**7 000 CHF versés chaque année pendant 25 ans, c'est 175 000 CHF d'épargne.**<br>Une différence de **0,5 % de frais de gestion par an** représente **plus de 11 000 CHF** sur la durée.<br>Et c'est sans compter ce que cet argent aurait pu rapporter s'il était resté placé."},
      {note: "Exemple illustratif, calculé sur les seuls montants versés, sans hypothèse de rendement. Les chiffres réels dépendent de votre solution : c'est justement ce que l'analyse permet de savoir."},
      {p: "Trois questions à vous poser :"},
      {ul: [
        "**Où est placé votre argent ?** Sur un simple compte, ou dans des fonds adaptés au nombre d'années qu'il vous reste avant la retraite ?",
        "**Combien payez-vous de frais de gestion ?** Si vous ne connaissez pas la réponse, c'est le premier point à vérifier.",
        "**Votre solution suit-elle votre vie ?** Âge, projets immobiliers, retraite anticipée, autres comptes 3ème pilier A…"
      ]},
      {p: "En 30 minutes, nous faisons le point ensemble. Si une autre solution est dans votre intérêt, nous vous la présentons. Sinon, vous aurez au moins la certitude d'être bien placé."},
      {btn: "Je fais le point (30 min, gratuit)"},
      {p: "Bien à vous,"}
    ]
  };

  E.E3 = {
    objet: "« Je n'ai pas le temps » (et les autres bonnes raisons de remettre à plus tard)",
    blocs: [
      {p: bonjour},
      {p: "Si vous n'avez pas encore pris rendez-vous pour l'analyse de votre 3ème pilier A, c'est sûrement pour l'une de ces raisons. Je vous réponds franchement :"},
      {ul: [
        "**« Je n'ai pas le temps. »** L'analyse dure 30 minutes, par téléphone, au moment qui vous arrange, y compris en début de soirée.",
        "**« Je n'y connais rien. »** C'est exactement notre rôle. Vous n'avez rien à préparer ; si vous avez votre dernier relevé annuel sous la main, c'est un plus.",
        "**« Je ne veux pas qu'on me force la main. »** Vous ne signez rien pendant l'appel. Vous repartez avec une vision claire de votre contrat, et vous décidez ensuite, seul et sans engagement.",
        "**« Qu'est-ce que vous y gagnez ? »** Bonne question. Si vous choisissez une solution avec nous, nous sommes rémunérés par une commission. Nous vous en informons toujours par écrit, avant tout conseil."
      ]},
      {p: assurance
        ? "Ce qui coûte vraiment cher, c'est de continuer à payer des frais et une prime pendant des années sans savoir si c'est dans votre intérêt."
        : "Ce qui coûte vraiment cher, c'est de laisser son épargne retraite sur une solution qui n'est plus adaptée, pendant des années, sans le savoir."},
      {btn: "Je réserve mes 30 minutes"},
      {p: "Vous préférez écrire ? Je suis aussi sur WhatsApp au " + EM_WHATSAPP + "."},
      {p: "Bien à vous,"}
    ]
  };

  E.E4 = {
    objet: "Je clôture votre demande ?",
    blocs: [
      {p: bonjour},
      {p: "C'est mon dernier message au sujet de votre demande d'analyse de votre 3ème pilier A. Je ne veux pas vous importuner."},
      {p: "Juste une chose avant de clôturer votre dossier : **si vous ne faites rien, rien ne change.** Ni les frais, ni " + (assurance ? "la prime, ni la valeur de rachat" : "la stratégie de placement") + ". C'est peut-être très bien ainsi. Mais autant le savoir, plutôt que de le découvrir le jour de la retraite."},
      {p: "Si le moment n'est pas le bon, aucun souci : vous pouvez réserver quand vous voulez."},
      {btn: "Je réserve mon analyse gratuite"},
      {p: "Et si vous préférez que je vous rappelle, répondez simplement à cet e-mail avec le meilleur moment pour vous."},
      {p: "Bien à vous,"}
    ]
  };
  return E;
}

// ---------------------------------------------------------------- MISE EN FORME
function emGras_(t) { return t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
function emSansGras_(t) { return t.replace(/\*\*(.+?)\*\*/g, "$1").replace(/<br>/g, "\n"); }

function emSignatureHtml_() {
  return '<p style="margin:24px 0 0;font-size:15px;line-height:1.5;color:#0B1426"><strong>Kevin</strong><br>' +
    'Mon Pilier 3.ch, un service de Tellancia Sàrl, Genève<br>' +
    'WhatsApp ' + EM_WHATSAPP + ' · <a href="https://monpilier3.ch" style="color:#E63312">monpilier3.ch</a></p>' +
    '<p style="margin:20px 0 0;font-size:12px;line-height:1.5;color:#6b7280">Tellancia Sàrl, intermédiaire d\'assurance inscrit au registre FINMA n° F01536008 · ' +
    'conseiller inscrit au registre LSFin n° 37143.<br>Vous recevez cet e-mail suite à votre demande d\'analyse sur Facebook ou Instagram. ' +
    'Vous ne souhaitez plus recevoir nos messages ? Répondez simplement « STOP ».</p>';
}
function emSignatureTexte_() {
  return "\nKevin\nMon Pilier 3.ch, un service de Tellancia Sàrl, Genève\nWhatsApp " + EM_WHATSAPP + " · https://monpilier3.ch\n\n" +
    "Tellancia Sàrl, intermédiaire d'assurance inscrit au registre FINMA n° F01536008 · conseiller inscrit au registre LSFin n° 37143.\n" +
    "Vous recevez cet e-mail suite à votre demande d'analyse sur Facebook ou Instagram. Vous ne souhaitez plus recevoir nos messages ? Répondez « STOP ».";
}

function emRendre_(blocs) {
  let html = "", texte = "";
  blocs.forEach(b => {
    if (b.p) {
      html += '<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#0B1426">' + emGras_(b.p) + "</p>";
      texte += emSansGras_(b.p) + "\n\n";
    } else if (b.ul) {
      html += '<ul style="margin:0 0 16px;padding-left:20px">' + b.ul.map(li =>
        '<li style="margin:0 0 10px;font-size:16px;line-height:1.6;color:#0B1426">' + emGras_(li) + "</li>").join("") + "</ul>";
      texte += b.ul.map(li => "- " + emSansGras_(li)).join("\n") + "\n\n";
    } else if (b.alerte) {
      html += '<div style="margin:0 0 16px;padding:16px 18px;background:#F4F1EA;border-left:4px solid #E63312;border-radius:6px;' +
        'font-size:16px;line-height:1.6;color:#0B1426">' + emGras_(b.alerte) + "</div>";
      texte += emSansGras_(b.alerte) + "\n\n";
    } else if (b.note) {
      html += '<p style="margin:-8px 0 16px;font-size:13px;line-height:1.5;color:#6b7280"><em>' + emGras_(b.note) + "</em></p>";
      texte += "(" + emSansGras_(b.note) + ")\n\n";
    } else if (b.btn) {
      html += '<p style="margin:24px 0"><a href="' + EM_CALENDLY + '" style="display:inline-block;background:#E63312;color:#ffffff;' +
        'text-decoration:none;font-weight:700;font-size:16px;padding:14px 24px;border-radius:8px">' + b.btn + " →</a></p>";
      texte += b.btn + " : " + EM_CALENDLY + "\n\n";
    }
  });
  html = '<div style="max-width:600px;margin:0 auto;padding:24px 20px;font-family:Arial,Helvetica,sans-serif;background:#ffffff">' +
    html + emSignatureHtml_() + "</div>";
  return {html: html, texte: texte + emSignatureTexte_()};
}

function emEnvoyer_(destinataire, mail, prefixeObjet) {
  const rendu = emRendre_(mail.blocs);
  const objet = (prefixeObjet || "") + mail.objet;
  // Voie 1 : Brevo (si la propriété de script BREVO_API_KEY existe) — envoi au nom de info@tellancia.ch
  // sans passer par Gmail (domaine tellancia.ch authentifié dans Brevo).
  const cleBrevo = PropertiesService.getScriptProperties().getProperty("BREVO_API_KEY");
  if (cleBrevo) {
    const rep = UrlFetchApp.fetch("https://api.brevo.com/v3/smtp/email", {
      method: "post", contentType: "application/json", muteHttpExceptions: true,
      headers: {"api-key": cleBrevo, accept: "application/json"},
      payload: JSON.stringify({
        sender: {name: EM_NOM_EXPEDITEUR, email: EM_EXPEDITEUR}, replyTo: {email: EM_EXPEDITEUR},
        to: [{email: destinataire}], subject: objet, htmlContent: rendu.html, textContent: rendu.texte
      })
    });
    if (rep.getResponseCode() >= 300) throw new Error("Brevo " + rep.getResponseCode() + " : " + rep.getContentText());
    return;
  }
  // Voie 2 : Gmail, avec info@tellancia.ch comme compte ou comme alias « Envoyer en tant que ».
  const options = {htmlBody: rendu.html, name: EM_NOM_EXPEDITEUR, replyTo: EM_EXPEDITEUR};
  const compte = Session.getEffectiveUser().getEmail();
  if (compte.toLowerCase() !== EM_EXPEDITEUR) {
    if (GmailApp.getAliases().map(a => a.toLowerCase()).indexOf(EM_EXPEDITEUR) === -1) {
      throw new Error("Le script tourne sous " + compte + " et " + EM_EXPEDITEUR + " n'est pas un alias d'envoi de ce compte. " +
        "Ouvrez le projet avec le compte " + EM_EXPEDITEUR + ", ou ajoutez-le dans Gmail > Paramètres > Comptes > « Envoyer des e-mails en tant que ».");
    }
    options.from = EM_EXPEDITEUR;
  }
  GmailApp.sendEmail(destinataire, objet, rendu.texte, options);
}

// ---------------------------------------------------------------- ÉTAPE 1 : TEST
/** Envoie les 5 e-mails (E1, E2 assurance, E2 banque, E3, E4) à EM_ADRESSE_TEST, avec le prénom « Kevin ». Ne programme rien. */
function envoyerEmailsTest() {
  const A = emTextes_("Kevin", "A"), B = emTextes_("Kevin", "B");
  const lot = [["[TEST 1/5 · E1 assurance] ", A.E1], ["[TEST 2/5 · E2 assurance] ", A.E2], ["[TEST 3/5 · E2 banque] ", B.E2],
               ["[TEST 4/5 · E3 assurance] ", A.E3], ["[TEST 5/5 · E4 assurance] ", A.E4]];
  lot.forEach(([prefixe, mail]) => emEnvoyer_(EM_ADRESSE_TEST, mail, prefixe));
  Logger.log("5 e-mails de test envoyés à " + EM_ADRESSE_TEST + ". Aucun envoi programmé.");
}

// ---------------------------------------------------------------- ÉTAPE 2 : RELANCE (après validation)
function emPrenom_(nomComplet) {
  const mots = String(nomComplet || "").trim().split(/\s+/).filter(Boolean);
  if (mots.length < 2) return "";
  const m = mots[0];
  if (m.length < 2 || /[.\d@]/.test(m)) return "";
  return m.charAt(0).toUpperCase() + m.slice(1).toLowerCase();
}
function emVariante_(ou) {
  const v = String(ou || "").toLowerCase();
  if (v.indexOf("assurance") !== -1) return "A";
  if (v.indexOf("banque") !== -1) return "B";
  return "";
}
function emDansLesHoraires_() {
  const z = "Europe/Zurich", d = new Date();
  const jour = Number(Utilities.formatDate(d, z, "u")), heure = Number(Utilities.formatDate(d, z, "H"));
  return jour <= 6 && heure >= 8 && heure < 20;
}
function emFeuille_() {
  const f = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("SUIVI_COMMERCIAL");
  if (f.getRange(1, EM_COL_JOURNAL).getValue() === "") f.getRange(1, EM_COL_JOURNAL).setValue("E-mails envoyés").setFontWeight("bold");
  return f;
}
const EM_JOUR_MS = 24 * 3600 * 1000;

function relancerEmails() {
  if (!emDansLesHoraires_()) return;
  const debutProp = PropertiesService.getScriptProperties().getProperty("EMAIL_ACTIVATION");
  if (!debutProp) return;  // pas encore activé
  const activation = new Date(debutProp);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    const f = emFeuille_();
    const n = f.getLastRow();
    if (n < 2) return;
    const lignes = f.getRange(2, 1, n - 1, EM_COL_JOURNAL).getValues();
    const maintenant = new Date();
    let envois = 0;
    for (let i = 0; i < lignes.length && envois < EM_MAX_PAR_PASSAGE; i++) {
      const r = lignes[i];
      const mail = String(r[3] || "").trim();
      const variante = emVariante_(r[6]);
      if (String(r[7]).trim() !== "Pas de réponse" || r[EM_COL_STOP - 1] === true || !variante) continue;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) continue;
      const dateLead = r[0] instanceof Date ? r[0] : new Date(r[0]);
      if (isNaN(dateLead)) continue;
      const debut = dateLead > activation ? dateLead : activation;
      const journal = String(r[EM_COL_JOURNAL - 1] || "");
      const deja = (journal.match(/E\d/g) || []).length;
      if (deja >= EM_JOURS.length) continue;
      if ((maintenant - debut) < EM_JOURS[deja] * EM_JOUR_MS) continue;
      const dates = journal.match(/\d{2}\.\d{2}\.\d{4}/g);
      if (dates) {
        const [j, m, a] = dates[dates.length - 1].split(".").map(Number);
        if ((maintenant - new Date(a, m - 1, j)) < EM_JOURS_MIN_ENTRE * EM_JOUR_MS) continue;
      }
      const code = "E" + (deja + 1);
      try {
        emEnvoyer_(mail, emTextes_(emPrenom_(r[1]), variante)[code], "");
        const note = code + " " + Utilities.formatDate(maintenant, "Europe/Zurich", "dd.MM.yyyy HH:mm");
        f.getRange(i + 2, EM_COL_JOURNAL).setValue(journal ? journal + " / " + note : note);
        envois++;
      } catch (e) {
        Logger.log("Échec ligne " + (i + 2) + " : " + e);
      }
    }
    Logger.log(envois + " e-mail(s) envoyé(s).");
  } finally {
    lock.releaseLock();
  }
}

/** À lancer UNIQUEMENT après validation des tests par Kevin : date d'activation (rattrapage) + déclencheur toutes les heures. */
function lancerEmailsEtActiver() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("EMAIL_ACTIVATION")) {
    // Démarrage la veille : les leads existants reçoivent l'e-mail 1 au premier passage (rattrapage).
    props.setProperty("EMAIL_ACTIVATION", new Date(Date.now() - EM_JOURS[0] * EM_JOUR_MS).toISOString());
  }
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === "relancerEmails").forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("relancerEmails").timeBased().everyHours(1).create();
  emFeuille_();
  relancerEmails();
  Logger.log("Relance e-mail activée (toutes les heures).");
}
