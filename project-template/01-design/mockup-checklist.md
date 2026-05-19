# Design — Mockup Checklist

> Mockup-first : **design avant code**, **clic réel sur tous les écrans clés** avant tout `git init` applicatif.

## Outils suggérés

- **Figma** (source of truth) avec auto-layout + variables
- **Penpot** (alternative open-source)
- **v0.dev / Claude Artifacts** pour prototypage rapide cliquable
- **Excalidraw** pour flows et low-fi

## Livrables avant code

- [ ] **Sitemap** — l'arborescence complète des pages
- [ ] **User flows** — au minimum les 3 parcours critiques (signup, action core, monétisation)
- [ ] **Wireframes low-fi** — toutes les pages, validés équipe
- [ ] **Mockups haute-fi** — pages clés (≥ 5)
- [ ] **États** pour chaque écran clé :
  - [ ] Empty state
  - [ ] Loading state (skeleton)
  - [ ] Error state (avec message actionnable)
  - [ ] Success state
  - [ ] Permission denied
- [ ] **Responsive** : mobile (375px), tablet (768px), desktop (1280px+)
- [ ] **Dark mode** si applicable
- [ ] **Composants design system** documentés (cf. `design-system.md`)
- [ ] **Microcopy** validé (i18n-ready si multi-langue)
- [ ] **Accessibilité** validée (cf. checklist a11y ci-dessous)
- [ ] **Prototype cliquable** lié dans ce fichier : <URL Figma>

## Checklist accessibilité (WCAG 2.2 AA)

- [ ] Contraste texte ≥ 4.5:1 (3:1 pour gros texte ≥ 18pt)
- [ ] Aucune info portée par la couleur seule
- [ ] Cibles tactiles ≥ 24×24 CSS px (Target Size minimum AA)
- [ ] Focus visible (outline custom OK si contraste suffisant)
- [ ] Ordre de tabulation logique
- [ ] Toutes les images ont un `alt` prévu (ou `alt=""` si décoratif)
- [ ] Formulaires : labels associés, messages d'erreur clairs
- [ ] Pas d'animation auto > 5s sans contrôle
- [ ] Headings hiérarchiques (un seul h1, pas de saut h2→h4)

## Sign-off

| Rôle | Nom | Date | OK ? |
|---|---|---|---|
| Product | | | |
| Design | | | |
| Tech Lead | | | |
| Security | | | |
