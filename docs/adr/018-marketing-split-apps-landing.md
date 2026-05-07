# ADR 018 — Marketing landing split into `apps/landing`

- **Status**: Accepted
- **Date**: 2026-05-07
- **Deciders**: solo founder
- **Refines**: ADR 015 (architecture) + ADR 017 (front-end identity)
- **Cited by**: STATUS.md (M6 open question §4 closed)

## Context

The original M0 plan placed all front-end surface inside a single
`apps/web` Next.js app:

- `(marketing)/` route group : public landing, pricing, docs, legal.
- `(dashboard)/` route group : authenticated tenant work surface.
- `api/` routes : auth callback, SSE streams, file upload.

By M6 a separate `apps/landing` had been added in parallel sessions.
This ADR documents why we keep both — and how we prevent drift.

## Forces

| Force | Pulls toward… |
|---|---|
| **Build leanness for marketing** — landing must be cheap to host, fast to deploy to a CDN | Static export, no server runtime, no Better-Auth client, no NATS, no tRPC client |
| **Sovereign hosting** (cf. ADR 017 anti-Vercel) | Scaleway Object Storage + Edge or OVH Web Cloud — both prefer pre-rendered static |
| **App requires server runtime** for SSE (NATS subscribe), Better-Auth, tRPC, file upload | `apps/web` must be Node runtime, not edge-only |
| **Persona reads README and ADRs** before opening the dashboard | Marketing surface must be reachable WITHOUT the heavier app booted |
| **One source of truth for visuals** (cf. ADR 017) | Shared design tokens + signature components live in `@egide/ui` so neither app drifts |
| **Solo dev cost** | Two apps double the build cost ; we accept the cost only if duplication is bounded |

## Decision

### Split `apps/landing` (static) from `apps/web` (server)

| | `apps/landing` | `apps/web` |
|---|---|---|
| Next.js mode | `output: "export"` (SSG) | Default (server runtime) |
| Build artifact | Static `out/` directory | `.next/` server bundle |
| Deploy target | Scaleway Object Storage + Edge / OVH Web Cloud | Helm chart, Docker container |
| Routes | `/` only — single landing page | `(marketing)/` + `(dashboard)/` + `api/` |
| Dependencies | `@egide/ui` + `lucide-react` + Next.js + Tailwind v4 | All of landing + `@trpc/client` + `better-auth/client` + `nats` + `superjson` + `shiki` |
| Server features | None | Better-Auth, NATS SSE, file upload, OG images, sitemap, robots.ts |
| Cache TTL | Hours (immutable except on tag) | Minutes (live data) |
| Port (dev) | 3100 | 3000 |

`apps/web` keeps a `(marketing)/` route group so authenticated users can
seamlessly navigate from `/dashboard` to `/pricing` without leaving the
authenticated origin. **The two surfaces are not redundant** ; they
target different users in different contexts:

- **Anonymous visitor** → `landing.egide.io` (static, fast, cheap).
- **Logged-in user** → `app.egide.io/(marketing)/...` (same look, but
  consistent with auth state and tRPC-backed dynamic content).

### Anti-drift discipline

To prevent the two apps from cosmetically diverging:

1. **All visual primitives live in `@egide/ui`** (cf. ADR 017). Buttons,
   cards, code blocks, anchor chips, cascade nodes — everything visual
   is a signature component, not a per-app local file.
2. **Tokens are CSS variables imported from `@egide/ui/styles/base.css`
   and `tokens.css`** in both apps. No app-local color or font.
3. **Sections like `Hero`, `Pricing`, `ShowMeTheCode`, `Sovereignty`,
   `WhatItDoes`, `HowWeBuildIt`, `Footer` exist in both apps** — but
   if their structure changes in one, the change MUST land in the
   other within the same PR. Reviewer enforces.
4. **No business logic in either marketing surface**. Anything dynamic
   (LiveStatus from GitHub API, install command latest tag, etc.) is a
   server fetch in `apps/web` and an ISR build-time fetch in
   `apps/landing` — not a client-side fetch.

If duplication grows beyond ~6 sections, **promote the shared sections
into `@egide/ui` as composite components** rather than maintain two
copies.

### What lives where

- **`apps/landing` ONLY** (decision):
  - Static OG image bundle (no `next/og` runtime).
  - `robots.txt` and `sitemap.xml` for the public domain.
  - Pre-built install command snippet referencing the latest GitHub tag.

- **`apps/web` ONLY** (decision):
  - Better-Auth login / signup / OAuth flows.
  - tRPC client and SSE consumer.
  - Dashboard pages (`(dashboard)/...`).
  - Dynamic OG image generation for shared dashboard links.
  - File upload endpoint (POST handler).

- **Both apps** (synchronized via PR):
  - Hero, Pricing, ShowMeTheCode, Sovereignty, WhatItDoes,
    HowWeBuildIt, Footer.
  - Tokens via `@egide/ui`.
  - Lucide icon set.

## Consequences

- Two `package.json`, two `tsconfig.json`, two `next.config.mjs`,
  two `tailwind.config` (well, two CSS-driven `@theme` blocks).
- Deploy pipeline duplicates : two Dockerfiles (`apps/landing/Dockerfile`
  builds the static export ; `apps/web/Dockerfile` builds the Node
  runtime image).
- The static export of `apps/landing` is uploadable to Scaleway Object
  Storage as part of `release.yml` — no Helm chart needed for it.
- Build time grows by ~30s per release. Acceptable.
- The split unlocks future evolution :
  - Localize landing to French + English without touching the dashboard.
  - A/B test marketing copy without redeploying the dashboard.
  - Cache landing for 24h on the edge.
- A consolidation back to a single app remains possible (NextJS could
  do both with edge runtime + static segments) ; we revisit if the
  sovereign hosting story changes (Scaleway adds full Next.js runtime
  parity, for example).

## Why not consolidate now

Vercel and Cloudflare Pages handle "marketing static + app dynamic in
one Next.js" cleanly because they expose mixed runtimes. Scaleway
Object Storage and OVH Web Cloud do not — they expect pure static.
Splitting is the price of sovereignty, not a design preference.

## Open questions

- When landing supports French + English (M9+), do we keep them in the
  same project or split per locale ? Probably same project + i18n
  routing (`/fr`, `/en`).
- When the dashboard adds public marketing-grade case studies (M12+),
  do they live in `apps/web/(marketing)/` or in `apps/landing/case-studies/` ?
  Defer to that sprint ; lean toward `apps/landing` to keep them
  cacheable and SEO-friendly.
