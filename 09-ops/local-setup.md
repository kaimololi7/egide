# Local-first setup — Égide v0.2 Y1 lean

> Y1 hébergement 100 % local sur la machine du fondateur · zéro coût cloud.
> Migration Scaleway K8s prévue à partir de Sprint 5+ (Phase 2 roadmap).
> Date : 2026-05-19.

## Pourquoi local-first en Y1

| Critère | Local Y1 | Scaleway K8s Y2+ |
|---|---|---|
| Coût mensuel | 0 € | ~150-500 €/mois |
| Setup initial | 30 min | 1-2 jours (Terraform + Helm + Argo) |
| Démos pilotes | OK (≤ 3 clients) | requis dès le 4ᵉ client |
| Backups | manuels (script) | auto + PITR |
| Observability | locale (Grafana stack) | identique |
| Données client | sur ta machine | Scaleway · chiffré |

→ **Stratégie** : démarrer 100 % local, migrer Scaleway dès **3 clients payants signés**.

## Prérequis

| Outil | Version min | Install (macOS) |
|---|---|---|
| Docker Desktop | 4.30+ | `brew install --cask docker` |
| Node.js | 20.18+ | `brew install node@20` |
| pnpm | 9.12+ | `corepack enable && corepack prepare pnpm@9.12.0 --activate` |
| Go | 1.25+ | `brew install go` |
| uv | 0.5+ | `brew install uv` |
| Postgres CLI | 17 | `brew install libpq` |
| RAM minimum | 16 Go (32 Go recommandé pour le profile `full`) | — |

## Quickstart (5 min)

```bash
cd ~/projects/egide

# 1. Bring up le noyau (PG · Redis · NATS · MinIO · Ollama)
docker compose up -d

# 2. Vérifier
docker compose ps
# postgres healthy, redis healthy, nats healthy, minio healthy, ollama running

# 3. Pull un modèle LLM local (~4 GB · 1-2 min sur fibre)
docker compose exec ollama ollama pull mistral:7b-instruct

# 4. Initialiser MinIO (créer buckets Égide)
docker compose exec minio mc alias set local http://localhost:9000 egide_admin egide_local_only
docker compose exec minio mc mb local/egide-evidence local/egide-backups local/egide-reports

# 5. Tester Postgres
psql -h localhost -U egide_admin -d egide -c "SELECT version();"
```

## Profiles Docker

```bash
# Noyau seulement (~3 Go RAM)
docker compose up -d

# + OSS Égide v0.2 (Vaultwarden, Authentik, GoPhish, ClickHouse) — +5 Go RAM
docker compose --profile oss up -d

# + Observability (Loki, Prometheus, Tempo, Grafana, Sentry) — +4 Go RAM
docker compose --profile obs up -d

# Tout (~15 Go RAM, profile `full`)
docker compose --profile full up -d
```

## Services exposés localhost

| Service | URL | Credentials defaut |
|---|---|---|
| Postgres | `postgres://egide_admin:egide_local_only@localhost:5432/egide` | dans `.env` |
| Redis | `redis://localhost:6379` | — |
| NATS | `nats://localhost:4222` + monitoring `http://localhost:8222` | — |
| MinIO API | `http://localhost:9000` | egide_admin / egide_local_only |
| MinIO Console | `http://localhost:9001` | egide_admin / egide_local_only |
| Ollama | `http://localhost:11434` | — |
| Vaultwarden | `http://localhost:8200` (profile oss) | invite-only · admin token dans `.env` |
| Authentik | `http://localhost:9300` (profile oss) | `akadmin` / défini setup wizard |
| GoPhish admin | `http://localhost:3333` (profile oss) | `admin` / `gophish` (changer !) |
| ClickHouse | `http://localhost:8123` (profile oss) | default / aucun MDP local |
| Grafana | `http://localhost:3001` (profile obs) | admin / egide_local_only |
| Loki | `http://localhost:3100` (profile obs) | — |
| Prometheus | `http://localhost:9090` (profile obs) | — |
| Sentry | `http://localhost:9500` (profile obs) | setup wizard |

## Variables d'environnement

Créer `.env` à la racine (jamais commité, dans `.gitignore`) :

```bash
# Postgres
POSTGRES_PASSWORD=changeme_local_only_min_16chars

# MinIO (S3-compatible)
MINIO_ROOT_USER=egide_admin
MINIO_ROOT_PASSWORD=changeme_local_only_min_16chars

# Vaultwarden admin
VAULT_ADMIN_TOKEN=$(openssl rand -hex 32)
VAULT_DOMAIN=http://localhost:8200

# Authentik
AUTHENTIK_DB_PASSWORD=changeme_local_only
AUTHENTIK_SECRET_KEY=$(openssl rand -hex 32)

# Grafana
GRAFANA_PASSWORD=changeme_local_only

# Sentry
SENTRY_SECRET_KEY=$(openssl rand -hex 32)
```

## Mode dégradé LLM (zéro coût Y1)

Pas de Mistral La Plateforme tant que pas de pilote payant. **Ollama local uniquement** :

```ts
// dans @egide/llm-router
const provider = env.EGIDE_ENV === 'local' ? 'ollama' : 'mistral';
// ollama: http://localhost:11434 · model: mistral:7b-instruct
```

Performance Ollama sur MacBook M2/M3 :
- Mistral 7B : ~25 tokens/sec · acceptable pour traduire alertes
- Mistral 7B Q4 : ~50 tokens/sec si tu acceptes la qualité légèrement moindre

Quand on signe le 1er client payant Sérénité, on bascule sur Mistral La Plateforme (300 € premier mois suffit).

## Backups locaux (manuel · cron quotidien)

```bash
# Script à créer : deploy/scripts/backup-local.sh
#!/usr/bin/env bash
set -euo pipefail
DATE=$(date +%Y%m%d-%H%M%S)
BACKUP_DIR=~/egide-backups/$DATE
mkdir -p "$BACKUP_DIR"

# Postgres
docker compose exec -T postgres pg_dump -U egide_admin egide > "$BACKUP_DIR/egide.sql"

# MinIO buckets vers ~/egide-backups/$DATE/minio/
docker compose exec -T minio mc mirror local/egide-evidence /backups/egide-evidence
# (avec un volume monté sur /backups)

# Garde 30 derniers backups
ls -1t ~/egide-backups | tail -n +31 | xargs -I{} rm -rf ~/egide-backups/{}
```

Ajout crontab :

```bash
crontab -e
# Backup quotidien à 2h
0 2 * * * cd ~/projects/egide && bash deploy/scripts/backup-local.sh
```

## Stop / clean

```bash
# Stop sans supprimer les données
docker compose down

# Stop + supprimer toutes les données (DANGER)
docker compose down -v

# Inspecter les logs d'un service
docker compose logs -f postgres
docker compose logs -f ollama
```

## Migration vers Scaleway K8s (Sprint 5+)

Quand 3 clients payants signés :

1. Provisionner Scaleway Kapsule (cluster K8s + Managed PG + Managed Redis)
2. Provisionner OVH Cloud Object Storage (sauvegardes)
3. Configurer Helm chart `deploy/helm/` (déjà préparé v0.1, à adapter v0.2)
4. ArgoCD sync depuis le repo
5. Migration des données : `pg_dump` local → restore Scaleway · `mc mirror` MinIO → OVH S3
6. Bascule DNS `egide.fr` → Scaleway Edge
7. Backup local conservé 90 j en parallèle (revert facile si bug)

Cette migration est documentée dans `docs/migration-local-to-scaleway.md` (à écrire Sprint 4).

## Coût estimé

| Phase | Coût mensuel |
|---|---|
| Y1 local · 0-3 pilotes | **0 €** infra · ~50 €/mois Cal.com + Mistral test |
| Y2 Scaleway · 4-20 clients | ~250 €/mois (cluster K8s + managed PG/Redis) |
| Y3 Scaleway · 20-100 clients | ~800 €/mois (auto-scale + replicas) |

## Risques local-first

| Risque | Mitigation |
|---|---|
| Machine fondateur indisponible (panne, vol) | Backups quotidiens vers disque externe chiffré + Time Machine Apple |
| Données pilote sensibles sur machine perso | Disque FileVault chiffré · MFA WebAuthn obligatoire login |
| Performance limitée (Ollama 25 tk/s) | OK pour 3 pilotes max · accélérer vers Mistral cloud dès 1er client payant |
| Pas de SLA (machine off le week-end) | OK Y1 (3 pilotes acceptent) · migration Scaleway dès SLA 24/7 promis |
| Démo client en visio depuis localhost | Tunnel ngrok ou Cloudflare Tunnel temporaire (token gratuit) |

## Sécurité local-first

- **FileVault** activé sur la machine fondateur
- **MFA WebAuthn** obligatoire (Yubikey + Touch ID)
- **VPN WireGuard** activé si manipulation données client en mobilité (café, train)
- **Backups chiffrés** (`gpg --symmetric`) sur disque externe + cloud perso (iCloud OK · pas Dropbox)
- **Audit log local** dans `~/egide-backups/audit.log` (qui a démarré quel service, quand)
- **Aucune donnée client en clair** hors machine FileVault

## Quand migrer ? Critères durs

Migrer vers Scaleway K8s dès **un seul** des critères suivants atteint :
- 3 clients payants Sérénité signés
- 1 client demande un SLA 24/7
- &gt; 16 Go de données client sur le disque local
- Demande explicite d'audit ANSSI / DPO externe / assureur

Sinon : on reste local et on économise 250-800 €/mois pour financer le développement.
