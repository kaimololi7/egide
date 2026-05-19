# CI/CD Pipeline

> Pipeline cible. Doit exister et passer dès le Sprint 0 sur un "hello world".

## Stages

```
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌──────────┐
│  Lint   │ → │  Build  │ → │  Test   │ → │  SAST   │ → │   SCA   │ → │  Sonar  │ → │  Deploy  │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘   └──────────┘
                                                  │             │
                                          ┌───────▼───────┐ ┌───▼──────┐
                                          │ Secret scan   │ │ License  │
                                          │  (gitleaks)   │ │ check    │
                                          └───────────────┘ └──────────┘
```

## Stage par stage

### 1. Lint & Format
- ESLint / Ruff / golangci-lint / clippy
- Prettier / Black
- Markdown lint
- YAML lint
- **Sortie attendue** : 0 warning, 0 error

### 2. Build
- Compile sans warnings traités comme erreurs
- Génère artefacts versionnés
- **Image Docker** signée (cosign) si applicable

### 3. Test
- Unitaires + intégration
- Couverture exportée (`lcov.info` / `coverage.xml`)
- Tests parallèles autant que possible

### 4. SAST
- **Semgrep** avec rulesets : `p/owasp-top-ten`, `p/security-audit`, ruleset langage
- **CodeQL** (GitHub natif) sur les langages supportés
- **Sortie attendue** : 0 high / critical

### 5. SCA (dépendances)
- **OSV-Scanner** ou Dependabot
- **Trivy** sur image Docker
- Vérification licences (interdire GPL si projet propriétaire)
- **Sortie attendue** : 0 vulnérabilité high/critical non-mitigée

### 6. Secret scanning
- **gitleaks** sur diff
- Pre-commit hook recommandé en local
- **Sortie attendue** : 0 secret détecté

### 7. SBOM
- Génération CycloneDX ou SPDX
- Stocké comme artefact CI
- Publié avec la release

### 8. SonarQube Quality Gate
- Voir `sonarqube-quality-gate.md`
- **Bloquant** si non-passé

### 9. DAST (sur staging, nightly)
- **OWASP ZAP** baseline scan
- Rapport publié, ticket auto-créé pour high/critical

### 10. Deploy
- Preview env par PR (Vercel / Netlify / namespace K8s)
- Staging auto-deploy sur `main`
- Prod : manuel ou auto avec feature flags
- **Rollback** : 1 clic, documenté

## Pre-commit hooks (local)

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

## Branching

- `main` protégé, déploie en staging puis prod
- Feature branches : `feat/<ticket>-<slug>`, courte durée (≤ 3j)
- Rebase, pas merge commits (history linéaire)
- Squash & merge en PR

## Environnements

| Env | Trigger | Données | Accès |
|---|---|---|---|
| dev local | toujours | faker | dev |
| preview (par PR) | push sur PR | faker | équipe |
| staging | merge `main` | dataset anonymisé | équipe |
| prod | tag `vX.Y.Z` ou auto avec flags | réelles | restreint |

## Observabilité du pipeline

- Time-to-merge mesuré
- Flaky tests trackés (échec/réussite par job)
- DORA metrics : deployment frequency, lead time, MTTR, change failure rate
