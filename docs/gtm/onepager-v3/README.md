# Onepager v3 — Egide-OS (cryptographic compliance, MSP-first)

Onepager 4 pages **v3 = synthèse de l'analyse concurrents +
features killer + nouvelle proposition commerciale**.

À utiliser en remplacement de v1 (`onepager/` GRC original) et de v2
(`onepager-v2/` premier pivot Egide-OS).

## Évolution v1 → v2 → v3

| | v1 (GRC) | v2 (Egide-OS) | v3 (cryptographic) |
|---|---|---|---|
| **Persona** | RSSI ETI | MSP FR | MSP FR |
| **Positioning** | Cascade exécutable | OS de la cyber TPE/PME | Cryptographic compliance |
| **Page 1** | Pyramide 5 layers | 3 columns Built/Integrated/Partner | Hero pivot + cascade fig |
| **Page 2** | Architecture E2E + competitor table | Coverage bar chart 14 rows | **10 killer features F1-F10 + scoring** |
| **Page 3** | Market + positioning | Market + positioning | Architecture 3 cols + market + positioning |
| **Page 4** | Pricing + roadmap | Pricing + roadmap | Pricing + **3 demos killer** + commitment |

**v3 = la version la plus solide** car elle synthétise :
- L'analyse de 14 landings concurrents (`competitor-analysis.md`)
- L'identification des 10 features killer (`new-features-proposition.md`)
- La proposition commerciale améliorée (`commercial-proposition-v2.md`)

## Fichiers

| Fichier | Rôle |
|---|---|
| `onepager.html` | Source unique HTML + CSS + SVG inline (ADR 017) |
| `build.sh` | Brave headless → PDF |
| `onepager.pdf` | Sortie 4 pages A4, 721 KB |

## Régénérer

```bash
cd docs/gtm/onepager-v3
./build.sh           # produit onepager.pdf
./build.sh --open    # + ouvre Preview macOS
```

## Quand utiliser

- **v1** : audience GRC enterprise / mid-market (rare maintenant)
- **v2** : MSP FR, première version pivot (légère, accessible)
- **v3** : **version par défaut** — MSP, cabinets d'audit, investors

## Différences clés v3 vs v2

1. **Hero plus précis** : "From the boardroom PDF to the last server — cryptographically proven."
2. **Page 2 entièrement consacrée aux 10 features killer** avec mention shipped/M9/M12 etc.
3. **Scoring competitive table** avec 7 concurrents en colonne + Egide-OS
4. **Demos killer** explicitées (5 min directive→enforcement, 10 min reverse-Vanta, 5 min insurance)
5. **Charte plus dense** (9pt vs 9.5pt) pour caser plus d'info sans grossir le PDF

## À itérer après les 5 calls discovery

- Si "cryptographically proven" résonne → garder le hero
- Si MSP demandent autre chose → revoir features F1-F10
- Si pricing remis en cause → réajuster les tiers en page 4
- Si la table competitive n'aide pas → simplifier

## Anti-patterns évités (ADR 017)

- Aucun aurora gradient, aucun orb glow
- Aucun mot interdit : `supercharge`, `unlock`, `AI-powered`, `revolutionize`
- Aucune 3-col card générique sans narratif (les 3 cols sont structurées par catégorie)
- Aucun logo client fictif
- Aucune illustration décorative (que des SVG fonctionnels : cascade, quadrant)
- Aucune box-shadow (séparation par border + bg shift seul)
