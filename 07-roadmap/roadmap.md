# Roadmap — Égide v0.2

> Pas un Gantt. Orientation **trimestrielle** par OKR + Now / Next / Later.
> Source détaillée : voir `roadmap-cleanroom-detailed.md` (à venir, ex-`docs/roadmap-cleanroom.md`).
> Date : 2026-05-19.

## Vision (18 mois)

> **« En 18 mois, Égide est la cyberprotection managée par défaut pour les TPE/PME françaises de 1 à 100 personnes qui ne veulent pas avoir à apprendre la cybersécurité. 18 clients payants Sérénité signés en M12, break-even Y2 atteint à M18-M24. »**

## OKRs T3 2026 (Sprint 0 → Sprint 5 · M0-M3)

### Objective 1 — Lancer une base produit minimale qui couvre 95 % d'une cyber PME

- **KR 1.1** : 14 services Égide natifs livrés et déployés sur staging (baseline 0 → cible 14/14)
- **KR 1.2** : 12 OSS hébergés sur Scaleway K8s, accessibles via 12 connecteurs `services/integrations/<oss>` (0 → 12)
- **KR 1.3** : 3 surfaces utilisateur prod-ready (dashboard · portail · mobile PWA) (0 → 3)

### Objective 2 — Valider le marché par 3 pilotes signés

- **KR 2.1** : 3 audits gratuits dirigeants TPE/PME Paris (baseline 0 → cible 3)
- **KR 2.2** : 3 pilotes déployés en < 48 h chacun, mesure chronométrée (0 → 3)
- **KR 2.3** : 3 témoignages écrits signés + 1 vidéo (0 → 4)

### Objective 3 — Tenir la promesse sécurité dès le Sprint 1

- **KR 3.1** : 0 incident cross-tenant en CI (baseline N/A → cible 0)
- **KR 3.2** : 100 % des appels LLM passent par presidio anonymizer (audit log) (0 → 100 %)
- **KR 3.3** : SonarCloud Quality Gate vert sur 100 % des PR (0 → 100 %)

## OKRs T4 2026 (Sprint 6 → Sprint 12 · M3-M6)

### Objective 4 — Convertir 5 audits gratuits en 5 clients payants Sérénité

- **KR 4.1** : 5 contrats Sérénité signés (3 → 5)
- **KR 4.2** : ARR cumulé ≥ 30 K€ (0 → 30 K€)
- **KR 4.3** : 0 churn sur les 5 clients (N/A → 0)

### Objective 5 — Industrialiser l'orchestration multi-tenant

- **KR 5.1** : Matchmaker + deployer + normalizer en production (scaffold → prod)
- **KR 5.2** : Ratio postes / SOC analyst ≥ 500 (N/A → 500)
- **KR 5.3** : Tier 1 automation traite ≥ 40 % des alertes (0 → 40 %)

## Stratégie d'hébergement Y1 — local-first

**Décision actée 2026-05-19** : hébergement 100 % local sur machine fondateur jusqu'à atteinte de l'un des critères de migration (cf. `09-ops/local-setup.md`).

- **Y1 lean (Sprint 0-12)** : `docker-compose.yml` racine · 0 € infra cloud · 3 pilotes max
- **Y2 Scaleway K8s (Sprint 13+)** : déclenché par 3 clients payants OU 1 SLA 24/7 OU > 16 GB données OU audit externe demandé

→ Économie estimée Y1 : ~3 000 € (250 €/mois cloud évités × 12 mois).

## Now (sprints actuels · Mai-Juin 2026)

| Initiative | Outcome attendu | KR lié | Statut |
|---|---|---|---|
| **Sprint 0 méthodo** : Discovery → Ops | SPRINT-0-CHECKLIST 100 % | KR 1.x | ✅ Livré |
| **Sprint 0 bonus** : Questionnaire (Epic 0 · ADRs 0007/0008 · wireframe wizard) | Wizard cliquable localhost:3200/audit-gratuit | KR 1.1 | ✅ Livré |
| **Sprint 0 bonus** : docker-compose local complet | Stack démarrable en 5 min sur la machine | KR 1.1 | ✅ Livré |
| **Sprint 1** : Acquisition + audit gratuit (réel · pas wireframe) | Marc peut réserver audit via Cal.com + remplir wizard en prod local | KR 2.1 | 🟢 Ready |
| **Sprint 2** : Onboarding + matchmaker | Pilote n°1 déployable | KR 1.1, KR 2.2 | 🟢 Ready |

## Next (prochains 1-3 mois · Juillet-Septembre 2026)

| Initiative | Outcome attendu | KR lié | Pré-requis |
|---|---|---|---|
| **Sprint 3-4** : Dashboard dirigeant + rapports COMEX | Marc voit son statut + reçoit rapport mensuel | KR 1.3 | Schema PG finalisé |
| **Sprint 5** : Portail collaborateur + Égide Mail Plugin | Sophie signale un mail en 1 clic | KR 1.1 | Extension WebExt validée Microsoft/Google |
| **Sprint 6** : Pilote n°1 cabinet juridique 12 postes | Déploiement &lt; 48 h chronométré | KR 2.2 | Pack métier juridique v1 |
| **Sprint 7-8** : Pilote n°2 + 3 | 2 témoignages + 1 vidéo | KR 2.3 | Pilote n°1 réussi |
| **Sprint 9-10** : Premier client payant Sérénité | 1 contrat signé · ARR ~12 K€ | KR 4.1 | 3 témoignages |

## Later (> 3 mois · Octobre 2026 et au-delà)

| Initiative | Hypothèse | À valider quand ? |
|---|---|---|
| **Migration Scaleway K8s** (depuis local) | Dès 3 clients payants OU 1 demande SLA 24/7 OU > 16 GB données client | déclencheur, pas date | (Sprint 5-13 selon trajectoire) |
| Astreinte 24/7 (au lieu de 13/7) | Si &gt; 30 clients, la marge couvre 2 SOC CDI | M10-M12 |
| Pack métier industrie agro + commerce | Si feedback pilotes juridique + santé positifs, on extend | M9-M12 |
| App native iOS / Android (au-delà PWA) | Si dirigeants demandent activement | M12-M15 |
| Édition Pro (Kyverno + CIS targets) | Si demande émerge sur clients PME 80-100 | M15-M18 |
| Édition Enterprise air-gappable (Proxmox bundle) | Si demande HDS strict ou défense | M18-M24 |
| Connecteurs cloud (AWS Config · Azure Defender · GCP) | Si pivot vers PME tech-natives | M18+ |
| White-label MSSP | Si demandes courtiers / MSP partenaires | M24+ |
| Pentest TLPT automatisé | Si réglementation NIS2 l'exige | M18+ |

## Anti-roadmap T3-T4 2026

Choses qu'on ne fera **pas** ce semestre, et pourquoi :

- ❌ **App native iOS / Android** — PWA suffisante en v0.2, native après pilotes
- ❌ **Édition Pro/Enterprise** — Différé v0.4 · pas de demande validée encore
- ❌ **Connecteurs cloud** — Hors persona TPE non-tech
- ❌ **White-label MSSP** — Distrait de l'acquisition directe
- ❌ **Anthropic Claude en prod tenant** — Sovereign-first (ADR 0004)
- ❌ **Logiciels payants revendus** (Vade, KnowBe4, 1Password, Veeam M365) — OSS-first (ADR 0005)
- ❌ **Salons cybersécurité grand public** (Les Assises, FIC) — Cycle vente trop long, budget Y1 limité
- ❌ **Prospection sortante automatique** (Lemlist, Apollo, mass cold) — Persona TPE refuse le cold

## Hypothèses critiques à valider

Reprises de `00-discovery/product-vision.md` :

| ID | Hypothèse | Quand vérifier ? |
|---|---|---|
| H1 | Dirigeant TPE accepte 25-29 €/poste/mois | 5 entretiens Sprint 0-1 |
| H2 | Déploiement &lt; 48 h faisable | Pilote n°1 Sprint 6 |
| H3 | SOC peut superviser ≥ 800 postes | Sprint 7-8 (3 pilotes) |
| H4 | TPE acceptent OSS hébergés (Vaultwarden vs 1Password) | Sprint 0-1 entretiens |
| H5 | Cal.com convertit mieux que formulaire | Sprint 1-2 (analytics) |
| H6 | Dossier cyber-assurance accepté par Hiscox/AXA/Generali | Sprint 0 (validation courtiers) |
| H7 | 13/7 suffit en v0.2 | Sprint 2-3 (feedback pilotes) |
| H8 | LTV/CAC &gt; 10 sain | Sprint 10+ après 5 clients |

## Revue OKR & roadmap

- **Revue OKR mensuelle** : fondateur · scoring 0.0-1.0 par KR · ajustement Now/Next/Later
- **Revue trimestrielle** : OKRs Q+1 définis + Anti-roadmap mise à jour
- **Communication externe** : la roadmap publique (egide.fr/roadmap) reste *directionnelle* (« directionnel, non engagement contractuel »)
- **Format public** : Now / Next / Later sans dates dures, sans pourcentages, sans nombres de clients
