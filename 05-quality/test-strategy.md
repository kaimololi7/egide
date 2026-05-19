# Test Strategy — Égide v0.2

> Stratégie de tests transverse, pyramidée.
> Date : 2026-05-19.

## Pyramide de tests

```
                  ┌──────────────┐
                  │  E2E (5%)    │  ← Playwright (3 parcours critiques)
                  └──────────────┘
              ┌──────────────────────┐
              │  Integration (15%)   │  ← multi-container · cross-tenant
              └──────────────────────┘
        ┌────────────────────────────────┐
        │      Unit (80%)                │  ← rapide, déterministe, isolé
        └────────────────────────────────┘
```

## Outillage par langage

| Langage | Framework | Runner | Coverage |
|---|---|---|---|
| **TypeScript** (apps/, packages/) | **Vitest** + Testing Library | `vitest run` | v8 coverage ≥ 80 % |
| **Go** (services/, edge/) | `testing` stdlib + testify | `go test ./... -race -cover` | go tool cover ≥ 80 % |
| **Python** (services/extractor, agents/) | **pytest** + pytest-asyncio | `uv run pytest` | coverage.py ≥ 80 % |
| **E2E** | **Playwright** TS | `playwright test` | scénario complet |
| **Accessibility** | **axe-core** via Playwright | intégré e2e | aucune violation Serious / Critical |

## Types de tests obligatoires

### Tests unitaires (80 % du volume)

- Couvrent path normal · 2 edge cases · échec attendu
- **Déterministes** : pas de réseau · pas de DB réelle · pas de sleep · pas de `Math.random` ni `new Date()` sans clock contrôlable
- **Rapides** : suite complète &lt; 30 s par package
- Naming : `feature_when_condition_then_expectation`
- Pattern AAA : Arrange / Act / Assert

### Tests d'intégration (15 %)

Quand une story traverse ≥ 2 containers :
- **matchmaker → deployer** : plan généré + Ansible playbook produit
- **normalizer → ClickHouse** : alerte Wazuh ingerée bien stockée
- **translator → llm_calls** : appel Mistral mocké → ligne audit créée
- **api-gateway → postgres RLS** : tenant A ne voit pas B (test cross-tenant systématique)

DB de test : Postgres dans docker-compose CI + reset avant chaque test (transaction rollback).

### Tests E2E (5 %)

Strictement les **3 parcours critiques** :
1. Acquisition → audit gratuit (landing → Cal.com → e-mail reçu)
2. Onboarding → déploiement (signature → matchmaker → deployer → KPI dashboard)
3. Portail collaborateur → signaler mail (extension → API → traitement)

Outil : Playwright sur Chromium + Firefox + WebKit.

### Tests de sécurité (obligatoires DoS)

| Type | Outil | Fréquence |
|---|---|---|
| **Cross-tenant negative** (A01) | Vitest/Go/pytest integration | Pré-merge sur toute PR touchant RLS |
| **Injection SQL · XSS** (A03) | Test généré sur tous endpoints tRPC | Pré-merge |
| **Prompt injection** (LLM01) | promptfoo | Pré-merge sur prompts modifiés |
| **PII leakage LLM** (LLM02) | pytest + Presidio assert | Pré-merge sur translator/reporter |
| **DAST OWASP ZAP** | ZAP baseline scan | Nightly staging |
| **SAST** | Semgrep + gosec + bandit + ruff-sec | Pré-merge |
| **SCA** | osv-scanner + Dependabot | Quotidien |
| **Container scan** | Trivy | Build image |

### Tests de charge (k6)

| Service | Cible v0.2 |
|---|---|
| api-gateway tRPC | 100 RPS soutenu / 1 000 RPS pic |
| normalizer (NATS consumer) | 10 K alertes/sec mutualisé 100 tenants |
| translator LLM | 50 req parallèles · p95 latence &lt; 3 s |

### Tests d'accessibilité

axe-core en CI sur chaque composant UI · cible **0 violation Serious ou Critical**.

## Couverture cible

| Périmètre | Couverture minimum |
|---|---|
| Code applicatif nouveau | **≥ 80 %** |
| Code legacy / restauré archive | ≥ 60 % (rattrapage progressif) |
| Code critique (auth · RLS · LLM redaction · edge agent) | **≥ 95 %** |
| Code generated (Drizzle types, tRPC types) | exclus |
| Tests eux-mêmes | exclus |

## CI gates

Aucune merge si :
- ❌ tests TS/Go/Python échouent
- ❌ coverage &lt; 80 % sur le nouveau code
- ❌ a11y axe-core trouve Serious/Critical
- ❌ tests cross-tenant échouent
- ❌ SonarCloud Quality Gate rouge

## Mutation testing (à partir de Sprint 4)

- TS : **Stryker** sur les packages critiques (auth, RLS, llm-router)
- Go : `go-mutesting` sur services hot path (normalizer, matchmaker)
- Score mutation cible : ≥ 75 %

## Test data Égide

- **Tenant fixture** : `acme_cabinet_juridique_test` avec 12 postes, 1 Marc, 1 Sophie
- **Pack fixture** : 5 packs métier × 2 tailles (12 postes / 40 postes)
- **Alert fixture** : 30 alertes types (Wazuh, Suricata, Rspamd, GoPhish) anonymisées
- **Pas de PII réelle en CI / staging** — Faker FR + presidio injecté pour tests LLM

## Règles

- **Tester le comportement, pas l'implémentation** — refactor ne casse pas les tests
- **Pas de mock sur ce qu'on possède** — préférer fake / stub léger
- **Flaky test** : quarantaine immédiate + ticket pour fix, pas de retry aveugle
- **TDD obligatoire** pour A01 cross-tenant et LLM02 PII

## Convention de fixtures

- TS : `__fixtures__/` à côté du test, JSON
- Go : `testdata/` (convention Go) avec golden files
- Python : `tests/fixtures/` avec YAML pour les scénarios LLM
