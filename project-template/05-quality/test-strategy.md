# Test Strategy

> Pyramide testing, pas glaçon. Beaucoup d'unitaires, moins d'intégration, encore moins d'e2e.

## Pyramide cible

```
                    ▲
                   ╱ ╲       e2e (5-10%) — parcours critiques uniquement
                  ╱   ╲
                 ╱─────╲     intégration (15-25%) — boundaries entre composants
                ╱       ╲
               ╱─────────╲   contract (si microservices)
              ╱           ╲
             ╱─────────────╲ unitaires (60-75%) — pur, rapide, isolé
```

## Types et outillage suggéré

| Type | Quand | Outils JS/TS | Outils Python | Cible |
|---|---|---|---|---|
| Unitaire | Toute fonction métier non-triviale | Vitest, Jest | pytest | < 1s par test, parallèle |
| Intégration | API ↔ DB, services entre eux | Vitest + Testcontainers | pytest + Testcontainers | DB réelle, pas de mock |
| Contract | Microservices | Pact | Pact | Compat producer/consumer |
| e2e | Parcours utilisateur critique | Playwright | Playwright | Headless en CI |
| Visual regression | Composants UI | Chromatic, Percy | — | PR comparaison |
| A11y | Composants UI | jest-axe, Playwright axe | — | 0 violation critical |
| Perf | API endpoints critiques | k6, Artillery | locust | p95 < SLO |
| Security | Toujours | Semgrep, ZAP | Semgrep, ZAP | 0 high/critical |

## Règles

- **Tester le comportement, pas l'implémentation** — refactor ne casse pas les tests
- **AAA** : Arrange / Act / Assert
- **Pas de mock sur ce qu'on possède** — préférer du fake / stub léger
- **Tests déterministes** : pas de `Math.random`, pas de `new Date()` sans clock contrôlable
- **CI rouge = bloquant**, pas de merge sur rouge
- **Flaky test** : quarantaine immédiate + ticket pour fix, pas de retry aveugle

## Couverture

- Nouveau code : ≥ 80% lignes ET branches (mesuré par CI)
- Composants critiques (auth, paiement, IA) : ≥ 90%
- La couverture n'est PAS une preuve de qualité — c'est un plancher, pas un plafond

## Tests sécurité obligatoires

- Au moins 1 test négatif d'autorisation par ressource
- Au moins 1 test d'injection par champ d'entrée serveur
- Au moins 1 test de prompt injection si LLM utilisé
- Test que les secrets ne fuitent pas dans logs / réponses

## Données de test

- Pas de PII réelle en CI / staging
- Datasets factices versionnés ou faker-générés
- Reset DB entre tests d'intégration (ou tx rollback)
