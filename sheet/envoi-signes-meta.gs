/**
 * ENVOI DES TRANSFERTS SIGNÉS -> META (API Conversions)
 *
 * Pour chaque ligne de SUIVI_COMMERCIAL avec :
 *   - H (Statut) = "Signé"
 *   - N (Capital transféré, CHF) > 0
 *   - M (ID Meta) rempli (format "l:123...")
 *   - Q vide (pas encore envoyé)
 * le script envoie un événement "Signé" au jeu de données Meta
 * 1117843691035686, avec la valeur du capital en CHF,
 * puis écrit la date d'envoi en colonne Q (aucun doublon).
 *
 * Le token d'accès n'est JAMAIS écrit dans ce code :
 * Apps Script > Paramètres du projet > Propriétés du script >
 *   clé  META_CAPI_TOKEN  /  valeur  <token généré dans le Gestionnaire d'événements>
 */

const META_DATASET_ID = "1117843691035686";
const META_API_VERSION = "v21.0";

function envoyerSignesMeta() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const token = PropertiesService.getScriptProperties().getProperty("META_CAPI_TOKEN");
    if (!token) {
      throw new Error("Propriété de script META_CAPI_TOKEN manquante.");
    }

    const feuille = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("SUIVI_COMMERCIAL");
    if (!feuille) {
      throw new Error("L'onglet SUIVI_COMMERCIAL est introuvable.");
    }

    // En-tête de la colonne de suivi des envois.
    if (!feuille.getRange("Q1").getValue()) {
      feuille.getRange("Q1").setValue("Signé envoyé à Meta");
    }

    const derniereLigne = feuille.getLastRow();
    if (derniereLigne < 2) return;

    // A:Q = 17 colonnes.
    const donnees = feuille.getRange(2, 1, derniereLigne - 1, 17).getValues();
    let envoyes = 0;

    donnees.forEach((ligne, index) => {
      const statut = String(ligne[7] || "").trim();          // H
      const idMeta = String(ligne[12] || "").trim();         // M
      const capital = Number(ligne[13]);                     // N
      const dateSignature = ligne[14];                       // O
      const dejaEnvoye = ligne[16];                          // Q

      if (statut !== "Signé" || dejaEnvoye || !idMeta || !(capital > 0)) return;

      const leadId = idMeta.replace(/^l:/, "");
      const horodatage = dateSignature instanceof Date
        ? Math.floor(dateSignature.getTime() / 1000)
        : Math.floor(Date.now() / 1000);

      const charge = {
        data: [{
          event_name: "Signé",
          event_time: Math.min(horodatage, Math.floor(Date.now() / 1000)),
          action_source: "system_generated",
          user_data: { lead_id: leadId },
          custom_data: {
            event_source: "crm",
            lead_event_source: "Google Sheet SUIVI_COMMERCIAL",
            value: capital,
            currency: "CHF"
          }
        }]
      };

      const reponse = UrlFetchApp.fetch(
        "https://graph.facebook.com/" + META_API_VERSION + "/" + META_DATASET_ID +
          "/events?access_token=" + encodeURIComponent(token),
        {
          method: "post",
          contentType: "application/json",
          payload: JSON.stringify(charge),
          muteHttpExceptions: true
        }
      );

      const ligneFeuille = index + 2;
      if (reponse.getResponseCode() === 200) {
        feuille.getRange(ligneFeuille, 17).setValue(new Date());
        envoyes++;
      } else {
        Logger.log("Erreur ligne " + ligneFeuille + " : " + reponse.getContentText());
      }
    });

    Logger.log(envoyes + " transfert(s) signé(s) envoyé(s) à Meta.");
  } finally {
    lock.releaseLock();
  }
}

/** Installe l'envoi automatique toutes les 15 minutes (sans doublon de déclencheur). */
function installerDeclencheurSignes() {
  const fonction = "envoyerSignesMeta";
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === fonction)
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger(fonction).timeBased().everyMinutes(15).create();
  Logger.log("Déclencheur installé : envoi des signés toutes les 15 minutes.");
}
