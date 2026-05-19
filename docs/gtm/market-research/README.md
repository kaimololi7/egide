---
date: 2026-05-16
tags: [gtm, market-research, pme, msp, cyber, fr]
status: draft
audience: solo founder pre-build, pre-pivot
---

# Market Research — Cyber PME / MSP France

> **Pourquoi ce dossier existe.** Avant de coder le moindre nouveau
> produit, on cartographie le marché. Egide a brûlé 6 mois sur 0
> conversation client. Cette erreur ne se répète pas.

## Méthode

Cette analyse repose sur :

- **Sources publiques vérifiables** : INSEE, ANSSI, CESIN, CLUSIF,
  AMRAE, France Num, Hiscox, Sophos State of Ransomware, Verizon DBIR.
- **Connaissance générale du marché** au 2026-05 (limite : pas
  d'études Gartner / IDC payantes consultées dans le cadre de ce
  document — chiffres confirmés par croisement de sources publiques).
- **Estimations honnêtement étiquetées** quand chiffre n'est pas
  sourçable : "estimation à valider" précédé de la fourchette.

Aucun chiffre n'est inventé. Quand je ne sais pas, je l'écris.

## Limites assumées

1. **Pas d'interviews ICP** dans ce dossier — c'est l'objet de l'étape
   suivante (cf. `07-go-to-market-plan.md` § Discovery sprint).
2. **Pas d'études d'achat payantes** (Gartner Magic Quadrant, IDC
   MarketScape) — ce dossier vit sur des sources publiques.
3. **Focus géographique : France métropolitaine.** Extensions UE
   évoquées mais non détaillées.
4. **Cible analysée : PME 10-250 employés et MSP 5-50 employés.** Hors
   périmètre : TPE < 10 (segment sub-éco-viable pour un B2B), grandes
   entreprises 250+ (cycle long, Egide a déjà tenté).

## Files

### Phase 1 — Market intelligence (docs 01-07)

| # | Document | Question répondue |
|---|---|---|
| 01 | [`01-pme-fr-cyber-landscape.md`](01-pme-fr-cyber-landscape.md) | Combien de PME FR, quel budget cyber, quel niveau de maturité ? |
| 02 | [`02-needs-analysis.md`](02-needs-analysis.md) | Quels sont leurs **vrais** problèmes cyber, priorisés ? |
| 03 | [`03-competitive-landscape.md`](03-competitive-landscape.md) | Qui sert déjà ce marché, à quel prix, quelle position ? |
| 04 | [`04-msp-channel-fr.md`](04-msp-channel-fr.md) | Combien de MSP FR, comment travaillent-ils, que cherchent-ils ? |
| 05 | [`05-marketing-channels.md`](05-marketing-channels.md) | Comment toucher PME et MSP en solo, sans budget ? |
| 06 | [`06-pricing-strategy.md`](06-pricing-strategy.md) | Quel pricing pour quel segment, quelles unités ? |
| 07 | [`07-go-to-market-plan.md`](07-go-to-market-plan.md) | Plan 90 jours, étapes, critères de pivot/no-pivot |

### Phase 2 — Vision écosystème modulaire (docs 08-10)

| # | Document | Question répondue |
|---|---|---|
| 08 | [`08-ecosystem-architecture.md`](08-ecosystem-architecture.md) | Comment couvrir 70-80 % des besoins cyber TPE/PME en solo (plateforme + modules OSS intégrés + modules propriétaires) ? |
| 09 | [`09-modules-catalog.md`](09-modules-catalog.md) | Catalogue de 20 modules priorisés en 4 tiers (Built / Integrated / Marketplace / Partner) |
| 10 | [`10-modular-pricing-model.md`](10-modular-pricing-model.md) | Pricing écosystème : Platform fee + Module packs |

## Synthèse exécutive (TL;DR — 90 secondes de lecture)

1. **Le marché PME cyber FR est massif** : ~159 000 PME (10-249 employés)
   en France [INSEE], budget cyber moyen 1 à 4 % du CA selon maturité,
   soit **un marché total estimé 1,5-3 Md€/an** dont la moitié va aux
   licences logicielles.
2. **Les vrais besoins prioritaires (sources CESIN, CLUSIF, Hiscox)** :
   1) anti-phishing / email security, 2) MFA + gestion mdp, 3) EDR /
   antivirus, 4) backup + restauration, 5) sensibilisation utilisateurs,
   6) conformité légère RGPD/NIS2 light.
3. **Microsoft Defender for Business à 3 €/utilisateur/mois écrase le bas
   de gamme** — concurrencer en frontal est suicidaire pour un solo.
4. **Le canal MSP FR compte 800-1 500 acteurs**, taille 5-50 employés.
   Ils sont **demandeurs de produits cyber souverains FR / EU à
   revendre** en marque blanche.
5. **Marketing accessible solo** : LinkedIn cyber FR (audience ~30k), 2
   salons (FIC Lille + Cybershow Paris), 1 newsletter sectorielle
   (NextINpact / MISC / Cyberhebdo), partenariats experts-comptables IT.
   **Pas de Google Ads (CAC > LTV solo).**
6. **Trou de marché identifié** : produit cyber souverain FR + MSP-first
   + open-core + couvrant une douleur précise et chère (cf. doc 02 § 6
   pour le ranking final).
7. **Recommandation top** : pivoter Egide en **Console MSP de
   conformité PME** (réutilise 60 % du code, persona MSP accessible,
   trou de marché vérifié). Alternative crédible : anti-phishing IA
   souverain pour MSP.
8. **Critère de pivot/no-pivot à 90 jours** : si 5 MSP n'ont pas signé
   une lettre d'intention (gratuite) sur le produit choisi, retour
   case stratégie.

## Vision élargie (Phase 2 — docs 08-10)

9. **Egide n'est pas un produit, c'est un écosystème modulaire** (Egide-OS).
   Plateforme + modules propriétaires (Compliance, Audit-pack, Edge agent)
   + modules OSS intégrés (Wazuh, Vaultwarden, GLPI, Headscale, Restic,
   MISP, GoPhish, Rspamd, CrowdSec).
10. **Couverture réaliste M24 = 70-75 % des besoins cyber TPE/PME**
    (pas 95 % — c'était trop optimiste). Les 25-30 % restants
    (EDR avancé, MDM mobile, Backup enterprise) restent en
    partenariat / revente.
11. **20 modules planifiés sur 24 mois** dont **3 MVP (M6-M9)**,
    **4 Year 1 (M9-M18)**, **5 Year 2 (M18-M24)**, **8
    marketplace/partners** (M24+).
12. **Pricing écosystème = Platform fee + Module packs**. MSP Starter
    400 €/mois (1-10 PME), Growth 800 €/mois (11-30 PME), Scale 1500
    €/mois (31-100 PME). 30-50 % en dessous de Cynomi/Apptega US.

## Comment lire ce dossier

| Si tu as 10 minutes | Lis README + section TL;DR de chaque doc |
| Si tu as 45 minutes | Lis tous les docs dans l'ordre |
| Si tu veux décider tout de suite | Lis doc 03 (competitive) + doc 07 (plan) |
| Si tu doutes du pivot | Lis doc 02 (needs) — c'est là que se trouvent les preuves |

## Ce que ce dossier ne fait PAS

- Décider à ta place. Le choix final est ton arbitrage.
- Remplacer 5-10 calls de découverte. C'est la **prochaine** étape.
- Garantir le succès. Le marché valide ou invalide — pas un document.
