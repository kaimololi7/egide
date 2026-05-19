# Definition of Done (DoD) — Égide v0.2

> Critères qu'un incrément doit remplir pour être considéré « fini ».
> Aucun PR ne merge si une case n'est pas cochée. Aucun « fini à 90 % ».
> Date : 2026-05-19.

## Code

- [ ] Code respecte les linters et formatters : **Biome** (TS) · **golangci-lint** (Go) · **ruff + mypy strict** (Python) — CI verte
- [ ] **Conventional Commits** respectés (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`, `sec:`)
- [ ] Aucun `TODO` / `FIXME` / `XXX` sans ticket GitHub lié
- [ ] Aucune `console.log` / `print` / `fmt.Println` debug
- [ ] Aucun secret en clair, ni dans code, ni dans tests, ni dans logs (vérifié par **gitleaks** en CI)
- [ ] Variables d'env documentées dans `.env.example` + dans le README du package
- [ ] Si la story modifie un binaire edge : self-SHA256 mise à jour

## Tests

- [ ] Tests **unitaires** couvrent : path normal · 2 edge cases · échec attendu
- [ ] Tests **d'intégration** si la story traverse ≥ 2 containers (matchmaker → deployer · normalizer → ClickHouse)
- [ ] Tests **e2e Playwright** si parcours utilisateur critique (audit gratuit, signature, arbitrage)
- [ ] Tests **cross-tenant** (« user A ne voit pas user B ») si RLS impliquée
- [ ] **Couverture nouvelle code ≥ 80 %** (mesurée par tarpaulin Go / vitest TS / coverage.py)
- [ ] Tests **a11y** axe-core sur composants UI nouveaux
- [ ] Aucun test skip / `it.only` / `xtest` / `t.Skip()` laissé

## Qualité

- [ ] **SonarCloud Quality Gate** passé (`05-quality/sonarqube-quality-gate.md`) :
  - 0 bug nouveau · 0 vulnérabilité nouvelle · 0 security hotspot non-reviewed
  - Dette technique nouvelle &lt; 5 % · Duplication &lt; 3 %
- [ ] **SAST** vert : Semgrep + gosec + bandit + ruff-sec
- [ ] **SCA** vert : Dependabot + osv-scanner (aucune CVE HIGH/CRITICAL nouvelle)
- [ ] **Trivy** fs + image vert (HIGH/CRITICAL bloquants)
- [ ] **License audit** : aucune licence sortant de l'allow-list (MIT, Apache-2.0, BSD, ISC, MPL-2.0, AGPL-3.0, GPL-2.0/3.0, EUPL)

## Sécurité — DoS appliquée (voir `definition-of-secure.md`)

- [ ] **OWASP Top 10 Web** : cases applicables vérifiées (au minimum A01, A03, A05, A07)
- [ ] **OWASP Top 10 LLM** : cases applicables vérifiées si IA touchée (au minimum LLM01, LLM02, LLM10)
- [ ] **Threat model STRIDE** mis à jour si nouveau flux / frontière (cf. `02-architecture/threat-model-stride.md`)
- [ ] **PII redaction** vérifiée si données envoyées au LLM (presidio)
- [ ] **Audit log** émis pour action sensible (auth, export, suppression, approval)

## Documentation

- [ ] README mis à jour si setup change
- [ ] **ADR créée** si décision architecturale prise (dans `02-architecture/adr/`)
- [ ] Schémas mis à jour si flux changé (système-overview ou threat-model)
- [ ] **Changelog** mis à jour (format Keep a Changelog)
- [ ] Si nouveau service : `docs/services/<service>.md` créé avec architecture + run instructions

## Revue

- [ ] PR relue par ≥ 1 personne (solo Y1 = relecture par fondateur sur dual-monitor ; Y2+ = ≥ 1 reviewer)
- [ ] Review approuvée (pas de « LGTM » sans avoir lu)
- [ ] **Critères Gherkin testés manuellement** par PO ou QA (fondateur Y1)
- [ ] **Zone sensible** (auth, paiement, IA, edge agent) : ≥ 2 revues OU validation explicite Founder

## Observability

- [ ] Logs structurés JSON émis aux points clés (auth, errors, business events)
- [ ] **Métriques Prometheus** exposées si surface critique (latency p95, error rate, queue depth)
- [ ] **Alertes Grafana** définies pour erreurs nouvelles ou seuils
- [ ] **Traces OTel** propagées (correlation id end-to-end via header `traceparent`)
- [ ] Si LLM : ligne ajoutée dans `llm_calls` (provider, model, tokens, coût, latence)

## Mise en production

- [ ] **Migration Drizzle / SQL testée up + down** si applicable
- [ ] **Feature flag** posé si feature risquée ou en preview limitée
- [ ] **Plan de rollback** documenté en 1 ligne dans la PR
- [ ] Déployé en **staging** + validé manuellement avant prod
- [ ] **Helm chart** mis à jour si nouveau service ou nouvelle config
- [ ] **Backup PG / S3** ré-validé si la story change le schéma de données critiques

## Spécifique Égide v0.2

- [ ] **Multi-tenant** : tests cross-tenant verts (« tenant A ne voit pas B »)
- [ ] **Sovereign-first** : pas d'appel Anthropic / OpenAI en prod tenant (audit log)
- [ ] **OSS-first** : aucun nouveau logiciel payant introduit (sauf ADR explicite)
- [ ] **Edge agent** : exécution gated par `approval_requests` si action destructive
- [ ] Si nouvelle intégration OSS : nouveau service dans `services/integrations/<oss>/` + interface `Integration` standardisée
