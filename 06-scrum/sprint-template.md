# Sprint NN — &lt;Sprint Goal en 1 phrase&gt;

> Copier ce fichier en `sprint-N.md` au début de chaque sprint.
> Format : Markdown brut, commité dans le repo (audit trail).
> Date du template : 2026-05-19.

- **Dates** : YYYY-MM-DD → YYYY-MM-DD
- **Capacité** : X points (founder Y jours + SOC freelance Z jours)
- **Velocity sprint précédent** : N points (réalisés / planifiés)
- **Sprint Goal** : « À la fin de ce sprint, &lt;persona&gt; pourra &lt;action&gt; sur &lt;surface&gt;. »

## Engagements Must — N stories

| ID | Titre | Epic | Persona | Size | Owner | Statut |
|---|---|---|---|---|---|---|
| 1.1 | … | E1 | Marc | S (2) | @founder | ⬜ |
| ... | ... | ... | ... | ... | ... | ⬜ |

> Toutes les stories engagées doivent être **Ready** (DoR validée) au Planning.

## Stories Should (stretch, à reporter si capa absente)

| ID | Titre | Epic | Size | Statut |
|---|---|---|---|---|
| ... | ... | ... | ... | ⬜ |

## Risques identifiés au Planning

- **R1** : ... — mitigation : ...
- **R2** : ... — mitigation : ...

## Daily standup — 1 ligne par jour

- **J1 Lun** : démarrage sprint · setup
- **J2 Mar** : ...
- **J3 Mer** : Backlog Refinement 1 h
- **J4 Jeu** : ...
- **J5 Ven** : ...
- **J6 Lun S2** : ...
- **J7 Mar** : ...
- **J8 Mer** : ...
- **J9 Jeu** : ...
- **J10 Ven S2 fin** : Review + Retro

## Sprint Review — démo

- **Démo réalisée par** : @founder
- **Stakeholders présents** : ...
- **Feedback marquant** :
  - ...
- **Backlog adjustments** :
  - ...

## Sprint Retrospective

### 🟢 Keep (à garder)

- ...

### 🟡 Try (à essayer)

- ...

### 🔴 Stop (à arrêter)

- ...

### Actions concrètes (≤ 3, owner + date)

- [ ] Action 1 — @owner — DD/MM
- [ ] Action 2 — @owner — DD/MM
- [ ] Action 3 — @owner — DD/MM

## Métriques sprint

| Métrique | Valeur |
|---|---|
| Stories engagées | X |
| Stories finies (DoD) | X / Y (XX %) |
| Story points engagés | X |
| Story points finis | X (XX %) |
| Carry-over | X stories |
| Bugs production introduits | X |
| Quality Gate échecs | X |
| Couverture tests new code | XX % |
| Threat model touché | oui / non |

## Décisions prises ce sprint

- ...

## Suite — Sprint N+1

- 3 stories Must à promouvoir au prochain refinement : ...
- 1 ADR à graver : ...

---

# EXEMPLE rempli — Sprint 0 (méthodo)

## Sprint 0 — 2026-05-19 → 2026-06-02

- **Sprint Goal** : « le repo est prêt pour Sprint 1 : ADRs gravés, threat model figé, CI verte sur hello world, prototype landing-v2 restauré, SPRINT-0-CHECKLIST 100 % coché. »
- **Capacité** : 8 points (founder 10 jours · pas de freelance encore)
- **Velocity sprint précédent** : N/A (premier sprint)

## Engagements Sprint 0 — 8 stories méthodo

| ID | Titre | Epic | Size | Owner | Statut |
|---|---|---|---|---|---|
| S0.1 | Discovery : product-vision + personas + user-stories | méthodo | M | @founder | ✅ |
| S0.2 | Design : design-system + mockup-checklist | méthodo | S | @founder | ✅ |
| S0.3 | Architecture : system-overview + STRIDE + 5 ADRs | méthodo | L | @founder | ✅ |
| S0.4 | Definitions : DoR / DoD / DoS | méthodo | S | @founder | ✅ |
| S0.5 | Security : OWASP Web/LLM + sec-requirements | méthodo | S | @founder | ✅ |
| S0.6 | Quality : test-strategy + ci-cd + sonarqube | méthodo | S | @founder | ✅ |
| S0.7 | Scrum : framework + backlog + sprint-template | méthodo | S | @founder | ✅ |
| S0.8 | Roadmap + Agents + Ops Phase 7-8-9 | méthodo | S | @founder | en cours |

## Risques identifiés au Planning

- **R1** : Solo founder = bus factor 1. Mitigation : tout commité et versionné · branche `archive/pre-cleanroom` distante.
- **R2** : SPRINT-0-CHECKLIST dense. Mitigation : 8 stories couvrent les 9 sections en 2 semaines.

## Daily standup log

- **J1 Lun 2026-05-19** : cleanroom reset complet (tag archive · branche cleanroom · suppression v0.1 · copie template) — start Phase 0 Discovery
- **J2 Mar 2026-05-20** : finalisation Discovery + start Design + Architecture (parallèle)
- **J3 Mer 2026-05-21** : (à compléter en cours de sprint)

(autres jours à compléter au fur et à mesure)

## Sprint Review (à compléter le 2026-06-02)

## Sprint Retrospective (à compléter le 2026-06-02)
