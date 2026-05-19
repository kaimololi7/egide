# `@egide/landing-v2`

Public marketing site **v2** for Egide-OS · Direction D (Cyber Enterprise,
Fortinet-inspired). Successor to `apps/landing` (which targeted the
sovereign-green GRC positioning). This v2 reflects the **Egide-OS pivot**
(27 modules · 4 pillars · MSP-first) and the **Direction D** charte (navy
+ red + cyan).

## Why a new app instead of editing `apps/landing`

The visual identity, copy, structure, and persona all shifted enough to
warrant a clean separation:

| | `apps/landing` (v1) | `apps/landing-v2` (this) |
|---|---|---|
| Persona | Technical staff forced into GRC | MSP serving 30+ SMB clients |
| Tagline | "Sovereign GRC that compiles to Rego" | "Compliance for the post-Vanta era" |
| Accent color | Sovereign green `#5FA889` | Cyber red `#DA2F2F` + cyan `#00BFD8` |
| Typography | Inter Tight + JetBrains Mono | Inter + IBM Plex Mono |
| Structure | Long single-page narrative | Fortinet 4-pillar + modules catalogue |
| Demo | n/a | Interactive dashboard at `/demo` |

Once **ADR 020 — Front-end Cyber Enterprise pivot** is ratified, this
v2 will fold its tokens back into `@egide/ui` and `apps/landing` will
be retired.

## Stack

- **Next.js 15** App Router · static export (`output: "export"`)
- **TypeScript 5.7** strict
- **Tailwind v4** (CSS-first via `@theme` block in `globals.css`)
- **React 19** RC
- **Lucide React** for icons (already authorized by ADR 017)
- **Motion** (Framer Motion v11+) — declared as dependency but the
  current implementation uses pure CSS animations + IntersectionObserver
  (no library needed for v1). Motion is reserved for future stage-2
  enhancements (path animations, hover gestures, layout transitions).

Zero external dependencies for runtime besides Next/React/Lucide.

## Architecture

```
apps/landing-v2/
├── package.json
├── next.config.mjs       # output: "export" · trailingSlash · no Vercel
├── postcss.config.mjs    # Tailwind v4 postcss plugin
├── tsconfig.json         # strict + @/* path alias
├── biome.json            # lint config aligned with monorepo
├── public/
│   ├── favicon.svg       # L12 Hexagon Modern shield
│   └── robots.txt
└── src/
    ├── app/
    │   ├── layout.tsx        # root layout · metadata · fonts
    │   ├── page.tsx          # landing composition
    │   ├── globals.css       # Direction D tokens (@theme)
    │   └── demo/page.tsx     # interactive dashboard
    ├── lib/
    │   └── modules.ts        # 27-module catalogue (typed)
    └── components/
        ├── ui/
        │   ├── Logo.tsx         # L12 Hexagon Modern shield SVG
        │   ├── Reveal.tsx       # IntersectionObserver fade-in
        │   ├── Counter.tsx      # requestAnimationFrame number ticker
        │   └── PillarIcon.tsx   # 4 custom SVG icons (no emoji)
        ├── landing/
        │   ├── Header.tsx
        │   ├── Hero.tsx
        │   ├── TrustBar.tsx
        │   ├── LiveMetrics.tsx
        │   ├── PillarsGrid.tsx
        │   ├── ModulesCatalog.tsx (client · filtering)
        │   ├── Pricing.tsx
        │   └── Footer.tsx
        └── dashboard/
            └── DashboardShell.tsx   # /demo full mockup
```

## How to run

The app is wired into the existing pnpm workspace
(`pnpm-workspace.yaml` already covers `apps/*`).

```bash
# Install (from monorepo root)
pnpm install

# Dev server on port 3200
pnpm --filter @egide/landing-v2 dev

# Open
open http://localhost:3200/        # landing
open http://localhost:3200/demo/   # interactive dashboard

# Static export (production build)
pnpm --filter @egide/landing-v2 build
# Output: apps/landing-v2/out/  (deploy to Scaleway Object Storage + Edge)

# Lint + typecheck
pnpm --filter @egide/landing-v2 lint
pnpm --filter @egide/landing-v2 typecheck
```

## Sections of the landing (`/`)

In rendering order:

1. **Header** · sticky · brand + 5 nav links + dual CTA
2. **Hero** · "Compliance for the post-Vanta era." · live indicator · 3 CTAs · CLI install snippet
3. **TrustBar** · 7 certification chips (ANSSI, ISO 27001, NIS2 ready, RGPD, AGPL-3.0, FR/EU sovereign, air-gappable)
4. **LiveMetrics** · 4 KPI cards with animated counters (412 endpoints · 87% compliance · 23 tenants · 17 packs)
5. **PillarsGrid** · 4 macro pillars (Compliance, Identity, Endpoint, Detection) with custom SVG icons (no emoji)
6. **ModulesCatalog** · interactive filter (type + pillar) · 27 modules visible
7. **Pricing** · 4 tiers (Community · Starter · Growth · Scale) + 3 add-ons
8. **Footer** · final CTA banner + 5-column sitemap

## The `/demo` dashboard

Full interactive mockup of the MSP Operations Center:

- Sticky top bar with tenant selector, live indicator, search shortcut
- Sidebar with 3 nav groups (Console / Modules / Settings), active state
- 4 KPI cards with animated counters
- Activity chart (SVG sparkline with alert markers)
- Active alerts feed with pulse animation on critical
- Tenants posture table with score bars and color-coded status badges
- 4 pillar quick-access cards

All data is synthetic and hard-coded in `DashboardShell.tsx`. The page
is `noindex` (search engines won't show it).

## Design system rules

Inherited from ADR 017 (anti-AI-slop) **except** the accent color shift:

- No aurora · no mesh gradient · no orb glow
- No box-shadow elevation (subtle borders + bg shift only)
- No border-radius > 8px
- Motion budget ≤ 200ms (the reveal animation is a 600ms one-shot intro, not decorative)
- No emoji icons — all icons are custom SVG (`PillarIcon`)
- No stock illustrations
- Self-hosted fonts in production (currently loaded via Google Fonts at
  the CSS level; replace with `next/font` self-hosted before public launch)

## Open work

- [ ] Replace Google Fonts import with `next/font/google` self-hosted
  (per ADR 017 "no external CDN")
- [ ] Add `/modules` static page (catalogue alphabetical A-Z, Fortinet-style)
- [ ] Add `/solutions/{msp,smb,auditor}` persona pages (proposal D in
  the landing-proposals doc)
- [ ] Add comparison-vs-competitors table in the landing
- [ ] Add "Latest innovations" section (Cisco-style)
- [ ] Wire Plausible Analytics (self-hosted, EU)
- [ ] Open Graph image + Twitter card
- [ ] Sitemap.xml generator
- [ ] Cookie consent banner (CNIL-compliant, lightweight)

## Cross-references

- `docs/gtm/onepager-v4/` — final 5-page PDF that this landing operationalizes
- `docs/gtm/landing-proposals/` — 4 structural options analysed before
  picking Proposal A modified
- `docs/gtm/landing/competitor-analysis.md` — visual analysis of 14
  competitor landings that informed Direction D
- `docs/gtm/design-directions/direction-d/` — original Direction D
  identity specification + deep dive
- `docs/gtm/market-research/09-modules-catalogue.md` — full 27-module
  catalogue
- ADR 017 — Front-end identity (current, sovereign-green)
- ADR 020 — Front-end Cyber Enterprise pivot (TODO · ratifies this v2's
  visual departure from ADR 017)
