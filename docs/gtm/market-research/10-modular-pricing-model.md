---
date: 2026-05-16
tags: [gtm, market-research, pricing, modular, ecosystem]
status: draft
---

# 10 — Pricing modulaire de l'écosystème Egide-OS

> **Question.** Comment facturer un écosystème de 12-20 modules,
> sans étourdir le MSP avec 12 factures, sans sous-vendre la
> plateforme, sans pénaliser l'adoption ?

## TL;DR

**Modèle recommandé : Platform fee + Module packs.**

1. **Platform fee** (obligatoire) — par MSP, par tranche de clients
   gérés, inclut **plateforme + 3 modules fondamentaux**
2. **Module packs** (optionnels) — bundle thématique de 2-4 modules
   add-on, prix flat
3. **Modules marketplace** (futur) — pricing tiers, revenu share Egide
   30 %

Pas de pricing par module unitaire (= cauchemar facturation). Pas de
pricing par utilisateur final (= punit l'adoption). Pricing **par
tenant géré** comme unit, **packs thématiques** comme structure.

## Tableau récapitulatif

| Offre | Cible | Prix annuel | Modules inclus |
|---|---|---|---|
| **Community** | OSS / 1 PME | 0 € | Plateforme + Compliance + Audit-pack (1 tenant max) |
| **MSP Starter** | 1-10 PME | 4 800 € (400 €/mois) | Plateforme + Compliance + Audit-pack + Edge agent |
| **MSP Growth** | 11-30 PME | 9 600 € (800 €/mois) | Starter + GLPI + Vaultwarden |
| **MSP Scale** | 31-100 PME | 18 000 € (1 500 €/mois) | Growth + Wazuh + Headscale |
| **MSP Enterprise** | 100+ PME | sur devis (3 K€+ /mois) | Tout, négocié, SLA premium |
| **Pack +Awareness** | Add-on tout tier | +1 200 €/an | GoPhish + Templates FR |
| **Pack +Backup** | Add-on tout tier | +2 400 €/an | Restic + S3 storage credits |
| **Pack +ThreatIntel** | Add-on tier Growth+ | +1 800 €/an | MISP + Feeds curated |
| **Pack +AI Compliance** | Add-on tier Scale+ | +3 600 €/an | AI Act compliance module + LLM router |
| **Reverse Audit** | One-shot, hors abo | 3 500 € flat | Service ponctuel |

## Principes guidants

### 1. Pricing simple à expliquer en 30 secondes

Le MSP doit pouvoir comprendre + chiffrer dans un appel client en 1
minute. Donc :
- **Pas de pricing à 5 dimensions** (per user × per device × per tenant
  × per region × per module)
- **Pas de calcul de matrice** (prix dépend de combinaisons obscures)
- **Pas de "starting from"** sans précision (= méfiance immédiate)

### 2. Unit d'achat = tenant client géré

Le MSP raisonne en "combien de PME je gère". C'est sa métrique
opérationnelle. C'est donc l'unit naturelle.

**Pas** :
- per endpoint (= pénalise le client avec 200 postes vs 30)
- per user (= pénalise l'adoption interne)
- per data volume (= imprédictible)

**Oui** :
- per tenant géré, par tranches (1-10, 11-30, 31-100, 100+)

### 3. Modules fondamentaux inclus dans la plateforme

Sinon le pricing est trop faible pour la valeur perçue. **Compliance MSP
+ Audit-pack + Edge agent posture** sont inclus dans le moindre tier
payant — c'est le cœur de la proposition.

### 4. Modules add-on en **packs thématiques**, pas unitaires

Vendre "Vaultwarden seul à 600 €/an" est psychologiquement bizarre.
Vendre "Pack IAM (Vaultwarden + MFA setup + audit access reviews) à
2 400 €/an" est cohérent.

Mais pour le MVP avec peu de modules : on commence simple, **modules
add-on individuels**, on évolue vers packs quand la profondeur est là.

### 5. Pricing transparent public

Pas de "contact us" pour les tiers Starter/Growth/Scale. Seul tier
Enterprise est "sur devis" (et ça a du sens pour 100+ tenants).

## Détail tier par tier

### Tier Community (OSS, 0 €)

**Inclus** :
- Plateforme self-host
- M01 Compliance MSP (1 tenant max)
- M02 Audit-pack OSCAL non-signé
- AGPL-3.0 license
- Pas de support sauf GitHub Issues
- Modules add-on disponibles **sans support** (le MSP intègre tout
  seul, à ses risques)

**Pourquoi gratuit** :
- Crédibilité open-core
- Top of funnel évaluation
- Recrutement talents futurs
- Pression concurrentielle (vs Cynomi/Apptega proprios)

**Limites volontaires** :
- 1 tenant → upgrade dès 2 PME
- 1 admin user → upgrade dès équipe
- Audit-pack non signé → upgrade pour signature Ed25519
- Pas de white-label
- Pas d'air-gap supporté
- Pas de SSO

### Tier MSP Starter — 400 €/mois (4 800 €/an)

**Inclus** :
- Plateforme multi-tenant jusqu'à **10 clients PME**
- M01 Compliance MSP (RGPD + NIS2 light + ISO 27001 entry)
- M02 Audit-pack OSCAL signé Ed25519
- M03 Edge agent posture Linux (limité à 50 agents au total)
- White-label rapports PDF (logo MSP)
- Support email FR, réponse 24h ouvrés
- Hébergement Egide-managed (option self-host disponible)

**CMU** : 40-400 €/mois par client (selon nombre de clients du MSP)

**Justification prix** :
- Cynomi vCISO platform : 80-150 €/tenant/mois → 800-1 500 €/mois pour
  10 clients
- Apptega : 60-120 €/tenant/mois
- Egide Starter à 40 €/mois/tenant = **30-50 % en dessous** des
  concurrents US

### Tier MSP Growth — 800 €/mois (9 600 €/an)

**Inclus** :
- Tout Starter +
- Capacité étendue : jusqu'à **30 clients PME**
- M04 Inventaire IT (GLPI intégré)
- M05 Gestion mdp (Vaultwarden intégré)
- Edge agent jusqu'à 200 agents au total
- API publique v1 (intégration Atera/NinjaOne/RMM)
- Support FR, réponse 12h ouvrés

**CMU** : 27-73 €/mois par client

### Tier MSP Scale — 1 500 €/mois (18 000 €/an)

**Inclus** :
- Tout Growth +
- Capacité étendue : jusqu'à **100 clients PME**
- M06 SIEM (Wazuh intégré)
- M07 ZTNA / VPN (Headscale intégré)
- Edge agent jusqu'à 500 agents au total
- Multi-region deployment supporté
- Support FR, réponse 4h ouvrés business
- Onboarding 2 jours inclus

**CMU** : 15-48 €/mois par client

### Tier MSP Enterprise — sur devis (3 000+ €/mois)

**Inclus** :
- Tout Scale +
- Capacité illimitée
- Air-gap deployment supporté
- SSO / SAML / OIDC
- HSM customer-held keys (Ed25519)
- SLA 24/7, réponse 1h critical
- Manager Customer Success dédié
- Co-marketing (logo MSP sur site Egide, case study)

**Cible** : MSP 100+ clients OU MSSP cyber-spécialisé OU cabinet
audit avec offre managed

## Packs add-on

Les packs sont **optionnels**, achetables séparément de la plateforme.

### Pack +Awareness (1 200 €/an, tout tier)

**Inclus** :
- M10 GoPhish intégré
- 50 templates phishing FR pré-rédigés
- Reporting white-label de campagne
- Workflow "send → mesurer → former → re-mesurer"

**Justification prix** : Mantra ~10-15 K€/an pour PME 50, Egide
Awareness = 1 200 €/an pour le MSP qui revend à 30 clients (donc
40 €/an/client). Très différentiateur prix.

### Pack +Backup (2 400 €/an, tout tier)

**Inclus** :
- M11 Restic intégré
- 500 Go inclus S3 storage (Egide-managed) ou option BYOS3
- Restoration testing automatique mensuel
- Compliance evidence (RGPD Art. 32)

**Justification prix** : Veeam pour PME 50 ~3-5 K€/an direct. Egide
Backup à 2 400 €/an pour 30 clients (= 80 €/an/client) = 30-50× moins
cher en CMU.

### Pack +ThreatIntel (1 800 €/an, tier Growth+)

**Inclus** :
- M12 MISP intégré
- Feeds IOC curated (anti-spam, malware, phishing)
- Auto-enrichment alerts SIEM

**Justification prix** : MISP Pro feeds commerciaux ~5-10 K€/an,
Egide à 1 800 €/an pour 30 clients = competitive.

### Pack +AI Compliance (3 600 €/an, tier Scale+)

**Inclus** :
- M19 AI security module (AI Act compliance)
- LLM router complet (8 providers)
- Audit trail per-call
- Templates AI Act assessments
- Mapping AI Act articles → ISO 42001 / NIST AI RMF

**Justification prix** : niche émergente, premium price.

## Pricing par module unitaire (si refus du pack)

À éviter au MVP mais possible si demande forte. Indicatif :

| Module | Prix annuel unitaire |
|---|---|
| M04 GLPI | 1 200 € |
| M05 Vaultwarden | 600 € |
| M06 Wazuh | 3 600 € |
| M07 Headscale | 1 200 € |
| M08 Anti-phish | 2 400 € |
| M09 Vuln scan | 1 800 € |
| M10 GoPhish | 1 200 € |
| M11 Backup (sans storage) | 900 € |
| M12 MISP | 1 200 € |
| M15 CrowdSec WAF | 1 200 € |
| M17 DSAR | 2 400 € |
| M18 Cyber-insurance prep | 1 200 € |
| M19 AI security | 3 600 € |

**Si MSP achète 5 modules à l'unité** : 8-12 K€/an. **S'il prend le
pack Growth** : 9 600 €/an inclus 6 modules. Le pack est mieux. C'est
volontaire (push vers packs).

## Reverse Audit (one-shot, hors abonnement)

**Prix** : 3 500 € HT

**Inclus** :
- NDA mutuel
- Import et analyse de l'attestation Vanta/Drata/équivalent fournie
- Rapport PDF 20-30 pages avec gap analysis chiffrée par contrôle ISO
  27001:2022
- Fichier OSCAL JSON exportable
- Recommandation priorisée (top 5 actions par mois sur 6 mois)
- 1h call de débrief avec le RSSI/dirigeant client

**Délai** : 10 jours ouvrés

**Conditions** :
- Paiement 50/50 (signature/livraison)
- Pas d'engagement abonnement
- Garantie : si < 10 trous identifiés, remboursement 50 %

**Conversion attendue** vers Pro/MSP : 30 % sous 6 mois.

## Comparaison globale concurrents (mai 2026)

| Vendor | Tier entry | Pricing entry | Couverture modules cyber |
|---|---|---|---|
| Microsoft Defender Business | per-user | 3 €/user/mois | EDR + Email + DLP base |
| Bitdefender GravityZone | per-endpoint | 3-5 €/endpoint/mois | EDR + Anti-phish + Patch |
| Sophos Central MSP | per-endpoint | 4-7 €/endpoint/mois | EDR + Firewall + Email + ZTNA |
| Acronis Cyber Protect | per-workload | 5-15 €/workload/mois | Backup + EDR + Anti-malware |
| Datto (Kaseya) | per-tenant | 100-300 $/tenant/mois | RMM + BCDR + EDR + SaaS |
| NinjaOne | per-endpoint | 4-6 $/endpoint/mois | RMM + Patch + Backup |
| Cynomi | per-tenant | 80-150 €/tenant/mois | vCISO platform / Compliance |
| Apptega | per-tenant | 60-120 €/tenant/mois | Compliance |
| **Egide MSP Growth** | **per tranche** | **40-80 €/tenant/mois** | **Compliance + Inventaire + Mdp + Audit + Edge** |

**Positioning prix** :
- 40-50 % moins cher que Cynomi/Apptega
- Couverture **plus large** (compliance + inventaire + mdp + audit + edge)
- **Seul** open-core souverain FR

## Conditions commerciales

### Engagement et paiement

- **Engagement annuel obligatoire** (paiement mensuel possible avec
  CB, sinon facture annuelle)
- **Annulation** : préavis 60 jours avant échéance, sinon
  reconduction tacite
- **Augmentation tarifaire** : indexée inflation + 2 % max par an
  (clause anti-surprise)

### Trial et POC

- **Trial 30 jours gratuit, sans CB** au MVP
- **POC structuré** sur 60 jours pour MSP > 30 clients (Sales engineer
  fictif = Mushhyé)

### Migration depuis concurrent

- **Import gratuit** depuis : Cynomi, Apptega, spreadsheet, Vanta export
- **2 j d'onboarding** inclus dès tier Growth

### Sortie facile

- **Export complet** au format natif (JSON, OSCAL, YAML) gratuit
- **Aucun verrouillage** : tout est OSS sous AGPL côté plateforme

## Hypothèses de modélisation ARR

### Mix client cible année 1 (M12)

| Tier | Volume | ARR par client | ARR total |
|---|---|---|---|
| MSP Starter | 3 | 4 800 € | 14 400 € |
| MSP Growth | 1 | 9 600 € | 9 600 € |
| Reverse Audit | 5 | 3 500 € | 17 500 € |
| **Total ARR M12** | | | **41 500 €** |

### Mix client cible année 2 (M24)

| Tier | Volume | ARR par client | ARR total |
|---|---|---|---|
| MSP Starter | 5 | 4 800 € | 24 000 € |
| MSP Growth | 4 | 9 600 € | 38 400 € |
| MSP Scale | 2 | 18 000 € | 36 000 € |
| MSP Enterprise | 0-1 | 35 000 € | 17 500 € |
| Packs add-on (mix) | 15 packs | 1 800 € moyen | 27 000 € |
| Reverse Audit | 8 | 3 500 € | 28 000 € |
| **Total ARR M24** | | | **170 900 €** |

### Sensibilité

- **Pessimiste** : ARR M24 = 50-80 K€ (1-2 MSP signés, pas de POC
  cabinet)
- **Médian** : ARR M24 = 150-200 K€ (modèle ci-dessus)
- **Optimiste** : ARR M24 = 300-450 K€ (1 cabinet d'audit partenaire,
  15-25 MSP signés)

## Anti-patterns pricing à ne PAS faire

### 1. "Tout-en-un à prix d'appel"

**Tentation** : annoncer "tout-en-un cyber pour 99 €/mois".

**Réalité** : pricing tellement bas qu'on ne survit pas. Vanta a ARR
$200M parce qu'il facture 12-25 K$/an, pas 99 €/mois.

### 2. "Per-feature pricing"

**Tentation** : facturer chaque feature à part (audit-pack à 100 €,
templates pdf à 50 €, etc.).

**Réalité** : cauchemar facturation, perception "nickel & dime", churn.

### 3. "Discount agressif premier client"

**Tentation** : signer 1er MSP à -50 %.

**Réalité** : précédent commercial coûteux. Mieux vaut : prix plein
mais "extended trial" 60 jours.

### 4. "Pricing à l'usage uniquement"

**Tentation** : facturer 0,01 € par audit, 0,001 € par event ingéré.

**Réalité** : variabilité imprédictible, MSP refuse.

### 5. "Multi-currency dès le départ"

**Tentation** : annoncer prix EUR / USD / GBP.

**Réalité** : solo, EUR FR only. USD/GBP quand cible internationale
explicite (post-M24).

## À valider en discovery MSP

5 questions à tester :

1. **400 €/mois pour 1-10 clients, c'est cher / juste / pas cher ?**
   (validation Starter)
2. **Tu paies déjà combien pour Cynomi/Apptega/un outil compliance ?**
   (cartographier au sol)
3. **Préfères-tu prix par tranche (flat) ou prix au tenant (variable) ?**
4. **Trial 30 jours sans CB suffit ou tu veux 60 jours ?**
5. **Quelle est ta limite psychologique pour un produit GRC MSP ?**

## Sources

- Cynomi pricing community estimates (Capterra, G2 reviews)
- Apptega pricing (G2 peer reviews)
- Vanta pricing (Vanta sales, communauté Reddit /r/sysadmin)
- Datto / Kaseya merger report 2022
- NinjaOne pricing public
- Sophos Central MSP partner program 2024
- Maddyness FR SaaS pricing reports 2024

## Ce que ce document ne fait pas

- Garantir l'élasticité des prix (à valider en discovery)
- Couvrir le pricing international (EUR FR seulement au démarrage)
- Détailler les commissions Marketplace (à définir à M24+)
- Calculer le ROI précis du MSP (cf. doc 11 à venir si besoin)
