# Scrum — Cadre de travail

> Référence : [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html).
> On suit le guide. On n'invente pas du "scrum-but" (Scrum sauf que…).

## Rôles

| Rôle | Responsabilités | Pas responsable de |
|---|---|---|
| **Product Owner** | Vision produit, backlog priorisé, ROI, décisions produit | Comment c'est fait techniquement |
| **Scrum Master** | Process, levée d'obstacles, coaching équipe | Le contenu du backlog, les choix techniques |
| **Developers** | Comment c'est construit, qualité, estimation, auto-organisation | Priorisation produit |

## Artefacts

| Artefact | Contenu | Owner |
|---|---|---|
| **Product Backlog** | Toutes les stories priorisées, vivant | PO |
| **Sprint Backlog** | Stories du sprint + plan d'attaque | Developers |
| **Increment** | Code mergeable, testé, déployable (respect DoD) | Developers |

## Engagements (associés aux artefacts)

- Product Backlog → **Product Goal**
- Sprint Backlog → **Sprint Goal**
- Increment → **Definition of Done**

## Évènements

| Évènement | Durée (sprint 2 sem) | Objectif |
|---|---|---|
| Sprint | 1-4 semaines (souvent 2) | Cadre temporel |
| Sprint Planning | ≤ 4h | Quoi (PO) + Comment (Devs) + Sprint Goal |
| Daily Scrum | 15 min | Inspect/Adapt vers Sprint Goal |
| Sprint Review | ≤ 2h | Inspect produit avec stakeholders |
| Sprint Retrospective | ≤ 1h30 | Inspect équipe, 1-3 actions concrètes |
| Refinement (continu) | ~10% capa | Préparer le backlog (DoR) |

## Cadence proposée (sprint 2 semaines)

- **Lundi S1 matin** : Sprint Planning
- **Tous les jours** : Daily 10h
- **Mercredi S2** : Refinement (1h)
- **Vendredi S2 après-midi** : Review puis Retro
- **Lundi S2 suivant** : Planning du sprint suivant

## Indicateurs équipe

- **Velocity** (info, pas KPI) : story points / sprint
- **Predictability** : % d'engagements tenus
- **Lead time** : idée → prod
- **DoR rate** : % stories Ready en début de sprint (cible ≥ 90%)
- **DoD rate** : % stories Done en fin de sprint (cible ≥ 90%)
- **Carry-over** : % de stories non-finies reportées (cible ≤ 10%)

## Anti-patterns à bannir

- ❌ Stand-up reporting au manager (= status meeting, pas Daily)
- ❌ Sprint sans Goal
- ❌ Stories entrant en sprint sans DoR
- ❌ Stories mergées sans DoD
- ❌ Refinement skip car "on a pas le temps"
- ❌ PO qui change le sprint en cours
- ❌ Pas de Retro → pas d'amélioration
