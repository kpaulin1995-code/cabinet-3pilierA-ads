/**
 * SYNCHRONISATION META -> SUIVI_COMMERCIAL
 *
 * Sources :
 * - LEADS_BRUT
 * - LEADS BRUT 2
 *
 * Destination :
 * - SUIVI_COMMERCIAL
 *
 * Les doublons sont évités par ID Meta et par coordonnées.
 * Les nouveaux leads sont colorés en jaune clair.
 */

function synchroniserLeads() {
    const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cible = ss.getSheetByName("SUIVI_COMMERCIAL");

  if (!cible) {
    throw new Error("L'onglet SUIVI_COMMERCIAL est introuvable.");
  }

  const COULEUR_NOUVEAU_LEAD = "#fff2cc";
  const COL_ID_CIBLE = 13; // Colonne M

  const normaliser = valeur =>
    String(valeur == null ? "" : valeur)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");

  const signatureContact = (nom, telephone, mail) =>
    [nom, telephone, mail].map(normaliser).join("|");

  // Configuration des deux sources.
  // Les index sont basés sur zéro : A = 0, B = 1, etc.
  const sources = [
    {
      nom: "LEADS_BRUTS",
      colonnes: {
        id: 0,          // A : ID Meta
        date: 1,        // B : Date et heure
        campagne: 3,    // D : Campagne
        typePilier: 12, // M : Type de 3e pilier
        canton: 14,     // O : Canton de travail
        nom: 15,        // P : Nom prénom
        telephone: 16,  // Q : Téléphone
        mail: 17        // R : E-mail
      },
      nbColonnes: 18
    },
    {
      nom: "LEADS BRUT 2",
      colonnes: {
        id: 0,          // A : ID Meta
        date: 1,        // B : Date et heure
        campagne: 7,    // H : Nom de la campagne
        typePilier: 12, // M : Réponse sur le 3e pilier
        canton: 13,     // N : Réponse sur le canton de travail
        nom: 15,        // P : Nom complet
        telephone: 16,  // Q : Téléphone
        mail: 17        // R : E-mail
      },
      nbColonnes: 18
    }
  ];

  // Vérifier ou créer l'en-tête de l'ID Meta.
  if (!cible.getRange(1, COL_ID_CIBLE).getValue()) {
    cible.getRange(1, COL_ID_CIBLE).setValue("ID Meta");
  }

  // Charger les contacts déjà présents dans le suivi commercial.
  const derniereLigneCible = cible.getLastRow();
  const nbLignesCible = Math.max(0, derniereLigneCible - 1);

  const donneesCible = nbLignesCible > 0
    ? cible.getRange(2, 1, nbLignesCible, 13).getValues()
    : [];

  const idsExistants = new Set();
  const signaturesExistantes = new Set();

  let derniereLigneContact = 1;

  donneesCible.forEach((ligne, index) => {
    const contientContact = ligne.slice(0, 7).some(
      valeur => valeur !== "" && valeur != null
    );

    if (contientContact) {
      derniereLigneContact = index + 2;
    }

    const id = normaliser(ligne[12]);

    if (id) {
      idsExistants.add(id);
    }

    const signature = signatureContact(
      ligne[1], // B : Nom
      ligne[2], // C : Téléphone
      ligne[3]  // D : E-mail
    );

    if (signature !== "||") {
      signaturesExistantes.add(signature);
    }
  });

  const nouveauxLeads = [];

  // Lire successivement les deux sources.
  sources.forEach(configuration => {
    const source = ss.getSheetByName(configuration.nom);

    if (!source) {
      Logger.log(
        "Source ignorée : onglet " + configuration.nom + " introuvable."
      );
      return;
    }

    const derniereLigneSource = source.getLastRow();

    // La ligne 1 contient les en-têtes.
    if (derniereLigneSource < 2) {
      return;
    }

    const donneesSource = source.getRange(
      2,
      1,
      derniereLigneSource - 1,
      configuration.nbColonnes
    ).getValues();

    const c = configuration.colonnes;

    donneesSource.forEach(ligne => {
      const id = normaliser(ligne[c.id]);
      const date = ligne[c.date];
      const campagne = ligne[c.campagne];
      const typePilier = ligne[c.typePilier];
      const canton = ligne[c.canton];
      const nom = ligne[c.nom];
      const telephone = ligne[c.telephone];
      const mail = ligne[c.mail];

      // Ignorer les lignes sans coordonnées.
      if (!nom && !telephone && !mail) {
        return;
      }

      const signature = signatureContact(nom, telephone, mail);

      // Éviter les doublons par ID Meta.
      if (id && idsExistants.has(id)) {
        return;
      }

      // Éviter les doublons par nom, téléphone et e-mail.
      if (signature !== "||" && signaturesExistantes.has(signature)) {
        return;
      }

      nouveauxLeads.push({
        id: id,
        valeurs: [
          date,       // A : Date et heure
          nom,        // B : Nom prénom
          telephone,  // C : Téléphone
          mail,       // D : E-mail
          campagne,   // E : Campagne
          canton,     // F : Canton
          typePilier  // G : 3P où ?
        ]
      });

      // Actualiser les ensembles immédiatement pour empêcher
      // les doublons entre les deux sources lors de cette exécution.
      if (id) {
        idsExistants.add(id);
      }

      if (signature !== "||") {
        signaturesExistantes.add(signature);
      }
    });
  });

  if (nouveauxLeads.length === 0) {
    Logger.log("Aucun nouveau lead à importer.");
    return;
  }

  // Ajouter les nouveaux contacts après le dernier contact existant.
  const premiereLigne = derniereLigneContact + 1;
  const derniereColonne = Math.max(cible.getLastColumn(), 13);
  const ligneModele = Math.max(2, derniereLigneContact);

  nouveauxLeads.forEach((lead, index) => {
    const ligneDestination = premiereLigne + index;

    // Reprendre les formats et validations de la ligne précédente.
    const modele = cible.getRange(
      ligneModele, 1, 1, derniereColonne
    );

    const destination = cible.getRange(
      ligneDestination, 1, 1, derniereColonne
    );

    modele.copyTo(
      destination,
      SpreadsheetApp.CopyPasteType.PASTE_FORMAT,
      false
    );

    modele.copyTo(
      destination,
      SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION,
      false
    );

    // Importer les informations du lead dans A:G.
    cible.getRange(ligneDestination, 1, 1, 7)
      .setValues([lead.valeurs]);

    // H : Statut vide.
    // I:L : Appels non cochés.
    cible.getRange(ligneDestination, 8, 1, 5)
      .setValues([["", false, false, false, false]]);

    // M : ID Meta.
    cible.getRange(ligneDestination, COL_ID_CIBLE)
      .setValue(lead.id);

    // Colorer toute la ligne en jaune clair.
    cible.getRange(ligneDestination, 1, 1, 13)
      .setBackground(COULEUR_NOUVEAU_LEAD);
  });

  Logger.log(
    nouveauxLeads.length +
    " nouveau(x) lead(s) importé(s) depuis les deux sources."
  );
}


/**
 * Installe une synchronisation automatique toutes les 5 minutes.
 * Supprime les déclencheurs existants de la même fonction
 * pour éviter les exécutions en double.
 */
function installerDeclencheur() {
  const fonction = "synchroniserLeads";

  ScriptApp.getProjectTriggers()
    .filter(trigger =>
      trigger.getHandlerFunction() === fonction
    )
    .forEach(trigger =>
      ScriptApp.deleteTrigger(trigger)
    );

  ScriptApp.newTrigger(fonction)
    .timeBased()
    .everyMinutes(5)
    .create();

  Logger.log(
    "Déclencheur installé : synchronisation toutes les 5 minutes."
  );
}
