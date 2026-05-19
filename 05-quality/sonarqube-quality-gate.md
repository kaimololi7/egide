# SonarCloud Quality Gate — Égide v0.2

> Quality Gate sur **SonarCloud** (gratuit pour OSS sur GitHub).
> Aucune PR ne merge si le gate est rouge sur le **new code**.
> Date : 2026-05-19.

## Choix d'outil

| Option | Décision |
|---|---|
| SonarQube self-hosted | ❌ trop lourd à opérer Y1 (Postgres + Java + ressources) |
| **SonarCloud** | ✅ choisi — gratuit OSS, intégration GitHub native, OIDC |
| Codacy | ❌ payant après 5 contributors |
| CodeClimate | ❌ moins riche sur langages multiples |

## Quality Gate « Égide v0.2 » (custom sur **New Code**)

| Métrique | Opérateur | Seuil | Échec si |
|---|---|---|---|
| **New Coverage** | ≥ | **80 %** | &lt; 80 % |
| **New Duplicated Lines (%)** | ≤ | **3 %** | ≥ 3 % |
| **Maintainability Rating on New Code** | = | **A** | &lt; A |
| **Reliability Rating on New Code** | = | **A** | &lt; A (bug nouveau) |
| **Security Rating on New Code** | = | **A** | &lt; A (vulnérabilité nouvelle) |
| **Security Hotspots Reviewed** | = | **100 %** | non reviewed |
| **New Bugs** | = | **0** | ≥ 1 |
| **New Vulnerabilities** | = | **0** | ≥ 1 |
| **Code smells per kLOC nouveau** | &lt; | 10 | ≥ 10 |
| **Technical debt ratio** | &lt; | 5 % | ≥ 5 % |

## Métriques annexes (tracked, non bloquantes)

- **Overall coverage** : trend up
- **Cognitive complexity moyenne par fonction** : &lt; 15
- **Tests** : ≥ 1 par story Must
- **Comment density** : 5-30 %

## Hotspots de sécurité — review obligatoire

Toute classification SonarCloud « security hotspot » doit être **reviewée par le fondateur** dans la PR :

| Statut | Quand |
|---|---|
| **Safe** | analysé, pas de risque réel (faux positif) |
| **Fixed** | code modifié pour mitigation |
| **Acknowledged** | risque accepté avec justification écrite (ADR si > Medium) |

## Configuration

### `sonar-project.properties` à la racine

```properties
sonar.projectKey=egide-io_egide
sonar.organization=egide-io

# Sources (exclure tests, fixtures, archives, prototypes)
sonar.sources=apps,services,agents,packages,edge
sonar.tests=apps/**/__tests__,services/**/*_test.go,agents/**/tests,packages/**/__tests__
sonar.exclusions=**/node_modules/**,**/dist/**,**/.next/**,**/__pycache__/**,**/testdata/**,**/__fixtures__/**,**/*.generated.*,prototypes/**

# Coverage reports
sonar.javascript.lcov.reportPaths=coverage/lcov.info
sonar.go.coverage.reportPaths=coverage.out
sonar.python.coverage.reportPaths=coverage.xml

# Qualité
sonar.qualitygate.wait=true

# Langage
sonar.python.version=3.13
sonar.go.gobin=$(go env GOPATH)/bin
```

### Job CI SonarCloud

```yaml
# .github/workflows/ci.yml (extract)
sonarcloud:
  name: SonarCloud Quality Gate
  runs-on: ubuntu-latest
  needs: [test-ts, test-go, test-python]
  steps:
    - uses: actions/checkout@v4
      with: { fetch-depth: 0 }  # nécessaire pour blame
    - name: Download coverage artifacts
      uses: actions/download-artifact@v4
    - name: SonarCloud Scan
      uses: SonarSource/sonarcloud-github-action@v3
      env:
        GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
    - name: Quality Gate Check
      uses: SonarSource/sonarqube-quality-gate-action@v1
      timeout-minutes: 5
      env:
        SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
```

## Règles complémentaires (activées dans Sonar UI)

- **Sonar Way** ruleset activé
- Règles framework : React, Next.js, Hono, Drizzle, FastAPI, Echo Go
- **OWASP Top 10** + **CWE Top 25** activés dans les profils de qualité
- Tags custom : `security` · `performance` · `convention` · `egide-llm` · `egide-tenant`

## Workflow PR

1. Push commit sur la PR → CI lance tests + coverage
2. SonarCloud analyse le **new code** uniquement
3. Quality Gate ✅ : badge vert sur la PR
4. Quality Gate ❌ : badge rouge + commentaire auto détaillant les violations
5. Le développeur fixe → relance auto
6. Aucune exception bypass — merge bloquée par branch protection

## Exceptions / dette acceptée

Toute exception passe par une **ADR** dans `02-architecture/adr/` :
- Règle SonarCloud désactivée
- Justification métier
- Plan de remédiation
- Date de revue

Exemple acceptable : « S6019 désactivée sur `prototypes/landing-v2/legacy-archive.ts` — archive read-only restaurée pour référence design ».

## Onboarding équipe (Y2+)

- Compte SonarCloud individuel · pas de comptes partagés
- Lecture obligatoire des rapports avant code review
- Présentation des règles internes Égide en 1 h d'onboarding

## Évolution post-v0.2

- v0.3 : ajout mutation score (Stryker TS + go-mutesting) gate &gt; 75 %
- v0.4 : ajout penetration testing automatique (Garak + ZAP fullscan)
- v0.5 : passage SonarQube self-hosted si SonarCloud OSS plan limitatif
