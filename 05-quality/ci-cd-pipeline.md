# CI/CD Pipeline — Égide v0.2

> Pipeline GitHub Actions full-strict.
> Aucune merge sans CI verte. Aucun bypass `--no-verify` ni `[skip ci]`.
> Date : 2026-05-19.

## Vue d'ensemble

```
PR ouvert → CI workflow (parallèle) → Branch protection → Merge to main
                                                              │
                                                              ▼
                                                Release Workflow (sur tag SemVer)
                                                              │
                                              ┌───────────────┼───────────────┐
                                              ▼               ▼               ▼
                                       Build multi-arch  cosign sign   Helm push + ArgoCD
                                                              │
                                              ┌──────────────┼──────────────┐
                                              ▼              ▼              ▼
                                          staging       smoke tests    canary 10→50→100 %
```

## Stages CI (`.github/workflows/ci.yml`)

Déclenchement : `pull_request` + `push` sur toutes branches.

| Job | Outil | Timeout | Bloquant si |
|---|---|---|---|
| **lint-ts** | biome lint apps/ packages/ | 2 min | warning |
| **lint-go** | golangci-lint | 3 min | warning |
| **lint-python** | ruff + mypy --strict | 2 min | warning |
| **typecheck-ts** | turbo run typecheck | 2 min | erreur |
| **test-ts** | turbo run test (vitest) | 5 min | échec ou coverage &lt; 80 % |
| **test-go** | `go test -race -cover ./...` | 5 min | échec ou coverage &lt; 80 % |
| **test-python** | uv run pytest | 5 min | échec ou coverage &lt; 80 % |
| **coverage-gate** | codecov 80 % min | 1 min | &lt; 80 % nouveau code |
| **sast-semgrep** | semgrep ci --config=auto | 3 min | HIGH/CRITICAL |
| **sast-gosec** | gosec ./... | 2 min | HIGH/CRITICAL |
| **sast-bandit** | bandit -r services/ agents/ | 2 min | HIGH |
| **sca-osv** | osv-scanner --recursive | 2 min | HIGH/CRITICAL |
| **secrets-gitleaks** | gitleaks detect | 1 min | Any |
| **container-trivy** | trivy fs . | 3 min | HIGH/CRITICAL |
| **a11y-axe** | playwright + @axe-core/playwright | 4 min | Serious/Critical |
| **license-audit** | go-licenses + license-checker + pip-licenses | 2 min | hors allow-list |
| **sbom** | syft scan dir:. -o cyclonedx-json | 1 min | non-bloquant |
| **sonarcloud** | sonar-scanner | 4 min | Quality Gate rouge |

**Concurrence** : jobs en parallèle, `needs:` minimal.
**Cache** : `actions/cache` pnpm + Go modules + uv (cache hit ≥ 70 %).

## Tests E2E (`.github/workflows/e2e.yml`)

Déclenchement : PR labellisée `e2e` OU nightly cron.

- Spin up docker-compose : PG + ClickHouse + Redis + NATS + MinIO
- Migrations Drizzle + seed test
- Démarre apps/api + apps/web mode test
- Playwright tests : 3 parcours critiques
- Capture screenshots + vidéos sur échec

## Release Workflow (`.github/workflows/release.yml`)

Déclenchement : push d'un **tag SemVer** (`v0.2.0`).

```yaml
permissions:
  contents: read
  id-token: write   # OIDC pour cosign keyless
  packages: write   # GHCR push
```

| Étape | Action |
|---|---|
| build | Docker buildx multi-arch amd64 + arm64 |
| sign | cosign sign --yes ghcr.io/egide-io/&lt;svc&gt;@&lt;digest&gt; |
| sbom | syft + cyclonedx-spec ; attestation via cosign attest |
| helm | helm lint + kubeconform + push chart sur charts.egide.fr |
| deploy-staging | ArgoCD sync staging |
| smoke-staging | Playwright smoke tests sur staging |
| approval | GitHub environments manual approval |
| deploy-prod-canary | ArgoCD canary 10 % |
| deploy-prod-50 | + 50 % si 0 erreur sur 5 min |
| deploy-prod-100 | + 100 % si 0 erreur sur 10 min |
| rollback-auto | ArgoCD rollback si error rate 5xx &gt; 1 % sur 5 min |
| announce | Release notes auto + Slack |

## Branch protection (`main`, `cleanroom`)

- ✅ Require PR reviews (≥ 1 reviewer)
- ✅ Require status checks (tous les jobs CI ci-dessus)
- ✅ Require branches up to date avant merge
- ✅ Require signed commits (`git commit -S`)
- ✅ Require linear history (squash merge only)
- ❌ Force push : interdit
- ❌ Branch deletion : interdit
- ✅ Code owners required : `@founder` pour `apps/`, `services/`, `02-architecture/adr/`

## CODEOWNERS

```
# /.github/CODEOWNERS
*                     @founder
/02-architecture/adr/ @founder
/04-security/         @founder
/services/            @founder
/edge/                @founder
```

## Pre-commit (local)

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/pre-commit/pre-commit-hooks
    rev: v4.5.0
    hooks:
      - id: trailing-whitespace
      - id: end-of-file-fixer
      - id: check-merge-conflict
      - id: check-added-large-files
        args: ['--maxkb=500']
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.18.0
    hooks:
      - id: gitleaks
  - repo: https://github.com/commitizen-tools/commitizen
    rev: v3.13.0
    hooks:
      - id: commitizen
        stages: [commit-msg]
```

## Environnements

| Env | Trigger | Données | Accès |
|---|---|---|---|
| **dev local** | toujours | Faker FR | dev |
| **preview (par PR)** | push sur PR | Faker | équipe |
| **staging** | merge cleanroom→main | dataset anonymisé Faker | équipe + ArgoCD |
| **prod** | tag `vX.Y.Z` + manual approval | réelles · RLS multi-tenant | restreint Scaleway K8s |

## Allow-list licences OSS

Acceptées : **MIT · Apache-2.0 · BSD-2-Clause · BSD-3-Clause · ISC · MPL-2.0 · AGPL-3.0 · GPL-2.0 · GPL-3.0 · EUPL-1.2 · LGPL-2.1 · LGPL-3.0**

Refusées : SSPL · Commons Clause · BSL · CC-BY-NC · WTFPL · Beerware · « Custom » non revue.

## Métriques pipeline (DORA)

| Métrique | Cible v0.2 |
|---|---|
| **Deployment frequency** | quotidien staging · hebdo prod |
| **Lead time** (commit → prod) | &lt; 1 sprint |
| **Change failure rate** | &lt; 15 % |
| **MTTR pipeline rouge** | &lt; 1 h |
| **MTTR prod incident** | &lt; 4 h |
| CI duration p95 | &lt; 12 min |
| Cache hit ratio | ≥ 70 % |
| % PR mergées au premier essai | ≥ 60 % |
| Time-to-merge médian | &lt; 4 h sur stories Ready |
