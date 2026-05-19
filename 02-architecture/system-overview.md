# System Overview — Égide v0.2

> Vue d'ensemble lisible en 5 minutes par un nouvel arrivant.
> Date : 2026-05-19.

## C4 — Niveau 1 : Context

Qui interagit avec le système ?

```
┌─────────────────┐       ┌───────────────────┐       ┌──────────────────────┐
│ Marc Bertin     │       │                   │       │ M365 / Google Workspace│
│ dirigeant TPE   │──────▶│   ÉGIDE Platform  │──────▶│ (client tenant)        │
│ (web + mobile)  │       │   (SaaS souverain │       └──────────────────────┘
└─────────────────┘       │   Scaleway FR)    │
                          │                   │       ┌──────────────────────┐
┌─────────────────┐       │   ▸ Dashboard     │──────▶│ Mistral La Plateforme│
│ Sophie Lefèvre  │──────▶│   ▸ Portail collab│       │ (LLM EU sovereign)   │
│ salariée        │       │   ▸ App mobile    │       └──────────────────────┘
│ (web + mobile)  │       │   ▸ Égide Agent   │
└─────────────────┘       │   ▸ SOC console   │       ┌──────────────────────┐
                          │                   │──────▶│ S3 OVH Cloud         │
┌─────────────────┐       │                   │       │ (evidence + sauveg.)  │
│ SOC analyste    │──────▶│                   │       └──────────────────────┘
│ Égide (Paris)   │       │                   │
└─────────────────┘       │                   │       ┌──────────────────────┐
                          │                   │──────▶│ CSIRT-FR / CNIL      │
┌─────────────────┐       │                   │       │ (notifications NIS2)│
│ Béatrice Daumas │       │                   │       └──────────────────────┘
│ courtière       │──────▶│                   │
│ cyber-assur.    │       └─────────┬─────────┘       ┌──────────────────────┐
└─────────────────┘                 │                 │ Hiscox / AXA /        │
                                    └────────────────▶│ Generali (cyber-assu) │
                                                      └──────────────────────┘
```

## C4 — Niveau 2 : Containers

Quels sont les gros blocs déployables ?

| Container | Techno | Responsabilité | Stocke quoi ? |
|---|---|---|---|
| **landing-web** | Next.js 15 static export | Marketing public (`egide.fr`) | rien (statique S3+CDN) |
| **survey-web** | Next.js 15 SSR | Wizard questionnaire 7 sections (`egide.fr/audit-gratuit`) | rien (BFF appelle survey-api) |
| **survey-api** | Bun + tRPC (sous-domaine de api-gateway) | Save partial + scoring + génération devis | `survey_responses` PG (RLS par session) |
| **dashboard-web** | Next.js 15 SSR + Server Actions | UI dirigeant (`app.egide.fr`) | rien (BFF appelle api) |
| **portal-web** | Next.js 15 SSR | UI salarié (`portal.egide.fr`) | rien |
| **api-gateway** | Bun + Hono + tRPC + Better-Auth | Auth, rate-limit, routing, 9 bounded contexts | sessions Redis |
| **matchmaker** | Go (hexagonal) | Profil TPE → pack + stack à déployer | rien (lit DB) |
| **deployer** | Go | Génère + push Ansible signés Ed25519 via NATS | rien |
| **normalizer** | Go | Normalise alertes 12 OSS → schéma unifié | rien (lit/écrit ClickHouse) |
| **translator** | Python + PydanticAI | LLM Mistral : alertes → langage dirigeant | rien (log llm_calls) |
| **reporter** | Python + Jinja + LLM | Génère COMEX + cyber-assurance PDF | PDFs S3 |
| **soc-console** | Next.js admin interne | UI analystes Paris | rien |
| **edge-agent** | Go statique (CGO=0) | Sur les postes clients : posture + FIM + network | logs locaux 24 h |
| **integrations**[1..12] | Go (1 binaire par OSS) | Adaptateurs Wazuh, Suricata, Vault, Authentik, etc. | rien |
| **postgres** | Postgres 17 + pgvector | Données opérationnelles + RAG embeddings | PII chiffrée (AES-256 column-level) |
| **clickhouse** | ClickHouse 24.8 | Audit trail + télémétrie alertes | logs immutables |
| **redis** | Redis 7 | Cache LLM + sessions + idempotency keys | rien sensible (TTL court) |
| **nats** | NATS JetStream 2.10 | Bus événements `egide.v1.*` + DLQ | messages éphémères |
| **s3** | OVH Cloud Object Storage | Evidence blobs · PDFs · sauvegardes Restic | chiffré SSE |
| **wazuh** | Wazuh 4.10 (multi-tenant) | SIEM agrégateur + EDR | logs alertes |
| **suricata** | Suricata 7 | IDS/IPS réseau | flow records |
| **authentik** | Authentik 2024.x (per-tenant realm) | SSO + MFA | identités salariés |
| **vaultwarden** | Vaultwarden (Bitwarden compat) | Coffre-fort MDP | mots de passe chiffrés client-side |
| **wireguard** | WireGuard userspace | VPN | configs clients |
| **restic** | Restic 0.18 + repo S3 OVH | Sauvegardes chiffrées dédupliquées | données client chiffrées |
| **gophish** | GoPhish 0.13 | Faux phishing + reporting | campagnes |
| **glpi** | GLPI 11 | Inventaire IT | inventaire parcs |
| **adguard** | AdGuard Home 0.107 | Filtrage DNS | listes blocage |
| **teleport** | Teleport Community 16 | PAM (bastion SSH/K8s) | sessions admin |
| **rspamd** | Rspamd 3 | Anti-spam/phishing email | scores spam |
| **headwind** | Headwind MDM 5 | MDM Android | configs mobiles |

## Flux de données (high level)

### F1 — Onboarding nouveau client (signature → déploiement 48 h)

1. M signe le contrat sur `dashboard-web` (Server Action sécurisée).
2. `api-gateway` crée `tenant`, `pack_id`, `deployment_id` en PG (transaction).
3. `matchmaker` lit le profil tenant + propose pack + stack (recursive CTE).
4. SOC analyste valide le plan dans `soc-console`.
5. `deployer` génère playbook Ansible, signe Ed25519, publie sur NATS `egide.v1.deploy.command.<tenant>.<host>`.
6. `edge-agent` consume la commande, vérifie signature, exécute playbook en dry-run puis apply.
7. `edge-agent` publie `egide.v1.deploy.completed` → `api-gateway` met à jour PG → `dashboard-web` SSE notifie M.

### F2 — Vie quotidienne : alerte critique → arbitrage dirigeant

1. Un OSS (`wazuh`, `suricata`, `rspamd`, …) produit une alerte technique.
2. `integrations/<oss>` consomme et publie sur NATS `egide.v1.alert.<source>.<tenant>`.
3. `normalizer` consomme, normalise au schéma `alert_normalized.v1`, stocke ClickHouse.
4. Si sévérité ≥ critique : `translator` (Python LLM Mistral) traduit en langage dirigeant.
5. `api-gateway` publie une notification SSE vers `dashboard-web` + push PWA (Web Push API).
6. M ouvre `dashboard-web`, arbitre (approuver / rejeter) via Server Action.
7. Si approuver : `deployer` envoie commande remediation au `edge-agent` concerné (gated approval).

### F3 — Rapport mensuel COMEX (cron)

1. Le 1er du mois à 8 h : cron déclenche `reporter` Python.
2. `reporter` agrège les KPI du mois depuis ClickHouse pour chaque tenant.
3. `translator` génère la synthèse 1 page via Mistral (prompt-shielded).
4. `reporter` rend le PDF Jinja, l'upload sur S3 OVH avec URL signée 30 j.
5. E-mail envoyé à M via `api-gateway` (template SES OVH).

## Frontières de confiance

```
[Browser/Mobile] ──┬── [edge CDN OVH] ── [landing-web] ────────┐
                   │                                            │
                   ├── [Cloudflare proxy] ── [dashboard-web]    │
                   │                                            │
                   ├── [Cloudflare proxy] ── [portal-web]       │
                   │                                            │
                   ▼                                            ▼
                                                           ┌─────────────────┐
                                                           │  api-gateway    │  ◀── frontière 1
                                                           │  (Better-Auth)  │       (auth, rate-limit,
                                                           └────┬────────────┘        validation entrée)
                                                                │
                                                                ▼
                                                       NATS (in-cluster) ◀── frontière 2
                                                                │                (mTLS interne,
                                                                ▼                 service-account)
                                          ┌──────────────────────────────────────┐
                                          │ matchmaker · deployer · normalizer   │
                                          │ translator · reporter · integrations │
                                          └────┬─────────────────────────────────┘
                                               │ mTLS TLS 1.3
                                               │ Ed25519 signed payloads
                                               ▼ ◀── frontière 3
                            ┌───────────────────────────────────────┐
                            │ edge-agent (chez le client)           │
                            │ executor gated par approval_requests  │
                            └───────────────────────────────────────┘
                                               │
                                               ▼ ◀── frontière 4
                                          [postes clients]
```

| Frontière | Description | Mitigation principale |
|---|---|---|
| 1 — Internet ↔ api-gateway | Untrusted | TLS 1.3 + Better-Auth + rate-limit + Zod input validation + WAF (Cloudflare) |
| 2 — api-gateway ↔ services internes | Trusted-but-verified | Service-account bearer + NATS mTLS + RLS Postgres systématique |
| 3 — services internes ↔ edge-agent | Untrusted (réseau client) | mTLS TLS 1.3 obligatoire + Ed25519 signed commands + nonce + expiry |
| 4 — edge-agent ↔ poste client | Trusted (host root) | systemd hardenée (NoNewPrivileges, ProtectSystem, SystemCallFilter) |

## Hébergement / régions

| Service | Hébergeur | Région | Comment |
|---|---|---|---|
| Compute (api, services, agents) | **Scaleway Kapsule** (K8s managé) | Paris (`fr-par-1`) | Helm chart `egide/v0.2` |
| Compute DR | Scaleway | Amsterdam (`nl-ams-1`) | À M9, après break-even |
| Postgres | **Scaleway Managed DB** | Paris | Backup 7 j + PITR |
| ClickHouse | **OVH Public Cloud Managed** | Roubaix | Backup S3 quotidien |
| Redis | Scaleway Managed | Paris | |
| S3 | **OVH Cloud Object Storage** | Roubaix + Strasbourg (3-2-1) | Versioning + chiffrement SSE |
| NATS JetStream | Auto-hébergé K8s | Paris | 3 replicas |
| LLM | **Mistral La Plateforme** | Paris | API sovereign FR |
| LLM local fallback | **Ollama** auto-hébergé | Paris | Pour clients air-gappé futurs |
| CDN landing | **OVH Web Cloud** | Edge FR | Cache statique uniquement |
| Mail transactionnel | **OVH Email Pro** | FR | SPF/DKIM/DMARC Égide |

**Données 100 % EU.** Aucun service US dans le chemin critique. Anthropic disponible seulement en dev Égide interne (jamais en prod tenant). Cf. ADR 0004.

Sous-traitants à lister formellement dans `09-ops/subprocessors.md` au Sprint 0.

## Décisions clés (voir `adr/`)

- **ADR-0001** — Utilisation des ADR (MADR) — _Accepté_
- **ADR-0002** — Stack technique : TypeScript + Go + Python — _Accepté_
- **ADR-0003** — Multi-tenancy : namespace K8s per tenant + RLS PG — _Accepté_
- **ADR-0004** — LLM router : Mistral La Plateforme + Ollama (sovereign-only en prod) — _Accepté_
- **ADR-0005** — OSS-first : 0 logiciel payant revendu en v0.2 — _Accepté_
- **ADR-0006** — SOC humain Paris 13/7 → 24/7 (M10) — _Accepté_
- **ADR-0007** — Questionnaire d'onboarding pré-audit (wizard 7 sections, 55 questions) — _Accepté_
- **ADR-0008** — Catalogue d'intégrations clients (OAuth M365/Google + IAM AWS/Azure/GCP + API Proxmox/NAS/Firewall) — _Accepté_

## Liens

- Personas : `../00-discovery/personas.md`
- User stories : `../00-discovery/user-stories.md`
- Threat model : `./threat-model-stride.md`
- Design system : `../01-design/design-system.md`
- Sprint 0 checklist : `../SPRINT-0-CHECKLIST.md`
