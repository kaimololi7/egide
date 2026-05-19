# Quality Gate — SonarQube (ou SonarCloud)

> Bloque le merge si non-respecté. Pas de "on verra plus tard".

## Configuration de la Quality Gate (conditions sur **New Code**)

| Métrique | Opérateur | Seuil | Justification |
|---|---|---|---|
| New Coverage | ≥ | **80%** | Garantit que tout nouveau code est testé |
| New Duplicated Lines (%) | ≤ | **3%** | Évite copier-coller silencieux |
| Maintainability Rating on New Code | = | **A** | Pas de dette technique nouvelle |
| Reliability Rating on New Code | = | **A** | Pas de bug introduit |
| Security Rating on New Code | = | **A** | Pas de vulnérabilité introduite |
| Security Hotspots Reviewed | = | **100%** | Tous review-és (acquittés ou corrigés) |
| New Security Hotspots Reviewed (%) | ≥ | **100%** | Idem pour nouveaux |
| New Bugs | = | **0** | |
| New Vulnerabilities | = | **0** | |

## Intégration CI

### GitHub Actions (exemple)

```yaml
name: SonarQube
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  sonar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0  # Sonar a besoin de l'historique complet

      - name: Setup
        uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }

      - run: npm ci
      - run: npm test -- --coverage

      - name: SonarQube Scan
        uses: SonarSource/sonarqube-scan-action@v3
        env:
          SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: ${{ secrets.SONAR_HOST_URL }}

      - name: Quality Gate Check
        uses: SonarSource/sonarqube-quality-gate-action@v1
        timeout-minutes: 5
        env:
          SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
```

### `sonar-project.properties`

```properties
sonar.projectKey=mon-projet
sonar.organization=mon-org
sonar.sources=src
sonar.tests=tests
sonar.exclusions=**/*.test.ts,**/*.spec.ts,**/node_modules/**,**/dist/**,**/coverage/**
sonar.javascript.lcov.reportPaths=coverage/lcov.info
sonar.python.coverage.reportPaths=coverage.xml
sonar.qualitygate.wait=true
```

## Règles complémentaires (à activer dans Sonar)

- Activer le **Sonar way** ruleset
- Ajouter les règles spécifiques au framework (React, FastAPI, etc.)
- Activer **OWASP Top 10** et **CWE Top 25** dans les profils de qualité
- Tag custom : `security`, `performance`, `convention`

## Protection de branche

- `main` : require status check `SonarQube` ✅ avant merge
- `main` : require ≥ 1 reviewer
- `main` : require linear history (rebase only)
- `main` : require signed commits si possible
