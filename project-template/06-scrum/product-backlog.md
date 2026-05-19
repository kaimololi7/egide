# Product Backlog

> Vivant. Priorisé. Visible.
> Le PO en est propriétaire. Tout le monde peut suggérer.

## Product Goal

> _Le Product Goal est l'objectif à long terme du Scrum Team. Ce que le produit doit atteindre dans les prochains mois._

**Product Goal actuel** : …

## Priorisation

Méthode : **WSJF** (Weighted Shortest Job First) ou **RICE** ou **MoSCoW**.

### WSJF — Formule
```
WSJF = (Business Value + Time Criticality + Risk/Opportunity Reduction) / Job Size
```

## Backlog (top items)

| Rang | ID | Titre | Type | WSJF | Statut DoR | Notes |
|---|---|---|---|---|---|---|
| 1 | S-001 | … | Story | 12.5 | ✅ Ready | |
| 2 | S-002 | … | Story | 10.0 | ✅ Ready | |
| 3 | S-003 | … | Spike | 8.0 | ⏳ En refinement | |
| 4 | T-001 | … | Tech debt | 7.0 | ✅ Ready | |
| 5 | B-001 | … | Bug | 6.5 | ✅ Ready | |
| … | | | | | | |

**Types** : Story | Bug | Tech debt | Spike (R&D timeboxé) | Chore | Security

## Backlog (icebox)

Items intéressants mais pas prioritaires. On y revient au refinement périodique.

- …
- …

## Règles

- Top 10 = toujours **Ready** (DoR satisfaite) — sinon le sprint suivant est compromis
- Aucune story > L : doit être découpée
- Aucune story sans persona / sans valeur explicite
- Tech debt et sécurité doivent représenter ≥ 15-20% de la capa sprint
