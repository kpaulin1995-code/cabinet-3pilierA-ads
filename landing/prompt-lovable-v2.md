# Prompt Lovable — corrections de la landing (v2, 01.12.2026)

À coller tel quel dans Lovable. Objectif : corriger la conformité SANS baisser la conversion.

---

Garde exactement la même structure, le même design, les mêmes sections, les mêmes CTA et le même parcours (Calendly + formulaire en plusieurs étapes). Ne supprime aucune section. Applique uniquement les modifications suivantes :

## 1. Ne plus se présenter comme « indépendant »
Le cabinet est rémunéré par des commissions : il ne doit jamais se dire indépendant, neutre ou sans parti pris.
- « Cabinet de courtage indépendant · Suisse romande » → « Cabinet de courtage · Suisse romande »
- Titre de section « Notre regard indépendant. » → « Un regard d'expert, à vos côtés. »
- « Comparer, sans parti pris » → « Comparer, en toute transparence »
- Meta description « Un expert indépendant en Suisse romande » → « Un expert en prévoyance en Suisse romande »
- Vérifie qu'aucune autre occurrence de « indépendant », « neutre », « sans parti pris » ou « sans intérêt » ne reste sur le site.
- Dans la FAQ sur la rémunération, garde la phrase existante et ajoute : « Le cabinet est rémunéré par les établissements partenaires ; nous vous informons par écrit de cette rémunération avant tout conseil. »

## 2. Retirer les noms d'assureurs, mais garder l'étape de choix (elle fait convertir)
- Dans le hero, remplace la question avec les logos/noms d'assureurs par la même mise en forme en boutons, avec : « Votre 3ème pilier A est-il… » → boutons « En assurance », « En banque », « Je ne sais pas ».
- Dans le formulaire, étape 1 : même question et mêmes 3 boutons, au lieu de la liste d'assureurs.
- Ajoute une étape juste après (facultative, champ texte court) : « Chez quel établissement ? (facultatif) ». Aucune liste de marques préremplie.
- Si la personne choisit « En banque », garde-la dans le parcours (ne la bloque pas).

## 3. Conserver tel quel
- « Moins de frais, des versements libres, le même avantage fiscal. » et le tableau comparatif : garder.
- Toutes les mentions « Analyse 100 % gratuite », « Sans engagement », « Aucune obligation de transfert », « Vous décidez librement », « Réponse sous 24 h », la FAQ sur la résiliation et la valeur de rachat.
- Écrire toujours « 3ème pilier A » en entier, jamais « 3A ».

## 4. Mentions et contact (pied de page + page Mentions légales)
- Remplace la ligne légale par : « Tellancia Sàrl · Route de Tercier 2, 1807 Blonay, Suisse · Intermédiaire d'assurance enregistré FINMA n° F01536008 · Conseiller à la clientèle inscrit au registre des conseillers LSFin n° 37143 ».
- Ajoute un téléphone et un e-mail de contact : +41 78 316 49 43 · info@tellancia.ch.

## 5. Suivi des conversions (Meta Pixel), avec le consentement déjà en place
- Ajoute le Meta Pixel ID 1117843691035686 (code standard Meta, fbevents.js), chargé et initialisé seulement après clic sur « Accepter » dans le bandeau cookies existant (aucun appel à facebook.com avant l'accord).
- Événements : `PageView` au chargement ; `Lead` quand le formulaire est envoyé (dernière étape validée) ; `Schedule` quand un rendez-vous Calendly est confirmé (écoute de l'événement postMessage `calendly.event_scheduled`).
- Conserve les paramètres UTM et `fbclid` de l'URL et enregistre-les avec chaque envoi du formulaire.

## 6. Ne rien changer d'autre
Pas de nouvelle section, pas de nouveau texte marketing, pas de changement de couleurs ni de typographie. Montre-moi la liste des textes modifiés à la fin.
