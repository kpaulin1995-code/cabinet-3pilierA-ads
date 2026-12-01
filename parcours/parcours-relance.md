# Parcours client automatique (SMS + e-mail) — proposition du 01.12.2026, À VALIDER par Kevin

Objectif : faire passer plus de leads de « Pas de réponse » à « RDV », et réduire les absents au 1er RDV (40 % de « R1 PAS VU »).
Moteur : un script Apps Script dans le Sheet « Prospect 3A Bancaire » (à côté de SYNCHRO.gs et META.gs), qui lit SUIVI_COMMERCIAL toutes les 15 min.
SMS via Twilio (compte de Kevin), e-mails via Gmail. Identifiants Twilio en propriétés de script (jamais dans le chat ni dans le dépôt).

## Règles générales
- Envois seulement entre 8 h et 20 h, du lundi au samedi (sinon le message part au créneau suivant).
- Chaque message n'est envoyé qu'une fois par lead (journal en colonne dédiée).
- Le parcours s'arrête dès que le statut passe à « Rien à faire », « Signé », ou si la case STOP est cochée (réponse STOP, demande du client).
- Seulement les leads arrivés après l'activation (pas d'envoi rétroactif sur les anciens leads, sauf décision de Kevin).
- Conformité : « 3ème pilier A » en entier ; aucune promesse de rendement ; aucune incitation à résilier ; pas d'argument fiscal ; pas de « neutre / indépendant » ; identification de l'expéditeur ; possibilité d'arrêter (STOP / lien de désinscription).

## Colonnes à ajouter dans SUIVI_COMMERCIAL
- R « Date et heure du RDV » (Kevin la remplit quand il fixe un RDV)
- S « Messages envoyés » (rempli par le script : codes + dates)
- T « STOP » (case à cocher : plus aucun message)

## Étapes

| # | Déclencheur | Canal | Message (résumé) |
|---|---|---|---|
| 1 | Nouveau lead importé (dans les 15 min) | SMS + e-mail | Merci, un expert vous appelle sous 24 h ; ou choisissez un créneau (lien Calendly) |
| 2 | Statut « Pas de réponse » + Appel 1 coché | SMS | J'ai essayé de vous joindre, quand puis-je vous rappeler ? |
| 3 | Appel 2 coché, toujours « Pas de réponse » | E-mail | Pourquoi faire analyser son 3ème pilier A (3 points) + lien Calendly |
| 4 | Appel 3 coché, toujours « Pas de réponse » | SMS | Dernier message : répondez OUI pour être rappelé, ou choisissez un créneau |
| 5 | Statut « RDV » + date en R | E-mail | Confirmation du RDV (date, heure, quoi préparer, info rémunération LSFin) |
| 6 | Veille du RDV, 18 h | SMS | Rappel du RDV de demain + « un empêchement ? répondez à ce SMS » |
| 7 | Statut « R1 PAS VU » | SMS | On s'est manqués, voici un lien pour choisir un nouveau créneau |

## Textes (brouillons)

**1. SMS bienvenue**
Bonjour {prénom}, merci pour votre demande d'analyse gratuite de votre 3ème pilier A. {conseiller} de Mon Pilier 3.ch vous appelle sous 24 h. Vous préférez choisir l'heure ? {lien_calendly} STOP pour ne plus recevoir de SMS

**1. E-mail bienvenue** — Objet : Votre analyse gratuite de 3ème pilier A
Bonjour {prénom},
Merci pour votre demande. Un expert va vous appeler dans les 24 heures (numéro affiché : {numéro}).
Pour gagner du temps, vous pouvez aussi choisir directement un créneau : {lien_calendly}
Pendant l'appel, nous regarderons ensemble votre contrat actuel : frais, flexibilité des versements, valeur de rachat et couverture incluse. Chaque situation est différente : l'objectif est de savoir si un changement serait dans votre intérêt, ou non.
Si possible, gardez sous la main votre dernier relevé annuel.
À très vite,
{conseiller} — Mon Pilier 3.ch, Tellancia Sàrl, Genève
Intermédiaire d'assurance inscrit au registre FINMA n° F01536008 · conseiller inscrit au registre LSFin n° 37143
Vous ne souhaitez plus recevoir nos messages ? Répondez simplement « STOP ».

**2. SMS appel manqué**
Bonjour {prénom}, {conseiller} de Mon Pilier 3.ch. J'ai essayé de vous joindre pour l'analyse de votre 3ème pilier A. Quand puis-je vous rappeler ? Répondez à ce SMS ou choisissez un créneau : {lien_calendly} STOP pour arrêter

**3. E-mail relance** — Objet : Votre 3ème pilier A, on fait le point ?
Bonjour {prénom},
Je n'ai pas réussi à vous joindre. Pour rappel, l'analyse est gratuite et sans engagement. Elle permet de vérifier trois choses :
- les frais de votre contrat actuel ;
- la souplesse de vos versements ;
- la valeur de rachat et la couverture incluse, avant toute décision.
Dans certains cas, garder son contrat reste la meilleure option : nous vous le dirons.
Choisissez le moment qui vous arrange : {lien_calendly}
{conseiller} — Mon Pilier 3.ch (mentions FINMA / LSFin + STOP)

**4. SMS dernière relance**
Bonjour {prénom}, dernier message de ma part pour l'analyse gratuite de votre 3ème pilier A. Répondez OUI et je vous rappelle, ou choisissez un créneau : {lien_calendly} {conseiller}, Mon Pilier 3.ch

**5. E-mail confirmation RDV** — Objet : Confirmation de votre rendez-vous du {date}
Bonjour {prénom},
Votre rendez-vous pour l'analyse de votre 3ème pilier A est confirmé le {date} à {heure} ({lieu / téléphone / visio}).
À préparer si possible : votre dernier relevé annuel ou votre police d'assurance.
Avant tout conseil, nous vous remettrons par écrit les informations sur notre rémunération (commissions), comme la loi le prévoit.
Un empêchement ? Répondez à cet e-mail ou appelez le +41 78 316 49 43.
{conseiller} — Mon Pilier 3.ch (mentions FINMA / LSFin)

**6. SMS rappel veille**
Bonjour {prénom}, petit rappel : votre rendez-vous pour l'analyse de votre 3ème pilier A est demain à {heure}. Un empêchement ? Répondez simplement à ce SMS. {conseiller}, Mon Pilier 3.ch

**7. SMS absent au RDV**
Bonjour {prénom}, nous devions nous voir aujourd'hui pour votre 3ème pilier A, je pense qu'on s'est manqués. Choisissez un nouveau créneau quand vous voulez : {lien_calendly} {conseiller}, Mon Pilier 3.ch

## Mesure
Comparer, avant / après activation : taux « Pas de réponse », taux de RDV, taux de « R1 PAS VU ». Suivi dans ads-journal.md au point perf.

## Infos à fournir par Kevin
- Prénom du conseiller qui signe ({conseiller})
- Lien Calendly
- Numéro Twilio d'envoi (numéro suisse qui peut recevoir les réponses ?) et où arrivent les réponses
- Adresse d'envoi des e-mails (info@tellancia.ch est-elle un compte Google ou un alias Gmail ?)
