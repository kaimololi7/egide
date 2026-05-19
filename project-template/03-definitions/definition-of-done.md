# Definition of Done (DoD)

> Critères qu'un incrément doit remplir pour être considéré "fini".
> Aucun PR ne merge si une case n'est pas cochée. Aucun "fini à 90%".

## Code

- [ ] Code respecte le linter et le formatter (CI vert)
- [ ] Conventional Commits respectés
- [ ] Aucun TODO/FIXME/XXX sans ticket lié
- [ ] Aucune `console.log` / `print` debug
- [ ] Aucun secret en clair, ni dans code, ni dans tests, ni dans logs
- [ ] Variables d'environnement documentées dans `.env.example`

## Tests

- [ ] Tests unitaires écrits, couvrent les chemins normaux + 2 edge cases
- [ ] Tests d'intégration si la story traverse ≥ 2 containers
- [ ] Tests e2e (Playwright/Cypress) si parcours utilisateur critique
- [ ] Couverture nouvelle code ≥ 80 % (mesurée, pas estimée)
- [ ] Tests d'accessibilité automatisés sur composants UI (axe-core)
- [ ] Aucun test skip / `it.only` / `xtest` laissé

## Qualité

- [ ] **Quality Gate SonarQube passée** (cf. `05-quality/sonarqube-quality-gate.md`)
  - 0 bug nouveau
  - 0 vulnerability nouvelle
  - 0 security hotspot non-reviewed
  - Dette technique nouvelle < 5%
  - Duplication nouvelle < 3%
- [ ] Analyse statique SAST passée (Semgrep / CodeQL)
- [ ] Pas de dépendance vulnérable ajoutée (Dependabot / Snyk / OSV)

## Sécurité — DoS appliquée (voir `definition-of-secure.md`)

- [ ] OWASP Top 10 Web : cases applicables vérifiées
- [ ] OWASP Top 10 LLM : cases applicables vérifiées si IA touchée
- [ ] Threat model mis à jour si nouveau flux / frontière

## Documentation

- [ ] README mis à jour si setup change
- [ ] ADR créé si décision archi prise
- [ ] Schémas mis à jour si flux changé
- [ ] Changelog mis à jour (Keep a Changelog format)

## Revue

- [ ] PR relu par ≥ 1 personne (≥ 2 si zone sensible : auth, paiement, IA)
- [ ] Review approuvée
- [ ] Critères d'acceptation testés manuellement par PO ou QA

## Observability

- [ ] Logs structurés (JSON) émis aux points clés
- [ ] Métriques exposées si surface critique (latency, error rate)
- [ ] Alertes définies pour erreurs nouvelles
- [ ] Traces propagées (correlation id end-to-end)

## Mise en production

- [ ] Migration DB testée up/down si applicable
- [ ] Feature flag posé si feature risquée
- [ ] Plan de rollback documenté en 1 ligne
- [ ] Déployé en preview/staging et validé avant prod
