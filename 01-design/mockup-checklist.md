# Design — Mockup Checklist

> Design avant code. Tous les écrans clés cliquables avant `git init` applicatif.
> Date : 2026-05-19.

## Outils retenus

| Outil | Rôle | Raison |
|---|---|---|
| **Next.js 15 + Tailwind v4** | Prototypes haute-fi cliquables hébergés (apps/landing-v2 archivée) | Réutilise le futur stack — gain de temps × 5 |
| **Excalidraw** | Flows low-fi + diagrammes architecture | Open source, embed PNG dans Markdown |
| **Figma Community** | Si besoin de mockups avancés non livrés par Next | Plan free OK pour solo |
| **Penpot** | Alternative OSS souveraine | Anti-Figma cloud si besoin |

> Pas de v0.dev / Claude Artifacts pour les mockups définitifs — la v1 landing-v2 montre que partir directement en Next.js produit un livrable **prod-ready**.

## Sitemap v0.2

```
egide.fr                                  ← landing publique
  ├── /                                    Accueil
  ├── /produit                             Détail 5 piliers + 33 services
  ├── /tarifs                              Essentiel · Sérénité · Direction
  ├── /secteurs/cabinet-juridique          Persona juridique
  ├── /secteurs/cabinet-medical            Persona santé (HDS)
  ├── /secteurs/industrie                  Persona industrie agro
  ├── /secteurs/commerce                   Persona commerce
  ├── /secteurs/bureau-etudes              Persona BE
  ├── /a-propos                            Équipe + mission
  ├── /faq                                 8 questions courantes
  ├── /contact                             Cal.com embed
  ├── /demo                                Démo interactive publique
  └── /legal/{mentions,cgv,privacy,security}

app.egide.fr                              ← dashboard dirigeant authentifié
  ├── /                                    Vue d'ensemble (KPI + 5 piliers)
  ├── /alertes                             Centre alertes (arbitrage)
  ├── /equipes                             Annuaire collaborateurs
  ├── /parc                                Inventaire IT
  ├── /coffre                              Coffre-fort MDP
  ├── /sauvegardes                         Sauvegardes + tests
  ├── /surveillance                        SOC live
  ├── /reseau                              Réseau & filtrage
  ├── /acces                               Gestion accès
  ├── /prestataires                        Accès tiers
  ├── /connexions                          Sessions actives
  ├── /sensibilisation                     Faux phishing + e-learning
  ├── /documents                           Documents & audits
  ├── /rapports                            COMEX + cyber-assurance
  ├── /profil                              Profil dirigeant
  ├── /equipe                              Équipe console
  ├── /facturation                         Factures Égide
  └── /integrations                        Connecteurs externes

portal.egide.fr                           ← portail collaborateur authentifié
  ├── /                                    Mon statut perso
  ├── /formations                          E-learning 18 modules
  ├── /charte                              Charte signée
  ├── /sos                                 Bouton SOS
  └── /sessions                            Mes sessions / appareils
```

## 3 parcours critiques (mockups cliquables prioritaires)

### Parcours 1 — Acquisition + audit gratuit (Marc, dirigeant)

`egide.fr/` → CTA « Réserver audit gratuit » → `egide.fr/contact` (Cal.com) → e-mail confirmation → visio J+3 → rapport PDF J+5 → signature contrat → onboarding 48 h.

**Mockups requis** :
- [ ] `/` (Hero + 5 piliers + tarifs + FAQ + témoignages)
- [ ] `/contact` (Cal.com embed avec sélection créneau)
- [ ] E-mail de confirmation (template HTML)
- [ ] Rapport d'audit PDF (15 pages template — déjà fait pour DAT v1)
- [ ] Page « signature contrat » (Yousign API ou Égide simple eSign)

### Parcours 2 — Dashboard dirigeant (Marc, post-déploiement)

`app.egide.fr/` (overview) → clic alerte critique → arbitrage → confirmation.
Puis : `/rapports` → télécharger COMEX + dossier cyber-assurance.

**Mockups requis** :
- [ ] `/` (vue d'ensemble — score + 5 piliers feux tricolores + bandeau alertes)
- [ ] `/alertes` (centre alertes avec filtre sévérité)
- [ ] Modale arbitrage (« Marie a un mot de passe trop faible. Régénérer ? »)
- [ ] `/rapports` (liste mensuelle + boutons télécharger PDF)
- [ ] PDF COMEX 1 page (template)
- [ ] PDF cyber-assurance Hiscox / AXA / Generali (3 templates)

### Parcours 3 — Portail collaborateur (Sophie, salariée)

`portal.egide.fr/` → onboarding mots de passe + MFA → suivi formations + signalement mail.

**Mockups requis** :
- [ ] `/` (mon score · 4 KPI feux tricolores)
- [ ] `/formations` (18 modules listés · scoring · badges)
- [ ] Module e-learning standard (lecture vidéo + quiz)
- [ ] Modal « signaler ce mail » (depuis extension Outlook/Gmail)
- [ ] `/sos` (bouton d'urgence + 4 choix prédéfinis)

## Livrables avant code v0.2

- [x] **Sitemap** ✓ (ci-dessus)
- [ ] **User flows** Excalidraw — au minimum les 3 parcours critiques
- [ ] **Wireframes low-fi** — toutes les pages, validés solo founder
- [ ] **Mockups haute-fi** — pages clés ≥ 8 (landing + dashboard overview + 6 sous-pages dashboard)
- [ ] **États** pour chaque écran clé :
  - [ ] Empty state
  - [ ] Loading state (skeleton)
  - [ ] Error state (avec message actionnable)
  - [ ] Success state
  - [ ] Permission denied (403)
  - [ ] No data (premier jour, parc vide)
- [ ] **Responsive** : mobile 375px · tablet 768px · desktop 1280px+
- [x] **Dark mode** par défaut + light mode (cf. design-system.md)
- [x] **Composants design system** documentés (cf. `design-system.md` · 10 composants signature)
- [ ] **Microcopy** validé — français vouvoyé, pas de jargon non expliqué
- [ ] **Accessibilité** validée (cf. checklist WCAG 2.2 AA ci-dessous)
- [ ] **Prototype cliquable** lié dans ce fichier

## Prototype cliquable (archivé v0.1, à réutiliser)

La v1 landing-v2 archivée contient **déjà** :
- 8 sections landing complètes
- 17 pages `/demo` dashboard mockup haute-fi
- Système de tokens Direction D opérationnel
- Cohérence dark / light mode validée

→ **À faire en Sprint 1 Design** : ramener ces assets depuis l'archive vers la v0.2 :

```bash
git checkout archive-v0.1.0-grc-pivot -- apps/landing-v2/
mv apps/landing-v2/* ./prototypes/landing-v2/
git add prototypes/landing-v2
git commit -m "feat(design): restore landing-v2 prototype from archive"
```

URL prototype local : `http://localhost:3200` (après `pnpm dev` dans `prototypes/landing-v2/`).
URL prototype hébergé : à pousser sur Scaleway Edge ou OVH Web Cloud.

## Checklist accessibilité (WCAG 2.2 AA — non négociable)

- [ ] Contraste texte ≥ **4.5:1** (≥ 3:1 pour texte ≥ 18 pt)
- [ ] Aucune info portée par la couleur seule (toujours icône + texte)
- [ ] Cibles tactiles ≥ **24×24 CSS px** (Target Size minimum AA)
- [ ] Focus visible (outline 2px cyan custom OK si contraste suffisant)
- [ ] Ordre de tabulation logique (testé clavier seul)
- [ ] Toutes les images ont un `alt` prévu (ou `alt=""` si décoratif)
- [ ] Formulaires : labels associés, messages d'erreur via `aria-describedby`
- [ ] Pas d'animation auto &gt; 5 s sans contrôle (motion budget 200 ms anyway)
- [ ] Headings hiérarchiques (un seul h1, pas de saut h2→h4)
- [ ] `prefers-reduced-motion` respecté (animation supprimée si flag actif)
- [ ] Test axe-core en CI sur chaque PR landing/dashboard

## Sign-off

Solo founder = sign-off unique en v0.2. Quand l'équipe grandit (≥ 2 personnes) :

| Rôle | Nom | Date | OK ? |
|---|---|---|---|
| Product (PO) | Mushhyé Krief | … | ⏳ |
| Design | Mushhyé Krief (cumul) | … | ⏳ |
| Tech Lead | Mushhyé Krief (cumul) | … | ⏳ |
| Security | Mushhyé Krief (cumul) | … | ⏳ |

**Gate de sortie Phase 1** : 3 parcours critiques cliquables en local + checklist a11y validée + design-system.md complet + 5 ADRs design-related acceptés (cf. `02-architecture/adr/`).
