# Scrum Framework — Égide v0.2

> Référence : Scrum Guide 2020. On suit le guide, on n'invente pas du « scrum-but ».
> Solo founder Y1 → cérémonies allégées synchrones. Format complet à partir de Y2.
> Date : 2026-05-19.

## Rôles

| Rôle | Y1 (solo) | Y2 (consolidation) | Y3 (scale) |
|---|---|---|---|
| **Product Owner (PO)** | Founder | Founder | Product Manager dédié (M18) |
| **Scrum Master** | Founder (auto-discipline) | Founder | SM externe ou rotation équipe |
| **Tech Lead** | Founder | Founder | Senior dev (M12) |
| **Developers** | Founder | Founder + 1 SOC + 1 Tech | + 1 dev TS + 1 dev Go |
| **Sec Lead** | Founder | Founder | Founder + audit externe annuel |
| **Stakeholders** | Founder + 1-3 pilotes | + courtiers cyber-assurance | + investisseurs si VC |

> Solo founder = **discipline auto-imposée**. Cérémonies tenues même seul, sinon le framework ne sert à rien.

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

## Cadence — Sprint de 2 semaines

```
Lundi S1                Mercredi S1            Lundi S2 (fin sprint)
   │                       │                       │
   ├── Sprint Planning ────│                       │
   ├── Daily standup *5    ├── Backlog Refinement  ├── Sprint Review (30 min)
   │   (5 min/jour)        │   (1 h)               ├── Sprint Retrospective (30 min)
   │                       │                       │
   ▼                       ▼                       ▼
[Sprint N · 2 semaines]                    [Sprint N+1 · 2 semaines]
```

## Événements (Scrum Guide adapté Y1 solo)

| Cérémonie | Fréquence | Durée | Format Y1 solo |
|---|---|---|---|
| **Sprint Planning** | début sprint | 1 h | Founder · plan écrit dans `06-scrum/sprint-N.md` |
| **Daily Standup** | quotidien | 5 min | Founder · 3 questions par écrit · revue rapide |
| **Backlog Refinement** | hebdomadaire | 1 h | Founder · split stories XL · estime · DoR check |
| **Sprint Review** | fin sprint | 30 min | Founder · démo aux pilotes / clients (visio) |
| **Sprint Retrospective** | fin sprint | 30 min | Founder · Keep / Stop / Try dans `06-scrum/retros.md` |

**Format Y2+** : cérémonies en équipe avec mêmes durées. Daily en présentiel ou visio. Review avec PO + 1-2 stakeholders.

## Sprint Goal — format

« À la fin de ce sprint, **&lt;persona&gt; pourra &lt;action&gt;** sur **&lt;surface&gt;**. »

Exemples Égide :

- **Sprint 0** : « le repo est prêt pour Sprint 1 : CI verte hello-world, ADRs gravés, threat model figé. »
- **Sprint 1** : « **Marc pourra réserver un audit gratuit en ≤ 2 min** sur `egide.fr` et **le SOC recevra la demande dans sa console**. »
- **Sprint 2** : « **le SOC pourra déployer 12 OSS sur un pilote** en mode dry-run sans interruption client. »

## Definitions

- **DoR** : `03-definitions/definition-of-ready.md`
- **DoD** : `03-definitions/definition-of-done.md`
- **DoS** : `03-definitions/definition-of-secure.md`

## Velocity & capacité

| Période | Velocity attendue |
|---|---|
| Sprint 0 (méthodo + scaffolding) | 8 points |
| Sprint 1-2 (early dev solo) | 12 points / sprint |
| Sprint 3-6 (rythme cruise solo) | 15 points / sprint |
| Sprint 7+ (1 SOC freelance aide) | 18-22 points / sprint |
| Y2 sprint 2 ETP | 35-40 points / sprint |

**T-shirt → points** :
- **XS** = 1 (≤ 4 h) · **S** = 2 (≤ 1 j) · **M** = 4 (≤ 3 j) · **L** = 8 (≤ 1 semaine) · **XL** = 16 (split obligatoire)

## Métriques d'équipe

| Métrique | Cible Y1 | Mesure |
|---|---|---|
| **Velocity stable** (± 20 %) | dès Sprint 3 | log `sprint-N.md` |
| **Predictability** : % engagements tenus | ≥ 80 % | log |
| **DoR rate** : % stories Ready au planning | ≥ 90 % | refinement |
| **DoD rate** : % stories Done en fin de sprint | ≥ 90 % | review |
| **Carry-over** : % stories non-finies reportées | ≤ 10 % | review |
| **Lead time** : story Ready → Done | &lt; 1 sprint | GH Projects |
| **Bug count produit** | &lt; 5 critiques en backlog | GH issues |
| **MTTR bug critique** | &lt; 24 h | GH issues |
| **Couverture tests sur new code** | ≥ 80 % | SonarCloud |

## Tracking outil

| Y1 | Y2+ |
|---|---|
| **GitHub Projects** (kanban gratuit, intégré) | GitHub Projects + Linear éventuel |
| Issues + labels + milestones | + automation rules |

Labels Égide v0.2 :
- Epic : `epic-1-acquisition` · `epic-2-onboarding` · `epic-3-dashboard` · `epic-4-portal` · `epic-5-soc-console`
- Priorité : `priority-must` · `priority-should` · `priority-could`
- Size : `size-xs` · `size-s` · `size-m` · `size-l` · `size-xl`
- Transverse : `sec` · `llm` · `tenant` · `blocked` · `wip` · `ready-for-review`

## Anti-patterns à bannir (cf. Scrum Guide)

- ❌ Stand-up reporting au manager (Daily ≠ status meeting)
- ❌ Sprint sans Sprint Goal
- ❌ Stories entrant en sprint sans DoR
- ❌ Stories mergées sans DoD
- ❌ Refinement skip « pas le temps »
- ❌ PO qui change le sprint en cours
- ❌ Pas de Retro → pas d'amélioration

## Working agreements Égide

1. **Pas de commit le vendredi soir** sauf urgence prod
2. **PR open ≤ 2 jours** sinon split ou closed
3. **Pas de "branch deathless"** : branche &gt; 2 sprints sans merge = kill
4. **TDD obligatoire** pour A01 cross-tenant et LLM02 PII
5. **Conventional Commits + signed commits** (gpg)
6. **Documentation et ADR avant code structurant**
7. **Aucun debug en prod** : si besoin, on amène le bug en staging d'abord
8. **Pas de hotfix sans test de régression** écrit AVANT le fix
