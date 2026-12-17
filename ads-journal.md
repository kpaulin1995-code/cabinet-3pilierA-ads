# Journal media buying

Une entrée par changement : date, changement, raison, résultat attendu, résultat observé.
Tenu par la conversation « Media buying ». Relu avant chaque « point perf ».

---

## 2026-11-02 — Mise en place du dépôt

- **Changement :** création du dépôt partagé (`CLAUDE.md`, `campagne.md`, `creas/creas-index.md`, `ads-journal.md`).
- **Raison :** partager le contexte entre les conversations Créa et Media buying.
- **État des campagnes :** aucune campagne créée par cette conversation. Existant côté Meta : à auditer (étape 1).
- **En attente :** champs [X] de `CLAUDE.md`, URL des vidéos, connexion Adspirer.

## 2026-11-02 — Point d'étape (reprise dans une nouvelle conversation)

- **Fait :** démarrage terminé (résumé de l'offre, de la cible, des créas et des champs [X]) ; dépôt créé ; conversation Créa (session_01Ce2igHwq61LuWqDpyEBitL) sollicitée pour pousser sources + MP4 dans `creas/exports/` et mettre à jour `creas-index.md`.
- **Adspirer :** connecteur claude.ai « Adspirer Ads & Performance Marketing Agent » en cours de connexion par Kevin → la conversation media buying redémarre dans une nouvelle session (les connecteurs sont chargés au démarrage).
- **Reste à faire avant l'étape 1 :** réponses de Kevin aux questions [X] (budget mensuel et répartition CH / frontaliers, coût cible par lead qualifié et par RDV, joignabilité, ancienneté minimale et seuils de prime, nombre de leads pour trancher, CRM ou Sheet + délai de rappel, statut FINMA / LSFin + n°, URL politique de confidentialité et site, durée du RDV) ; URL publiques des vidéos.
- **Choix retenu :** le test phase 1 suit `CLAUDE.md` (Long contre AB-hookA), pas le document de campagne (A contre C).

## 2026-11-02 — Étape 0 : Adspirer connecté (même conversation, pas besoin d'en rouvrir une)

- **Connecteur :** « Adspirer Ads & Performance Marketing Agent », compte « Tellancia ».
- **Comptes connectés :** Meta Ads `2066124837429413` ; Google Ads `7671208058` ; ChatGPT Ads `adacct_6ae386b8ce5c8190a073ee7e50c4e8eb`.
- **Page Facebook :** « Mon Pilier 3.ch » (`1018016868067458`). **Aucun compte Instagram lié** à la Page.
- **Forfait Adspirer : gratuit, 15 appels/mois** (1 utilisé, remise à zéro le 02.12.2026). Les recherches d'outils et les schémas ne comptent pas.
- **Limites d'Adspirer constatées (schémas des outils) :**
  - pas de création de formulaire instantané (seulement lister les formulaires / lire les leads) → le formulaire se crée dans Meta, puis on passe son ID ;
  - pas d'outil de test A/B Meta → deux ensembles de publicités identiques hors créa ;
  - une seule vidéo par publicité (pas de 9:16 + 4:5 dans la même publicité via la personnalisation des placements) ;
  - catégories spéciales proposées : HOUSING, CREDIT, EMPLOYMENT, ISSUES_ELECTIONS_POLITICS ; la catégorie « Produits et services financiers » n'apparaît pas sous ce nom (à vérifier) ;
  - champ DSA (bénéficiaire / payeur) obligatoire pour les ensembles qui ciblent la France.
- **Vidéos :** dépôt rendu public ; URL raw GitHub vérifiées (HTTP 200, taille exacte) et notées dans `creas/creas-index.md`.

## 2026-11-02 — Étape 1 (audit, lecture seule) : premiers constats

- **Campagne existante :** « 3P banque » (`120251826305830642`), **ACTIVE** depuis le 31.10.2026, créée par Kevin hors de cette conversation. Prospects, CBO 25 CHF/jour, catégorie spéciale FINANCIAL_PRODUCTS_SERVICES (FR, CH). 1 ensemble « Transfert 3A Banque » : Bâle +30 km, Genève +45 km, Lausanne +30 km, Neuchâtel +30 km, 25–65 ans, Advantage+ Audience. 1 publicité « HOOK C » (1 texte, 3 titres, 2 descriptions).
- **Résultats à vie (au 02.11) :** 78,34 CHF dépensés, 910 impressions, 607 personnes atteintes, 9 clics, CTR 0,99 %, CPC 8,70 CHF. Leads : 1 sur le formulaire « Lead gen 3P banque 2 » (Adspirer compte 0 conversion sur 90 jours, données de la veille).
- **Formulaires de la Page :** « Lead gen 3P banque 2 » `1790789782189392` (1 lead) ; « Analyse gratuite de votre 3ème pilier A » `2079258669399367` (3 leads) ; « 3e pilier ouvert avant 2017 ? (v1) » `2644410509293100` (0 lead).
- **Pixel Meta :** aucun sur le compte publicitaire.
- **Décisions de Kevin :** formulaire simple existant (volume, peu de friction) ; Meta = services financiers ; ChatGPT Ads = catégorie assurance. Reportées dans `CLAUDE.md`.
- **Points à trancher :** Bâle est germanophone (hors cible) ; Genève +45 km mélange Suisse et frontaliers dans un même ensemble ; que faire de « 3P banque » au lancement de la phase 1 (pause ou maintien) ; la catégorie FINANCIAL_PRODUCTS_SERVICES n'est pas dans la liste d'Adspirer à la création → piste : dupliquer « 3P banque » (garde la catégorie) puis modifier.
- **Quota Adspirer :** 6 / 15 appels utilisés.

## 2026-11-02 — Décisions de Kevin pour la phase 1 (plan en préparation)

- **Formulaire :** « Lead gen 3P banque 2 » (`1790789782189392`) confirmé.
- **« 3P banque » :** mise en pause au lancement de la phase 1 (accord de Kevin ; pas avant).
- **Périmètre élargi :** au lieu du seul test Long contre AB-hookA, on teste plus de contenus : Long (« vendu »), AB-hookA (« Et la banque ? »), motion A, motion C, plus des **visuels fixes** (à produire par la conversation Créa).
- **Structure :** **2 campagnes** séparées : Suisse romande (résidents francophones) et frontaliers.
- **Budget :** recommandation demandée (voir réponse du 02.11 : ~75 CHF/jour, ~2 300 CHF/mois), en attente de validation.
- **Outils Adspirer utiles trouvés :** `duplicate_meta_campaign` (garde catégorie spéciale + formulaire) ; `add_meta_ad` accepte `placement_specific_videos` (feed + stories/reels dans une même publicité) et `story_image_url` pour les visuels fixes.

## 2026-11-02 — Plan phase 1 rédigé (en attente de validation)

- **Budget validé par Kevin :** 50 CHF/jour par campagne (Suisse romande + frontaliers), soit ~3 040 CHF/mois. Reporté dans `CLAUDE.md`.
- **Infos :** nom légal Tellancia Sàrl (DSA) ; site https://monpilier3.ch.
- **Plan :** `plan-phase1.md` (structure, ciblage, contenus, textes, règles de décision, points bloquants).
- **Créa :** demande de devis envoyée pour 2 visuels fixes (4:5 + 9:16), aucune génération payante sans accord de Kevin.

## 2026-11-02 — Plan phase 1 validé

- **Validé par Kevin :** `plan-phase1.md` (structure, ciblage, textes). Instagram relié, formulaire et lien de confidentialité OK.
- **Coût par lead qualifié :** 100 CHF au démarrage, objectif ~50 CHF ensuite. Seuil de coupe 200 CHF sans lead qualifié. Reporté dans `CLAUDE.md`.
- **Visuels fixes :** version gratuite validée (images clés existantes), production en cours côté Créa. Vérification de la fin des plans de « vendu » demandée.
- **Reste bloquant avant création :** forfait Adspirer (Kevin s'en occupe) ; fin des plans de V1 « vendu ».

## 2026-11-02 — Étape 3 (création, tout en pause) : campagnes et ciblage CH

- **Adspirer :** forfait Plus (150 appels/mois) activé par Kevin.
- **Créé (PAUSE) :** duplication de « 3P banque » (aucune pub copiée, catégorie FINANCIAL_PRODUCTS_SERVICES FR+CH conservée, formulaire non encore attaché — il le sera avec les pubs) :
  - `3PA_CH-Romande_2026-11` (`120251865264400642`), CBO **50 CHF/jour**, ensemble `CH-Romande_large` (`120251865264420642`) : cantons GE, VD, NE, JU, FR + Sion et Monthey (+25 km), 25–65 ans, Facebook/Instagram/Messenger, langue Français (tout) envoyée (à vérifier dans le gestionnaire), Advantage+ Audience activé (hérité).
  - `3PA_Frontaliers_2026-11` (`120251865273950642`), CBO **50 CHF/jour**, ensemble `Transfert 3A Banque` (`120251865273970642`) **pas encore modifié** (ciblage hérité de « 3P banque », dont Bâle).
- **Contraintes Meta (catégorie services financiers) découvertes :** rayon minimum autour d'une ville (15 km refusé, 25 km accepté) ; **exclusion de lieux interdite** → impossible d'exclure la Suisse de la campagne frontaliers. Décision demandée à Kevin.
- **Instagram :** Adspirer ne voit encore aucun compte Instagram lié ou autorisé sur le compte publicitaire.
- **Pubs :** pas encore créées (attente : Instagram visible, fin des plans de « vendu », visuels fixes).

## 2026-11-02 — Fusion en une seule campagne (accord de Kevin : « ok fusion »)

- **Raison :** catégorie services financiers = pas d'exclusion de lieux + rayon minimum 25 km → chevauchement inévitable entre 2 campagnes (Genève dans les cercles des villes françaises), donc données faussées.
- **Fait (relu après modification) :** `3PA_Romandie-Frontaliers_2026-11` (`120251865264400642`) PAUSE, 100 CHF/jour, catégorie FINANCIAL_PRODUCTS_SERVICES FR+CH ; ensemble `Romandie-Frontaliers_large` : 5 cantons + Sion/Monthey + 9 villes françaises à 25 km, 25–65 ans, FB/IG/Messenger. `3PA_Frontaliers_2026-11` archivée.
- **Non visible dans la relecture Adspirer (à vérifier dans le gestionnaire) :** langue Français (tout), DSA Tellancia Sàrl.
- **Textes :** communs, sans argument fiscal (voir `plan-phase1.md` §5).
- **Résultat attendu :** pas de chevauchement ; lecture Suisse / France par le découpage par pays et la question du formulaire.
- **Reste avant les pubs :** Instagram attribué au compte publicitaire (Kevin) ; fin des plans de « vendu » (Créa) ; visuels fixes (Créa).

## 2026-11-02 — Livraison Créa et point de conformité vidéos

- **Visuels fixes (0 $) :** `creas/exports/visuels/3emePilierA_V1-banque_{4x5,9x16}.png`, `3emePilierA_V2-vendu_{4x5,9x16}.png` — dimensions et URL raw vérifiées (HTTP 200). Contrôle visuel : conformes (« 3ème pilier A », pas de marque, pas de chiffre, rien de fiscal). Remarques : V2 = chemisier crème (DA : haut anthracite/bleu foncé) ; V1 = vue fenêtre surexposée, Jet d'eau peu visible.
- **Vidéo Long :** fin du plan 2 corrigée par la Créa (visage masqué à 21,15 s, voix finie à 21,13 s), nouveaux MP4 aux mêmes URL. Plus bloquant.
- **⚠️ Conformité :** les 4 vidéos disent « même avantage fiscal » (Long et C : « Même avantages fiscales », faute d'accord) en voix off et sous-titres. La campagne fusionnée vise aussi les frontaliers → contraire à `CLAUDE.md` §3.8. Décision demandée à Kevin : variantes sans la phrase (quelques centimes FLORA + rendu) et/ou lancement avec les visuels fixes seuls.

## 2026-11-02 — Décisions de Kevin : vidéos telles quelles, visuels à retoucher

- **Vidéos :** option C, les 4 vidéos restent avec « même avantage fiscal » (décision assumée par Kevin, exception notée dans `CLAUDE.md` §3.8). Textes d'annonce toujours sans argument fiscal.
- **Visuels fixes :** retouches demandées à la Créa (tenue DA sur « vendu », vue lisible sur « Et la banque ? »), gratuit en priorité, plafond FLORA 0,72 $ accepté par Kevin.
- **Instagram :** Kevin guidé pour attribuer le compte Instagram au compte publicitaire.

## 2026-11-02 — Création des pubs : blocages techniques

- **Instagram :** @monpilier3 (`17841457576459624`) autorisé sur le compte publicitaire et relié à la Page (vérifié via Adspirer).
- **Vidéos « vendu » téléversées dans la bibliothèque Meta** (l'appel a expiré après l'envoi) : 4:5 = `2123172968307143`, 9:16 = `2576681176130074` (identifiées par la taille des miniatures). Réutilisables sans renvoi.
- **Blocage 1 :** l'ensemble copié `Romandie-Frontaliers_large` (`120251865264420642`) est un ensemble **contenu dynamique** (hérité de « 3P banque ») → 1 seule pub possible. Il faut un nouvel ensemble classique.
- **Blocage 2 :** Meta refuse plusieurs textes/titres dans une pub qui a une vidéo par format (4:5 + 9:16) → 1 texte + 1 titre par pub (texte 1 / titre 1), le texte 2 sera testé plus tard.
- **Blocage 3 :** création du nouvel ensemble refusée « Aucun annonceur indiqué » (DSA) malgré `dsa_beneficiary` envoyé (« Tellancia Sàrl » puis « Tellancia Sarl ») → Adspirer ne semble pas le transmettre à la création. Solution demandée à Kevin : définir le bénéficiaire/payeur par défaut dans les paramètres du compte publicitaire Meta.
- **Rien n'a été créé à cette étape** (aucune pub, aucun nouvel ensemble). Campagne toujours en pause.

## 2026-11-02 — DSA réglé, nouveau blocage Instagram

- **DSA :** Kevin a défini le bénéficiaire/payeur par défaut → plus d'erreur « Aucun annonceur indiqué ».
- **Blocage :** Meta refuse la pub : « Le ou la propriétaire de @monpilier3 doit se connecter à Instagram et choisir d'utiliser les produits Meta gratuitement ou de s'abonner » (choix publicitaire européen, code 3858231). Action de Kevin dans l'app Instagram.
- **Vérifié :** rien n'a été créé (toujours 1 ensemble, 0 pub). Campagne en pause.

## 2026-11-02 — Étape 3 terminée : 6 pubs créées (campagne en pause)

- **Identité Instagram :** option A validée par Kevin → pubs créées **sans** compte @monpilier3 (diffusion Instagram au nom de la Page, comme « 3P banque »). Aucun impact sur la diffusion. Kevin pourra faire le choix « gratuit avec publicités » sur @monpilier3 plus tard.
- **Nouvel ensemble classique** `Romandie-Frontaliers_creas` (`120251865837390642`), même ciblage que `Romandie-Frontaliers_large` (5 cantons + Sion/Monthey + 9 villes FR à 25 km, 25–65 ans, FB/IG/Messenger), langue Français (tout), Advantage+ Audience désactivé, formulaire `1790789782189392`, DSA Tellancia Sàrl (défaut du compte).
- **Ancien ensemble** `Romandie-Frontaliers_large` (`120251865264420642`, contenu dynamique) : vide, en pause. À archiver (accord de Kevin à demander).
- **Formats :** 9:16 uniquement (Adspirer perd le formulaire quand une pub a 2 formats). Kevin ajoutera les 4:5 dans le gestionnaire.
- **Textes :** texte 1 + titre 1 + description + « En savoir plus » sur les 6 pubs (Meta refuse plusieurs textes avec la personnalisation par placement ; on a gardé la même règle partout pour comparer les créas à égalité).
- **Pubs (relues) :**
  - V1_Long_vendu `120251865837880642` (vidéo `2576681176130074`)
  - V2_AB-hookA_banque `120251865862330642`
  - V3_motion_A `120251865873810642`
  - V4_motion_C `120251865900470642`
  - F1_visuel_banque `120251865912770642` (image `269d862a68da8782ad0717b7b6b1b59f`)
  - F2_visuel_vendu `120251865917200642` (image `df765327f7dc06dda72e1bf5e2fe4ce7`)
  - Statut : en examen Meta ; campagne PAUSE, rien ne diffuse.
- **Point d'attention :** les options « Advantage+ Creative » diffèrent entre pubs (V1–V3 : 1 option désactivée ; V4, F1, F2 : 83 désactivées). À harmoniser dans le gestionnaire si on veut une comparaison stricte.
- **Au « lance » :** activer campagne + ensemble `_creas` + 6 pubs ; mettre « 3P banque » en pause.

## 2026-11-02 — Nettoyage du compte (demande de Kevin)

- **Supprimé :** ensemble vide `Romandie-Frontaliers_large` (`120251865264420642`, ancien ensemble à contenu dynamique, 0 pub).
- **Non supprimé (refusé par Kevin au moment de l'appel) :** campagne vide `3PA_Frontaliers_2026-11` (`120251865273950642`), qui reste **archivée** (masquée de la liste des campagnes, ne diffuse pas).
- **Vérifié après nettoyage :** `3PA_Romandie-Frontaliers_2026-11` intacte, en pause, 1 ensemble `Romandie-Frontaliers_creas`, 6 pubs (en examen Meta). Options Advantage+ Creative désormais identiques sur les 6 pubs (1 option désactivée chacune).
- **Compte Meta à ce jour :** 2 campagnes visibles : `3PA_Romandie-Frontaliers_2026-11` (pause) et « 3P banque » (active, à mettre en pause au lancement).

## 2026-11-02 — Instagram dissocié du compte publicitaire

- **Problème :** erreur Meta #3858231 sur les pubs (choix « gratuit avec publicités » non fait sur @monpilier3), Meta associant automatiquement @monpilier3.
- **Action de Kevin :** @monpilier3 dissocié du compte publicitaire Tellancia (lien avec la Page conservé).
- **Vérifié :** Adspirer ne voit plus aucun compte Instagram sur le compte publicitaire. Les 6 pubs sont passées de « en examen » à **PAUSED** (examen terminé, aucun refus affiché). Campagne et ensemble en pause.
- **À confirmer par Kevin dans le gestionnaire :** l'erreur #3858231 a disparu ; sinon recréer la pub concernée.

## 2026-11-02 — Erreur Instagram #3858231 : correction

- **Constat (gestionnaire, capture de Kevin) :** erreur #3858231 sur F2_visuel_vendu et V4_motion_C uniquement.
- **Actions de Kevin :** @monpilier3 dissocié de la Page dans le portefeuille ; choix « gratuit avec publicités » fait dans l'app Instagram.
- **Fait :** V4_motion_C recréée (`120251866277480642`, nouvelle vidéo C 9:16) ; recréation de F2 refusée 3 fois (même erreur, prise en compte côté Meta probablement en cours) ; anciennes V4 (`120251865900470642`) et F2 (`120251865917200642`) **supprimées**.
- **Relu :** 5 pubs en pause dans `Romandie-Frontaliers_creas` : V1_Long_vendu, V2_AB-hookA_banque, V3_motion_A, V4_motion_C (nouvelle), F1_visuel_banque. Campagne en pause.
- **À faire :** retenter F2_visuel_vendu (hash `df765327f7dc06dda72e1bf5e2fe4ce7`) plus tard ; Kevin vérifie l'absence d'erreur sur la nouvelle V4 dans le gestionnaire.

## 2026-11-02 — Lancement bloqué puis reconstruction propre des pubs

- **« lance » (Kevin) :** « 3P banque » mise en PAUSE ; campagne, ensemble et 5 pubs activés → les 5 pubs en **WITH_ISSUES** (erreur #3858231 : Meta avait attribué d'office @monpilier3 comme identité Instagram, choix publicitaire européen non fait). Aucune diffusion, aucune dépense.
- **Cause :** la liaison de @monpilier3 (demandée par moi à l'étape 0) a déclenché l'exigence du choix « gratuit avec publicités ». Avant, les pubs passaient sur Instagram au nom de la Page, sans exigence.
- **Résolution (Kevin) :** @monpilier3 re-relié ; choix **« Sans paiement avec des publicités »** confirmé dans l'Espace Comptes (capture du 02.11, 18:08).
- **Reconstruction (campagne mise en PAUSE pendant l'opération) :** 6 pubs recréées avec identité Instagram @monpilier3 (`17841457576459624`), 9:16, texte 1 / titre 1, formulaire `1790789782189392` :
  - F2_visuel_vendu `120251867073920642`
  - F1_visuel_banque `120251867076680642`
  - V1_Long_vendu `120251867078750642`
  - V2_AB-hookA_banque `120251867084810642`
  - V3_motion_A `120251867095030642`
  - V4_motion_C `120251867102310642`
- **Supprimé :** les 5 anciennes pubs en erreur (`120251865837880642`, `120251865862330642`, `120251865873810642`, `120251866277480642`, `120251865912770642`).
- **État relu :** campagne `3PA_Romandie-Frontaliers_2026-11` PAUSE, 1 ensemble `Romandie-Frontaliers_creas`, 6 pubs en examen Meta. « 3P banque » en pause. Campagne `3PA_Frontaliers_2026-11` archivée (vide).
- **Note :** Advantage+ Creative diffère encore (V3, V4 : 83 options désactivées ; autres : 1). Non bloquant.
- **Au prochain « lance » :** activer les 6 pubs + la campagne (l'ensemble est déjà ACTIVE), puis relire les statuts.

## 2026-11-02 — Grand nettoyage du compte (demande de Kevin)

- **Supprimé :** « 3P banque » (`120251826305830642`, en pause, remplacée) et `3PA_Frontaliers_2026-11` (`120251865273950642`, archivée, vide), avec leurs ensembles et pubs. Historique de dépense toujours visible dans les rapports Meta.
- **Vérifié :** le compte ne contient plus qu'**une campagne** `3PA_Romandie-Frontaliers_2026-11` (PAUSE, 100 CHF/jour) → 1 ensemble `Romandie-Frontaliers_creas` → 6 pubs (en examen).
- **Restant côté Kevin :** abandonner les brouillons de l'éditeur (« Publicité sans nom », « Ensemble de publicités sans nom ») — non accessibles par l'API.

## 2026-11-02 — LANCEMENT phase 1 (« ok lance » de Kevin)

- **Activé :** campagne `3PA_Romandie-Frontaliers_2026-11` (`120251865264400642`), 100 CHF/jour, ensemble `Romandie-Frontaliers_creas` et 6 pubs.
- **Relu après activation :** 4 pubs **ACTIVE** sans erreur (V1_Long_vendu, V2_AB-hookA_banque, F1_visuel_banque, F2_visuel_vendu) ; 2 pubs en examen Meta (V3_motion_A, V4_motion_C), activées, elles démarreront à la validation.
- **Brouillons de l'éditeur** (`_VF`, `- Copie`) : jamais publiés, à supprimer par Kevin dans le gestionnaire.
- **Règles en vigueur :** aucune modification pendant 7 jours (apprentissage) ; coupe d'une pub à 200 CHF dépensés sans lead qualifié ; gagnante à ≥ 7 jours et ≥ 10 leads ; scaling +20 % max tous les 3 jours avec accord.
- **Premier point perf conseillé :** demain (vérifier diffusion, part Instagram, part Suisse/France, premiers leads).

## 2026-11-09 — Point perf n°1 (02.11 → 08.11, 7 jours)

Source : Adspirer (données Meta de la veille) + formulaire « Lead gen 3P banque 2 ». Aucune donnée personnelle reportée ici. Après le changement de mot de passe du 03.11, Meta a été reconnecté dans Adspirer le 09.11.

**Global :** 675 CHF dépensés · 17 434 impressions · CTR 1,75 % · CPC 2,21 CHF · fréquence ~1,3 · **15 leads réels** (Meta en compte le double : « lead » + « lead_grouped ») · **coût par lead brut ~45 CHF**.
**Pré-qualification (réponses du formulaire, avant les appels) :** 7 leads « en assurance » sur 15 (47 %) ; 7 « je n'en ai pas » ; 1 « en banque ». « Travaillez-vous en Suisse ? » : 7 oui / 8 non. Indicatifs : 7 suisses (+41) / 8 français (+33). Tous les « en assurance » travaillent en Suisse. → **coût par lead pré-qualifié ~96 CHF** (cible 100).

| Pub | Dépense | CTR | Leads | « En assurance » | CHF/lead | CHF/pré-qualifié |
|---|---|---|---|---|---|---|
| V2_AB-hookA_banque | 108 | 1,81 % | 4 | 2 | 27 | **54** |
| V4_motion_C | 112 | 1,16 % | 2 | 2 | 56 | **56** |
| V1_Long_vendu | 74 | 1,78 % | 3 | 1 | 25 | 74 |
| F1_visuel_banque | 224 | 2,39 % | 5 | 1 | 45 | 224 |
| F2_visuel_vendu | 133 | 1,60 % | 1 | 0 | 133 | — |
| V3_motion_A | 23 | 0,96 % | 0 | 0 | — | — (peu diffusée par Meta) |

**Âge (dépense / leads Meta) :** 65+ = 348 CHF (52 %) ; 55-64 = 161 CHF, meilleur coût ; 35-44 : aucun lead. Catégorie services financiers : l'âge n'est pas pilotable.
**Non disponible via Adspirer :** répartition par pays et par emplacement (Instagram/Stories) → à lire dans le gestionnaire (Répartition → Pays / Emplacement).

**Lecture :** les vidéos face caméra (V2, V1) et motion C ramènent les leads les plus ciblés ; F1 fait beaucoup de clics et de leads mais surtout hors cible (pas de 3ème pilier A, ne travaille pas en Suisse) ; F2 ne convertit pas ; V3 n'est presque pas diffusée. Aucune pub n'a encore 10 leads → pas de gagnante désignée.
**Propositions (en attente d'accord de Kevin, rien n'a été modifié) :** laisser tourner une 2e semaine sans changement ; couper F2 si elle atteint 200 CHF sans lead « en assurance » ; décider pour F1 après les appels ; obtenir les statuts réels (joignable / RDV / transfert) des 7 leads « en assurance ».

## 2026-11-09 — Décision après le point perf n°1

- **Kevin :** on laisse tourner une 2e semaine sans modification. Prochain point perf : **16.11.2026**.
- **Ensuite :** trier les 65+ par le texte / le titre. Interdit chez Meta (politique « caractéristiques personnelles ») : « Vous avez moins de 60 ans ? ». À préparer : formulations « actifs / vous versez encore / avant la retraite » (2–3 textes et titres) pour remplacer F2 ou compléter.
- **Option à évaluer le 16.11 :** 2e ensemble Instagram seul si les 65+ restent > 40 % de la dépense.

## 2026-11-16 — Point perf n°2 (09.11 → 15.11) + bilan 2 semaines

Source : Adspirer (données de la veille) + formulaire. Aucune donnée personnelle reportée.

**Semaine 2 :** 693 CHF · 15 312 impressions · CTR 1,70 % · CPC 2,67 CHF · **13 leads** · **0 lead « en assurance »** (8 « je n'en ai pas », 5 « en banque »). Le 16.11 au matin : 1 lead « en assurance » (V4).
**Cumul 02.11 → 15.11 :** 1 368 CHF · 28 leads · 7 « en assurance » (25 %) → **~195 CHF par lead pré-qualifié** (cible 100).

| Pub | Dépense cumulée | Leads | « En assurance » | CHF/pré-qualifié | Sem. 2 |
|---|---|---|---|---|---|
| V2_AB-hookA_banque | 166 | 4 | 2 | **83** | Meta l'a presque arrêtée (57 CHF), CTR 3,2 % |
| V4_motion_C | 265 | 7 | 2 (+1 le 16.11) | 132 (88 avec le 16.11) | 5 leads, 0 en assurance |
| V1_Long_vendu | 159 | 4 | 1 | 159 | |
| F1_visuel_banque | 528 | 11 | 1 | 528 | 1re dépense, 0 en assurance |
| F2_visuel_vendu | 217 | 2 | 0 | — | **seuil 200 CHF dépassé** |
| V3_motion_A | 34 | 0 | 0 | — | quasi pas diffusée |

**Âge sem. 2 :** 65+ = 305 CHF (44 %, contre 52 % en sem. 1) ; 35-44 et 25-34 = leads les moins chers.
**Diagnostic :** Meta optimise sur le lead brut le moins cher → il pousse le visuel F1 et des profils hors cible (pas de 3ème pilier A, France sans emploi en Suisse). La qualité s'est effondrée en semaine 2. Les vidéos face caméra (V2, V1) et V4 restent les seules sources de leads « en assurance ».
**Propositions (en attente d'accord, rien n'a été modifié) :** couper F1, F2, V3 ; garder V1, V2, V4 ; ajouter 2 pubs (V2 et V4) avec un texte filtrant « en assurance + vous versez encore » ; envisager un formulaire plus qualifiant ; obtenir les statuts réels des leads « en assurance ».

## 2026-11-16 — Actions après le point perf n°2 (« ok 1 + 2 » de Kevin)

- **Mis en pause (réversible) :** F1_visuel_banque `120251867076680642`, F2_visuel_vendu `120251867073920642`, V3_motion_A `120251867095030642`.
- **Créé puis activé :** 2 pubs à texte filtrant, identité @monpilier3, formulaire `1790789782189392`, 9:16 :
  - V2b_AB-hookA_texte-filtre `120252084898580642` (vidéo `4678974282322427`)
  - V4b_motion_C_texte-filtre `120252084902360642` (vidéo `2980448115653211`)
  - Texte : « Cette analyse s'adresse aux personnes qui ont un 3ème pilier A en assurance et qui versent encore chaque année. Frais, versements, valeur de rachat : un expert vérifie gratuitement si votre contrat est toujours le bon choix. » · Titre : « Votre 3ème pilier A est en assurance ? » · Description : « Gratuit et sans engagement » · Bouton : En savoir plus.
- **Relu :** 5 pubs actives (V1, V2, V4 + V2b, V4b en examen Meta), 3 en pause. Campagne 100 CHF/jour inchangée.
- **Retour de Kevin sur les appels :** beaucoup de non-réponses ; les premiers leads « en assurance » étaient bons ; 9 leads récents « je n'en ai pas » seront quand même appelés.
- **Note :** Advantage+ Creative diffère sur les 2 nouvelles pubs (83 options désactivées contre 1). À surveiller, non bloquant.
- **Résultat attendu :** part de leads « en assurance » > 40 % et coût par lead pré-qualifié < 100 CHF d'ici le 23.11. Prochain point perf : **23.11.2026**.

## 2026-11-16 — Nouvelle série de créas demandée à la Créa

- **Validé par Kevin :** 3 vidéos 9:16 à tester après le point perf du 23.11 :
  1. **Courte face caméra (~18 s)**, script de Kevin (« Votre 3ème pilier A est en assurance ? / Si vous versez tous les mois ou tous les ans… / … / Mais attention ! … valeur de rachat… / Faites analyser votre contrat gratuitement »).
  2. **« Le pilier qui parle »** : personnage 3D (colonne antique), sans la femme, mascotte potentielle.
  3. **« La conversation »** : écran de messagerie générique (Papa / Moi), sans la femme, quasi gratuit.
- **Brief envoyé** à la conversation Créa : devis USD d'abord, rien de payant sans accord de Kevin.
- **Écarté :** imitation d'appel entrant / notification (refus Meta) ; image de contrat déchiré ou jeté (incitation à résilier).

## 2026-11-16 — Devis Créa et accords de Kevin

- **Devis Créa (FLORA, 16.11) :** V1 courte face caméra ~1,77 $ (plafond 3,50 $) ; V2 pilier qui parle ~3,20 $ en 2 étapes (test 2a ~1,90 $, production 2b ~2,70 $ ; plafond 5,50 $) ; V3 conversation 0 $. Total nominal ~5 $, plafond 9,10 $.
- **Accords de Kevin :** « ok V1 et ok V2 test » → V1 (≤ 3,50 $) et V2a test (≤ 1,90 $) autorisés. V2b en attente du choix de voix et de la validation du test. V3 gratuite démarrée.

## 2026-11-16 — Créas en cours (retours de Kevin)

- **V3 « La conversation » v1 :** rejetée (incompréhensible, trop rapide, style trop proche des anciennes pubs). Nouvelle direction : vidéo 100 % conversation de messagerie, 2 variantes gratuites (style iMessage / style WhatsApp), sans logo, nom d'appli ni barre système ; script avec « je résilie demain / Non ! Ne fais rien tout seul » (dissuade la résiliation).
- **V2a test pilier :** livré, 1,744 $ (plafond 1,90 $), voix Algenib choisie par Kevin. Lip-sync MiniMax jugé mauvais par Kevin → **V2b payante abandonnée** ; version gratuite HyperFrames demandée : le pilier se déplace par bonds avec bruitages, bouche simple ou fermée, explications en bulles. Nouvelles images seulement après devis et accord.
- **V1 courte face caméra :** Kevin a demandé directement à la Créa un format « selfie » et relevé le plafond à 4,50 $ (2,14 $ dépensés au 16.11).

## 2026-11-16 — V1 courte selfie validée

- **Livrée par la Créa :** `creas/exports/3emePilierA_V1-courte-selfie_9x16.mp4` (19,6 s, 9:16), coût 3,87 $ (plafond 4,50 $). Lip-sync vérifié (corrélation 0,93 / 0,98).
- **Kevin :** validée, à lancer au point perf du 23.11.
- **Dépense créa du 16.11 :** 5,61 $ (V1 3,87 $ + test pilier 1,74 $ + conversation 0 $).

## 2026-11-16 — Retours de Kevin sur les livraisons du soir

- **V3 chat iMessage + WhatsApp (31,8 s, 0 $) :** validées telles quelles → à lancer le 23.11 avec la V1 selfie.
- **V2 pilier jet 1 (bonds, bouche par poses, 2,28 $ dépensés) :** refusé (trop kitsch, bruitages vieillots, bouche pas crédible). Nouvelle direction demandée à la Créa, devis d'abord : pilier muet, voix Algenib en « voix intérieure » + sous-titres modernes, accroche « POV : tu es un 3ème pilier A en assurance… », animation premium (image-to-video ou HyperFrames moderne), sound design discret.

## 2026-11-16 — Pilier « POV » : accord de Kevin

- **Kevin :** « ok option a + H1 » → pilier sans bouche, voix intérieure Algenib + sous-titres, accroche « POV : tu es un 3ème pilier A en assurance… et personne ne t'a regardé depuis 2014. », 3 plans Kling v4 image-to-video (tiroir poussiéreux / montre et soupir / tiroir qui s'ouvre). Plafond 5,80 $ (nominal ~4,49 $). Dépense pilier antérieure : 2,28 $.

## 2026-12-01 — Bilan Meta (période 16.11 → 30.11 + cumul depuis le lancement)

Source : Adspirer (données de la veille) + formulaire. Aucune donnée personnelle reportée. Pas de point perf le 23.11 : les nouvelles créas (V1 courte selfie, V3 chat iMessage/WhatsApp, pilier POV) n'ont **pas** été lancées.

**16.11 → 30.11 (15 j) :** 1 415 CHF · 26 580 impressions · CTR 2,48 % · CPC 2,15 CHF · **18 leads** · **8 « en assurance » (44 %)**, dont 7 travaillent en Suisse → **~177 CHF par lead pré-qualifié** (cible 100). Le 01.12 au matin : 1 lead « en assurance » (V4).

| Pub | Dépense | CTR | Leads | « En assurance » | CHF/pré-qualifié |
|---|---|---|---|---|---|
| V4_motion_C (texte 1) | 459 | 1,24 % | 5 | 4 | **115** |
| V2_AB-hookA_banque (texte 1) | 322 | 7,33 % | 11 | 3 (dont 1 en France) | **107** |
| V4b texte filtrant | 275 | 1,24 % | 1 | 1 | 275 |
| V2b texte filtrant | 175 | 2,85 % | 0 | 0 | — |
| V1_Long_vendu | 140 | 5,04 % | 0 | 0 | — |
| F1 / F2 / V3 (en pause depuis le 16.11) | 44 | — | 1 | 0 | — |

**Cumul 02.11 → 30.11 :** ~2 783 CHF (dans le plafond mensuel de 3 050 CHF) · **46 leads** (~61 CHF/lead brut) · **15 « en assurance » (33 %)** → **~186 CHF par lead pré-qualifié**.

**Lecture :** la part « en assurance » est remontée (0 % en sem. 2 → 44 %) après l'arrêt des visuels fixes. Les textes filtrants (V2b, V4b) n'ont pas marché : 450 CHF pour 1 lead. V4 (motion C) reste la pub la plus ciblée ; V2 fait du volume avec un CTR très élevé mais beaucoup de hors-cible (France, sans 3ème pilier A). V1 longue : 0 lead en 15 jours. Statuts réels (joignable / RDV / transfert) toujours inconnus.
**Propositions (en attente d'accord) :** pause V2b, V4b, V1 longue ; garder V4 et V2 ; lancer les nouvelles créas validées (V1 courte selfie, V3 chat iMessage + WhatsApp) avec le texte 1 ; décider du pilier POV ; formulaire plus qualifiant ; obtenir les résultats des appels.

## 2026-12-01 — Suivi commercial des leads + actions (« ok » de Kevin)

**Statuts des 46 leads de la campagne (Google Sheet « Prospect 3A Bancaire », onglet SUIVI_COMMERCIAL, lu sur capture ; aucune donnée personnelle reportée ici) :**
- Pas de réponse : 23 (50 %) — beaucoup n'ont reçu qu'**un seul appel**.
- Rien à faire : 11 (24 %).
- Positifs : **11** — RDV 2 ; R2 à fixer 4 ; R1 pas vu 4 ; prospect à fixer 1.
- Nouveau (01.12, pas encore traité) : 1.
- Chez les « en assurance » (15) : 6 positifs (40 %), 6 sans réponse, 1 rien à faire. Chez les autres (30) : 5 positifs (17 %) → la réponse « je n'en ai pas / en banque » du formulaire n'est pas un filtre fiable.
- Coût par contact positif ≈ 2 783 / 11 ≈ **253 CHF** ; par RDV / R2 (6) ≈ 464 CHF. Transferts et capital : pas encore connus.

**Actions (accord de Kevin) :**
- Mis en pause : V2b `120252084898580642`, V4b `120252084902360642`, V1_Long_vendu `120251867078750642`.
- Gardées actives : V4_motion_C, V2_AB-hookA_banque.
- Créées puis activées (texte 1, titre 1, formulaire `1790789782189392`, @monpilier3, 9:16) : V5_courte_selfie `120252317455360642` ; V6_chat_imessage `120252317488000642` ; V7_chat_whatsapp `120252317494650642` (en examen Meta au 01.12). Pilier POV non lancé (pas encore validé).
- Relu : 5 pubs actives (V2, V4, V5, V6, V7), 6 en pause. Budget 100 CHF/jour inchangé.

**Landing Lovable proposée par Kevin** (troisieme-pilier-bancaire-analyse.lovable.app), relue : formulaire en 5 étapes, Calendly, mentions Tellancia + FINMA. **À corriger avant usage** (CLAUDE.md §3) : « indépendant » / « Notre regard indépendant » / « sans parti pris » (§3.5) ; noms d'assureurs dans le hero et le formulaire (§3.2) ; « le même avantage fiscal » en accroche (§3.8, frontaliers) ; n° LSFin absent ; ni e-mail ni téléphone. Pixel Meta non vérifié (aucun pixel sur le compte publicitaire).

## 2026-12-01 — Pixel et remontée CRM

- **Jeu de données / pixel `1117843691035686` (« Mon Pilier 3.ch ») :** reçoit déjà des événements CRM par l'API Conversions (sur nov.) : BAD 15, QUALIFIED 6, RDV fixé 4 (rien depuis 19 jours), CONVERTED 4. Pour Kevin, CONVERTED = RDV fixé ou très bon lead à mettre en RDV (pas un transfert signé).
- **Landing Lovable republiée :** le code du pixel est bien présent (chargé après « Accepter » dans le bandeau cookies), avec PageView, Lead (eventID = id du lead, utile pour la déduplication avec l'API Conversions) et Schedule (Calendly). Textes conformes (plus de « indépendant », plus de noms d'assureurs, FINMA + LSFin, contact).
- **Aucun événement site reçu au test de Kevin :** causes probables : extension AdBlock active dans son Chrome (bloque connect.facebook.net), cookies non acceptés, délai d'affichage (jusqu'à 30 min).
- **À faire :** événement CRM « transfert signé » avec la valeur du capital ; relancer l'envoi « RDV fixé » ; plus tard, optimisation « leads de conversion ».

## 2026-12-01 — Point de reprise (nouvelle conversation avec Google Drive)

Kevin connecte Google Drive pour que la conversation Media buying modifie directement le Sheet « Prospect 3A Bancaire ». À reprendre dans la nouvelle conversation :
1. **Sheet :** ajouter le statut « Transfert signé » (colonne Statut, onglet SUIVI_COMMERCIAL) + colonnes « Capital transféré (CHF) » et « Date de signature » ; identifier l'outil qui synchronise `_ID_META_SYNC` vers l'API Conversions et y ajouter l'événement transfert (Purchase / TRANSFERT, value = capital, currency = CHF). Vérifier pourquoi « RDV fixé » ne remonte plus depuis ~19 jours.
2. **Pixel landing :** test de Kevin en navigation privée (AdBlock désactivé, cookies acceptés) → PageView / Lead / Schedule dans « Événements de test ».
3. **Ciblage :** Kevin ne vise pas les frontaliers → proposition en attente : retirer les 9 villes françaises (« ok retirer France »).
4. **Créas :** pilier POV livré (4,49 $), en attente de validation ; V5 selfie, V6 chat iMessage, V7 chat WhatsApp en ligne depuis le 01.12.
5. **Suivi commercial :** rappels multiples + SMS avant appel ; confirmation la veille des RDV (40 % d'absents au R1).
6. **Prochain point perf :** ~08.12 (1re semaine des nouvelles vidéos).

## 2026-12-01 — Sheet « Prospect 3A Bancaire » : colonnes transfert

- Connecteur Google Sheets disponible dans la conversation. Onglet SUIVI_COMMERCIAL : la liste déroulante « Statut » contient déjà « Signé ».
- **Ajouté (vérifié) :** N1 « Capital transféré (CHF) » (format `#,##0 "CHF"`, validation nombre ≥ 0) et O1 « Date de signature » (format jj.mm.aaaa, validation date, calendrier) ; en-têtes en gras comme les autres.
- **Reste :** brancher l'envoi « Signé » → événement Meta (Purchase ou TRANSFERT, value = colonne N, currency = CHF) dans l'outil qui remplit `_ID_META_SYNC` (inaccessible via l'API Sheets si c'est un script Apps Script).

- **01.12.2026 — Remontée des transferts signés vers Meta branchée.** Projet Apps Script du Sheet : `SYNCHRO.gs` (import des leads, toutes les 5 min, restauré après écrasement accidentel ~12h30, aucun lead perdu) + `META.gs` (envoi de l'événement « Signé » avec capital en CHF au jeu de données 1117843691035686, toutes les 15 min, déclencheur installé 12h42). Token CAPI en propriété de script (hors dépôt). Pixel de la landing Lovable vérifié : PageView reçu avec correspondance avancée ; événement Lead à confirmer. Résultat attendu : Meta connaît la valeur des leads réellement signés, base pour optimiser plus tard sur la qualité.
- **01.12.2026 — V8_pilier_POV créée EN PAUSE** (`120252318549450642`, créa `2369045050519743`) dans `Romandie-Frontaliers_creas` : vidéo `3emePilierA_V2-pilier-POV_9x16.mp4` (34 s, aucun argument fiscal), texte 1 / titre 1, formulaire `1790789782189392`, Page + @monpilier3. Décision de Kevin : tester la vidéo POV. En attente du « lance ». Décisions du jour : villes françaises conservées dans le ciblage ; pixel landing jugé OK par Kevin.
- **01.12.2026 — V8_pilier_POV ACTIVÉE** sur « lance » de Kevin. Relu : 6 pubs actives (V2, V4, V5, V6, V7, V8), budget 100 CHF/jour inchangé. À juger vers le 10.12.
- **01.12.2026 — Relance SMS des leads « Pas de réponse » ACTIVÉE** (Twilio de Kevin, expéditeur alphanumérique « MonPilier3 », script `sheet/relance-sms.gs` = `SMS.gs`). Test sur le numéro de Kevin OK (4 SMS, 0,61 $ soit ≈ 0,15 $ par SMS). **Rattrapage envoyé à 13h18 : 24 SMS**, vérifié dans le Sheet (colonne R remplie pour les 24). Relance automatique toutes les 15 min : SMS 1/2/3 selon le dernier appel coché, statut « Pas de réponse » uniquement, lundi-samedi 8h-20h. Réponses via WhatsApp +41 78 316 49 43 ou Calendly ; colonne S = STOP. Coût estimé ≈ 10-12 $/mois. **À mesurer au point perf :** part des 24 leads qui passent en RDV / R2 / Prospect à fixer d'ici le 08.12.
- **01.12.2026 — Landing Lovable :** branchée sur aucune pub (toutes les pubs = formulaire instantané). Proposition : ensemble séparé `Romandie-Frontaliers_landing` (objectif prospects site web, optimisation sur l'événement Lead du pixel, V4 + V2, budget total inchangé). **Décision de Kevin : on attend le point perf du 08.12.** Prérequis : confirmer que l'événement Lead remonte.

## 2026-12-08 — Point perf semaine 1 des nouvelles créas (01.12 → 07.12)

- **Dépense 652 CHF, 9 leads (72 CHF/lead), 5 « en assurance » (56 %, contre 33 % en novembre) → 130 CHF par lead en assurance** (≈ 186 en novembre).
- **Par pub :** V4 motion C 75 CHF, 3 leads dont 2 en assurance, 2 contacts positifs (1 RDV, 1 Prospect à fixer) → meilleure pub de la semaine. V6 iMessage 134 CHF, 4 leads mais 1 seul en assurance (3 « en banque », dont 2 frontaliers). V2 113 CHF, 1 lead (assurance). V8 Pilier POV 170 CHF (1re dépense), 1 lead (assurance). V7 WhatsApp 88 CHF et V5 selfie 54 CHF : 0 lead. Aucune pub n'atteint 10 leads ni le seuil d'arrêt (200 CHF sans lead qualifié) → pas de coupe selon les règles.
- **Statuts des 9 leads :** 1 RDV, 1 Prospect à fixer, 2 Rien à faire, 5 Pas de réponse.
- **PREMIER TRANSFERT SIGNÉ : 105 000 CHF le 01.12.2026** (lead d'octobre, ancienne campagne « VA et VB face cam »). Événement « Signé » envoyé à Meta (colonne Q datée du 01.12).
- **SMS :** sur les 24 leads relancés le 01.12, 3 joints puis passés en « Rien à faire », 0 RDV pour l'instant ; 1 lead relancé (SMS2) passé en « Prospect à fixer ». Défaut repéré : 2 leads ont reçu le rattrapage puis le SMS 3 le même jour → proposer un délai minimum entre deux SMS.
- Petites dépenses résiduelles sur des pubs en pause (V4b, V1, V2b : 19 CHF au total) : pubs bien en pause à la relecture.
- **08.12.2026 — Décisions de Kevin :** OK landing (point 2) et délai SMS (point 3). Commission de Kevin : **3 % du capital transféré** (premier transfert 105 000 CHF → 3 150 CHF). **SMS :** `relance-sms.gs` mis à jour, au moins 2 jours entre deux SMS au même lead (à recoller dans Apps Script). **Landing :** création refusée par Meta dans la campagne actuelle (budget de campagne au coût le plus bas → tous les ensembles doivent avoir le même objectif d'optimisation : formulaire ≠ événement Lead du site). Rien n'a été créé. Options soumises à Kevin.
- **08.12.2026 — V8_pilier_POV mise EN PAUSE** (décision de Kevin : trop chère, 170 CHF pour 1 lead). Relu : pubs actives V2, V4, V5, V6, V7.
- **08.12.2026 — Campagne landing créée EN PAUSE** : `3PA_Landing_2026-12` (`120252435493460642`), copie de la campagne principale (garde la catégorie services financiers CH + FR), **20 CHF/jour**. L'ensemble formulaire copié (`120252435495000642`, 12 pubs jamais diffusées) a été **archivé** (réversible) pour pouvoir changer d'objectif. Nouvel ensemble `Landing_Romandie-Frontaliers` (`120252435537620642`) : objectif conversions site web, événement **Lead** du pixel `1117843691035686`, même ciblage (5 cantons + 11 villes à 25 km, 25-65 ans, FB/IG/Messenger). Pubs : `L-V6_chat_imessage` (`120252435541230642`) et `L-V4_motion_C` (`120252435547070642`), texte 1 / titre 1 / « Gratuit et sans engagement » / En savoir plus, UTM `utm_campaign=3PA_landing&utm_content=V4|V6`. **Au « lance » de Kevin :** activer la campagne + les 2 pubs ET passer la campagne principale de 100 à 80 CHF/jour (total inchangé : 100 CHF/jour).
- **08.12.2026 — Campagne landing LANCÉE** sur « lance » de Kevin. Relu : `3PA_Landing_2026-12` active à 20 CHF/jour (ensemble + L-V4 + L-V6 actifs, pubs en validation Meta) ; `3PA_Romandie-Frontaliers_2026-11` passée de 100 à **80 CHF/jour**. Total inchangé : 100 CHF/jour. Résultat attendu : comparer le coût par lead « en assurance » landing vs formulaire. À juger après 7 jours minimum (≈ 15.12), en vérifiant que les leads de la landing arrivent bien dans le Sheet.
- **08.12.2026 — Leads de la landing : Kevin confirme qu'ils lui remontent bien.** Rien à ajouter côté suivi.

## 2026-12-14 — Point perf semaine 2 (08.12 → 14.12)

- **Dépense totale 635 CHF** (≈ 91 CHF/jour, budget respecté) : campagne formulaire 523 CHF (dont 10,5 CHF de V8 avant la pause), campagne landing 112 CHF.
- **Campagne formulaire : 7 leads dans le Sheet (≈ 75 CHF/lead), 0 « en assurance »** (4 « je n'en ai pas », 3 « en banque ») contre 5 sur 9 la semaine précédente. Statuts : 1 RDV (lead « en banque »), 1 Rien à faire, 5 Pas de réponse. Par pub (leads Meta) : V2 124 CHF / 2 leads, V5 65 CHF / 2, V7 68 CHF / 1, V6 92 CHF / 1, **V4 164 CHF / 0** (alors que c'était la meilleure la semaine 1).
- **Cumul depuis le 01.12 sans lead « en assurance » attribuable :** V5 ≈ 119 CHF, V7 ≈ 156 CHF → sous le seuil d'arrêt (200 CHF). À revoir vers le 17.12.
- **Campagne landing (6 jours) :** 112 CHF, 65 clics dont 29 vers la landing (L-V4 25, L-V6 4). **Meta ne compte aucun événement « Lead » standard** (1 seul événement personnalisé). Kevin dit que les leads lui remontent : à vérifier que l'événement Lead du pixel se déclenche bien à l'envoi du formulaire de la landing, sinon Meta optimise à l'aveugle.
- **SMS :** les SMS 2 et 3 ne partent que si les appels 2 et 3 sont cochés. Une dizaine de leads « Pas de réponse » n'ont que l'appel 1 coché, donc ils n'ont reçu que le SMS 1.
- Pipeline global : 2 RDV, 5 R2 à fixer, 2 R1 pas vus, 3 Prospects à fixer, 1 Signé (105 000 CHF).
- **14.12.2026 — Retour de Kevin :** les leads de la landing arrivent dans le Sheet (test de Kevin OK) ; aucun n'est arrivé depuis le 08.12 → **0 lead landing pour 112 CHF et 29 visites**. Le suivi fonctionne, c'est la conversion de la landing qui est nulle. **Nouvelle règle (CLAUDE.md §2) : les leads « en banque » sont aussi exploitables**, seuls les « je n'en ai pas » sont hors cible. Recalcul en leads exploitables (assurance + banque) : semaine 1 = 8 sur 9 (≈ 82 CHF par lead exploitable) ; semaine 2 = 3 sur 7 (≈ 174 CHF). Landing : on la laisse jusqu'au seuil d'arrêt (200 CHF sans lead exploitable, ≈ 18.12).
- **14.12.2026 — Décision de Kevin : on attend le 18.12** pour trancher (landing, V5/V7, qualité). **Nouvelle demande : relance e-mail** en complément des SMS (funnel). Projet de séquence 4 e-mails dans `parcours/parcours-email.md`, à valider (adresse d'envoi, rattrapage, textes).
- **14.12.2026 — Relance e-mail : script écrit, NON activé.** `sheet/relance-email.gs` (fichier `EMAIL.gs`), expéditeur info@tellancia.ch, 4 e-mails (J+1/3/6/10, E2 en version assurance ou banque), textes réécrits avec plus de « douleur » à la demande de Kevin (exemple chiffré sur les frais, sans promesse de rendement). Étape suivante : Kevin lance `envoyerEmailsTest()` et valide avant toute programmation.
- **14.12.2026 — E-mails :** chiffres de l'exemple validés par Kevin. Contrainte : info@tellancia.ch est une boîte **Outlook** (pas Google). Script adapté : envoi par **Brevo** (si `BREVO_API_KEY` en propriété de script) ou par **alias Gmail** via le SMTP de la boîte Outlook. En attente : hébergeur de la boîte (Microsoft 365 ou autre) pour choisir la voie.
- **15.12.2026 — Relance e-mail abandonnée pour l'instant** (décision de Kevin) : info@tellancia.ch est sur Microsoft 365, l'envoi depuis Apps Script ne passe pas, et Kevin ne veut pas d'abonnement supplémentaire. Le script `sheet/relance-email.gs` reste dans le dépôt, non installé.
- **15.12.2026 — Fermeture du cabinet du 18.12.2026 au 04.01.2027.** Question de Kevin : couper les campagnes pendant la fermeture ? Proposition en attente de confirmation (voir chat).
- **15.12.2026 — Décision de Kevin : on coupe le 17.12 au soir.** Les deux campagnes seront mises en pause pendant la fermeture (18.12 → 04.01), après le point perf du 17.12. Économie ≈ 1 700 CHF. Reprise prévue le 04.01 au matin, avec son accord. Rappel programmé le 17.12 à 16h30. Kevin bloque son Calendly pendant la fermeture.

## 2026-12-17 — Point perf 08.12 → 17.12 et pause de fermeture

- **Dépense : 924 CHF** (formulaire 752, landing 172).
- **Formulaire : 11 leads dans le Sheet depuis le 08.12, 5 exploitables** (2 en assurance, 3 en banque) → ≈ 150 CHF par lead exploitable ; **2 RDV** (un en assurance, un en banque). 3 leads du 15–16.12 encore sans statut (dont 1 en assurance) à appeler avant la fermeture.
- **Par pub (Meta, 08–17.12) :** V4 203 CHF / 1 lead ; V2 162 / 2 ; V5 149 / 3 ; V6 149 / 3 ; V7 79 / 2. Cumul depuis le 01.12 : V5 ≈ 203 CHF, V7 ≈ 167 CHF, V4 ≈ 278 CHF (V4 avait des leads en assurance en semaine 1). Décision reportée à la reprise.
- **Landing : 172 CHF, 41 visites, 0 lead.** Recommandation : ne pas la relancer telle quelle en janvier.
- **17.12.2026 ~16h40 — Les 2 campagnes mises EN PAUSE** (accord de Kevin du 15.12, fermeture du cabinet 18.12 → 04.01). Relu : `3PA_Romandie-Frontaliers_2026-11` PAUSED (80 CHF/jour), `3PA_Landing_2026-12` PAUSED (20 CHF/jour). Rappel de reprise programmé le 04.01.2027 à 8h30 ; réactivation uniquement sur « lance » de Kevin.
