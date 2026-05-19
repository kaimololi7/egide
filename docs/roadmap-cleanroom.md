---
date: 2026-05-19
tags: [roadmap, cleanroom, pivot, egide-v0.2]
status: draft
---

# Roadmap Cleanroom — Égide v0.2

> Repartir au propre.
> Pivot TPE/PME 1-100 non-tech.
> Stack 100 % Égide + OSS interconnectés.
> Zéro logiciel payant revendu (au moins jusqu'à v0.3).

## Cap stratégique

| Axe | Décision |
|---|---|
| Persona | Dirigeant TPE/PME française 1-100 personnes, **non-tech** |
| Offre commerciale | Essentiel 19 €/poste · Sérénité 29 €/poste · Direction +149 €/mois |
| Stack logiciels | **14 services Égide natifs** + **12 OSS hébergés** par nous · **0 payant** revendu pour v0.2 |
| SOC | Humain · Paris · 13 h / 7 j (24/7 à terme) |
| Souveraineté | Hébergement EU (Scaleway / OVH) · option air-gappable Enterprise plus tard |
| Licensing | AGPL-3.0 core conservée |

**Conséquence** : les services qu'on annonçait via revente payante (Vade, KnowBe4, 1Password Business, Veeam M365, Tailscale) sont remplacés par leur équivalent OSS, ou différés à v0.3.

---

## 1. Inventaire — Ce qu'on garde, archive, ou jette

Audit du repo `~/projects/egide` au 2026-05-19 (v0.1.0 taguée).

### À garder tel quel ✅

Fondations techniques saines, alignées avec le nouveau cap :

| Composant | Pourquoi le garder |
|---|---|
| `packages/messaging` | NATS JetStream typé Zod · cross-language · fondation événements |
| `packages/db` (Drizzle + 3 migrations) | Schéma de base · à **étendre** pour packs métier + tenants TPE |
| `packages/llm-router` (Anthropic + Mistral + Ollama) | Routeur multi-provider · à **bridger en privacy-first** (Mistral + Ollama only) |
| `agents/common` (CircuitBreaker + HallucinationGuard + 27 tests) | Réutilisable tel quel pour le nouvel orchestrateur |
| `services/extractor` (Docling + pypdf + MarkItDown) | Utile pour parser les docs client à l'audit gratuit |
| `apps/api` (Bun + Hono + tRPC + Better-Auth + RLS) | Fondation API solide · à **étendre** avec 5 nouveaux contextes |
| `apps/landing-v2` | C'est notre vitrine — déjà alignée TPE non-tech |
| `deploy/docker/compose.yaml` (PG + ClickHouse + Redis + NATS + MinIO) | Stack dev locale parfaite |
| `deploy/helm/` (chart v0.1.0 + 5 deployments) | Fondation production K8s |
| CI/CD `.github/workflows/` (full-strict SDLC) | Pipeline mature — à garder |
| Threat models `docs/threat-models/` (multi-tenant, api-gateway, llm-router, edge-agent) | À conserver |

### À refactoriser / réorienter 🔧

Existent mais doivent changer de mission :

| Composant | Mission v0.1 (ancien) | Mission v0.2 (nouveau) |
|---|---|---|
| `services/validator` (25 règles Go) | Valider la pyramide générée pour le client | **Usage interne uniquement** : valider les packs métier Égide avant déploiement |
| `services/compiler` (Rego MVP + Ansible) | Vendu au client pour compiler ses policies | **Usage interne** : générer Ansible playbooks de déploiement à partir des packs |
| `agents/compliance` (super-agent + 5 tools) | Generate pyramid for client | **Convertir** : tool `analyze_audit_doc` + `generate_recommendations` |
| `agents/orchestrator` (state machine) | Pipeline J1 generate-pyramid | **Adapter** : state machine pour déploiement (audit → matchmake → deploy → onboard) |
| `apps/web` dashboard | Tenant dashboard GRC complet | **Refondre UX dirigeant** : 17 pages déjà prototypées dans `landing-v2/src/app/demo` |
| `apps/cli` | Outil client first-class | **Outil interne Égide** pour l'équipe SOC à Paris uniquement |
| `packages/oscal` | Export SSP client | **Usage interne** pour générer rapports auditeur |
| `packages/policy-targets` | Types compiler client | **Renommer** `@egide/policy-runtime` · usage interne uniquement |
| `packages/ui` (8 composants signature) | `<CascadeNode>`, `<AnchorChip>`, `<RegoSyntax>` orientés GRC | **Refondre 6** : `<ServiceCard>`, `<AlertChip>`, `<ProofTrail>`, `<DeploymentTimeline>`, `<TenantHealthBar>`, `<SoftwareGrid>` |

### À archiver / supprimer 🗑

Plus aligné avec le nouveau cap. Geler ces parties dans une branche `archive/v0.1-grc-pivot`, ne plus toucher dans `main` :

| Composant | Raison |
|---|---|
| `apps/landing` (v1 sovereign-green) | Remplacé par landing-v2 |
| `docs/gtm/onepager-v2/`, `onepager-v3/`, `onepager-v5/`, `landing-v1/`, `landing-proposals/`, `market-research/`, `design-directions/` | Travaux GTM obsolètes — garder seulement `landing/` et `onepager-v4/` |
| `docs/adr/013-mvp-persona.md` (RSSI ETI 50-500) | Remplacé par ADR 020 |
| `docs/adr/005-policy-as-code-multi-target.md` (Rego/Ansible/Kyverno client-facing) | Devient ADR 022 (compilation usage interne) |
| `ontologies/clusters/*.yaml` (10 clusters GRC complets) | Hors scope TPE — réutiliser **2-3 clusters** (incident-management, business-continuity) intégrés aux packs métier |
| `STATUS.md` (591 lignes pivot ETI) | Réécrire entièrement aligné v0.2 |
| Anciens skills `.claude/skills/iso27001-2022.md`, `nis2-directive.md`, `dora-regulation.md`, `iso9001-2026.md` | Trop ETI · garder seulement les essentiels (RGPD, NIS2 light, ANSSI) |
| Édition Enterprise air-gappable (mention partout) | Reporter post-v0.3 (focus B2B SaaS d'abord) |
| Édition Professional (multi-target Kyverno/CIS/AWS Config) | Reporter post-v0.3 |
| Workspace `apps/api`/contextes `pyramid`, `governance` orientés GRC client | Renommer `compliance` → `audit-doc-helper`, supprimer `pyramid` et `governance` exposés |
| Tests `tests/eval/` (50 clf + 10 gen + 15 coh fixtures) | Hors scope (génération de pyramide) — archive |
| Dependencies `framer-motion` (jamais utilisée) | Supprimer |
| `favicon.svg.new`, `docs/explainers/`, `docs/legal/trademark-filing-guide.md` | Cleanup divers |

---

## 2. Catalogue logiciels v0.2 — 14 Égide + 12 OSS + **0 payant**

### Services Égide à développer (14)

| # | Composant Égide | Pilier | Rôle |
|---|---|---|---|
| E01 | Dashboard dirigeant | Plateforme | Site web · vue agrégée 5 piliers · rapports |
| E02 | Portail collaborateur | Plateforme | Web · espace personnel salarié · signalement |
| E03 | App mobile dirigeant | Plateforme | iOS/Android · résumé quotidien · push critiques |
| E04 | Égide Agent | Edge | Go binary Lin/Win/Mac · posture · FIM · network |
| E05 | Égide Mail Plugin | Pilier 1 | Extension Outlook/Gmail · bouton « signaler ce mail » |
| E06 | Égide Identity Workflow | Pilier 2 | Onboarding/offboarding 1 clic · provisioning automatisé |
| E07 | Égide Restore Orchestrator | Pilier 3 | Test mensuel auto de restauration · KPI fiabilité |
| E08 | Égide BCM Templates | Pilier 3 | Générateur PRA personnalisé par secteur |
| E09 | Égide Learning | Pilier 4 | Catalogue e-learning 18 modules · scoring · gamification |
| E10 | Égide HR Sec Workflow | Pilier 4 | Onboarding sécurité automatique nouveaux salariés |
| E11 | Égide GRC Suite | Pilier 5 | PSSI · EBIOS RM · RGPD · NIS2 · audit interne |
| E12 | Égide Cyber-Insurance Generator | Pilier 5 | Génère dossier cyber-assurance auto depuis télémétrie |
| E13 | Égide COMEX Reporter | Pilier 5 | Rapport mensuel 1 page LLM-généré pour dirigeant |
| E14 | Égide Access Review | Pilier 5 | Revue trimestrielle automatisée des accès |

### OSS hébergés par Égide (12)

| # | OSS | Pilier | Licence | Rôle |
|---|---|---|---|---|
| O01 | **Wazuh** | 1 | GPLv2 | SIEM + EDR + collecte alertes postes |
| O02 | **Suricata** | 1 | GPLv2 | IDS/IPS réseau · règles ET Open |
| O03 | **AdGuard Home** | 1 | GPLv3 | Filtrage DNS · liste blocage |
| O04 | **Rspamd** | 1 | Apache 2.0 | Anti-spam/phishing email (vs Vade payant) |
| O05 | **Vaultwarden** | 2 | AGPLv3 | Coffre-fort MDP (Bitwarden compat) |
| O06 | **Authentik** | 2 | MIT | SSO + MFA · OIDC/SAML |
| O07 | **WireGuard** | 2 | GPLv2 | VPN cross-platform |
| O08 | **Teleport Community** | 2 | AGPLv3 | PAM admin · bastion SSH/K8s |
| O09 | **Restic** | 3 | BSD-2 | Sauvegarde chiffrée incrémentale |
| O10 | **GoPhish** | 4 | MIT | Faux phishing + reporting |
| O11 | **GLPI** | 5 | GPLv3 | Inventaire IT + gestion parc |
| O12 | **Headwind MDM** | 1 | Apache 2.0 | MDM mobile Android (iOS Apple Business Manager direct) |

### Services différés (était payant en v0.2 pricing) ⏸

| Service ancien (payant) | Décision v0.2 | Remplacement |
|---|---|---|
| Microsoft Defender for Business | Hors scope · le client garde sa licence M365 | — |
| Vade for M365 | Différé v0.3 | **Rspamd** OSS (qualité ~75 % vs Vade ~95 %) |
| 1Password Business | Différé v0.3 | **Vaultwarden** OSS (Bitwarden compat) |
| Veeam Backup M365 | **Retiré de Sérénité v0.2** | Différé v0.3 — pas d'OSS mature pour M365 |
| KnowBe4 packs avancés | Différé v0.3 | **GoPhish + Égide Learning** (contenu interne) |
| Tailscale | Hors scope | **WireGuard** suffit |
| Yousign signature électronique | Différé v0.3 | **Égide simple eSign** natif (court terme) |
| Constella / HIBP Pro (Dark Web) | **Retiré Sérénité v0.2** | API HIBP gratuite (rate-limitée, mais ok pilote) |

→ **Impact pricing v0.2** : Sérénité passe de 29 € à **25 €/poste** (retrait Veeam M365 + KnowBe4 ≈ 5 € de coût en moins). Marge brute Sérénité Y1 monte à **44 %** (vs 28 % avec payants).

---

## 3. Roadmap par phases — 26 semaines

```
SEM 1-2    SEM 3-6      SEM 7-10     SEM 11-16   SEM 17-22   SEM 23-26
┌────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│ PHASE 0│ │ PHASE 1  │ │ PHASE 2  │ │ PHASE 3 │ │ PHASE 4 │ │ PHASE 5 │
│ Clean  │ │ Founda-  │ │ Stack    │ │ Services│ │ Surfaces│ │ Pilotes │
│ archive│ │ tions    │ │ OSS      │ │ Égide   │ │ user    │ │ + v0.2  │
└────────┘ └──────────┘ └──────────┘ └─────────┘ └─────────┘ └─────────┘
```

### Phase 0 — Cleanup & archive (semaines 1-2)

**Objectif** : repo propre, ADRs alignés, périmètre figé.

| Action | Livrable | Critère de succès |
|---|---|---|
| Tag git `archive-v0.1.0-grc-pivot` sur HEAD actuel | Tag pushed | `git show archive-v0.1.0-grc-pivot` OK |
| Créer branche `cleanroom` depuis `archive-v0.1.0` | Branche pushed | CI passe sur cleanroom |
| Supprimer `apps/landing` v1, `tests/eval/`, `ontologies/clusters` (sauf 2-3) | PR `chore: cleanroom phase 0 — remove obsolete` | `pnpm typecheck && pnpm lint` ✅ |
| Supprimer ADRs obsolètes (005 amendement, 013) → marquer `superseded by ADR 020/022` | PR `docs: supersede ADRs 005/013` | Markdown headers OK |
| Réécrire `CLAUDE.md` (cap TPE non-tech, OSS-only, 0 payant) | New CLAUDE.md | < 200 lignes, no GRC jargon |
| Réécrire `STATUS.md` minimal (état réel v0.2 init) | New STATUS.md | < 100 lignes |
| Réécrire `README.md` aligné TPE non-tech | New README | Investisseur peut lire en 2 min |
| Graver **ADR 020** « Re-target TPE non-tech 1-100, persona dirigeant » | `docs/adr/020-retarget-tpe-non-tech.md` | Reviewed, dated |
| Graver **ADR 021** « Plateforme orchestratrice multi-vendor » | `docs/adr/021-orchestrator-platform.md` | Reviewed, dated |
| Graver **ADR 022** « OSS-first, payants différés v0.3 » | `docs/adr/022-oss-first-strategy.md` | Reviewed, dated |
| Graver **ADR 023** « Service humain SOC Paris 13/7 → 24/7 » | `docs/adr/023-soc-paris-model.md` | Reviewed, dated |

### Phase 1 — Fondations refondues (semaines 3-6)

**Objectif** : schéma DB v0.2, sujets NATS v0.2, scaffolds nouveaux services.

| Action | Livrable |
|---|---|
| Migration Drizzle `0004_v0.2_tenants_tpe.sql` : tables `tpe_clients`, `business_packs`, `deployments`, `software_instances`, `alerts_normalized`, `audit_runs` + RLS | Migration + down · `psql` validé |
| Refonte sujets NATS : `egide.v1.alert.*`, `egide.v1.posture.*`, `egide.v1.deploy.*`, `egide.v1.report.*`, `egide.v1.audit.*` | Update `packages/messaging/src/subjects.ts` + Zod schemas |
| Scaffolds Go : `services/matchmaker`, `services/deployer`, `services/normalizer` | `go work sync` ✅ · `go build ./...` ✅ |
| Scaffolds Python : `services/translator`, `services/reporter` | `uv sync` ✅ |
| Configuration multi-tenant K8s (namespace per tenant ou multi-tenant app-level) | Décision ADR 024 |
| Refonte `apps/api` contexts : retirer `pyramid` et `governance`, ajouter `matchmaker`, `deployment`, `audit-doc-helper`, `tenant-onboard` | Routers tRPC + tests |
| `apps/api` : retirer endpoint `/v1/llm/complete` orienté pyramid drafting, le réutiliser pour `translator` | tRPC updated |
| LLM router : forcer mode `local`/`mistral-sovereign` par défaut (pas d'Anthropic en prod tenant) | `EGIDE_AI_MODE=mistral` |

### Phase 2 — Déploiement OSS hébergés (semaines 7-10)

**Objectif** : les 12 OSS tournent sur Scaleway K8s, accessibles via Égide API.

| Semaine | OSS déployés | Connecteur Égide |
|---|---|---|
| 7 | Wazuh manager + indexer + dashboards (Helm) · Authentik | `services/integrations/wazuh` (Go) |
| 8 | Vaultwarden · WireGuard · Suricata | `services/integrations/vaultwarden`, `wireguard`, `suricata` |
| 9 | Restic + S3 OVH + GoPhish · GLPI | `services/integrations/restic`, `gophish`, `glpi` |
| 10 | AdGuard Home · Teleport Community · Rspamd · Headwind MDM | `services/integrations/adguard`, `teleport`, `rspamd`, `headwind` |

**Convention** : chaque connecteur expose une interface uniforme `Integration` (Go) avec `Configure(tenantId)`, `Status()`, `IngestAlerts()`. Les alertes vont dans NATS sous le sujet `egide.v1.alert.<source>` normalisé en JSON Schema.

**Critères de fin de phase** :
- Les 12 OSS sont accessibles via Helm + déployables en 1 commande
- Multi-tenancy validée (1 instance Wazuh hébergeant 3 tenants test sans fuite)
- Métriques Prometheus + traces OTel sur chaque connecteur

### Phase 3 — Services Égide natifs (semaines 11-16)

**Objectif** : les 14 services Égide sont fonctionnels et interconnectés.

| Sem | Service | Stack | Détail |
|---|---|---|---|
| 11 | **matchmaker** | Go | Input `{secteur, taille, M365?, NAS?, mobile?, télétravail?}` → output `{pack, software_list, ansible_vars}` |
| 11 | **deployer** | Go | Reçoit le plan matchmaker → génère playbook Ansible → signe Ed25519 → push via NATS `egide.v1.deploy.command` |
| 12 | **normalizer** | Go | Consomme `egide.v1.alert.*` (Wazuh, Suricata, Rspamd, GoPhish) → JSON Schema unifié `alert_normalized.v1` |
| 12 | **translator** | Python PydanticAI | Prend alerte normalisée → résume en langage dirigeant + recommande action |
| 13 | **reporter** | Python | Génère COMEX mensuel 1 page + dossier cyber-assurance + rapport NIS2 |
| 13 | **Égide Mail Plugin** | TS / WebExt | Extension Outlook/Gmail · bouton « signaler » → API |
| 14 | **Égide Identity Workflow** | TS / API | Onboard/offboard 1 clic · provision Authentik + Wazuh + Vault + WireGuard simultanément |
| 14 | **Égide Restore Orchestrator** | Go | Schedule mensuel test Restic restore → publish KPI |
| 15 | **Égide GRC Suite** | Python + LLM | Templates PSSI/EBIOS/RGPD/NIS2 × 5 secteurs · 100 % auto |
| 15 | **Égide Learning** | TS + Next.js | 18 modules e-learning · scoring · gamification |
| 16 | **Égide Cyber-Insurance Generator** | Python | Auto-renseigné depuis télémétrie OSS · template assureur (Hiscox/AXA/Generali) |
| 16 | **Égide COMEX Reporter** | Python + LLM | Synthèse 1 page mensuelle dirigeant |

**Critère de fin Phase 3** : un client fictif (Acme Cabinet d'avocats, 12 postes) peut faire le parcours complet :
1. Audit gratuit → recommendations
2. Signature contrat → matchmaker propose pack juridique + stack
3. Deployer push Ansible → 12 postes équipés OSS
4. Normalizer agrège alertes en temps réel
5. Translator produit la 1ère alerte dirigeant en langage business
6. Reporter génère le COMEX du mois

### Phase 4 — Surfaces utilisateur (semaines 17-22)

**Objectif** : les 3 surfaces (dashboard dirigeant + portail collab + app mobile) sont prod-ready.

| Sem | Surface | Action |
|---|---|---|
| 17-18 | **Dashboard dirigeant** (apps/web) | Refondre les 17 pages déjà prototypées dans `landing-v2/src/app/demo/` · les wirer à la vraie API tRPC · supprimer la stack `<RegoSyntax>`/`<CascadeNode>` GRC |
| 19-20 | **Portail collaborateur** (apps/web ou nouvelle app `apps/portal`) | Auth Authentik · 5 écrans : statut perso, formations Égide Learning, bouton SOS, charte signée, sessions actives |
| 21 | **App mobile dirigeant** (PWA d'abord) | Réutiliser `landing-v2/src/app/demo/dirigeant` · push notif via OneSignal self-hosted |
| 22 | **Égide Agent** Go binary | Phase 1 ADR 019 · port du code aegis · packaging nfpm `.deb` + `.rpm` + `.msi` |

### Phase 5 — Pilotes Paris (semaines 23-26)

**Objectif** : 3 pilotes signés, 1 client payant à J+90.

| Sem | Activité | Cible |
|---|---|---|
| 23 | Pré-vente 3 audits gratuits via réseau Paris + LinkedIn | 3 audits planifiés |
| 24 | Audit + déploiement pilote n°1 (cabinet d'avocats) | < 48 h |
| 25 | Audit + déploiement pilote n°2 (clinique 30 postes) | < 48 h |
| 26 | Audit + déploiement pilote n°3 (commerce 25 postes) | < 48 h |
| 26 | Signature 1er contrat payant Sérénité | ARR initial ~15 K€ |

**Critères de fin** :
- 3 témoignages écrits signés
- Temps déploiement < 48 h mesuré
- 0 incident bloquant en 30 j post-déploiement
- 1er contrat payant signé

---

## 4. ADRs à graver — calendrier

| ADR | Sujet | Phase | Statut |
|---|---|---|---|
| 020 | Re-target TPE non-tech 1-100 | P0 sem 1 | À écrire |
| 021 | Plateforme orchestratrice multi-vendor | P0 sem 1 | À écrire |
| 022 | OSS-first · payants différés v0.3 | P0 sem 2 | À écrire |
| 023 | Service humain SOC Paris 13/7 → 24/7 | P0 sem 2 | À écrire |
| 024 | Multi-tenancy : namespace K8s vs app-level | P1 sem 5 | À écrire |
| 025 | Standardisation interface `Integration` (Go) pour OSS connecteurs | P2 sem 7 | À écrire |
| 026 | Schéma `alert_normalized.v1` (JSON Schema unifié) | P3 sem 12 | À écrire |
| 027 | Stratégie de packaging Égide Agent (nfpm) | P4 sem 22 | À écrire |
| 028 | Politique de release / versioning post-v0.2 (semver + canary) | P5 sem 26 | À écrire |

**ADRs amendées/superseded** :
- ADR 005 (Policy-as-Code multi-target) → superseded par 022
- ADR 013 (MVP persona ETI) → superseded par 020
- ADR 015 § stack/CLI → amendement P0

---

## 5. Stack technique v0.2 — décisions firmes

| Couche | Choix | Anti-choix justifié |
|---|---|---|
| Frontend | Next.js 15 + Tailwind v4 + React 19 RC | Pas de Remix · Vite SSG pour landing seulement |
| API | Bun + Hono + tRPC + Better-Auth + Drizzle | Pas d'Express, pas de Fastify |
| Services | Go (matchmaker, deployer, normalizer, integrations) | Pas de Rust à ce stade (équipe trop petite) |
| AI workers | Python + PydanticAI + Instructor + **Mistral OR Ollama only** | **Pas d'Anthropic en prod tenant** (sovereign-first) |
| LLM router | `@egide/llm-router` extending only **Mistral La Plateforme + Ollama + vLLM** en prod tenant | Anthropic en dev/staging Égide seulement |
| Bus events | NATS JetStream | Pas Kafka, pas Temporal |
| DB | Postgres 17 + pgvector | Pas Neo4j, pas Elasticsearch |
| Audit lake | ClickHouse | Pas Snowflake |
| Object storage | OVH Cloud Object Storage | Pas AWS S3 (sovereignty) |
| Cache | Redis 7 | Pas Memcached |
| Auth | Better-Auth + argon2id | Pas Auth0, pas Supabase |
| Container | Docker + Helm + Scaleway Kapsule K8s | Pas ECS, pas Fargate |
| Observability | OpenTelemetry Collector + Grafana stack auto-hébergé | Pas Datadog, pas New Relic |
| IaC | Terraform pour Scaleway + Helm | Pas Pulumi |
| CI/CD | GitHub Actions full-strict (déjà OK) | — |
| Edge agent | Go statique CGO=0 + systemd hardenée | — |

---

## 6. Métriques de succès v0.2 (T0 + 26 semaines)

| Métrique | Cible v0.2 |
|---|---|
| Services Égide livrés | 14 / 14 |
| OSS hébergés | 12 / 12 |
| Connecteurs Go fonctionnels | 12 / 12 |
| Surfaces user prod-ready | 3 / 3 (dashboard · portail · mobile PWA) |
| Pilotes déployés | 3 / 3 |
| Client payant signé | 1+ Sérénité |
| Temps déploiement médian | < 48 h |
| ADRs gravées | 9 nouvelles |
| Tests passés (CI) | 100 % |
| Coverage code services | > 70 % |
| Trésorerie consommée Y1 | < 85 K€ (cible Lean) |

---

## 7. Risques identifiés et mitigations

| Risque | Mitigation |
|---|---|
| **Sous-estimation du temps de bootstrapping OSS multi-tenant** (Wazuh notamment) | Phase 2 prévue 4 sem · si glissement, prioriser Wazuh + Suricata + Vaultwarden seulement, différer Headwind/Teleport/Rspamd à Phase 3 |
| **Marge Sérénité fragile** si SOC analyst sous-utilisé | Embaucher 1 SOC freelance 30 h/sem · pas un CDI tant que < 25 clients |
| **Égide Agent (Go) repart de zéro** alors qu'aegis existe | Reprendre aegis-platform/edge/endpoint-agent en lecture seule · porter ~2 900 LOC |
| **Pilotes refusent OSS non-marque connue** (Wazuh, Vaultwarden) | Marketing : ne pas mentionner le nom des OSS au client · « notre logiciel de coffre-fort » |
| **Conformité ANSSI/CNIL sur l'utilisation d'OSS** | Aucun risque légal · OSS = standard ANSSI · documenter les versions pinées |
| **Bus factor fondateur** | Recruter 1 senior dès 15 clients (pas 25) |

---

## 8. Décisions à prendre cette semaine (avant Phase 0)

- [ ] **Confirmer le repo cible** : reset `main` sur `cleanroom` ou nouveau repo `egide-v0.2` ?
- [ ] **Confirmer suppression `apps/landing` v1** (oui par défaut)
- [ ] **Confirmer suppression `tests/eval/` et `ontologies/clusters`** (oui par défaut, garder 2-3 ontologies réutilisables)
- [ ] **Confirmer la décision LLM** : Mistral La Plateforme + Ollama uniquement, pas d'Anthropic en prod tenant
- [ ] **Confirmer le pricing v0.2** : Sérénité passe à 25 € (retrait payants Veeam/KnowBe4) ou rester à 29 € (et inclure marge OSS supplémentaire) ?
- [ ] **Confirmer la cible Phase 0** : 2 semaines OK ou compresser à 1 ?
- [ ] **Confirmer le nom du tag d'archive** : `archive-v0.1.0-grc-pivot` ou `v0.1.0-archive` ?

---

> **Esprit de la roadmap.**
> On garde la rigueur architecturale (hexagonal selective, NATS typé, RLS multi-tenant, threat models, CI full-strict).
> On change la cible (TPE non-tech, pas RSSI ETI).
> On simplifie le moat (orchestration OSS + service humain, pas génération AI de pyramide).
> On réduit le périmètre commercial (0 payant revendu pour v0.2) pour boucler 1 client payant en 26 semaines.
