# Definition of Ready (DoR) — Égide v0.2

> Critères qu'une **user story doit remplir** pour entrer en sprint planning.
> Sans DoR : on planifie de l'inconnu, on dépasse, on râle.
> Date : 2026-05-19.

Une story est **Ready** si **toutes** les cases sont cochées :

## Compréhension

- [ ] La story suit le format **INVEST** (Independent, Negotiable, Valuable, Estimable, Small, Testable)
- [ ] Au moins **1 persona cible** identifié parmi : Marc (dirigeant), Sophie (salariée), Béatrice (courtière), SOC (interne)
- [ ] Bénéfice utilisateur explicite (`afin de …`)
- [ ] Lien avec un Epic du backlog (`06-scrum/product-backlog.md`)
- [ ] Lien avec une métrique business (`00-discovery/product-vision.md`)

## Acceptation

- [ ] 3 à 7 critères au format **Given / When / Then**
- [ ] **Edge cases couverts** : empty state · loading · error · unauthorized · concurrent · offline (pour edge agent)
- [ ] Maquette / mockup lié (lien `01-design/` ou `prototypes/landing-v2/`)
- [ ] Microcopy validé (français vouvoyé, pas de jargon technique exposé au dirigeant)

## Sécurité (DoS-aware)

- [ ] Menaces **OWASP Top 10 Web** applicables identifiées (cf. `04-security/owasp-top10-web.md`)
- [ ] Menaces **OWASP Top 10 LLM** identifiées si la story touche à un LLM (translator, reporter, COMEX)
- [ ] Donnée manipulée **classifiée** : Public · Interne · PII · Secret · Tenant-scoped
- [ ] Si entrée utilisateur : règle de validation Zod / Pydantic décrite
- [ ] Si nouveau flux cross-tenant : update `02-architecture/threat-model-stride.md`

## Technique

- [ ] Dépendances externes connues (API Mistral, Wazuh, Authentik, OVH S3…) et accessibles en staging
- [ ] Aucune ADR manquante pour les choix structurants impliqués (sinon créer l'ADR avant la story)
- [ ] Story découpée si > **L (Large)** — sinon retour au backlog pour split
- [ ] Si la story touche RLS Postgres : test cross-tenant écrit avant l'implé

## Estimation

- [ ] Estimée en T-shirt (XS / S / M / L / XL) par fondateur (solo Y1) ou équipe (Y2+)
- [ ] Priorité **MoSCoW** posée (Must / Should / Could / Won't pour cette release)
- [ ] Ordre de grandeur effort : XS ≤ 4 h · S ≤ 1 j · M ≤ 3 j · L ≤ 1 sem · XL = à split

## Spécifique Égide v0.2

- [ ] Si la story touche le **multi-tenant** : RLS PG validée + tests cross-tenant inclus
- [ ] Si la story touche **edge agent** : mTLS + Ed25519 + executor allow-list respectés (cf. v0.1 ADR 019 archivé)
- [ ] Si la story modifie un **rapport client** (COMEX, cyber-assurance) : revu par fondateur OBLIGATOIRE avant merge
- [ ] Si la story ajoute un **nouvel OSS hébergé** : ADR créée + license check + osv-scanner OK + plan d'opération documenté
- [ ] Si la story touche **landing publique** : sign-off design + accessibilité WCAG 2.2 AA

## Refus de DoR

Une story qui rate la DoR ne tombe pas dans un sprint. Elle est :

1. **Renvoyée au backlog** avec commentaire « manque X »
2. **Re-affinée** au prochain Backlog Refinement
3. **Discutée** en daily si elle bloque une autre story

> Le but n'est pas d'être bureaucratique, c'est de ne pas s'engager à livrer ce qu'on ne comprend pas encore.
