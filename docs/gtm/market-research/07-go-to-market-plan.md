---
date: 2026-05-16
tags: [gtm, market-research, plan, 90-days, solo]
status: draft
---

# 07 — Plan Go-To-Market 90 jours

> **Question.** Concrètement, qu'est-ce que je fais à partir de
> lundi prochain pour valider le pivot avant d'écrire la moindre
> ligne de code nouvelle ?

## TL;DR

**Sprint 0 (semaines 1-2)** : préparation matériaux + listing 200 MSP

**Sprint 1 (semaines 3-6)** : 5 calls discovery MSP

**Sprint 2 (semaines 7-10)** : 3 POC en cours + 1er reverse-audit

**Sprint 3 (semaines 11-13)** : itération produit + closing 1 MSP

**Gate critique J+90** : si 0 lettre d'intention signée, retour case
stratégie. Sinon, démarrage build pivoté.

## Pré-requis avant J+1

À régler **avant** lundi prochain, sans quoi rien d'autre ne marchera :

1. **Conflit d'intérêt ITrust** : RDV avec direction iTrust pour
   clarifier que :
   - Egide pivoté (MSP-first conformité PME) ne concurrence pas iTrust
     (mid-market et grandes entreprises)
   - Toute introduction warm via réseau iTrust se fait avec accord
   - Pas d'utilisation matériel ou temps salarié pour Egide
   - **Document écrit** signé direction → protection juridique
2. **Décision pivot** : confirmer explicitement le choix
   "Console MSP de conformité PME" (cf. README synthèse). **Décision
   tranchée**, pas "on verra". Document daté.
3. **Budget personnel disponible** : 1 500-3 000 € sur 6 mois (LinkedIn
   Sales Nav + frais Forum FIC + sponso newsletter + outils)
4. **Disponibilité réelle** : 8-15h/semaine garanties sur 90 jours
   (calendrier bloqué)

**Si l'un de ces 4 n'est pas réglé, le sprint ne démarre pas.**

## Sprint 0 — Préparation (semaines 1-2, mai 19-30)

### Objectif : avoir tous les matériaux nécessaires pour parler à des MSP

| Livrable | Format | Temps | Owner |
|---|---|---|---|
| Landing page pivotée | apps/landing + apps/web pivot copy | 1-2 j | Mushhyé |
| Pitch deck 8 slides PDF | Inspiré one-pager existant, simplifié | 0,5 j | Mushhyé |
| One-pager MSP-specific | Variation du onepager.pdf | 0,5 j | Claude + Mushhyé |
| Demo data Egide | 3 tenants PME factices + audits pré-générés | 0,5 j | Mushhyé |
| Script discovery 30 min | Document Notion / markdown | 0,5 j | Claude + Mushhyé |
| Liste 200 MSP FR ciblés | Google Sheet : nom société, dirigeant, ville, LinkedIn URL | 1,5 j | Mushhyé |
| Email template approche | 3 variantes pour LinkedIn DM + email | 0,5 j | Claude + Mushhyé |
| Calendly / Cal.com configuré | Slots 30 min discovery, fuseaux EU | 0,2 j | Mushhyé |
| Compte LinkedIn Sales Nav | Activé + filtres pré-réglés | 0,1 j | Mushhyé |
| Compte CRM léger | Notion ou Airtable, tracking 200 leads | 0,5 j | Mushhyé |
| Document NDA mutuel | Pour discovery sensible | 0,1 j | Mushhyé |

**Total temps Sprint 0** : 5-8 jours travail.

**Critère de fin Sprint 0** : 200 leads MSP listés, materiaux prêts,
calendrier discovery ouvert.

### Listing 200 MSP — méthode

1. **LinkedIn Sales Navigator** filtres :
   - Pays : France
   - Industrie : "Computer & Network Security" + "Information Technology
     and Services"
   - Effectifs : 5-50
   - Mots-clés société : "MSP" OR "MSSP" OR "managed services" OR
     "infogérance" + "cyber"
2. **Annuaires complémentaires** :
   - FCS Jobs partenaires (~400 sociétés)
   - Syntec Numérique catégorie sécurité
   - CINOV-IT annuaire (filtrer cyber)
   - France Cybersecurity label
3. **Recherches Google** :
   - `"MSP cyber France" site:linkedin.com/company`
   - `"infogérance cybersécurité" intext:"managed services"`
4. **Filtre qualitatif** :
   - Site web actif
   - Référence cyber claire (pas juste M365)
   - Dirigeant identifiable

**Output** : Google Sheet 200 lignes avec :
- Nom société · ville · effectif · CA estimé · LinkedIn
- Nom dirigeant ou directeur commercial · LinkedIn URL
- Champ "Statut" : Not contacted / Connection sent / Accepted /
  Replied / Call booked / Call done / POC running / Won / Lost
- Champ "Date last touch"
- Champ "Notes"

## Sprint 1 — Discovery (semaines 3-6, juin 2-juin 30)

### Objectif : 5 calls discovery MSP validés + 3 reverse-audits proposés

### Stratégie LinkedIn

- **10-15 connexions/jour** ouvrables (limite LinkedIn safe)
- **Message connexion** : court, 3-4 lignes, pas de pitch produit
- **Follow-up J+5 si accepté sans réponse** : "Ravi de te connecter,
  serait-il intéressant pour toi qu'on échange 30 min sur comment les
  MSP français packagent la conformité PME ?"
- **Follow-up J+12 si toujours pas de réponse** : message plus court,
  link vers landing
- **Stop après 3 follow-ups sans réponse**

### Math attendue 4 semaines

| Action | Volume cible |
|---|---|
| Connexions LinkedIn envoyées | 200-300 (15/jour × 20 jours) |
| Acceptations | 50-80 (25-30%) |
| Réponses au follow-up | 10-20 (20-25%) |
| Calls 30 min bookés | 5-10 (50%) |

**Critère succès Sprint 1** : **5 calls réalisés minimum**.

### Script discovery 30 min — structure

À détailler dans un document séparé (cf. `discovery-script.md` reporté
de doc README). Structure :

```
[0-2 min]   Présentation 60 sec : qui je suis, pourquoi ce call
[2-7 min]   Persona MSP : taille, clients, secteurs, stack actuelle
[7-15 min]  Douleurs cyber compliance : RGPD/NIS2/ISO, manuel ou outils
[15-22 min] Disposition à payer : prix actuel concurrents,
            psychologie pricing
[22-27 min] Test produit : montrer 3-5 écrans, recueillir réaction
[27-30 min] Next step : POC ? reverse audit ? non merci ?
```

### Compte-rendu systématique

Chaque call clos par un compte-rendu dans
`docs/gtm/discovery-logs/YYYY-MM-DD-<msp-codename>.md` (codename, pas
nom réel, pour RGPD).

Template :

```markdown
---
date: 2026-06-XX
msp_codename: MSP-001
msp_size: 12 employés, ~25 clients PME
sector_focus: industrie / services / mixte
location: Toulouse / Paris / Lyon
contact_role: Dirigeant / Directeur commercial / Tech lead
---

## Points clés
- ...
- ...

## Stack cyber actuelle
- EDR : ...
- Anti-phish : ...
- Backup : ...
- GRC : aucun / Cynomi / Apptega / spreadsheet

## Compliance demand
- Clients qui demandent attestation : 3 sur 25
- Type : RGPD majoritaire, 1 NIS2 en perspective
- Comment géré : consultant freelance facturé 5-12 K€

## Disposition à payer
- "Si ça me fait gagner 5 jours/an/client, oui 400-800 €/mois"
- Plafond psychologique : ~1 200 €/mois

## Verdict
- ICP fit : oui / non / partiel
- POC accepté : oui / non
- Next step : démo demandée le ... / non intéressé / à recontacter
```

## Sprint 2 — POC et premier closing (semaines 7-10, juillet 1-juillet 28)

### Objectif

- **3 POC actifs** chez 3 MSP
- **1 reverse-audit signé et livré**
- Itération produit selon feedback discovery

### Critères POC MSP

Un POC = le MSP teste Egide pendant 2-4 semaines avec **2-3 de ses
vrais clients PME**.

- Mushhyé fournit accès Egide hébergé (ou self-host si le MSP préfère)
- Mushhyé fait l'onboarding 1 jour
- Mushhyé est disponible Slack/email pour questions
- MSP fournit feedback structuré toutes les 2 semaines

**Critère de succès POC** : à la fin, le MSP est prêt à signer un
contrat ou pas. **Pas de prolongation indéfinie**.

### Reverse audit — exécution

Si un PROSPECT (pas un MSP, une PME ou consultant indépendant) demande
un reverse-audit :

1. NDA signé mutuel
2. PME fournit son attestation Vanta/Drata/équivalent
3. Mushhyé importe les données dans Egide (mode déchiffrement
   structurel)
4. Egide produit OSCAL + analyse gap automatisée
5. Mushhyé enrichit avec analyse humaine + recommandations
6. Livraison PDF + OSCAL JSON sous 10 jours

**Cash immédiat** : 1 750 € à signature + 1 750 € à livraison = 3 500 €
HT.

**Conversion attendue** vers Pro/MSP : 30 % sous 6 mois.

## Sprint 3 — Closing et bilan (semaines 11-13, juillet 29-août 18)

### Objectif

- **Signer 1er MSP** (idéalement plus)
- **Bilan 90 jours**
- **Décision gate** : poursuivre / pivoter / arrêter

### Activités

- Closing actif des POC en cours (decision time)
- Préparer contrats type (CGV, NDA, MSA)
- Bilan complet :
  - Combien de leads contactés ?
  - Combien de calls réels ?
  - Combien de POC actifs ?
  - Combien signés ?
  - ICP réel observé vs ICP hypothésé ?

### Gate critique J+90 (vers 14 août)

**Critère succès** :
- ≥ 1 MSP signé contrat (même Starter) OU 1 cabinet d'audit en POC
  formel OU 3 reverse-audits payés

**Critère échec** :
- 0 MSP signé ET 0 cabinet POC ET < 2 reverse-audits

**Si échec** :
1. Audit honnête : pourquoi ? Mauvais persona ? Mauvais pricing ?
   Mauvais pitch ? Mauvais produit ?
2. Décision : pivot dans le pivot (autre angle), retour Egide-GRC
   original, ou arrêt projet
3. **Ne pas continuer en force**. La discipline c'est de s'arrêter
   quand le marché dit non.

## Calendrier macro 12 mois post-Sprint 90 jours

### Mois 4-6 (septembre-novembre 2026)

- Si pivot validé : démarrage build pivoté
  - Refonte UI dashboard pour persona MSP
  - Multi-tenant features push (déjà 60 % fait)
  - White-label inclus
  - API REST publique
- Continuer prospection LinkedIn (rythme stable 10/jour)
- 1er article blog technique public
- Premier sponso newsletter (NoLimitSecu ou Le Mag IT)

### Mois 7-9 (décembre 2026-février 2027)

- Objectif : 3-5 MSP signés
- Premier cabinet d'audit en POC sérieux
- Préparation Forum FIC 2027 (avril)
- Article #2 et #3 publiés

### Mois 10-12 (mars-mai 2027)

- Forum FIC Lille en visiteur — 30-50 RDV
- Objectif : 5-10 MSP signés
- ARR 30-80 K€ + 15-30 K€ reverse-audits = 50-100 K€ total
- Décision M12 : continuer solo / chercher cofondateur / pré-seed ?

## Stop-loss et critères de pivot

### Triggers d'arrêt produit

1. **J+90 : 0 lettre d'intention** → repenser ou arrêter
2. **J+180 : 0 contrat signé** → arrêter ou pivot dans pivot
3. **J+365 : ARR < 30 K€** → arrêter, retour conseil cyber FR

### Triggers de pivot dans pivot

1. Si 5 MSP disent tous "la conformité n'est pas mon problème, c'est
   l'EDR" → considérer pivot EDR open-core Linux
2. Si 5 MSP disent "j'achète déjà Cynomi/Apptega" et sont satisfaits →
   considérer angle anti-phish IA
3. Si **les CABINETS d'audit** se montrent plus intéressés que les MSP
   → pivoter vers cabinet-first

### Trigger de hold

Si :
- 1-2 MSP signent mais le revenu est trop bas pour vivre
- Le produit nécessite > 12 mois de build pour scale

Alors :
- Garder Egide MSP en side project rentable
- Chercher employeur cyber 4 jours/sem + Egide 1 jour
- **Pas honte. C'est un chemin valide.**

## Risques

| Risque | Probabilité | Impact | Mitigation |
|---|---|---|---|
| MSP réfractaires à un nouveau fournisseur | Élevée | Élevé | Warm intros via ITrust/CESIN, FIC en présence |
| Cynomi/Apptega localisation FR 2026 | Moyenne | Très élevé | Speed to market, accent FR souverain |
| Microsoft ajoute conformité dans Defender | Faible | Critique | Stay open-source, sovereignty narrative |
| Conflit d'intérêt ITrust mal géré | Moyenne | Élevé | Document écrit signé, transparence totale |
| Burnout solo | Moyenne | Très élevé | 8-15h/sem max engagé, calendrier protégé |
| Manque de tech support pour MSP | Élevée | Moyen | Documentation FR irréprochable, screencast Loom |

## Sources

- Tous les docs 01-06 de ce dossier
- Retours fondateurs solo SaaS cyber FR (Maddyness 2024, FrenchTech
  reports)
- Best practices YC pour solo founder discovery (works.do, paulgraham
  essays)

## Ce que ce document ne fait pas

- Garantir les résultats (le marché valide ou pas)
- Remplacer un coach ou mentor (recommandation explicite : en chercher
  un cyber FR au plus tôt)
- Couvrir le post-M12 en détail (à revisiter à J+90)
