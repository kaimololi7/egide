---
date: 2026-05-16
tags: [gtm, market-research, competitors, cyber, fr, msp]
status: draft
---

# 03 — Paysage concurrentiel : qui sert déjà ce marché ?

> **Question.** Pour chaque douleur identifiée doc 02, qui est déjà
> là, à quel prix, avec quelle position ?

## TL;DR

- **Le bas de gamme cyber PME (anti-malware, EDR de base, anti-phish
  basique) est saturé** par Microsoft Defender for Business (3
  €/user/mois). Vouloir y rentrer = mort certaine.
- **Le mid-tier cyber PME** (EDR avancé, anti-phish premium, SIEM
  léger) est tenu par Sophos, Bitdefender, Acronis, Stormshield
  (FR), Tehtris (FR), HarfangLab (FR). Concurrence vive mais moins
  écrasante.
- **La conformité légère PME souveraine + MSP-first est SOUS-servie.**
  Aucun acteur ne couvre proprement la combinaison (RGPD + NIS2 light
  + ISO 27001 entry + attestation B2B) avec multi-tenant MSP + open
  core + FR souverain. **C'est le trou Egide.**
- **Les concurrents indirects** = consultants cyber FR (Wavestone,
  Synetis, Almond, ITrust…) qui font le travail manuellement. Ils
  sont **trop chers** pour PME-S/M (cycle 3-9 mois, ticket 30-100 K€).

## Méthode

Pour chaque couche de besoin (doc 02), je liste les acteurs par tier :

- **Tier S** : leader marché, parts > 20 %
- **Tier A** : challenger sérieux, parts 5-20 %
- **Tier B** : challenger marginal, parts 1-5 %
- **Tier C** : niche / émergent

Origine : 🇺🇸 US · 🇪🇺 UE · 🇫🇷 FR · 🇬🇧 UK · 🇮🇱 IL · 🇮🇳 IN

## Couche 1 — Anti-phishing email

| Tier | Acteur | Origine | Pricing (€/user/mois) | Position |
|---|---|---|---|---|
| S | Microsoft Defender for Office 365 | 🇺🇸 | inclus M365 BP | Écrase le marché |
| S | Proofpoint Essentials | 🇺🇸 | 2-4 | Leader B2B mid |
| A | Mimecast | 🇬🇧 | 3-6 | Mid-market |
| A | Vade for M365 (Hornetsecurity) | 🇫🇷→🇩🇪 | 3-5 | Racheté 2024, MSP-friendly |
| A | Avanan (Check Point) | 🇮🇱 | 4-7 | API-first |
| B | Mailinblack | 🇫🇷 | 3-4 | FR souverain restant, MSP-friendly |
| B | Hornetsecurity (legacy) | 🇩🇪 | 3-5 | Mid-market |
| B | Proofpoint TAP | 🇺🇸 | 5-10 | Premium |
| C | Cleafy AntiPhish | 🇮🇹 | nouveau | Niche |

**Observation** : marché mûr. Le rachat Vade → Hornetsecurity a
réduit l'option souveraine FR à Mailinblack quasi-seul. **Trou
étroit existe** (anti-phish IA souverain FR/EU pour MSP) mais
Mailinblack tient.

**Verdict pour Egide** : angle viable mais étroit, marketing
complexe, concurrence avec Mailinblack qui a 15 ans d'avance.

## Couche 2 — EDR / antivirus moderne

| Tier | Acteur | Origine | Pricing (€/poste/an) | Position |
|---|---|---|---|---|
| S | Microsoft Defender for Business | 🇺🇸 | 36 (3€/mois) | Disruption bas |
| S | Bitdefender GravityZone | 🇷🇴 | 30-60 | Leader SMB |
| S | Sophos Intercept X | 🇬🇧 | 35-70 | Leader MSP-friendly |
| A | SentinelOne Singularity | 🇺🇸 | 50-90 | Premium tech |
| A | CrowdStrike Falcon Go | 🇺🇸 | 60-100 | Premium brand |
| A | Acronis Cyber Protect | 🇨🇭/🇸🇬 | 30-80 (suite) | Tout-en-un MSP |
| A | ESET PROTECT | 🇸🇰 | 30-60 | MSP-friendly UE |
| A | Kaspersky Endpoint Security | 🇷🇺/🇨🇭 | 25-50 | Marché contracté post-2022 |
| B | HarfangLab Hurukai | 🇫🇷 | 80-150 | Souverain FR, Windows-focus |
| B | Tehtris XDR | 🇫🇷 | 100+ | Enterprise FR |
| B | WithSecure (F-Secure) | 🇫🇮 | 35-60 | UE solide |
| C | Wazuh (OSS) | 🇪🇸/Cloud | gratuit + hosting | Open-source XDR |

**Observation** : marché ultra-saturé. Microsoft Defender for Business
à 3€/mois écrase mathématiquement le bas. HarfangLab tient la
souveraineté FR Windows. Wazuh est l'option open-source mais lourde
à opérer.

**Verdict pour Egide** : entrée frontale = suicide. Niche possible
= **EDR open-core souverain Linux/macOS pour MSP** (HarfangLab fait
Windows, Tehtris est cher). Mais marché des serveurs Linux dans les
PME est étroit. Score Egide : 2/5.

## Couche 3 — Gestionnaire mdp / IAM / MFA

| Tier | Acteur | Origine | Pricing (€/user/mois) | Position |
|---|---|---|---|---|
| S | Microsoft Entra ID + Authenticator | 🇺🇸 | inclus M365 | Écrase marché |
| S | 1Password Business | 🇨🇦 | 8 $ | Leader B2B premium |
| S | Bitwarden Teams / Enterprise | 🇺🇸 OSS | 3-6 $ | Leader OSS |
| A | LastPass Business | 🇺🇸 | 6 $ | Réputation cassée 2022 |
| A | Dashlane Business | 🇫🇷 marché US | 6-8 € | Cher PME |
| A | Keeper Business | 🇺🇸 | 4 $ | Solide |
| A | NordPass Business | 🇵🇦/🇱🇹 | 4 $ | Émergent |
| B | Vaultwarden (community fork Bitwarden) | OSS | self-host | Pour techs |
| C | Passbolt | 🇫🇷 (Luxembourg) | 5-10 € | Souverain UE, MSP-possible |

**Observation** : marché concentré Bitwarden + 1Password. Microsoft
Authenticator gratuit avec M365 mange le bas. Passbolt est l'option
souveraine FR-LU mais marketing faible.

**Verdict pour Egide** : trou souverain B2B existe mais étroit.
Construire un gestionnaire mdp est un travail de 12-18 mois solo,
avec un produit qui doit être impeccable (faille = mort). Trop risqué
pour un solo. Score Egide : 2/5.

## Couche 4 — Backup et restauration

| Tier | Acteur | Origine | Pricing | Position |
|---|---|---|---|---|
| S | Veeam | 🇨🇭 | 10-30 €/poste/an | Leader monde |
| S | Acronis Cyber Protect | 🇨🇭/🇸🇬 | 30-80 (suite) | Tout-en-un MSP |
| A | NAKIVO | 🇺🇸 | 8-25 €/poste/an | Challenger budget |
| A | Datto SIRIS | 🇺🇸 | premium MSP | Leader MSP US |
| A | Synology Active Backup | 🇹🇼 | gratuit avec NAS | Bottom-up PME |
| B | iperius backup | 🇮🇹 | budget | TPE |
| C | Restic / Borg (OSS) | OSS | gratuit | Techs |

**Observation** : marché ultra-mûr. Veeam domine. Pas de trou.

**Verdict pour Egide** : zero opportunité. Score : 1/5.

## Couche 5 — Sensibilisation / formation phishing

| Tier | Acteur | Origine | Pricing (€/user/an) | Position |
|---|---|---|---|---|
| S | KnowBe4 | 🇺🇸 | 15-30 | Leader monde |
| A | Proofpoint Security Awareness | 🇺🇸 | 12-25 | Mid-market |
| A | Hoxhunt | 🇫🇮 | 15-25 | Innovation gamif |
| A | Mantra | 🇫🇷 | 5-15 | Leader FR PME |
| A | Phished.io | 🇧🇪 | 10-20 | UE solide |
| B | Conscio Technologies | 🇫🇷 | 5-12 | FR petite équipe |
| B | Mailinblack Cyber Coach | 🇫🇷 | inclus anti-phish | Bundle |
| B | TerraNova Security | 🇨🇦 | 15-25 | UE marché US |
| C | Wizer Training | 🇮🇱 | 3-10 | Budget |

**Observation** : marché saturé FR avec Mantra. Mantra a fait le job
de pénétration MSP.

**Verdict pour Egide** : 1/5. Pas d'angle.

## Couche 6 — Conformité légère (RGPD + NIS2 light + ISO 27001 entry)

**Ici les choses changent.** Marché stratifié, fragmenté, plein
d'angles morts.

### Tier S — Mid-market US enterprise (NON souverain, NON MSP-first)

| Acteur | Origine | Pricing $/an | Position vs PME FR souveraine |
|---|---|---|---|
| Vanta | 🇺🇸 | 12-25 K | Hors-budget PME-S/M, hors souveraineté |
| Drata | 🇺🇸 | 10-20 K | Idem |
| Sprinto | 🇮🇳/🇺🇸 | 8-15 K | Idem, accent FR limité |
| Secureframe | 🇺🇸 | 15-25 K | Idem |
| OneTrust | 🇺🇸 | 50 K+ | Enterprise only |
| AuditBoard | 🇺🇸 | 30 K+ | Enterprise only |

**Aucun ne cible le MSP qui sert 30 PME FR.** Aucun n'est self-host
air-gap. Aucun n'est open-core.

### Tier A — Acteurs FR conformité, mais non MSP-first

| Acteur | Origine | Focus | Position |
|---|---|---|---|
| Cyberwatch | 🇫🇷 | Vulnérabilités + audit conformité | ETI / mid-market, pas multi-tenant MSP |
| Sealwell | 🇫🇷 | Audit + accompagnement, plateforme | Mid-market |
| OneTrust FR | 🇺🇸 implanté FR | RGPD + GRC | Enterprise FR |
| Phinasoft | 🇫🇷 | RGPD compliance | PME, mais RGPD seul |
| Cybercaps | 🇫🇷 | RGPD + DPO outils | TPE/PME, RGPD seul |
| Data Legal Drive | 🇫🇷 | RGPD documentaire | Cabinets d'avocat |
| Mon Expert RGPD | 🇫🇷 | RGPD TPE/PME | Budget |
| Phinasoft RGPD CONFORMITY | 🇫🇷 | RGPD only | PME |
| Tehtris GRC modules | 🇫🇷 | Compliance + XDR | Bundle ETI |

**Observation** : focus quasi-exclusivement **RGPD**. Aucun ne couvre
**l'ensemble** RGPD + NIS2 light + ISO 27001 entry. Aucun n'est
multi-tenant MSP-first natif. Cyberwatch est le plus proche mais
positionné ETI et vulnérabilités-first.

### Tier B — Consultants FR (concurrents indirects)

Vendent du conseil cyber + accompagnement à des PME, parfois avec
plateforme propre. Pricing : 30-100 K€ par mission, cycle 3-9 mois.

| Acteur | Taille | Focus |
|---|---|---|
| Wavestone | 4000+ | Grandes entreprises |
| Synetis | 200+ | Mid-market |
| Almond | 250+ | ETI |
| ITrust | 100+ | Mid-market FR — **employeur de Mushhyé** |
| Provadys | 100+ | ETI |
| Advens | 600+ | Grandes entreprises |
| XMCO | 30+ | Pentest + accompagnement |
| Hackuity | 30+ | Vulnérabilités |
| Padok | 60+ | DevSecOps |
| Sysdream (Hub One) | 70+ | Pentest + audit |

**Ces consultants sont trop chers pour PME-S/M** (10-100 employés).
La PME-S/M qui veut une attestation cyber doit payer 20-50 K€ pour
faire faire le travail manuellement. Trou évident : **un outil qui
permet à un MSP de produire le même livrable pour 3-5 K€**.

**Note conflit d'intérêt** : ITrust (employeur de Mushhyé) cible
mid-market et grandes entreprises. Egide pivoté = MSP-first PME → pas
de chevauchement direct, mais à clarifier avec la direction.

### Tier C — Émergent / niche MSP-friendly

| Acteur | Origine | Focus | Position |
|---|---|---|---|
| Risk Crew | 🇬🇧 | Audit ISO 27001 MSP-friendly | UK only |
| Compliance Aspekte (Aspekte GmbH) | 🇩🇪 | Compliance ISO MSP | DE only |
| BrightWeb / 6clicks | 🇦🇺 | GRC platform mid-market | International |
| Apptega | 🇺🇸 | Compliance MSP-friendly | US, croissance EU |
| Cynomi | 🇮🇱 | vCISO platform pour MSP | International, marketing fort |
| **Cyberbutler** | 🇩🇪 | MSP-first GRC | DACH, marché FR ouvert |
| **Tixeo Compliance** | 🇫🇷 | Module GRC | Marché émergent |
| Provadys EGRC | 🇫🇷 | Émergent ETI | Pas MSP |
| FrenchTech Cyber | divers | écosystème | Pas produit |

**Observation critique** : **Apptega et Cynomi** sont les concurrents
internationaux les plus dangereux. Cynomi (IL) a levé 20+ M$ en
2023-2024 pour "vCISO platform for MSP" — c'est presque le pitch
Egide pivoté. **Cynomi n'est pas souverain FR et pas open-core.**

**Egide pivoté en MSP-first compliance FR souverain open-core** =
trou réel. Mais la fenêtre se ferme : si Cynomi décide de localiser
FR en 2026-2027, le trou disparaît.

## Matrice de positionnement final (couche 6)

```
                            SOVEREIGN FR / EU
                                    ▲
                                    │
                   Cyberwatch  ●    │    ● Mailinblack (compliance)
                                    │
                   Sealwell    ●    │
                                    │    ★ Egide pivoté
                                    │       (cible MSP-first)
                   Phinasoft   ●    │
                                    │
                       ─────────────┼─────────────►
                  MID/ETI-focus     │   MSP/PME-focus
                                    │
                                    │
                                    │    ● Apptega
                   OneTrust    ●    │    ● Cynomi
                                    │    ● Sprinto/Drata
                   Vanta       ●    │
                                    │
                                    ▼
                            NON-SOVEREIGN
```

**Egide pivoté occupe un quadrant à 0 acteur sérieux aujourd'hui** :
souverain FR + MSP-first PME + open-core. C'est le seul positioning
défendable identifié dans ce dossier.

## Verdict final

| Couche besoin | Saturation | Souveraineté possible | Différenciation Egide | Score |
|---|---|---|---|---|
| 1. Anti-phish | Élevée | Étroite | Faible | 2/5 |
| 2. EDR | Très élevée | Étroite (Linux) | Faible | 2/5 |
| 3. IAM | Élevée | Possible | Moyenne | 2/5 |
| 4. Backup | Mûr | Inexistante | Nulle | 1/5 |
| 5. Formation | Élevée | Marché tenu Mantra | Nulle | 1/5 |
| **6. Conformité MSP-first** | **Faible** | **Large** | **Très forte** | **5/5** |

**Recommandation** : pivot Console MSP de conformité PME (couche 6),
fenêtre d'opportunité 2026-2027 avant que Cynomi/Apptega ne s'implantent
sérieusement en FR. **Score d'attractivité combiné = 5/5.**

## Sources

- Pricing public des sites éditeurs (consultés 2026-05) :
  bitdefender.com, sophos.com, vanta.com, drata.com,
  bitwarden.com, sprinto.com, microsoft.com/security/business,
  cynomi.com, apptega.com
- Études parts de marché : Gartner Magic Quadrant EDR 2024 (extraits
  publics), Forrester Wave EDR 2024 (extraits publics)
- Annuaires FR : Hub France IA, CyberSecJobs FR, FrenchTech Cyber,
  CESIN annuaire membres

## Ce que ce document ne fait pas

- Inclure les acteurs vendant uniquement à des grandes entreprises
  (Splunk, Palo Alto, Fortinet…)
- Couvrir les acteurs uniquement TPE (< 10 employés) — segment
  sub-éco-viable
- Garantir que les pricings 2026 restent stables — réévaluer
  trimestriellement
