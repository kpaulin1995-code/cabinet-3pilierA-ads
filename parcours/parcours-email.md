# Parcours de relance e-mail : version 1 (14.12.2026), À VALIDER par Kevin

Demande de Kevin (14.12.2026) : compléter les SMS par une **séquence d'e-mails « funnel de vente »**. Le SMS reste court (le premier contact), et les e-mails expliquent davantage pour donner envie de prendre le RDV.

## Principe

- **Pour qui :** leads au statut « Pas de réponse » dont la colonne G (« 3P où ? ») vaut **en assurance** ou **en banque**. Les « je n'en ai pas » ne reçoivent rien (hors cible, décision du 14.12).
- **Arrêt immédiat** si le statut change (RDV, R2, Rien à faire…), si la case STOP (S) est cochée ou si la personne répond « STOP » par e-mail (l'équipe coche alors S).
- **Moteur :** même projet Apps Script que les SMS (nouveau fichier `EMAIL.gs`), envoi depuis le compte Google de Kevin (GmailApp), toutes les heures, lundi-samedi 8h-20h. Pas d'outil payant. Quota Gmail : 100 e-mails/jour (compte gratuit) ou 1 500 (Google Workspace), largement suffisant.
- **Nouvelle colonne T « E-mails envoyés »** (journal : « E1 15.12 09:00 / E2 … »).
- Les e-mails partent selon **l'âge du lead** (date colonne A), pas selon les appels : ils continuent donc même si l'équipe ne coche pas les appels 2 et 3.

## Calendrier (avec les SMS existants)

| Jour | Canal | Contenu |
|---|---|---|
| J0 | Appel 1 → SMS 1 | (existant) |
| **J+1** | **E-mail 1** | « Votre demande d'analyse de votre 3ème pilier A » : qui on est, ce que l'analyse regarde, lien Calendly |
| **J+3** | **E-mail 2** | Contenu utile, en **2 versions** : assurance / banque |
| **J+6** | **E-mail 3** | Comment se passe l'analyse (30 min, documents à préparer), sans engagement |
| **J+10** | **E-mail 4** | Dernier message, porte ouverte |

Rattrapage à décider : les leads « Pas de réponse » existants (en assurance ou en banque) commenceraient à l'e-mail 1.

## Textes

Signature commune :
> Kevin
> Mon Pilier 3.ch, un service de Tellancia Sàrl, Genève
> Intermédiaire d'assurance inscrit au registre FINMA n° F01536008 · Conseiller inscrit au registre LSFin n° 37143
> WhatsApp +41 78 316 49 43 · https://monpilier3.ch
> *Vous ne souhaitez plus recevoir nos messages ? Répondez simplement « STOP ».*

### E-mail 1 (J+1) : Votre analyse gratuite de votre 3ème pilier A
**Objet :** {Prénom}, votre analyse gratuite de votre 3ème pilier A

Bonjour {Prénom},

Vous avez demandé sur Facebook ou Instagram une analyse gratuite de votre 3ème pilier A. J'ai essayé de vous joindre par téléphone, sans succès : je me permets donc de vous écrire.

L'analyse dure environ 30 minutes, par téléphone. Ensemble, nous regardons :
- les **frais** de votre contrat actuel ;
- la **souplesse de vos versements** (pouvez-vous verser moins, plus, ou faire une pause ?) ;
- {assurance} la **valeur de rachat** et la **couverture décès / invalidité** incluses dans votre contrat ;
- {banque} la **stratégie de placement** et les **frais de gestion** de votre compte ou de vos fonds.

Chaque situation est différente. Parfois, garder son contrat est la meilleure option, et nous vous le dirons.

👉 Choisissez le créneau qui vous convient : https://calendly.com/tellancia-info/30min

Bien à vous,
{signature}

### E-mail 2, version ASSURANCE (J+3) : 3 points à vérifier
**Objet :** 3ème pilier A en assurance : 3 points à vérifier

Bonjour {Prénom},

Beaucoup de personnes ont souscrit leur 3ème pilier A auprès d'une assurance, souvent sur conseil, parfois il y a longtemps. Trois points méritent d'être vérifiés :

1. **Les frais.** Une partie de chaque prime sert à couvrir des frais et la couverture risque. En banque, les frais sont souvent plus bas.
2. **La prime fixe.** Un contrat d'assurance demande en général une prime chaque année. En banque, vous versez ce que vous voulez, quand vous voulez, dans la limite du plafond légal.
3. **La valeur de rachat.** C'est le montant que vous récupéreriez en cas de transfert. Les premières années, elle est souvent inférieure à ce que vous avez versé.

**Attention :** ne résiliez jamais un contrat sans l'avoir fait analyser. Une résiliation peut entraîner une perte (valeur de rachat) ou la fin d'une couverture décès / invalidité dont vous avez peut-être besoin.

C'est précisément ce que nous regardons lors de l'analyse gratuite : https://calendly.com/tellancia-info/30min

Bien à vous,
{signature}

### E-mail 2, version BANQUE (J+3) : votre 3ème pilier A travaille-t-il assez ?
**Objet :** Votre 3ème pilier A en banque : est-il bien placé ?

Bonjour {Prénom},

Votre 3ème pilier A est déjà en banque : c'est une bonne base. Mais tous les 3ème pilier A bancaires ne se valent pas. Trois questions à se poser :

1. **Où est placé l'argent ?** Sur un simple compte, ou dans des fonds ? Le choix dépend de votre horizon jusqu'à la retraite et de votre tolérance au risque.
2. **Combien coûtent les frais de gestion ?** Ils varient beaucoup d'une solution à l'autre, et ils comptent sur 10, 20 ou 30 ans.
3. **Votre solution correspond-elle encore à votre situation ?** Âge, projets (achat immobilier, retraite anticipée), autres comptes 3ème pilier A…

Lors de l'analyse gratuite, nous faisons le point ensemble et, si c'est dans votre intérêt, nous vous présentons une autre solution : https://calendly.com/tellancia-info/30min

Bien à vous,
{signature}

### E-mail 3 (J+6) : Comment se passe l'analyse
**Objet :** Comment se passe l'analyse de votre 3ème pilier A (30 min)

Bonjour {Prénom},

Concrètement, voici comment se déroule l'analyse :

1. **Un appel de 30 minutes**, au moment qui vous arrange.
2. Si vous l'avez sous la main, **votre dernier relevé** ou attestation annuelle de votre 3ème pilier A (ce n'est pas obligatoire pour un premier échange).
3. Nous regardons votre situation et vous expliquons clairement les options : garder, adapter ou transférer.
4. Vous décidez ensuite, **sans engagement**. Avant tout conseil, nous vous informons par écrit de notre rémunération.

Réservez votre créneau : https://calendly.com/tellancia-info/30min
Ou écrivez-moi sur WhatsApp : +41 78 316 49 43

Bien à vous,
{signature}

### E-mail 4 (J+10) : Dernier message
**Objet :** Je clôture votre demande ?

Bonjour {Prénom},

Je ne veux pas vous importuner : c'est mon dernier message au sujet de votre demande d'analyse de votre 3ème pilier A.

Si le moment n'est pas le bon, aucun souci. Vous pouvez reprendre rendez-vous quand vous voulez : https://calendly.com/tellancia-info/30min

Et si vous préférez que je vous rappelle, répondez simplement à cet e-mail avec le meilleur moment pour vous.

Bien à vous,
{signature}

## Conformité (CLAUDE.md §3)
« 3ème pilier A » en entier ; aucun nom de banque ou d'assureur ; aucun rendement chiffré ni « sans risque » ; pas d'incitation à résilier (mise en garde explicite dans l'e-mail 2) ; jamais « neutre » ou « indépendant » ; rémunération mentionnée (e-mail 3, art. 26 LSFin) ; pas d'argument fiscal ; expéditeur identifié (FINMA / LSFin) ; désinscription possible (« STOP »).

## Mesure
Part des leads « Pas de réponse » qui passent en RDV / R2 / Prospect à fixer, avant et après l'activation des e-mails. Suivi au point perf.

## À décider par Kevin
1. Adresse d'envoi (Gmail personnel, adresse @monpilier3.ch ou @tellancia.ch ?).
2. Rattrapage des leads « Pas de réponse » existants : oui / non.
3. Validation ou corrections des textes.

## Mise à jour 14.12.2026 — décisions de Kevin et version 2
- **Expéditeur : info@tellancia.ch** (le script tourne sous ce compte, ou l'adresse est un alias « Envoyer en tant que » du compte qui l'exécute ; sinon le script s'arrête avec un message clair).
- **Rattrapage : oui** (les leads « Pas de réponse » existants, en assurance ou en banque, démarrent à l'e-mail 1 dès l'activation).
- **Textes réécrits (v2, plus de « douleur ») :** coût caché des frais, exemple chiffré (7 000 CHF/an pendant 25 ans ; 1 % de frais en plus ≈ 22 750 CHF ; 0,5 % ≈ 11 375 CHF, calculés sur les seuls montants versés, sans hypothèse de rendement, avec mention « exemple illustratif »), risque de la prime fixe, valeur de rachat, objections (E3), « si vous ne faites rien, rien ne change » (E4). Les textes v2 font foi dans `sheet/relance-email.gs` (fonction `emTextes_`) ; ceux ci-dessus sont la v1.
- **Test obligatoire avant toute programmation** (exigence de Kevin) : `envoyerEmailsTest()` envoie 5 e-mails [TEST] à info@tellancia.ch, sans rien programmer. `lancerEmailsEtActiver()` seulement après son feu vert.
- Colonne **T « E-mails envoyés »** créée par le script (journal « E1 15.12.2026 09:00 / … »).
