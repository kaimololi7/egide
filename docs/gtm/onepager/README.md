# Onepager — Egide 4-page PDF

Auto-suffisant, regénérable en une commande.

## Fichiers

| Fichier | Rôle |
|---|---|
| `onepager.html` | Source unique. HTML + CSS + SVG inline. Conforme ADR 017 (tokens dark mode, Inter Tight, JetBrains Mono, anti-AI-slop). |
| `build.sh` | Rendu PDF via Brave headless (auto-détecte Chromium/Chrome/Edge en fallback). |
| `onepager.pdf` | Sortie. ~650 KB, 4 pages A4. Régénéré à chaque `./build.sh`. |

## Régénérer

```bash
cd docs/gtm/onepager
./build.sh           # produit onepager.pdf
./build.sh --open    # ouvre le PDF dans Preview (macOS)
```

Override du navigateur si besoin :

```bash
BROWSER_BIN=/path/to/chromium ./build.sh
```

## Contenu

| Page | Section | Graphique |
|---|---|---|
| 1 | Le problème · le produit | Pyramide 5 couches → enforcement fabric |
| 2 | La moat technique | Architecture E2E (extract → orchestrate → validate → compile → edge) + table comparative 5 vendors × 8 capacités |
| 3 | Marché & positioning | KPIs réglementaires (NIS2 10M€, AI Act 35M€, …), 2×2 matrix sovereignty × execution, TAM bottom-up FR/EU |
| 4 | Commercials & roadmap | 4 tiers pricing, channel cabinets d'audit, timeline M6→M18-24, 90-day commitment |

## Charte (respect ADR 017)

Couleurs et typos sourcées directement de `packages/ui/src/styles/tokens.css` :
- Background `#0B0E0D` (sovereign green deep dark)
- Accent `#5FA889`
- Framework chips colorées (ISO27001, NIS2, DORA, CIS, HDS)
- Border-radius max 6px, jamais de box-shadow
- Inter Tight (UI) + JetBrains Mono (code/data) chargées depuis Google Fonts pour le rendu PDF uniquement

> **Note souveraineté** : pour le PDF, on charge les fontes Google
> ponctuellement à la construction. Le site public (`apps/web`,
> `apps/landing`) doit lui auto-héberger les fontes, cf. CLAUDE.md
> "no external CDN".

## À mettre à jour quand

- v0.2.0 ship → bumper `v0.1.0` en page 1 et 2.
- Cabinet signé → ajouter logo + nom en page 4 § Contact.
- Pivot stratégique → réécrire page 3 (positioning) et page 4 (90-day).
- Pricing change → synchroniser avec `docs/gtm/pricing.md`.

## Anti-patterns (à ne PAS réintroduire)

- Aurora background, mesh gradient, orb glow.
- 3-column feature card grids sans narratif.
- Stock shadcn cards copiées-collées.
- Mots interdits : `supercharge`, `unlock`, `seamless`, `intelligent`,
  `AI-powered`, `10x your X`, `revolutionize`.
- Stack illustration (unDraw, Storyset, Blush).
- Logos clients fictifs.
