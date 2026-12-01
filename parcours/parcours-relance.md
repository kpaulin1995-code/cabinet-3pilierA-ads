# Parcours de relance SMS — version 2 (01.12.2026), À VALIDER par Kevin

Décisions de Kevin (01.12.2026) : **SMS uniquement** (pas d'e-mail pour l'instant) ; **seulement pour les leads au statut « Pas de réponse »** ; les RDV, rappels de RDV et absents (R1 PAS VU) sont gérés par l'équipe, pas par l'automatisation. Messages plus explicites : la personne doit comprendre tout de suite qu'on parle de **sa demande sur son 3ème pilier A** (jamais « 3A », règle CLAUDE.md §3.1).

Moteur : script Apps Script `SMS.gs` dans le projet du Sheet « Prospect 3A Bancaire » (à côté de SYNCHRO.gs et META.gs), toutes les 15 min. Envoi par Twilio (compte de Kevin) ; identifiants en propriétés de script `TWILIO_SID`, `TWILIO_TOKEN`, `TWILIO_FROM` (jamais dans le chat ni le dépôt).

## Déclencheurs (onglet SUIVI_COMMERCIAL)

| SMS | Condition | Quand |
|---|---|---|
| 1 | Statut (H) = « Pas de réponse » **et** Appel 1 (I) coché | dans les 15 min |
| 2 | Statut = « Pas de réponse » **et** Appel 2 (J) coché | dans les 15 min |
| 3 | Statut = « Pas de réponse » **et** Appel 3 (K) coché | dans les 15 min |

- Envoi uniquement du lundi au samedi, 8 h – 20 h (heure de Genève) ; sinon au créneau suivant.
- Chaque SMS une seule fois par lead ; si plusieurs appels sont cochés d'un coup, seul le SMS du dernier appel part.
- Rien ne part si la case **STOP** (T) est cochée ou si le statut n'est plus « Pas de réponse ».
- Numéro : colonne C, format international (+41 / +33) ; préfixe Meta « p: » retiré ; numéro sans indicatif = pas d'envoi, signalé dans le journal.
- Prénom : premier mot de la colonne B.
- Nouvelles colonnes : S « SMS envoyés » (rempli par le script : « SMS1 03.12 10:15 » …), T « STOP » (case à cocher).

## Textes (caractères compatibles SMS standard, ≈ 2 SMS chacun)

**SMS 1 — après le 1er appel sans réponse**
Bonjour {prénom}, ici {conseiller} de Mon Pilier 3.ch. Vous avez demandé sur Facebook ou Instagram une analyse gratuite de votre 3ème pilier A. J'ai essayé de vous appeler : quand puis-je vous rappeler ? Répondez à ce SMS ou réservez ici : https://calendly.com/tellancia-info/30min STOP = plus de SMS

**SMS 2 — après le 2e appel**
Bonjour {prénom}, {conseiller} de Mon Pilier 3.ch. Pour votre 3ème pilier A, l'analyse gratuite dure 30 min au téléphone : frais, souplesse des versements, valeur de rachat de votre contrat. Sans engagement. Choisissez votre créneau : https://calendly.com/tellancia-info/30min STOP = plus de SMS

**SMS 3 — après le 3e appel (dernier)**
Bonjour {prénom}, dernier message de ma part pour l'analyse gratuite de votre 3ème pilier A. Répondez OUI et je vous rappelle, ou réservez 30 min ici : https://calendly.com/tellancia-info/30min {conseiller}, Mon Pilier 3.ch. STOP = plus de SMS

Conformité : « 3ème pilier A » en entier, aucune promesse de rendement, pas d'incitation à résilier, pas d'argument fiscal, expéditeur identifié, STOP possible.

## Mesure
Avant / après activation : part des leads « Pas de réponse » qui passent en RDV / R2 / Prospect à fixer. Suivi au point perf (ads-journal.md).

## Reste à fournir par Kevin
- Prénom qui signe ({conseiller}).
- Numéro Twilio d'envoi : numéro suisse ? peut-il recevoir les réponses, et où arrivent-elles ?
- Leads déjà en « Pas de réponse » avant l'activation : leur envoyer un SMS (relance de rattrapage) ou seulement les nouveaux ?

## Mise à jour 01.12.2026 (13 h)
- Signataire : **Kevin**. Lien Calendly confirmé.
- Numéro Twilio de Kevin : numéro **américain** (pas de numéro suisse disponible ou abordable). Envoyer depuis un +1 vers la Suisse et la France donne une mauvaise image (ressemble à une arnaque) et coûte cher au client s'il répond. **Proposition : expéditeur alphanumérique « MonPilier3 »** (le nom s'affiche à la place du numéro, aucun numéro à acheter). Inconvénient : impossible de répondre au SMS → les textes renvoient vers Calendly ou WhatsApp au +41 78 316 49 43 ; un « STOP » reçu sur WhatsApp = cocher la colonne T. À vérifier côté Twilio : compte payant (pas en essai), autorisations géographiques Suisse + France, expéditeur alphanumérique accepté pour les deux pays.
- **Rattrapage décidé par Kevin :** SMS « R » unique envoyé à l'activation à tous les leads déjà en « Pas de réponse » (24 au 01.12 : 10 numéros suisses, 14 français). Ensuite, le parcours normal SMS 1 à 3 s'applique aux nouveaux appels.

## Mise à jour 01.12.2026 (13 h 10) — script écrit
- Expéditeur « MonPilier3 » validé par Kevin. Script `sheet/relance-sms.gs` (fichier `SMS.gs` dans Apps Script).
- Colonnes finales : **R « SMS envoyés »**, **S « STOP »** (Q reste « Signé envoyé à Meta »).
- Textes finaux dans le script (RATTRAPAGE, SMS1, SMS2, SMS3), 240 à 305 caractères (2 SMS chacun). Prénom seulement si le nom a au moins 2 mots ; sinon « Bonjour, ».
- Ordre : `envoyerSmsTest` (sur le numéro de Kevin) → validation → `lancerRattrapageEtActiver`.
