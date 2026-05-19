# Sprint 0 — Checklist de démarrage

> Avant le premier sprint de features, tout ce qui doit exister.
> Si une case n'est pas cochée à la fin du Sprint 0, **ne pas commencer le Sprint 1**.

## Discovery (00)
- [ ] `product-vision.md` rempli et validé stakeholders
- [ ] `personas.md` : 1-3 personas avec JTBD
- [ ] `user-stories.md` : top 10 stories Ready (DoR validée)
- [ ] Hypothèses critiques listées avec plan de validation

## Design (01)
- [ ] Mockups haute-fi des 3 parcours critiques
- [ ] Design system : tokens + composants core
- [ ] Sign-off stakeholders sur les mockups
- [ ] Lien prototype cliquable dans `mockup-checklist.md`

## Architecture (02)
- [ ] `system-overview.md` rempli (C4 niveau 1 + 2)
- [ ] ADR 0001 (utilisation des ADR) accepté
- [ ] ADR pour chaque choix structurant majeur (stack, DB, auth, hosting)
- [ ] Threat Model STRIDE complet, owners assignés sur risques Critical/High

## Définitions (03)
- [ ] `definition-of-ready.md` adoptée par l'équipe
- [ ] `definition-of-done.md` adoptée par l'équipe
- [ ] `definition-of-secure.md` adoptée par l'équipe
- [ ] Affichées physiquement / dans le canal équipe

## Sécurité (04)
- [ ] OWASP Top 10 Web : status par ligne (au moins Planned)
- [ ] OWASP Top 10 LLM : status par ligne (si IA — sinon N/A documenté)
- [ ] Security requirements baseline validés
- [ ] `SECURITY.md` à la racine, contact opérationnel

## Qualité (05)
- [ ] Test strategy adoptée
- [ ] Quality Gate SonarQube configurée et active sur `main`
- [ ] CI/CD pipeline complet **passe sur un "hello world"**
  - [ ] Lint
  - [ ] Build
  - [ ] Tests
  - [ ] SAST (Semgrep ou CodeQL)
  - [ ] SCA (Dependabot / OSV-Scanner)
  - [ ] Secret scan (gitleaks)
  - [ ] SonarQube
  - [ ] Deploy preview
- [ ] Pre-commit hooks installés

## Scrum (06)
- [ ] Rôles assignés (PO, SM, Devs)
- [ ] Cadence et créneaux des cérémonies fixés (calendrier équipe)
- [ ] Product Backlog initial avec top 10 Ready
- [ ] Premier sprint planifiable (capa + Sprint Goal possible)

## Roadmap (07)
- [ ] OKRs trimestre courant définis
- [ ] Now / Next / Later renseigné
- [ ] Anti-roadmap explicite

## Agents (08) — si applicable
- [ ] Catalogue d'agents documenté
- [ ] Au moins 1 agent versionné dans le repo
- [ ] Suite d'eval prête (promptfoo) pour CI

## Ops (09)
- [ ] Observability minimale en place (logs structurés + 1 métrique RED)
- [ ] Sentry (ou équivalent) câblé sur staging
- [ ] Runbook incident response basique écrit
- [ ] Status page / canal communication incident décidé
- [ ] Backup DB testé (oui, *testé*, pas juste configuré)

## Repo
- [ ] `README.md` projet (≠ ce template) écrit
- [ ] `CONTRIBUTING.md` adopté
- [ ] `LICENSE` choisie
- [ ] Branch protection sur `main`
- [ ] Code owners définis
- [ ] PR template + Issue templates

---

**Date de revue Sprint 0 → Sprint 1** : ____________
**Validé par** : @PO, @SM, @TechLead, @SecLead (si distinct)
