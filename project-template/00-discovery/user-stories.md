# User Stories — Initial Backlog

> Format : INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable).
> Une story = `En tant que [persona], je veux [action], afin de [bénéfice].`
> Acceptation : **Given / When / Then** (Gherkin), 3 à 7 critères max.

## Epic 1 — [Titre court]

**Objectif business** : …
**Métrique d'impact** : …

### Story 1.1 — [Titre]

**En tant que** [persona]
**Je veux** [action]
**Afin de** [bénéfice]

**Critères d'acceptation**
- **Given** … **When** … **Then** …
- **Given** … **When** … **Then** …

**Critères de sécurité associés** (lien OWASP)
- _ex: A01 Broken Access Control — toute requête vérifie l'ownership_
- _ex: LLM01 Prompt Injection — toute entrée utilisateur passe par le filtre prompt-shield_

**NFR liés**
- Perf : p95 < 300ms
- A11y : navigable clavier seul, contraste AA
- Observability : event `feature_used` émis avec user_id hashé

**Estimation** : XS / S / M / L / XL
**Priorité** : Must / Should / Could / Won't (MoSCoW)

---

### Story 1.2 — …

## Epic 2 — …
