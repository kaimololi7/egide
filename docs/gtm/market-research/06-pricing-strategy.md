---
date: 2026-05-16
tags: [gtm, market-research, pricing, msp, pme, fr]
status: draft
---

# 06 — Stratégie de pricing

> **Question.** Quel pricing pour quel segment, quelles unités de
> facturation, quel modèle économique défendable ?

## TL;DR

**Recommandation : pricing à 3 dimensions, MSP-first, transparent.**

| Tier | Cible | Pricing recommandé |
|---|---|---|
| **Community** (OSS) | Solo cyber, étudiants, évaluateurs | 0 € · AGPL-3.0, self-host, 1 tenant |
| **MSP Starter** | MSP < 10 clients PME | **400 €/mois** flat |
| **MSP Growth** | MSP 10-30 clients PME | **800 €/mois** flat |
| **MSP Scale** | MSP 30-100 clients PME | **1 500 €/mois** flat |
| **MSP Enterprise** | MSP > 100 clients | **3 000+ €/mois**, négocié |
| **PME directe** (sans MSP) | PME 50+ employés | **8 000 €/an** (Pro), **35 000 €/an** (Ent) |
| **Reverse Audit** | One-shot porte d'entrée | **3 500 €** flat |

**Unités de facturation à éviter** :
- Par utilisateur final → punit l'adoption interne
- Par poste / endpoint → pas adapté GRC
- À l'usage (audit / scan) → variabilité incompatible MSP

**Unité de facturation recommandée** :
- **Par tenant gérée** (= par client PME du MSP)
- Sous forme de **paquets pré-définis** (forfait flat par tranche)
- Pour PME directe : **par CA** ou **par effectif** (proxy)

## Méthode

Pour chaque segment :
1. **Persona** — qui achète
2. **Disposition à payer** — combien ils payent déjà pour quoi
3. **Concurrents alignement pricing**
4. **Notre proposition** — montant + unité + justification
5. **Tactiques anti-friction** — pour vente solo

## Segment 1 — MSP cyber FR

### Persona

Dirigeant ou directeur commercial d'un MSP (Type A ou B, doc 04).

Décide en interne, signe sans Conseil d'Administration. Le MSP est lui
même B2B donc habitué à des contrats annuels en milliers d'euros.

### Disposition à payer

Estimation croisée (entretiens publics + benchmark concurrents) :

| Outil cyber dans la stack MSP | Pricing MSP typique |
|---|---|
| EDR (Bitdefender / Sophos) | 3-8 €/poste/mois |
| Anti-phish (Vade / Mailinblack) | 2-4 €/user/mois |
| RMM (NinjaOne / Atera / Pulseway) | 2-5 €/poste/mois |
| Backup (Veeam / Acronis) | 3-10 €/poste/mois |
| Console MSP cyber (HarfangLab / Tehtris) | 30-100 €/tenant/mois |
| GRC platform (Cynomi / Apptega) | 80-150 €/tenant/mois |

Pour 30 PME clients × 30 postes en moyenne = 900 postes gérés. Total
stack MSP cyber typique : **2 500-7 500 €/mois** par MSP. Le MSP
facture **15-30 K€/mois** à ses clients (3x-5x marge).

**Disposition à payer pour un outil GRC supplémentaire** :
- **Faible si peu de valeur perçue** : < 300 €/mois → "test"
- **Moyenne si vend de la conformité** : 400-1 000 €/mois → "outil sérieux"
- **Élevée si différentiateur commercial fort** : 1 500-3 000 €/mois →
  "ce qui me permet de gagner des appels d'offres"

### Concurrents alignment

**Cynomi** (vCISO platform MSP) : ~80-150 €/tenant/mois (target client
PME), soit pour un MSP 30 clients = 2 400-4 500 €/mois. **Plafond
haut** observé.

**Apptega** : similaire 60-120 €/tenant/mois.

**Sprinto** (US, prix observé en startup) : 8-15 K$/an pour un client
PME → si MSP achète au prix client, c'est 25-50 K€/an pour 30 clients
= 2 000-4 200 €/mois. **Cher pour le MSP**, donc rarement choisi.

### Notre proposition MSP

**Pricing flat par tranche de clients gérés**, pas par tenant. Avantages :

1. Prédictible pour le MSP (pas de "surprise" en fin de mois)
2. Encourage le MSP à mettre tous ses clients dessus (volume = marge)
3. Simple à comprendre en 1 phrase

| Tier MSP | Tranche clients | Pricing | Coût par client (CMU) |
|---|---|---|---|
| Starter | 1-10 PME | 400 €/mois (4,8 K€/an) | 40-400 € |
| Growth | 11-30 PME | 800 €/mois (9,6 K€/an) | 27-73 € |
| Scale | 31-100 PME | 1 500 €/mois (18 K€/an) | 15-48 € |
| Enterprise | 100+ PME | 3 000+ €/mois | < 30 € |

**Justification** :
- Le MSP revend chaque client à 800-2 000 €/mois (audit compliance
  inclus). Coût Egide < 5 % du CA généré par client → indolore.
- Si le MSP gagne 1 client en plus grâce à Egide (différentiation
  GRC), le ROI est payé.

### Anti-friction MSP

- **Engagement** : annuel obligatoire (3 mois minimum si paiement
  mensuel)
- **Trial 30 jours** : oui, sans CB, avec 3 tenants demo créés
- **Mise en place** : 1 jour onboarding gratuit inclus
- **Migration** : import depuis spreadsheet ou Cynomi/Apptega gratuit
- **Pas de "contact us"** : pricing public site, signature en ligne

## Segment 2 — PME directe (sans MSP intermédiaire)

### Persona

PME 50-250 employés, dirigeant ou DAF achète directement. Pas
typique pour Egide pivoté MSP-first mais possible (cas où la PME
n'a pas de MSP et veut s'équiper).

### Disposition à payer

PME 50-100 employés :
- Budget cyber total : 8-25 K€/an (cf. doc 01)
- Budget alloué à la conformité : < 30 % du budget cyber = 2-7,5 K€/an

PME 100-250 employés :
- Budget cyber total : 25-80 K€/an
- Budget conformité : < 30 % = 7,5-25 K€/an

### Concurrents

Vanta/Drata/Sprinto à 8-25 K$/an : trop cher pour PME-S/M, mais c'est
le marché qu'ils visent en haut. Notre proposition doit être 30-50 %
en dessous de Vanta entry-level, soit **5-8 K€/an pour Pro**.

### Notre proposition PME directe

| Tier | Cible | Pricing | Justification |
|---|---|---|---|
| Pro | PME 50-100 employés | 8 K€/an | Aligné avec budget cyber 1-2% CA IT |
| Enterprise | PME 100-250 + secteurs régulés | 35 K€/an starting | Air-gap, SSO, MSSP mode |

**Note** : ces tiers reprennent le pricing pre-pivot Egide (cf.
`docs/gtm/pricing.md`). Conservés car restent défendables pour PME
directe.

### Anti-friction PME directe

- **Démarrage rapide** : `docker compose up` en 5 minutes
- **Démo gratuite** : 30 min calendly avec demo data
- **Pricing public** : pas de "contact us"
- **Onboarding** : 2 jours consultant inclus (1 K€ coût pour Mushhyé,
  retour sur image énorme)

## Segment 3 — Reverse Audit (one-shot porte d'entrée)

### Persona

RSSI PME ou consultant cyber qui doute de la couverture réelle de son
Vanta/Drata/outil existant. Veut un avis indépendant chiffré.

### Disposition à payer

- Un audit consultant équivalent : 5-15 K€ (2-5 jours consultant)
- Un audit Vanta-natif : ~1-3 K$ supplémentaire dans abonnement
- Une seconde opinion sérieuse : très valorisée car bas prix par
  rapport à un consultant

### Notre proposition

**3 500 € HT one-shot**, livraison sous 10 jours ouvrés. Délivrable :

- Rapport PDF 20-30 pages avec gap analysis chiffrée par contrôle ISO
  27001:2022
- Fichier OSCAL JSON exportable
- Carte mentale des trous de couverture
- Recommandation priorisée (top 5 actions par mois sur 6 mois)

### Pourquoi pricé bas

- **Porte d'entrée commerciale** : 30 % de conversion attendue vers
  Pro (8 K€/an) → CAC 11 K€ effectif (acceptable)
- **Cash immédiat** : pour solo, 5-10 reverse audits/an = 17-35 K€
  cash sans risque
- **Croyance produit** : tester son propre outil sur de vrais clients
  Vanta/Drata

### Anti-friction

- **Paiement** : 50 % au lancement, 50 % à la livraison
- **Pas d'engagement Pro** : le rapport est livré, point final
- **NDA mutuel** : le PME peut refuser publication anonymisée
- **Garantie** : si moins de 10 trous identifiés, remboursement 50 %

## Segment 4 — Community (open-source)

### Pourquoi gratuit

- Recruitment talents (futur)
- Credibility cyber FR souverain
- Top of funnel pour MSP/PME qui veulent évaluer avant signer
- Pression sur concurrents non-OSS (Cynomi, Apptega)

### Limites de l'édition Community

| Limite | Justification |
|---|---|
| 1 tenant max | Pousse à upgrade dès 2 clients PME |
| 1 utilisateur admin max | Pousse à upgrade dès qu'une équipe |
| Pas de white-label | Distingue de Pro/MSP |
| Pas de SSO | Pousse à Enterprise pour usage entreprise |
| Pas d'air-gap supportée | Distingue de Enterprise |
| Pas de support contractuel | GitHub Issues only |
| AGPL-3.0 | Empêche réemballage commercial concurrent |

## Comparaison globale concurrents

| Outil | Pricing entry | Cible | Souverain | OSS |
|---|---|---|---|---|
| Microsoft Defender Business | 36 €/an/user | PME bottom-up | non | non |
| Vanta | 12 K$/an | SMB mid-market | non | non |
| Drata | 10 K$/an | SMB mid-market | non | non |
| Cynomi (vCISO MSP) | 80-150 €/tenant/mois | MSP | non | non |
| Apptega | 60-120 €/tenant/mois | MSP | non | non |
| Cyberwatch | 15-30 K€/an | mid-market FR | oui | non |
| **Egide MSP Starter** | **4,8 K€/an** | **MSP 10 PME** | **oui** | **oui (core)** |
| **Egide MSP Growth** | **9,6 K€/an** | **MSP 30 PME** | **oui** | **oui (core)** |
| **Egide Pro PME direct** | **8 K€/an** | **PME 50-100** | **oui** | **oui (core)** |
| **Egide Enterprise** | **35 K€/an+** | **PME 100+ régulé** | **oui** | **oui (core)** |

## Modèle économique solo — projections 18 mois

**Hypothèse pessimiste** :
- Mois 1-6 : 0 client (build + discovery)
- Mois 7-9 : 2 MSP Starter signés = 800 €/mois MRR = 9 600 €/an ARR
- Mois 10-12 : 5 MSP (3 Starter + 2 Growth) = 2 800 €/mois = 33 600 €/an
- Mois 13-18 : 10 MSP (5 Starter + 4 Growth + 1 Scale) = 6 700 €/mois
  = 80 400 €/an ARR
- Reverse audits : 5/an × 3,5 K€ = 17,5 K€

**ARR fin année 1 (M12)** : ~34 K€ + 17 K€ reverse = **51 K€**
**ARR fin année 2 (M18)** : ~80 K€ + 25 K€ reverse = **105 K€**

**Hypothèse optimiste** (avec 1 cabinet d'audit partenaire signé) :
- Cabinet apporte 10-30 clients PME en marque blanche
- ARR fin année 2 : 180-250 K€ possible

**Hypothèse pessimiste-pessimiste** (si pivot échoue) :
- 1-2 MSP signés total → ARR < 20 K€ → arrêt produit M18

**Critère de décision arrêt produit** : ARR M12 < 30 K€ → repenser
le pivot ou arrêter.

## Tactiques de pricing à éviter

1. **Freemium dégradé** : "Pro gratuit pour 7 jours" → bait & switch
   mal perçu B2B cyber FR
2. **Pricing usage** ("3€ par audit lancé") → MSP refuse (variabilité)
3. **Pricing utilisateur** ("5€/user/mois") → punit l'adoption
4. **Trial de 7 jours seulement** → trop court pour un MSP de
   l'évaluer
5. **Discount agressif premier client** → établit un précédent
   coûteux à inverser
6. **Pricing différentié par région** → complexité non justifiée solo
7. **Multi-currency** → solo, EUR only au début

## Tactiques pricing recommandées

1. **Transparence totale** sur le site (grilles publiques)
2. **Engagement annuel** systématique (prédictibilité cash)
3. **Onboarding inclus** dans le prix (réduction churn)
4. **Renouvellement automatique** avec préavis 60j
5. **Hausse de prix annuelle 5%** dans le contrat (anti-inflation)
6. **Sortie facile** : export OSCAL + JSON après résiliation, RGPD-compliant
7. **NPS trimestriel** envoyé aux clients pour détection churn

## Validations à mener en discovery

À tester dans les 5 calls MSP (cf. doc 07) :

1. **400 €/mois pour 1-10 clients PME, c'est cher / juste / pas cher ?**
2. **Quel est ton plafond psychologique pour ce type de produit ?**
3. **Tu paies déjà combien pour Cynomi / Apptega / un outil
   compliance ?** (cartographier concurrents au sol)
4. **Préfères-tu prix au tenant ou flat par tranche ?**
5. **Que penses-tu d'un trial 30 jours sans CB ?**

## Sources

- Pricing publics éditeurs (mai 2026)
- Maddyness / FrenchTech SaaS pricing reports 2024
- Distributique magazine 2024
- Cynomi pricing analysis (sources : community.cynomi.com,
  capterra reviews)
- Apptega pricing (capterra, gartner peer insights)

## Ce que ce document ne fait pas

- Détailler les CGV / contrats type (à rédiger avec avocat)
- Couvrir le pricing international (EUR FR only au démarrage)
- Garantir les hypothèses ARR (modèle, pas prédiction)
