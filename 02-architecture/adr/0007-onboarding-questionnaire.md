# 0007 — Questionnaire d'onboarding pré-audit

- **Statut** : Accepted
- **Date** : 2026-05-19
- **Décideurs** : @founder
- **Tags** : #onboarding #ux #data #v0.2

## Contexte et problème

L'audit gratuit dirigeant (30 min visio) ne suffit pas à recueillir les ~55 informations nécessaires pour :

- Personnaliser le devis (pricing fin selon postes + intégrations + SLA)
- Alimenter le `matchmaker` (pack métier + stack OSS + variables Ansible)
- Pré-remplir EBIOS RM + registre RGPD + dossier cyber-assurance
- Générer le rapport d'audit PDF 15 pages livré J+2
- Estimer le `cyber_maturity_score` baseline (avant Égide)

Sans questionnaire structuré : oublis garantis · audits inégaux · matchmaker peu précis · devis approximatif.

## Drivers de décision

- D1 : **Persona non-tech** : le wizard doit être simple, court, sans jargon · 55 questions max en ≤ 20 min
- D2 : **Taux de complétion** : cible &gt; 70 % (vs &lt; 30 % pour les formulaires long-form classiques)
- D3 : **Reprise après abandon** : sauvegarde partielle obligatoire (cookie + magic link e-mail)
- D4 : **Data quality** : validation Zod côté serveur · pas de réponse vide non-justifiée
- D5 : **GDPR** : minimum nécessaire · pas de question intrusive sans justification (CA optionnel, prime assurance optionnel)
- D6 : **Output machine-readable** : `profil_tenant.json` validé Zod consommable directement par matchmaker

## Options considérées

### Option A — Formulaire long-form 1 page (55 questions sur 1 scroll)

- ❌ Taux complétion projeté &lt; 30 % (benchmark Hubspot · Typeform 2024)
- ❌ Anxiogène pour dirigeant non-tech
- ✅ Simple à coder
- 💰 Coût : faible mais ROI catastrophique
- 🔒 Aucun impact

### Option B — Wizard multi-étapes 7 sections (cible 20 min) — ✅ choisie

- ✅ Taux complétion projeté &gt; 70 % (UX Typeform-like progressive disclosure)
- ✅ Save partial après chaque section · reprise par magic link 7 j
- ✅ Validation par section (impossible de skip)
- ✅ Barre de progression visible (« 3/7 sections · 11/20 min »)
- ✅ Mobile-first (le dirigeant remplit dans le train)
- ❌ Plus complexe à coder (state machine + sessions)
- 💰 Coût : 1 sprint pour MVP
- 🔒 Surface auth nouvelle (magic link) à durcir

### Option C — Visio audit gratuit uniquement, formulaire au SOC en post

- ❌ Le SOC doit re-saisir 55 réponses → goulot
- ❌ Devis impossible à générer auto
- ❌ Pas de scaling au-delà de 3-5 audits/mois

### Option D — Wizard + IA conversationnel (LLM répond aux questions du dirigeant)

- ✅ UX moderne
- ❌ Coût LLM élevé pour chaque audit
- ❌ Risque PII tenant en clair envoyée à Mistral pré-anonymisation
- ❌ Validation Zod plus difficile sur free-text
- 🔁 Reporter v0.4 si demande émerge

## Décision

**Option B choisie : wizard multi-étapes 7 sections.**

### Architecture du wizard

| Composant | Stack | Rôle |
|---|---|---|
| `survey-web` | Next.js 15 (statique → static export possible) | UI wizard 7 sections · 55 fields |
| `survey-api` | Bun + tRPC (sous-domaine de api-gateway) | Save partial · scoring · génération devis |
| Stockage | PG table `survey_responses` (RLS par session_id) | Réponses validées Zod par section |
| Auth | Magic link e-mail (token usage unique 7 j) | Reprise après abandon |
| State machine | Statuts : `started` → `section_N_done` (1-7) → `submitted` → `audit_scheduled` → `report_sent` | Audit trail |

### Flux utilisateur

```
1. Visiteur arrive sur egide.fr/audit-gratuit
2. Champ e-mail → magic link envoyé
3. Click sur lien → ouverture wizard à la section 1
4. Remplit section 1 (8 questions) → SAVE auto en fond → next section
5. (peut quitter et reprendre via lien e-mail)
6. À la section 7 / 7 → SUBMIT final → display score cyber + 3 recos + bouton « réserver audit visio »
7. Click → Cal.com embed (cf. story 1.1)
```

### Validation Zod

Chaque section a son schéma Zod côté `survey-api`. Le client valide en live (Zod browser bundle &lt; 30 KB) + revalide côté serveur (autoritaire).

### Algorithme `cyber_maturity_score`

Détaillé dans `00-discovery/onboarding-questionnaire.md` § « Calcul du `cyber_maturity_score` ». 13 critères pondérés totalisant 100 points.

### Algorithme `recommended_tier`

Détaillé dans `00-discovery/onboarding-questionnaire.md` § « Recommandation `recommended_tier` ». Règles déterministes (pas de LLM).

### Anti-patterns rejetés

- ❌ « Demandez à votre DSI » placeholder · le dirigeant non-tech n'a PAS de DSI
- ❌ Question ouverte free-text sauf si vraiment libre (« autre · précisez »)
- ❌ Pop-up modal au milieu du wizard
- ❌ Captcha sur sections internes (uniquement à l'envoi de magic link)
- ❌ Persistance cookies tracker analytics intrusifs (Plausible OK)
- ❌ A/B test sur le wizard avant 100 répondants (statistiquement absurde)

## Conséquences

- ✅ **Devis instantané** : à la fin du wizard, le visiteur voit son tier recommandé + estimation prix
- ✅ **Audit visio 30 min focalisé** sur la **validation** (vs collecte) → SOC peut traiter 3× plus d'audits/mois
- ✅ **Matchmaker précis** : input structuré pré-validé Zod
- ✅ **EBIOS RM 60 % pré-rempli** automatiquement depuis les 55 réponses
- ✅ **Score cyber baseline** pour la métrique « gain Égide » (delta avant/après)
- ⚠️ **Coût UX** : 1 sprint full pour MVP (wizard + magic link + save partial)
- ⚠️ **Dette acceptée** : la version 1 sera linéaire (pas de branches conditionnelles complexes type « si M365, demander aussi … » sauf 3.6 Proxmox version conditionnelle)
- 🔁 **Réversibilité** : Facile (ajouter/retirer des questions sans casser le schéma · versionner `survey_responses.schema_version`)

## Suivi

- **Date de revue** : 2026-09-19 (4 mois, post-3 pilotes)
- **Métrique de validation** : taux de complétion &gt; 70 % · temps médian ≤ 22 min · taux conversion wizard → audit visio &gt; 60 %
- **Détection si décision mauvaise** : taux complétion &lt; 50 % OU dirigeants se plaignent en visio → A/B test version courte 30 questions OU formulaire intelligent conditionnel

## Références

- Story 0.1, 0.2, 0.3, 0.4 dans `00-discovery/user-stories.md`
- Source of truth : `00-discovery/onboarding-questionnaire.md`
- Hypothèses critiques H9, H10 dans `00-discovery/product-vision.md`
- ADR 0008 (catalogue intégrations) pour la section 8 post-signature
