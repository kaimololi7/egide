---
date: 2026-05-16
tags: [gtm, market-research, pme, fr]
status: draft
---

# 01 — PME France : paysage cyber

> **Question.** Combien de PME en France, quel budget cyber, quel
> niveau de maturité, qui décide d'acheter ?

## TL;DR

- **159 000 PME** (10-249 employés) en France métropolitaine [INSEE 2023]
- **Budget cyber moyen** : 1-4 % du CA IT, soit ~5-50 K€/an pour une
  PME 30-100 employés.
- **Maturité hétérogène** : 30 % "matures" (RSSI ou consultant cyber),
  50 % "intermédiaires" (admin IT polyvalent), 20 % "à risque" (rien).
- **L'acheteur** dans 70 % des cas n'est pas un RSSI : c'est le DAF,
  le dirigeant, ou l'admin IT externalisé chez un infogérant.
- **Le trigger d'achat n°1** : un incident (le sien ou celui d'une
  PME voisine). Le n°2 : une exigence client (appel d'offres
  demandant attestation cyber, RGPD, ISO 27001 light).

## Segmentation des PME FR par taille

Source : INSEE, Esane 2023, ventilation entreprises par effectif.

| Tranche | Effectif | Count FR (2023) | CA médian | Budget IT moyen | Budget cyber moyen |
|---|---|---|---|---|---|
| **Micro** | 0-9 | 4,1 M | < 1 M€ | < 5 K€/an | < 500 €/an |
| **TPE** | 10-19 | 100 K | 1-3 M€ | 5-15 K€/an | 500-2 K€/an |
| **PME-S** | 20-49 | 40 K | 3-10 M€ | 15-50 K€/an | 2-8 K€/an |
| **PME-M** | 50-99 | 13 K | 10-30 M€ | 50-150 K€/an | 8-25 K€/an |
| **PME-L** | 100-249 | 6 K | 30-100 M€ | 150-500 K€/an | 25-80 K€/an |
| **ETI** | 250-4999 | 5 K | 100 M-1,5 Md€ | 500 K-5 M€/an | 80-500 K€/an |

**Notre cible primaire** (selon le pivot Console MSP de conformité) =
PME-S à PME-L, soit **~59 000 entreprises**, budget cyber 2-80 K€/an.

**Notre cible secondaire** (vente directe en cas de partenariat
expert-comptable) = TPE → PME-S, soit **~140 000 entreprises**.

**Hors scope** : micro-entreprises (volume × ticket trop bas) et ETI
250+ (Egide-GRC original a tenté, cycle de vente 12 mois).

## Maturité cyber des PME FR

Source : Baromètre CESIN 2024-2025, France Num "Numérique des PME 2023",
CLUSIF panorama 2024.

### Distribution réaliste (estimation croisée des sources)

```
30%  Matures        — RSSI interne ou consultant cyber régulier
                     Stack : Microsoft Defender + SIEM léger + EDR
                     Budget : > 2% CA IT
                     Achète après évaluation comparative

50%  Intermédiaires — Admin IT polyvalent ou MSP/infogérant
                     Stack : antivirus grand-public + sauvegarde
                     Budget : 0,5-1,5% CA IT (souvent inclus dans M365)
                     Achète sur recommandation (MSP, pair, fournisseur)

20%  À risque       — Aucune politique cyber, MSP grand public ou rien
                     Stack : Windows Defender de base
                     Budget : ~0
                     N'achète que sous contrainte légale ou post-incident
```

### Le tournant : les sinistres et les assureurs cyber

Source : AMRAE Lucy 2024, Hiscox Cyber Readiness Report 2024.

- **PME victimes de cyberattaque en FR 2024** : ~30-50 % selon AMRAE,
  >40 % selon Hiscox (Hiscox tend à surestimer car panel orienté
  assurés).
- **Coût moyen d'un sinistre cyber PME FR** : 50-300 K€ (Hiscox)
  incluant arrêt d'activité.
- **Pénétration assurance cyber PME** : ~20-30 % en 2024, en
  croissance ; les assureurs (Allianz, AXA, Hiscox, Beazley)
  conditionnent de plus en plus la couverture à des **mesures cyber
  minimales** : MFA obligatoire, EDR moderne, backup hors-ligne,
  formation phishing. **C'est un driver d'achat émergent et fort.**

## Profil de l'acheteur en PME

### Qui achète ?

Source : CESIN 2024 (cible mid-market), France Num enquête PME 2023.

| Persona | Fréquence en PME | Caractéristiques |
|---|---|---|
| **Dirigeant** (PDG/DG) | 40 % | Achat post-incident, achat sur peur ou exigence client, budget arbitré au cas par cas |
| **DAF** | 20 % | Vue budget/risque, comparateur ROI, sensible à l'assurance cyber |
| **Admin IT interne** | 25 % | Recommande, n'achète pas seul, sensible à la simplicité de gestion |
| **MSP / infogérant** | 30 %+ | Pour 50 % des PME-S et 70 % des TPE, le MSP est le décideur de facto sur la cyber |
| **RSSI dédié** | < 10 % | Quasi-inexistant sous 100 employés, présent à partir de 200+ |

(le total dépasse 100 % car plusieurs personas co-décident souvent.)

### Le rôle critique du MSP

**Dans 50-70 % des PME-S/M**, le décideur d'achat cyber n'est pas dans
l'entreprise — c'est le MSP / l'infogérant externalisé. Ce constat
est central :

- Vendre **à** la PME directement = bypasser le MSP qui se sentira
  contourné et bloquera l'intégration
- Vendre **via** le MSP = lui donner un outil à revendre à sa propre
  marge, l'enrichir au lieu de le contourner

**Cf. doc 04 sur l'analyse détaillée du canal MSP FR.**

## Triggers d'achat — pourquoi une PME achète aujourd'hui

Sources croisées CESIN 2024, CLUSIF 2024, retours bureaux EXPERTS-COMPTABLES.

Par fréquence en 2024-2025 :

1. **Incident chez un voisin** (PME du même secteur ou GIE) — 35 %
2. **Exigence client** dans un appel d'offres B2B (attestation cyber,
   RGPD, ISO 27001 light, SOC 2 light) — 25 %
3. **Renouvellement / souscription assurance cyber** avec
   pré-requis techniques — 20 %
4. **Incident interne** (phishing réussi, ransomware, fuite) — 12 %
5. **Conformité réglementaire** (RGPD, NIS2, DORA pour fin tech, HDS
   pour santé) — 8 %

**Ce que ça implique pour le marketing** : on ne vend pas sur la
théorie. On vend sur la **réaction à un trigger**. Le content marketing
doit anticiper ces triggers ("votre client vous demande une attestation
cyber ? Voici la procédure en 30 jours") plutôt que "découvrez notre
plateforme de cybersécurité".

## Secteurs PME les plus exposés et budgétisés

Source : ANSSI rapport menaces 2024, baromètre CESIN sectoriel.

| Secteur | Cyber-exposition | Budget cyber relatif | Maturité moyenne |
|---|---|---|---|
| Santé (clinique, cabinet) | Très élevée | Élevé (HDS obligatoire) | Moyenne |
| Industrie / manufacturing | Élevée (NIS2 Annex II) | Moyen à élevé | Faible à moyenne |
| Services financiers | Très élevée (DORA) | Très élevé | Élevée |
| Commerce de détail | Élevée (PCI-DSS) | Moyen | Faible |
| Services aux entreprises | Moyenne (RGPD) | Moyen | Moyenne |
| Construction / BTP | Faible (ransomware) | Faible | Très faible |
| Énergie / utilities | Très élevée (OIV/OSE) | Très élevé | Élevée |

**Secteurs sweet-spot pour Egide pivoté** :

1. **Santé PME** (cliniques 50-150 employés, cabinets groupés) — HDS
   est un driver budgétaire fort, peu d'outils souverains crédibles.
2. **Industrie manufacturing Annex II NIS2** — driver réglementaire
   2025-2026, ~5 000 ETI/PME concernées en France.
3. **Services financiers PME** (institutions de paiement, courtiers,
   gestionnaires alternatifs petit format) — DORA depuis 2025-01.

À éviter en premier lieu : BTP (faible budget, faible urgence
perçue), commerce détail (saturé par solutions PCI-DSS spécifiques).

## Sources

- INSEE Esane 2023, "Caractéristiques des entreprises selon la taille".
- France Num, "État des lieux du numérique des PME 2023".
- CESIN, "Baromètre annuel de la cybersécurité" éditions 2023 et 2024
  (cesin.fr/publications).
- CLUSIF, "Panorama de la cybermenace 2024" (clusif.fr).
- ANSSI, "Panorama de la menace informatique 2024" (cert.ssi.gouv.fr).
- AMRAE Lucy "Cyber au cœur des risques" éditions 2023-2024.
- Hiscox Cyber Readiness Report 2024 (france.hiscox.fr).
- Sophos State of Ransomware 2024 (sophos.com).
- Verizon DBIR 2024 (verizon.com/business/resources).

## Ce que ce document ne fait pas

- Identifier des PME nominativement (RGPD + intérêt commercial)
- Garantir les chiffres au pourcentage près — fourchettes assumées
- Remplacer 5-10 interviews ICP

→ Voir doc 02 pour les **vrais** besoins ressentis, doc 04 pour le
canal MSP, doc 07 pour la suite opérationnelle.
