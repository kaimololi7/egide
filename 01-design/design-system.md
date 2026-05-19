# Design System — Égide v0.2

> Source of truth visuelle. Versionnée comme du code.
> Direction **« Cyber Enterprise »** Fortinet-inspired : navy + cyber red + signal cyan.
> Dark mode par défaut, light mode supporté via `[data-theme="light"]`.
> Date : 2026-05-19.

## Identité

| Trait | Valeur |
|---|---|
| Voix | Direct, factuel, pas de superlatifs. Vouvoiement obligatoire (TPE FR). |
| Anti-AI-slop | Pas d'aurora, pas de mesh gradient, pas d'orb glow, pas de border-radius &gt; 8 px, pas d'animation décorative &gt; 200 ms. |
| Lexique interdit | « supercharge », « unlock », « seamless », « AI-powered », « 10× », « revolutionize », « cutting-edge », « industry-leading ». |
| Lexique préféré | Verbes d'action, chiffres exacts, parenthèses pour expliquer le jargon une seule fois. |

## Design Tokens

### Couleurs · Dark (défaut)

```css
/* Surfaces */
--color-bg              : #0A1628;  /* navy profond */
--color-bg-deep         : #050B16;
--color-surface         : #102236;
--color-raised          : #182E47;
--color-border          : #1F3553;
--color-border-strong   : #2B4768;

/* Text */
--color-text            : #FFFFFF;
--color-text-2          : #B8C5D6;  /* corps */
--color-text-3          : #6B7E96;  /* meta, muted */

/* Accent primaire — cyber red */
--color-accent          : #DA2F2F;
--color-accent-hover    : #E94545;
--color-accent-deep     : #A52020;

/* Signal cyan */
--color-cyan            : #00BFD8;
--color-cyan-dim        : #007A8C;

/* Sémantique */
--color-success         : #22C55E;
--color-warning         : #FFA000;
--color-danger          : #FF4040;
--color-critical        : #DC0000;
```

### Couleurs · Light (`[data-theme="light"]`)

```css
--color-bg              : #FFFFFF;
--color-bg-deep         : #F4F6FA;
--color-surface         : #FFFFFF;
--color-text            : #0A1628;
--color-text-2          : #3B4A63;
--color-text-3          : #6B7E96;
--color-accent          : #C42121;       /* dimmed pour lisibilité */
--color-cyan            : #008CA0;
```

### Couleurs · 5 piliers (codes produit)

| Pilier | Token | Dark | Light |
|---|---|---|---|
| 1 — Protection postes | `--color-p1` | `#DA2F2F` | `#C42121` |
| 2 — Accès / mots de passe | `--color-p2` | `#00BFD8` | `#008CA0` |
| 3 — Sauvegarde / continuité | `--color-p3` | `#8B5A8B` | `#6B4A8B` |
| 4 — Sensibilisation | `--color-p4` | `#FF9933` | `#B45309` |
| 5 — Conformité, PSSI | `--color-p5` | `#22C55E` | `#15803D` |

### Typographie

```css
--font-sans     : "Inter", -apple-system, system-ui, "Segoe UI", Roboto, sans-serif;
--font-display  : "Inter Tight", "Inter", sans-serif;
--font-mono     : "IBM Plex Mono", ui-monospace, "SF Mono", Monaco, monospace;

/* Échelle (rem + line-height) */
--text-xs    : 0.75rem  / 1rem;      /* 12 / 16 */
--text-sm    : 0.875rem / 1.25rem;   /* 14 / 20 */
--text-base  : 1rem     / 1.5rem;    /* 16 / 24 */
--text-lg    : 1.125rem / 1.75rem;   /* 18 / 28 */
--text-xl    : 1.25rem  / 1.75rem;   /* 20 / 28 */
--text-2xl   : 1.5rem   / 2rem;      /* 24 / 32 */
--text-3xl   : 2rem     / 2.25rem;   /* 32 / 36 */
--text-4xl   : 2.75rem  / 1.02;      /* hero */
```

**Règle** : `font.display` réservé aux H1-H2 marketing avec letter-spacing `-0.025em`. Le reste = `font.sans`.

### Espacement (échelle 4 px)

```css
--space-1  : 4px    --space-5  : 20px   --space-10 : 48px
--space-2  : 8px    --space-6  : 24px   --space-12 : 64px
--space-3  : 12px   --space-7  : 32px   --space-16 : 96px
--space-4  : 16px   --space-8  : 40px   --space-20 : 128px
```

### Rayon, ombre, motion

```css
--radius-sm    : 3px;
--radius       : 4px;
--radius-lg    : 6px;
--radius-xl    : 8px;       /* hard cap : pas de radius > 8 px */

/* Shadows — minimales (anti-élévation visuelle) */
--shadow-card     : 0 1px 0 rgba(0,0,0,0.25);
--shadow-elevated : 0 1px 0 rgba(0,0,0,0.35), 0 12px 32px -16px rgba(0,0,0,0.55);

/* Motion */
--duration-fast    : 100ms;
--duration         : 150ms;
--duration-slow    : 200ms;        /* hard cap : pas d'animation > 200 ms */
--ease-out         : cubic-bezier(0.16, 1, 0.3, 1);
```

## Composants — Inventaire signature

10 composants à construire dans `@egide/ui` (TS + Tailwind v4).

| Composant | Rôle | États | A11y | Status |
|---|---|---|---|---|
| `<Button>` | CTA principal/cyan/ghost · 3 sizes | default, hover, active, focus-visible, disabled, loading | `role="button"`, `aria-busy` quand loading | À faire |
| `<Input>` | Champ texte avec label | default, focus, error, disabled, with-icon | label associé, `aria-invalid`, `aria-describedby` pour aide/erreur | À faire |
| `<Modal>` | Approval critique dirigeant | open, closing | focus-trap, ESC close, restore focus | À faire |
| `<Toast>` | Notif éphémère | info, success, warning, error | `role="status"` / `role="alert"` | À faire |
| `<TenantHealthBar>` | Score cyber 0-100 dashboard | computing, ok, warn, critical | aria-valuenow, aria-valuemax | À faire |
| `<PillarCard>` | Carte pilier (5 couleurs) | default, alert | label visible non-couleur (icône + texte) | À faire |
| `<AlertChip>` | Pastille alerte SOC | info, warn, critical | aria-label décrit la gravité | À faire |
| `<ProofTrail>` | Audit log lisible | default, expanded | landmark `role="log"` | À faire |
| `<DeploymentTimeline>` | Progress 48 h | step pending/active/done/failed | aria-current="step" | À faire |
| `<SoftwareGrid>` | 33 services 5 piliers | default, filtered | aria-controls pour filtres | À faire |

## Mises en garde

- **Aucun pixel inline** en dehors des tokens (variables CSS).
- **Aucun composant** créé sans variant **focus-visible** explicite.
- **Tout composant interactif** a un test d'accessibilité automatisé (axe-core en CI).
- **Pas de border-radius &gt; 8 px** sous aucune exception (radius hard cap).
- **Pas d'animation décorative &gt; 200 ms** (le `<Reveal>` était un fade 600 ms en v0.1 — supprimé en v0.2 car break sous no-JS et anti-SEO).
- **Police self-hostée** via `next/font/google` (zéro CDN externe — voir ADR 0004).
- **Dark mode par défaut** ; light mode via classe `[data-theme="light"]` sur `<html>`.

## Inspiration archivée

Pour référence, la v0.1 landing-v2 (archivée) implémente déjà ces tokens dans
`apps/landing-v2/src/app/globals.css` (Direction D).
Restaurable depuis l'archive avec :

```bash
git show archive-v0.1.0-grc-pivot:apps/landing-v2/src/app/globals.css
```

Les 17 pages `/demo` dashboard + 8 sections landing servent de **mockup haute-fi** validé pour la v0.2 (voir `mockup-checklist.md`).
