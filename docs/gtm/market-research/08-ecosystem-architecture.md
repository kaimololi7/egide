---
date: 2026-05-16
tags: [gtm, market-research, ecosystem, modular, msp, pme]
status: draft
---

# 08 — Architecture écosystème modulaire (Egide-OS)

> **Vision.** Egide n'est pas un produit ; c'est une **plateforme**
> avec des **modules** que les MSP et PME composent selon leurs
> besoins. Couvrir 95 % des besoins cyber TPE/PME en intégrant
> intelligemment l'OSS souverain existant, sans réinventer la roue.

## TL;DR

- **Anti-pattern solo** : coder 10 modules cyber from scratch = mort en
  24 mois.
- **Pattern viable solo** : **3 couches** —
  1. **Plateforme Egide** (console MSP + multi-tenant + auth + audit
     + LLM router) — codée par Mushhyé, ~60 % déjà fait
  2. **Modules propriétaires Egide** (compliance MSP, audit-pack
     signé, edge agent posture) — codés par Mushhyé, différenciateurs
  3. **Modules OSS intégrés** (Wazuh SIEM/EDR, Vaultwarden mdp,
     Headscale ZTNA, GLPI inventaire, etc.) — packagés et exposés
     via la plateforme, **pas réécrits**
- **Cible MVP** : 4-5 modules actifs (plateforme + 2 propriétaires + 2
  OSS intégrés) au démarrage, expansion ensuite à 8-12 modules sur
  24 mois.
- **Pricing** : abonnement plateforme (cf. doc 10) + modules add-on
  optionnels.
- **Réf marché à imiter** : Datto, NinjaOne, WithSecure Elements,
  Acronis Cyber Protect — tous des écosystèmes MSP-first.

## Pourquoi le modèle écosystème modulaire est le bon

### Réalité MSP : ils achètent déjà en stack, pas en monolithe

Un MSP type aujourd'hui (cf. doc 04) gère pour ses 30 clients PME :
- EDR (Bitdefender) → 1 outil
- Anti-phish (Vade ou Mailinblack) → 1 outil
- Backup (Veeam ou Acronis) → 1 outil
- RMM (NinjaOne, Atera) → 1 outil
- Documentation (IT Glue, Hudu) → 1 outil
- Gestion mdp (Bitwarden, 1Password) → 1 outil
- Compliance (rien ou Cynomi) → 0-1 outil
- = **6-8 outils à gérer**, 6-8 factures, 6-8 onboardings client

**Le MSP rêve** : une seule console qui gère 80 % de cette stack, avec
modules à activer/désactiver par client, factures unifiées, et un
support unique.

**C'est exactement le modèle Datto / NinjaOne / Acronis** — qui valent
collectivement > 5 Md$.

### Réalité solo : tu ne peux pas tout coder

| Approche | Effort solo | Time-to-market | Risque |
|---|---|---|---|
| Coder 10 modules from scratch | 50-100 ans-homme | 5-8 ans | Quasi-certain échec |
| Coder 1 module excellent | 1-2 ans-homme | 12-18 mois | Modéré |
| **Plateforme + 2 modules propriétaires + intégrer OSS** | **2-3 ans-homme** | **12-18 mois** | **Faible** |

L'intégration OSS est **5-10x moins coûteuse** que la création
from-scratch.

## Architecture en 3 couches

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│  COUCHE 3 — UI / CONSOLE UNIFIÉE                                 │
│  (Egide proprietary, ~50% déjà fait)                             │
│                                                                  │
│  • Dashboard MSP multi-tenant                                    │
│  • Vue client PME (cycle vie, score posture, alertes)            │
│  • Auditor view read-only                                        │
│  • Reports PDF white-label                                       │
│  • CLI egide                                                     │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  COUCHE 2 — MODULES (built, integrated, marketplace)             │
│                                                                  │
│  ┌─────────────────────┐  ┌─────────────────────────────────┐   │
│  │ EGIDE PROPRIÉTAIRES  │  │ OSS INTÉGRÉS                    │   │
│  │ (codés par Mushhyé)  │  │ (intégrés et packagés)          │   │
│  ├─────────────────────┤  ├─────────────────────────────────┤   │
│  │ ▸ Compliance MSP    │  │ ▸ Wazuh (SIEM + EDR)            │   │
│  │ ▸ Audit-pack OSCAL  │  │ ▸ Vaultwarden (mots de passe)   │   │
│  │ ▸ Edge agent posture │  │ ▸ Headscale (ZTNA / Tailscale)  │   │
│  │ ▸ Reverse-audit     │  │ ▸ GLPI (inventaire IT)          │   │
│  │ ▸ Policy compiler   │  │ ▸ CrowdSec (WAF / IDS coopératif)│   │
│  │                     │  │ ▸ Rspamd (anti-phish)           │   │
│  │                     │  │ ▸ Restic (backup)               │   │
│  └─────────────────────┘  └─────────────────────────────────┘   │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  COUCHE 1 — PLATEFORME (Egide core, ~70% déjà fait)              │
│                                                                  │
│  • Multi-tenant (PG RLS — déjà fait)                             │
│  • Auth + service accounts (déjà fait)                           │
│  • Audit trail (déjà fait)                                       │
│  • LLM router (déjà fait)                                        │
│  • NATS JetStream (déjà fait)                                    │
│  • OSCAL + Ed25519 + cosign (déjà fait)                          │
│  • API REST + webhooks (à étendre)                               │
│  • Module SDK (à créer)                                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Principes d'intégration des modules OSS

### Pourquoi pas juste "réutiliser Wazuh" sans intégrer ?

Sans intégration : le MSP installe Wazuh à part, configure manuellement,
n'a pas la console unifiée. Aucune valeur ajoutée Egide.

Avec intégration : le MSP active "module SIEM" dans la console Egide,
Egide déploie Wazuh sur l'infra MSP, branche les agents, ingère les
événements dans le datalake Egide commun, expose les alertes dans le
dashboard MSP unifié, génère le compliance evidence à partir des
événements Wazuh.

**L'intégration ajoute** :
1. Déploiement one-click (Helm chart + scripts)
2. Configuration pré-prête pour use cases compliance
3. UI unifiée (l'utilisateur ne voit pas Wazuh, il voit "Module SIEM")
4. Compliance mapping (chaque alerte Wazuh → ISO 27001 / NIS2 mapping)
5. Reporting PDF white-label
6. Support FR (Mushhyé répond au MSP, pas la communauté Wazuh)
7. Maintenance des updates testées

### Principe "Buy vs Build vs Integrate"

Pour chaque besoin identifié (cf. doc 02 + 02b à venir) :

| Critère | Build (coder) | Integrate (OSS) | Buy (licence) |
|---|---|---|---|
| Effort | 6-24 mois | 1-3 mois | 0 mois |
| Coût récurrent | 0 | maintenance | licence |
| Différenciation | Élevée | Faible-moyenne | Aucune |
| Sortie facile | OK | OK | Verrouillage |
| Approprié quand… | C'est ta moat | Existant suffit, OSS solide | Pas le temps, marché mûr |

**Règle de décision** :
1. Si c'est la **moat** (compliance, audit-pack, edge agent posture) → **Build**
2. Si OSS solide existe et licence permissive (MIT/Apache/AGPL) → **Integrate**
3. Si OSS solide existe mais licence GPL pure ou commerciale → **Évaluer fork ou Buy**
4. Si ni OSS solide ni moat → **Marketplace** (laisser des tiers proposer le module)

## Licences OSS — attention aux chaînes

L'intégration OSS doit respecter les licences. Audit rapide des
licences des modules candidats :

| Module | Licence | Compatible avec Egide AGPL-3.0 ? | Risque |
|---|---|---|---|
| **Wazuh** | GPLv2 | Compatible (with care) | Faible — projet établi |
| **Vaultwarden** | AGPL-3.0 | Compatible direct | Très faible |
| **Headscale** | BSD-3-Clause | Compatible direct | Très faible |
| **GLPI** | GPLv3 | Compatible | Faible |
| **CrowdSec** | MIT (engine) + commercial (hub) | Compatible engine | Moyen — hub payant |
| **Rspamd** | Apache-2.0 | Compatible direct | Très faible |
| **Restic** | BSD-2-Clause | Compatible direct | Très faible |
| **Suricata** | GPLv2 | Compatible | Faible |
| **OpenVAS / Greenbone** | GPLv2 (community) | Compatible | Moyen — version pro payante |
| **OSSEC** | GPLv2 | Compatible | Faible |
| **TheHive** | AGPL-3.0 | Compatible direct | Faible |
| **MISP** | AGPL-3.0 | Compatible direct | Faible |
| **GoPhish** | MIT | Compatible | Très faible |
| **OpenSCAP** | LGPLv2 | Compatible | Très faible |

**Tous les modules envisagés sont sous licence compatible AGPL-3.0**.
Aucun risque juridique bloquant.

**Attention** :
- Certains projets ont une version "community" gratuite et une version
  "professional" payante (OpenVAS / Greenbone, CrowdSec hub). Distinction
  à clarifier avant intégration.
- Les forks d'OSS qui pivotent vers SSPL (Elastic, MongoDB) sont à
  éviter — risque de changement de licence imprévisible.

## Comparaison aux écosystèmes existants

| Plateforme | Type | Modules typiques | Modèle |
|---|---|---|---|
| **Datto** | MSP commerciale | RMM + BCDR + EDR + SaaS Protect | Tout proprio, racheté Kaseya 2022 |
| **NinjaOne** | MSP commerciale | RMM + Patch + Backup + Doc | Tout proprio |
| **Acronis Cyber Protect** | MSP commerciale | Backup + EDR + Anti-malware + DR | Tout proprio |
| **Sophos Central** | MSP commerciale | EPP + EDR + Firewall + ZTNA + MDR | Tout proprio |
| **WithSecure Elements** | MSP commerciale | EPP + EDR + Vuln + Collab | Tout proprio |
| **Bitdefender GravityZone** | MSP commerciale | Endpoint + EDR + Patch + Email | Tout proprio |
| **Mailinblack Suite** | FR cyber TPE | Email + DLP + Awareness | Tout proprio |
| **Tehtris XDR** | FR enterprise | XDR + Compliance + Threat Intel | Tout proprio |
| **HarfangLab Suite** | FR enterprise | EDR + Threat Hunting | Tout proprio |
| **Egide-OS (proposé)** | **MSP/PME open-core** | **Plateforme + Compliance + Edge + OSS intégrés** | **Open-core hybrid** |

**Trou identifié** : aucun acteur ne propose un écosystème modulaire
**open-core souverain FR/EU MSP-first**. Tous les acteurs FR sont
proprio (Mailinblack, Tehtris, HarfangLab) ou pas modulaires. **Egide-OS
est le seul positioning défendable identifié.**

## Modèle d'intégration technique

### Le "Module SDK" Egide

Pour qu'un module OSS s'intègre proprement à Egide, il doit exposer :

| Interface | Format | Usage |
|---|---|---|
| **Health endpoint** | HTTP `/healthz` | Monitoring console |
| **Events stream** | NATS `egide.v1.modules.<module>.events` | Ingestion temps réel |
| **Findings emission** | NATS `egide.v1.compliance.findings` | Mapping compliance |
| **API REST** | OpenAPI 3 spec | Actions depuis console |
| **Metrics** | Prometheus `/metrics` | Dashboards |
| **Logs** | structured JSON to stdout | Audit trail |
| **Config** | YAML in tenant namespace | Multi-tenant |
| **Helm chart** | OCI registry | Déploiement |

L'intégration consiste à :
1. Wrapper OSS dans un container ou Helm chart standardisé
2. Ajouter un sidecar Egide qui :
   - Mappe les events OSS → format Egide
   - Expose les actions via API REST unifiée
   - Génère le compliance evidence
3. Ajouter une vue dans la console Egide

**Effort par module OSS** : 2-4 semaines pour un module simple, 6-12
semaines pour un module complexe (Wazuh).

### Multi-tenant : par-module ou globalisé ?

Question critique. Deux options :

**Option A — Module par tenant**
Chaque tenant PME a sa propre instance de chaque module (1 Wazuh par
client, 1 Vaultwarden par client). Isolation totale, coût infra élevé.

**Option B — Module mutualisé tenant-aware**
Un seul Wazuh, un seul Vaultwarden, isolation logique par tenant_id.
Coût infra faible, mais l'OSS doit supporter la multi-tenancy native.

**Réalité** :
- Wazuh : pas multi-tenant native → Option A obligatoire (1 Wazuh
  par tenant grosse PME, ou 1 Wazuh partagé par MSP avec isolation
  logique custom)
- Vaultwarden : pas multi-tenant native non plus → Option A
- Headscale : multi-tenant via "users" → Option B possible avec
  effort
- GLPI : multi-entité native → Option B native

**Implication pricing** : modules nécessitant 1 instance par tenant
coûtent plus cher → pricing reflète cela (cf. doc 10).

## Approche de roadmap MVP → Year 2

### MVP (M6-M9, 4-6 mois) — 3 modules actifs

Objectif : valider 3 MSP signés avec un set minimal et cohérent.

| Module | Type | Status | Effort |
|---|---|---|---|
| **Plateforme Egide** (multi-tenant, auth, audit, LLM) | Built | 70 % fait | 1-2 mois polish |
| **Compliance MSP** (RGPD + NIS2 + ISO 27001 light) | Built | 60 % fait (Egide actuel) | 2-3 mois pivot persona |
| **Edge agent posture** (Linux, posture + FIM) | Built | ADR 019 figé | 2-3 mois (cf. plan ADR 019) |

**Pas de module OSS intégré au MVP.** On valide d'abord la plateforme
+ les modules proprio avant d'élargir.

### Year 1 (M9-M18) — 5-7 modules actifs

| Module | Type | Effort | Justification |
|---|---|---|---|
| **Inventaire IT** | Integrated (GLPI) | 1-2 mois | Demande quasi-universelle MSP |
| **Gestion mdp** | Integrated (Vaultwarden) | 1 mois | Demande forte, OSS solide |
| **SIEM léger** | Integrated (Wazuh) | 2-3 mois | Compliance evidence + monitoring |
| **Audit-pack OSCAL signé** | Built (extension) | 1 mois | Différentiateur audit |

**À M18 : 6-7 modules** dont 3 OSS intégrés.

### Year 2 (M18-M24) — 8-10 modules

| Module | Type | Effort | Justification |
|---|---|---|---|
| **ZTNA / VPN** | Integrated (Headscale) | 2 mois | Demande post-COVID forte |
| **Anti-phish** | Integrated (Rspamd) + propriétaire IA | 3-4 mois | Différenciation IA souveraine |
| **Vulnerability scan** | Integrated (OpenVAS / Greenbone Community) | 2-3 mois | Demande compliance NIS2 |
| **Sensibilisation / phishing simulation** | Integrated (GoPhish) | 1-2 mois | Modèle Mantra, ROI clair |

**À M24 : 10-12 modules** dont 6-8 OSS intégrés. Couverture des
besoins PME : ~80 % (avec un peu d'optimisme).

### Year 3+ (M24+) — marketplace

Si la plateforme est validée et utilisée :

- Ouvrir un **marketplace** où des tiers peuvent proposer des modules
  (modèle Atlassian Marketplace, Sophos partner integrations)
- Revenu share avec les éditeurs tiers (70/30 % par exemple)
- Permet de couvrir les 15-20 % de besoins restants sans coder

## Risques de l'approche écosystème

### 1. Maintenance des intégrations OSS

**Risque** : un projet OSS change d'API, fait un breaking change,
abandonne le développement.

**Mitigation** :
- Pinning de version stricte
- Tests d'intégration en CI
- Veille trimestrielle sur les projets intégrés (changelog, GitHub
  activity)
- Choisir des OSS **établis** (Wazuh, Vaultwarden) plutôt qu'émergents
- Plan B documenté : si module X meurt, voici comment migrer

### 2. Performance multi-module

**Risque** : 5-7 modules tournant simultanément consomment trop de
ressources → coût infra du MSP explose.

**Mitigation** :
- Modules **activables/désactivables** par tenant
- Profil "Light" (3 modules) vs "Full" (10 modules)
- Helm charts avec `resources.requests/limits` réalistes
- Tests de charge documentés (cf. doc 10 § pricing infra)

### 3. Support complexe

**Risque** : un bug dans Wazuh, le MSP appelle Egide, qui doit
diagnostiquer.

**Mitigation** :
- Pour chaque module OSS, documenter le périmètre de support Egide
  (intégration + déploiement) vs upstream (logique métier)
- SLA tiers : T1 Egide (24h), T2 upstream community (best effort)
- Tarif Enterprise inclut un consultant dédié

### 4. Effet plateforme = dépendance

**Risque** : un client MSP qui adopte Egide-OS devient dépendant. Si
Egide meurt, il perd 6-7 modules d'un coup.

**Mitigation** :
- **Open-core AGPL-3.0** : tout le code est consultable, forkable
- **Export complet** : chaque module exporte ses données au format
  natif (Wazuh DB dump, Vaultwarden export, GLPI XML)
- **Documentation de sortie** : "comment quitter Egide" page publique

### 5. Conflit avec acteurs FR

**Risque** : Mailinblack, Tehtris, HarfangLab peuvent voir Egide-OS
comme concurrent et fermer leur API.

**Mitigation** :
- Ne pas intégrer leurs produits (rester sur OSS pur)
- Co-existence : Egide-OS pour la plateforme, leur produit pour leur
  spécialité, intégration possible si ils le souhaitent

## Le "95 % des besoins couverts" — réalité chiffrée

Hypothèse : un MSP type a 10 catégories de besoins cyber. Egide-OS
à M24 couvre :

| Catégorie | Couverture Egide-OS M24 | Module |
|---|---|---|
| Compliance / GRC | 100 % | Egide Compliance MSP (propriétaire) |
| Audit / OSCAL | 100 % | Egide Audit-pack (propriétaire) |
| Posture endpoint | 80 % | Egide Edge agent (propriétaire) |
| Inventaire IT | 90 % | GLPI intégré |
| Gestion mdp / IAM | 80 % | Vaultwarden + intégration MFA |
| SIEM / monitoring | 70 % | Wazuh intégré |
| ZTNA / VPN | 70 % | Headscale intégré |
| Anti-phishing | 60 % | Rspamd + IA Egide |
| Vulnerability mgmt | 60 % | OpenVAS intégré |
| Sensibilisation | 80 % | GoPhish intégré |
| EDR avancé | 30 % | Wazuh basique (pas un vrai EDR) |
| Backup | 60 % | Restic intégré (vs Veeam plus avancé) |
| MDM mobile | 0 % | Hors scope |
| WAF | 50 % | CrowdSec intégré |
| Threat intel | 70 % | MISP + CrowdSec intégrés |
| **Couverture pondérée** | **~70 % du besoin total** | |

**Verdict** : "95 % des besoins" est optimiste. Une couverture
**70-75 %** est réaliste à M24 solo. Ce qui reste hors scope :
- EDR avancé (HarfangLab, CrowdStrike feront mieux pour très
  longtemps)
- MDM mobile (Intune, JAMF)
- Backup enterprise (Veeam, Acronis)

**Stratégie pour ces 25-30 %** : intégration partenariale avec un
acteur tiers. Ex: revente Bitdefender Endpoint via Egide-OS pour
couvrir la part EDR. Marge MSP préservée.

## Modèle économique de l'écosystème

(détaillé dans doc 10)

- **Plateforme** : abonnement de base (400-3 000 €/mois selon MSP
  size)
- **Modules propriétaires** : inclus dans l'abonnement plateforme
- **Modules OSS intégrés** : packagés gratuitement (open-source) mais
  l'**hébergement managé + support** Egide est facturé
- **Modules marketplace** : revenu share 70/30

## Sources

- Datto / Kaseya merger 2022 analysis (TechCrunch, Crunchbase)
- NinjaOne pricing et architecture (publique site)
- WithSecure Elements architecture (whitepaper)
- Atlassian Marketplace data 2023 (Atlassian annual report)
- Sophos partner program 2024
- Acronis Cyber Protect technical architecture
- Études de cas écosystème modulaire SaaS (HashiCorp Vault enterprise,
  Mozilla Hubs, GitLab editions)

## Ce que ce document ne fait pas

- Détailler chaque module (cf. doc 09)
- Détailler le pricing par module (cf. doc 10)
- Garantir que toutes les intégrations OSS sont faisables solo (à
  valider techniquement par module — voir 09)
