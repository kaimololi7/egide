---
date: 2026-05-16
tags: [gtm, market-research, needs, pme, fr]
status: draft
---

# 02 — Besoins cyber des PME : analyse priorisée

> **Question.** Quels sont les **vrais** problèmes cyber d'une PME FR
> aujourd'hui, classés par fréquence + criticité + budget réel
> alloué ?

## TL;DR

Top 6 douleurs réelles (croisement CESIN / CLUSIF / Hiscox / Verizon
DBIR 2024) :

| Rang | Douleur | Fréquence | Criticité | Budget alloué |
|---|---|---|---|---|
| 1 | **Phishing / fraude email** | Quasi-100% des PME impactées | Élevée (vector principal d'entrée) | Moyen (sous-budgétisé) |
| 2 | **Ransomware** | 30-40% PME touchées 2024 | Critique (50-300k€ par sinistre) | Élevé post-incident |
| 3 | **Gestion identité / mdp** | 100% des PME concernées | Élevée (vector phishing en cascade) | Faible (sous-investi) |
| 4 | **Backup non testé** | 60-70% backup, 20% testent | Critique post-ransomware | Moyen |
| 5 | **Sensibilisation / formation** | < 30% PME forment | Élevée (humain = vector) | Très faible |
| 6 | **Conformité légère** | 20-40% PME concernées | Variable | Croissant 2025-2026 |

**Trou de marché vérifié** : la **conformité légère** (RGPD light,
NIS2 light, ISO 27001 entry-level, attestation client) est sous-servie
par les outils existants pour PME-S/M. Microsoft et Bitdefender font
les couches 1-4 ; la couche 6 reste un trou que le MSP doit combler
manuellement (= coûteux pour le MSP = opportunité Egide pivoté).

## Méthode

Pour chaque douleur :

1. **Source du chiffre** — étude ou enquête publique
2. **Fréquence réelle** — combien de PME concernées
3. **Coût quand ça arrive** — financier et opérationnel
4. **Budget actuel alloué** — ce que les PME dépensent déjà
5. **Outils dominants** — qui couvre déjà
6. **Trou identifié** — ce qui n'est pas servi

## 1. Phishing / fraude email

**Source** : Verizon DBIR 2024 (74 % des breaches impliquent
l'élément humain, dont 36 % via phishing), CESIN 2024 (72 % des
sondés FR ont subi au moins 1 phishing avec impact).

**Fréquence en PME** : ~100 % des PME reçoivent des phishing
mensuellement. ~30 % en sont victimes au moins une fois par an
(employé qui clique).

**Coût** :
- Phishing simple (vol identifiants) : ~5-50 K€ (compte compromis,
  remédiation, audit légal)
- Fraude au président / business email compromise (BEC) : 20-200 K€
  (virement détourné — fréquence élevée chez PME industrielles FR)

**Budget actuel alloué** : faible. La plupart des PME se reposent sur
Microsoft 365 / Google Workspace anti-spam de base. ~30 % paient une
couche anti-phish dédiée (Vade Secure, Mailinblack, Avanan, Proofpoint
Essentials).

**Outils dominants** :
- **Vade for M365 / Vade Cloud** (FR — racheté Hornetsecurity 2024) :
  ~3-5 €/utilisateur/mois
- **Mailinblack** (FR Marseille) : ~3-4 €/utilisateur/mois
- **Avanan** (US, Check Point) : ~4-7 €/utilisateur/mois
- **Proofpoint Essentials** (US) : ~2-4 €/utilisateur/mois
- **Microsoft Defender for Office 365 Plan 1** (US) : inclus dans M365
  Business Premium (3 €/user/mois additional) — **écrasant**

**Trou** : Vade racheté en 2024 par Hornetsecurity (groupe DE) →
inquiétude souveraineté chez les MSP FR qui dépendaient de Vade. Trou
réel mais étroit, en train de se combler par Mailinblack qui pousse
fort.

## 2. Ransomware

**Source** : Sophos State of Ransomware 2024 (59 % des PME 100-500
touchées globalement, 65 % en FR), ANSSI 2024.

**Fréquence en PME FR** : 30-40 % en ont subi au moins un en 2023-2024.

**Coût** :
- Rançon moyenne PME : 50-150 K€ (souvent non payée)
- Coût total avec arrêt activité : 100-500 K€
- Cas extrême (PME non récupérable) : faillite possible

**Budget actuel alloué** : moyen à élevé. La plupart ont un antivirus,
~40 % ont un EDR moderne (Microsoft Defender for Business,
Bitdefender, Sophos).

**Outils dominants** :
- **Microsoft Defender for Business** (US) : 3 €/user/mois — **leader
  bottom-up**, intégré M365
- **Bitdefender GravityZone Business Security** (RO) : 30-60 €/poste/an
- **Sophos Central Intercept X** (UK) : 35-70 €/poste/an
- **HarfangLab** (FR, souverain) : ~80-150 €/poste/an, MSP-friendly
- **Tehtris XDR** (FR, souverain) : enterprise, > 100 €/poste/an
- **CrowdStrike Falcon Go** (US) : 60-100 €/poste/an pour SMB
- **SentinelOne** (US) : 50-90 €/poste/an

**Trou** : pas un trou réel sur les fonctionnalités, mais sur la
**souveraineté + abordabilité MSP**. HarfangLab est l'option souveraine
mais pas open-source. CrowdStrike/SentinelOne sont chers. Trou =
**EDR open-core souverain pour MSP**. Étroit mais réel.

## 3. Gestion identité / mots de passe / MFA

**Source** : Verizon DBIR 2024 (80 % des breaches impliquent des
identifiants volés/devinés), CESIN 2024 (45 % des RSSI considèrent
l'IAM comme leur top 3 priorité 2025).

**Fréquence en PME** : 100 % concernées. ~30 % ont déployé MFA partout,
50 % partiel, 20 % rien.

**Coût** :
- Compte compromis → phishing/ransomware en cascade
- Sinistre type : 20-100 K€

**Budget actuel alloué** : faible à très faible. La plupart se reposent
sur Microsoft Authenticator gratuit. ~30 % paient un gestionnaire de
mdp B2B.

**Outils dominants** :
- **Microsoft Authenticator** (US) : gratuit avec M365
- **1Password Business** (CA) : 8 $/user/mois
- **Bitwarden Teams / Enterprise** (US, open-source) : 3-6 $/user/mois
- **Dashlane Business** (FR mais marché US) : 6-8 €/user/mois
- **LastPass Business** (US) : 6 $/user/mois (mauvaise réputation post-breach 2022)
- **Keeper Business** (US) : 4 $/user/mois

**Trou** : option **souveraine FR/EU + open-source + B2B-first** quasi
inexistante. Bitwarden est OSS mais hébergé US (option self-host
possible mais peu déployée). Dashlane est FR mais grand public et
cher. **Trou réel et large.** Mais Bitwarden self-hosted est gratuit
— le marché est sensible au prix.

## 4. Backup et restauration

**Source** : Sophos State of Ransomware 2024 (68 % des PME ont
restauré depuis backup après ransomware ; **15 % des backups étaient
corrompus par le ransomware** car non isolés).

**Fréquence** : 60-70 % des PME ont un backup. 15-20 % le **testent**
régulièrement. 5 % ont un backup **air-gap / immutable** isolé du
réseau de production.

**Coût** : backup défaillant + ransomware = quasi-certain catastrophe.
Cas type : 200-500 K€ + 2-6 semaines d'arrêt.

**Budget actuel alloué** : moyen, mais souvent mal alloué (backup
disque interne au lieu de backup hors site immutable).

**Outils dominants** :
- **Veeam Backup & Replication** (CH) : leader marché, ~10-30 €/poste/an
- **Acronis Cyber Protect** (CH/SG) : 30-80 €/poste/an, suite tout-en-un
  EDR+backup
- **Datto SIRIS / ALTO** (US) : MSP-first, premium
- **Wasabi** (US) : stockage backup cloud
- **NAKIVO** (US) : challenger Veeam, moins cher
- **iperius backup** (IT) : option budget

**Trou** : pas un trou produit massif. Veeam dominant. Possibilité :
service de **backup audit + immutable verification** pour MSP. Étroit.

## 5. Sensibilisation / formation utilisateurs

**Source** : KnowBe4 / CISO Forum 2024 (formation phishing réduit le
taux de clic de 33% à 5% en 12 mois).

**Fréquence** : < 30 % des PME font de la formation continue. Les
autres font une formation initiale au mieux.

**Coût** : non-formation = trigger principal de tous les autres
incidents. ROI formation = 5-10 selon les études (1€ investi = 5-10€
économisés en sinistres).

**Budget actuel alloué** : très faible. PME considère le sujet comme
"on a pas le temps".

**Outils dominants** :
- **KnowBe4** (US, leader monde) : 15-30 €/user/an
- **Mantra** (FR) : 5-15 €/user/an
- **Phished.io** (BE) : 10-20 €/user/an
- **Mailinblack Cyber Coach** (FR) : intégré à offre anti-phish
- **Hoxhunt** (FI) : 15-25 €/user/an
- **Conscio Technologies** (FR)
- **TerraNova Security** (CA)

**Trou** : marché bien servi. Mantra et Mailinblack tiennent le FR.
Trou marginal : formation **spécifique aux PME industrielles FR / NIS2**
avec scénarios sectoriels. Étroit.

## 6. Conformité légère (RGPD, NIS2 light, attestation client, ISO 27001 entry)

**Source** : Baromètre AFNOR Cert 2024, CNIL rapport activité 2024,
ANSSI guides PME.

**Fréquence** :
- **RGPD** : 100 % concernées
- **NIS2 light** (PME 50+ dans secteurs Annex II) : ~5 000 PME FR
- **ISO 27001 light** (demande client B2B) : ~10 000 PME FR
- **HDS** : ~300 PME santé
- **DORA** : ~500 PME services financiers
- **Attestation cyber client** (appel d'offres B2B) : croissant, ~25%
  des PME B2B en 2024 (CCI France 2024)

**Coût** :
- Audit ISO 27001 : 30-100 K€ (consultant) + 5-15 K€ certif + 60-100
  K€ par cycle 3 ans
- Audit RGPD : 5-20 K€ initial + 2-5 K€ maintenance/an
- Sanctions :
  - CNIL : jusqu'à 4 % CA mondial (rare en PME, mais 20-150 K€
    administratives observées)
  - NIS2 : jusqu'à 10 M€ ou 2 % CA mondial (entités essentielles +
    importantes)
  - DORA : jusqu'à 2 % CA mondial

**Budget actuel alloué** : moyen à élevé chez PME industrielles
NIS2-scoped, en croissance partout. **Driver budgétaire émergent
2025-2027.**

**Outils dominants** :

**Niveau "grosse boîte" (mid-market et enterprise)** :
- **Vanta** (US) : ~12-25 K$ /an SMB, **NON souverain**
- **Drata** (US) : ~10-20 K$ /an, NON souverain
- **Sprinto** (IN/US) : ~8-15 K$ /an, NON souverain
- **Secureframe** (US) : ~15-25 K$ /an
- **OneTrust** (US) : enterprise, > 50 K$ /an

**Niveau PME FR souverain** :
- **Cyberwatch** (FR) : audit vulnérabilités + conformité légère,
  niveau plutôt PME-L / ETI
- **Cybercaps** (FR) : émergent, RGPD-focus
- **Phinasoft** (FR) : compliance light
- **Sealwell** (FR) : audit + accompagnement
- **Tixeo / Olfeo / Tehtris compliance modules** : émergent

**Trou identifié** :

**Le trou est ici, et il est large.** Aucun outil souverain FR
**MSP-first** + **conformité multi-framework** (RGPD + NIS2 light + ISO
27001 entry + attestation client B2B) + **open-core**. Les outils FR
existants sont :
- Soit sectoriels (Cyberwatch = vulnérabilités, pas conformité
  process)
- Soit RGPD-only (Cybercaps, Phinasoft)
- Soit niveau ETI (Sealwell, OneTrust FR)
- Pas open-source / pas multi-tenant MSP-friendly

**Pour le MSP qui veut vendre de la conformité PME à ses clients,
aujourd'hui il assemble** :
- 1 outil de scan (Cyberwatch ou autre)
- + Word templates faits maison
- + Excel de suivi
- + Beaucoup d'heures consultant

C'est exactement la friction qu'Egide pivoté résout.

## Synthèse — où Egide pivoté peut gagner

**Score d'attractivité par douleur** (1-5, 5 = très attractif) :

| Douleur | Trou réel | Souveraineté pertinente | Différenciation Egide possible | Score |
|---|---|---|---|---|
| 1. Phishing | Étroit | Élevée | Moyenne (IA multi-LLM) | 3/5 |
| 2. Ransomware (EDR) | Étroit | Élevée | Faible (HarfangLab tient) | 2/5 |
| 3. IAM / MFA | Large | Élevée | Moyenne | 3/5 |
| 4. Backup | Étroit | Faible | Faible | 1/5 |
| 5. Formation | Étroit | Moyenne | Faible | 1/5 |
| **6. Conformité légère** | **Large** | **Très élevée** | **Très forte (Egide est déjà là)** | **5/5** |

**Verdict** : doc 06 (pivot persona MSP, conformité légère PME) est
**le seul angle qui a un trou large + une différenciation Egide
existante + une demande qui croît avec NIS2 transposition 2026 +
attestations client B2B**.

L'angle anti-phish IA (douleur 1) est crédible en alternative. Tous
les autres sont des champs de bataille saturés où un solo est
condamné.

## Sources

- Verizon Data Breach Investigation Report 2024 (verizon.com)
- CESIN Baromètre 2024 (cesin.fr)
- CLUSIF Panorama 2024 (clusif.fr)
- ANSSI Panorama menaces 2024
- Sophos State of Ransomware 2024
- Hiscox Cyber Readiness Report 2024
- AMRAE Lucy 2024
- KnowBe4 Phishing Industry Benchmarking Report 2024
- CNIL Rapport d'activité 2024
- AFNOR Cert observatoire conformité 2024

## Ce que ce document ne fait pas

- Quantifier la **disposition à payer** pour chaque douleur — c'est
  l'objet du discovery sprint (cf. doc 07).
- Garantir que la douleur 6 reste prioritaire en 2027+ — réévaluation
  trimestrielle requise.
