# Contributing

## Workflow

1. Vérifier que la story est dans `06-scrum/product-backlog.md` ET passe la **DoR** (`03-definitions/definition-of-ready.md`)
2. Créer une branche : `feat/<ticket>-<slug>`
3. Coder avec discipline (lint, tests, conventions)
4. PR avec template rempli
5. Cocher TOUTE la **DoD** (`03-definitions/definition-of-done.md`)
6. Cocher TOUTE la **DoS** applicable (`03-definitions/definition-of-secure.md`)
7. CI verte, Sonar Quality Gate ✅
8. ≥ 1 reviewer (≥ 2 sur zones sensibles : auth, paiement, IA)
9. Squash & merge

## Conventional Commits

```
<type>(<scope>): <description>

[corps optionnel]

[footer optionnel, ex: BREAKING CHANGE, ref ticket]
```

**Types** : `feat`, `fix`, `chore`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `sec`, `revert`.

Exemples :
- `feat(auth): add MFA TOTP enrollment`
- `fix(api): prevent IDOR on /orders/:id`
- `sec(llm): add prompt-shield on /chat`
- `chore(deps): bump fastapi to 0.115`

## ADR — Quand en créer

Voir `02-architecture/adr/0001-use-adrs.md`. Règle simple : **si tu hésites, crée l'ADR**. 15 min maintenant, des heures économisées dans 6 mois.

## Tests obligatoires avant PR

- [ ] Tests unitaires nouveaux verts
- [ ] Couverture nouveau code ≥ 80%
- [ ] Au moins 1 test négatif sécu si la story touche à de l'auth/autorisation
- [ ] Si LLM touché : au moins 1 test prompt-injection

## Code review — Ce qu'on regarde

- Conformité DoD + DoS
- Lisibilité / nommage
- Couplage / cohésion
- Edge cases couverts
- Gestion d'erreur (fail closed)
- Logs / observability
- Migrations DB up/down
- Doc / ADR mis à jour
