# Design System — Tokens & Composants

> Source of truth pour tout ce qui se voit. Versionnée comme du code.

## Design Tokens

### Couleurs
```
color.brand.primary    = #...
color.brand.secondary  = #...
color.surface.default  = #...
color.surface.elevated = #...
color.text.primary     = #...
color.text.muted       = #...
color.feedback.success = #...
color.feedback.warning = #...
color.feedback.error   = #...
color.feedback.info    = #...
```

### Typographie
```
font.family.sans = ...
font.family.mono = ...

font.size.xs   = 12 / 16
font.size.sm   = 14 / 20
font.size.base = 16 / 24
font.size.lg   = 18 / 28
font.size.xl   = 24 / 32
font.size.2xl  = 32 / 40
font.size.3xl  = 48 / 56
```

### Espacement (échelle 4px)
```
spacing.1 = 4   spacing.5  = 20   spacing.10 = 48
spacing.2 = 8   spacing.6  = 24   spacing.12 = 64
spacing.3 = 12  spacing.7  = 32   spacing.16 = 96
spacing.4 = 16  spacing.8  = 40   spacing.20 = 128
```

### Rayon, ombre, motion
```
radius.sm = 4   radius.md = 8   radius.lg = 12   radius.full = 9999
shadow.sm = ...
shadow.md = ...
motion.duration.fast    = 120ms
motion.duration.default = 200ms
motion.easing.standard  = cubic-bezier(0.2, 0, 0, 1)
```

## Composants — Inventaire

| Composant | États | A11y notes | Status |
|---|---|---|---|
| Button | default, hover, active, focus, disabled, loading | role=button, aria-busy | À faire |
| Input | default, focus, error, disabled, with-icon | label associé, aria-invalid | À faire |
| Modal | open, closing | focus-trap, ESC close | À faire |
| Toast | info, success, warning, error | role=status / role=alert | À faire |
| Table | empty, loading, error, sortable, paginated | caption, scope | À faire |
| Form | | aria-describedby, errors live region | À faire |

## Règles

- Aucun pixel inline en dehors des tokens
- Aucun composant créé sans variant **focus-visible** et **disabled**
- Tout composant interactif a un test d'accessibilité automatisé (axe-core)
