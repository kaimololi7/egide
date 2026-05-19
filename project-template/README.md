# Project Template — Pre-Code Scaffolding

> Préparer **tout** avant la première ligne de code.
> Pile méthodo : **Discovery → Design → Architecture → Definitions → Security → Quality → Scrum → Roadmap → Agents → Ops**.
> Standards : **Scrum**, **OWASP Top 10 Web 2021**, **OWASP Top 10 LLM 2025**, **WCAG 2.2 AA**, **ADR (MADR)**, **Conventional Commits**, **SemVer**, **SLSA**.

## Philosophie

> "Tu dois savoir à quoi ressemble exactement ton app avant la première ligne de code."

Mais avant ça : tu dois savoir **pourquoi** elle existe, **pour qui**, et **comment** elle sera attaquée. Le code n'arrive qu'à l'étape 6.

## Ordre d'exécution

| # | Phase | Dossier | Output clé | Gate de sortie |
|---|---|---|---|---|
| 0 | Discovery | `00-discovery/` | Vision + Personas + User Stories | Problem statement validé |
| 1 | Design | `01-design/` | Mockups haute-fi + Design System | Stakeholder sign-off |
| 2 | Architecture | `02-architecture/` | ADR + Schémas + Threat Model | Threat Model STRIDE complet |
| 3 | Definitions | `03-definitions/` | DoR + DoD + DoS | Equipe aligned, écrit |
| 4 | Security | `04-security/` | OWASP checklists + Sec Requirements | Toutes les rows = Planned/Mitigated |
| 5 | Quality | `05-quality/` | Test strategy + Quality gates + CI/CD | Pipeline vert sur "hello world" |
| 6 | Scrum | `06-scrum/` | Backlog priorisé + Sprint 0 prêt | Sprint Planning #1 tenable |
| 7 | Roadmap | `07-roadmap/` | Roadmap trimestrielle + Milestones | Engagement publié |
| 8 | Agents | `08-agents/` | Agents Claude + Skills versionnés | Agents exécutables localement |
| 9 | Ops | `09-ops/` | Observability + Incident response | Dashboards + runbooks de base |

## Règle d'or

**Aucune story n'entre en sprint si elle ne passe pas la DoR.
Aucun PR ne merge s'il ne passe pas la DoD + DoS + Quality Gate SonarQube.**

## Quickstart

1. Cloner ce template à la racine de ton projet : `cp -r project-template/* .`
2. Faire `00-discovery/` en atelier équipe (½ journée min).
3. Lancer Figma / v0 / Claude artifacts pour `01-design/`.
4. Itérer `02` → `05` avant tout `git init` du code applicatif.
5. Sprint 0 = setup repo, CI/CD, observability, agents, threat model finalisé.
6. Sprint 1 = première feature.

## Commandes utiles

```bash
# Créer un nouvel ADR
cp 02-architecture/adr/template.md 02-architecture/adr/00XX-titre-en-kebab.md

# Vérifier la DoD avant un PR
cat 03-definitions/definition-of-done.md

# Lancer un agent d'analyse front
# Voir 08-agents/agent-front-analyzer.md
```

## Convention de nommage

- Branches : `feat/`, `fix/`, `chore/`, `docs/`, `refactor/`, `test/`, `sec/`
- Commits : [Conventional Commits](https://www.conventionalcommits.org/)
- ADR : `NNNN-titre-kebab-case.md`, jamais effacé, statut `Proposed | Accepted | Deprecated | Superseded`
- Versions : [SemVer 2.0](https://semver.org/)
