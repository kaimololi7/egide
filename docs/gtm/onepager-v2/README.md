# Onepager v2 — Egide-OS (écosystème modulaire MSP-first)

Onepager 4 pages reflétant le **pivot Egide-OS** post-market research
(2026-05-16). À utiliser à la place de `onepager/onepager.pdf` qui
présente l'ancien positioning "Sovereign GRC executable cascade".

## Différence v1 vs v2

| | v1 (`onepager/`) | v2 (`onepager-v2/`) |
|---|---|---|
| **Persona cible** | RSSI ETI · technicien forcé GRC | MSP cyber FR |
| **Positioning** | Sovereign GRC + cascade exécutable | OS de la cyber TPE/PME |
| **Architecture** | Pyramide 5 couches | Plateforme + Modules |
| **Pricing** | Pro 8 K€ · Ent 35 K€ direct | MSP 400/800/1500 €/mois |
| **Couverture** | Conformité GRC (1 verticale) | 70-75 % des besoins SMB (modulaire) |
| **Audience** | Acheteur direct | Canal MSP, MSP achète |

## Fichiers

| Fichier | Rôle |
|---|---|
| `onepager.html` | Source unique. HTML + CSS + SVG inline. Conforme ADR 017. |
| `build.sh` | Rendu PDF via Brave headless. |
| `onepager.pdf` | Sortie. 612 KB, 4 pages A4. Régénéré à chaque `./build.sh`. |

## Régénérer

```bash
cd docs/gtm/onepager-v2
./build.sh           # produit onepager.pdf
./build.sh --open    # ouvre dans Preview macOS
```

## Contenu

| Page | Titre | Graphique |
|---|---|---|
| 1 | One console. Five modules. | Architecture 3 couches Egide-OS |
| 2 | Build only the moat, integrate the rest | 14-row coverage bar chart + 3 colonnes Built/Integrated/Partner |
| 3 | Market &amp; positioning | 4 KPI + 3 regulatory cards + 2×2 positioning matrix |
| 4 | Pricing &amp; roadmap | 4 pricing tiers + 3 packs + roadmap timeline 6 milestones |

## Quand utiliser

- **Onepager v1** : si tu présentes Egide à une audience GRC enterprise
  (RSSI ETI, DG, comité). Reste pertinent.
- **Onepager v2** : si tu présentes Egide-OS à un MSP FR, un cabinet
  d'audit, un investor early-stage, ou pour le Forum FIC 2027.

À itérer après les 5 calls discovery MSP (Sprint 1) — les vrais retours
de prospects priment sur ce document.
