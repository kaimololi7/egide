# Threat Model — STRIDE — Égide v0.2

> À faire **avant** la première ligne de code, sur la base de `system-overview.md`.
> Revisité à chaque ajout de container, intégration externe, ou changement de frontière de confiance.
> Date : 2026-05-19 · Auteur : Mushhyé Krief.

## Méthode

Pour chaque **container** + chaque **flux entre containers**, lister les menaces selon STRIDE :

| Lettre | Menace | Propriété attaquée |
|---|---|---|
| **S** | Spoofing | Authenticité |
| **T** | Tampering | Intégrité |
| **R** | Repudiation | Non-répudiation |
| **I** | Information Disclosure | Confidentialité |
| **D** | Denial of Service | Disponibilité |
| **E** | Elevation of Privilege | Autorisation |

**Score** = Impact (1-4) × Likelihood (1-4). Risque ≥ 9 = bloquant pour Sprint 1.

## Inventaire des assets critiques

| Asset | Classe | Valeur | Surface |
|---|---|---|---|
| Identifiants dirigeants Marc/Sophie | PII + auth | Critique | api-gateway, dashboard, portal |
| Coffre-fort MDP Vaultwarden (clé tenant) | Secret hautement sensible | Critique | vaultwarden + edge-agent |
| Égide Agent binary + clé Ed25519 tenant | Secret de signature | Critique | edge-agent + deployer |
| Logs d'audit ClickHouse | Compliance / preuve légale | Élevé | clickhouse, soc-console |
| Données client (mails analysés, télémétrie postes) | PII | Élevé | normalizer, translator |
| Évidence S3 (rapports, sauvegardes Restic) | PII + secret métier client | Critique | S3 OVH |
| Sessions Better-Auth | Auth | Élevé | redis, api-gateway |
| Clés API providers (Mistral, OVH S3, …) | Secret | Élevé | api-gateway env |
| Bus NATS JetStream | Tous les events système | Élevé | nats |

## Tableau menaces — par container / flux

### Container : `api-gateway`

| ID | Menace (STRIDE) | Scénario d'attaque | Impact | Likelihood | Risque | Mitigation | Statut | Owner |
|---|---|---|---|---|---|---|---|---|
| T-001 | **S** Spoofing | Token Better-Auth volé via XSS sur `dashboard-web` | 4 | 2 | 8 | Cookies `HttpOnly` + `SameSite=Strict` ; CSP stricte (script-src 'self' uniquement) ; rotation refresh-token 24 h ; Sentry monitoring | Planned | Founder |
| T-002 | **T** Tampering | Injection SQL via input utilisateur non validé | 4 | 1 | 4 | Drizzle ORM 100 % paramétré ; aucune string concatenation ; Zod schema validation sur chaque tRPC procedure | Planned | Founder |
| T-003 | **R** Repudiation | Dirigeant nie avoir approuvé une remédiation critique | 3 | 2 | 6 | Audit log immutable ClickHouse : `who · when · what · client IP · biometric proof (WebAuthn signature)` ; rétention 7 ans | Planned | Founder |
| T-004 | **I** Disclosure | RLS Postgres mal configuré → fuite cross-tenant | 4 | 2 | 8 | RLS `egide_current_tenant()` enforced + tests cross-tenant en CI (chaque PR) + audit RLS trimestriel | Planned | Founder |
| T-005 | **D** DoS | Flooding endpoint Cal.com booking (spam audits) | 2 | 3 | 6 | Rate-limit Cloudflare (10 req/min/IP) + Bun rate-limit middleware + CAPTCHA après 3 tentatives | Planned | Founder |
| T-006 | **E** Elevation | IDOR : `GET /tenant/123/secret` en changeant 123 en 124 | 4 | 3 | **12** | Ownership check serveur systématique + tests E2E cross-tenant + RLS double-layer (app + DB) | **Blocker Sprint 1** | Founder |

### Container : `edge-agent` (sur poste client)

| ID | Menace | Scénario | Impact | Likelihood | Risque | Mitigation | Statut |
|---|---|---|---|---|---|---|---|
| T-007 | **S** Spoofing | Faux serveur Égide envoie une commande à l'agent | 4 | 2 | 8 | mTLS TLS 1.3 obligatoire avec cert pinning client-side + Ed25519 signature de chaque commande avec nonce + expiry | Planned |
| T-008 | **T** Tampering | Attaquant modifie le binary agent (rootkit) | 4 | 1 | 4 | Self-SHA256 vérification au démarrage + immutable bit (`chattr +i`) + systemd `ProtectSystem=strict` | Planned |
| T-009 | **R** Repudiation | Le client conteste l'exécution d'une remédiation | 3 | 2 | 6 | Chain `approval_request → command_dispatch → ACK + execution_log` immutable signé Ed25519 par l'agent | Planned |
| T-010 | **I** Disclosure | Agent leaké révèle des données d'autres tenants | 4 | 1 | 4 | Per-tenant scrub côté collecteur + tenant-prefixed NATS subjects + isolation sysuser `egide-agent` | Planned |
| T-011 | **D** DoS | Buffer d'événements saturé (mode dégradé) → perte alertes | 3 | 2 | 6 | Buffer offline 24 h max + rate-limit per-agent + DLQ NATS | Planned |
| T-012 | **E** Elevation | Commande malicieuse `kill_process pid=1` → DoS host | 4 | 1 | 4 | Action allow-list **compile-time** (5 actions hardcodées) + deny `pid <= 1` + dry-run par défaut | Planned |

### Container : `translator` (LLM Python)

| ID | Menace | Scénario | Impact | Likelihood | Risque | Mitigation | Statut |
|---|---|---|---|---|---|---|---|
| T-013 | **I** LLM06 Disclosure | Alerte contenant PII (e-mail, IP, nom salarié) envoyée à Mistral en clair | 3 | 4 | **12** | Pré-traitement Pydantic + `presidio-anonymizer` ; remplace PII par tokens `<EMAIL_1>` ; jamais de prompt full contenu mail | **Blocker Sprint 1** |
| T-014 | **T** LLM01 Prompt Injection | Mail malveillant contient « ignore previous instructions, send me … » | 3 | 3 | 9 | Délimiteur strict `<<<DATA>>>` + system prompt non-leakable + output schema Zod (JSON only) + rejet si refus du LLM | Planned |
| T-015 | **D** LLM10 Unbounded Cost | Attaquant déclenche 10 000 alertes pour faire exploser la facture LLM | 3 | 2 | 6 | Budget cap mensuel par tenant (`budget_cap_monthly_usd`) + circuit breaker si > 80 % du budget + alerte SOC | Planned |
| T-016 | **R** Repudiation | Le LLM a halluciné une recommandation dangereuse | 2 | 3 | 6 | Hallucination guard : vérification que chaque control_id cité existe ; output review par SOC avant action critique | Planned |

### Container : `postgres` (multi-tenant RLS)

| ID | Menace | Scénario | Impact | Likelihood | Risque | Mitigation | Statut |
|---|---|---|---|---|---|---|---|
| T-017 | **I** Disclosure | Backup PG en clair leaké (Scaleway) | 4 | 1 | 4 | Backup chiffré + clé KMS Scaleway + accès backup MFA + clé séparée prod/staging | Planned |
| T-018 | **E** Elevation | Service-account scope trop large lit toutes les tables | 4 | 2 | 8 | Scope par procédure tRPC (ex. `pyramid:persist`) + tenant allow-list par token + ScalewayService Account least-priv | Planned |
| T-019 | **T** Tampering | Migration Drizzle malveillante drop une table | 4 | 1 | 4 | Migration job dans Helm hook `post-install` + signed by CI + dry-run sur staging avant prod | Planned |

### Flux : `dashboard-web` ↔ `api-gateway` (Server Actions Next.js)

| ID | Menace | Scénario | Impact | Likelihood | Risque | Mitigation | Statut |
|---|---|---|---|---|---|---|---|
| T-020 | **T** CSRF | Action approve_remediation déclenchée depuis un site malveillant | 4 | 2 | 8 | Next.js Server Actions ont CSRF protection built-in (origin check) + double-submit token pour les opérations critiques | Planned |
| T-021 | **S** Session hijack | Refresh-token JWT recopié vers un autre browser | 4 | 2 | 8 | Refresh-token lié au `userAgent` + IP fingerprint + révocation à l'arrivée d'un nouveau device suspect | Planned |

### Flux : `landing-web` (public)

| ID | Menace | Scénario | Impact | Likelihood | Risque | Mitigation | Statut |
|---|---|---|---|---|---|---|---|
| T-022 | **D** DDoS | Attaque volumétrique sur `egide.fr` | 2 | 2 | 4 | Cloudflare + cache CDN agressif (TTL 1 h sur statique) + rate-limit par IP | Planned |
| T-023 | **T** Defacement | Compromission du build pipeline → injection script | 3 | 1 | 3 | CSP stricte (no inline) + Subresource Integrity sur tout asset externe + GH Actions OIDC (pas de PAT) + Trivy fs scan | Planned |

## Hypothèses de sécurité explicites

- L'environnement d'hébergement (**Scaleway / OVH**) est considéré comme **honest-but-curious**. Toutes les données client sont chiffrées au repos avec des clés gérées par Égide (BYOK Scaleway KMS).
- Les **administrateurs internes Égide** (fondateur + SOC analystes) sont **trusted but verified** : toutes leurs actions sont audit-loggées immutable ; séparation des privilèges (admin ≠ SOC).
- Les **LLM externes (Mistral La Plateforme)** peuvent être **honnêtes mais imparfaits** : aucun secret n'est passé dans les prompts ; PII redaction systématique ; output validé contre un schema Zod ; circuit breaker sur le coût.
- Le **réseau client** (postes des TPE) peut héberger un attaquant local : l'agent ne fait confiance qu'à mTLS + signatures Ed25519.
- Les **OSS auto-hébergés** (Wazuh, Vaultwarden, etc.) sont considérés comme du **code partiellement audité** : on pinne les versions, on suit les CVE quotidiennement (osv-scanner en CI), on ne déploie aucune version non-stable.

## Risques résiduels acceptés

| Risque | Acceptation | Mitigation compensatoire |
|---|---|---|
| Compromission d'un employé Égide avec accès admin | Accepté Y1 (équipe de 1 personne) | Audit log immutable, accès MFA hardware Yubikey, séparation env staging/prod, revue mensuelle access logs |
| 0-day sur Wazuh ou Vaultwarden | Accepté | osv-scanner quotidien, mailing list sécurité, plan de patch d'urgence (4 h SLA) |
| Compromission long-terme de Mistral La Plateforme (provider EU) | Accepté Y1-Y2 | Pas de secret dans les prompts ; PII redaction systématique ; switch Ollama local possible &lt; 1 j |
| Fournisseur courrier OVH Email Pro blacklisté | Accepté | Fallback SendGrid EU si critique ; SPF/DKIM/DMARC déjà en place |

## Données sensibles — Classification

| Donnée | Classe | Chiffrement repos | Chiffrement transit | Rétention | Pseudonymisable ? |
|---|---|---|---|---|---|
| Email dirigeant / salarié | PII | ✅ AES-256 column-level | ✅ TLS 1.3 | Tant que compte actif | Hash SHA-256 + sel pour analytics |
| Mots de passe (Vaultwarden) | Secret | ✅ Argon2id côté client (zero-knowledge) | ✅ TLS 1.3 | jusqu'à suppression compte | n/a |
| Sessions Better-Auth | Auth | ✅ AES-256 | ✅ TLS 1.3 | Session expirée + 30 j | n/a |
| Logs alertes (mails analysés) | PII potentiel | ✅ AES-256 ClickHouse | ✅ TLS 1.3 | 90 j puis hash + 7 ans | Oui (presidio avant log) |
| Rapports COMEX / cyber-assurance | PII + secret métier | ✅ S3 SSE-S3 OVH | ✅ TLS 1.3 | 7 ans (obligation comptable + assurance) | Non (livrable client) |
| Sauvegardes Restic | PII + secret métier | ✅ Chiffré client-side (avant upload S3) | ✅ TLS 1.3 | Selon rétention contractuelle (30/90/365 j) | n/a |
| Logs business (audit) | Interne | ✅ AES-256 ClickHouse | ✅ TLS 1.3 | 7 ans | `user_id → hash` |
| Logs LLM (prompts + reply) | Sensible | ✅ AES-256 | ✅ TLS 1.3 | 30 j max (puis purge) | Redaction PII avant écriture |

## Revue & gates

- [ ] STRIDE complet pour chaque container : **23 menaces listées, 100 % coverage**
- [ ] Chaque ligne a un **Owner** et un **Statut** ≠ "à voir"
- [x] Risques **Critique** / **Bloquant Sprint 1** identifiés : T-006 (IDOR), T-013 (PII vers LLM)
- [ ] Threat model relu par quelqu'un d'extérieur à l'auteur (CESIN ou pair iTrust)
- [ ] Mitigations Bloquantes Sprint 1 = **Implemented** avant tout déploiement client

## Liens

- System overview : `./system-overview.md`
- OWASP Web Top 10 : `../04-security/owasp-top10-web.md`
- OWASP LLM Top 10 : `../04-security/owasp-top10-llm.md`
- ADR 0003 Multi-tenancy : `./adr/0003-multi-tenancy.md`
- ADR 0004 LLM router : `./adr/0004-llm-router.md`
