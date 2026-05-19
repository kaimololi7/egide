# OWASP Top 10 Web 2021 — Checklist Égide v0.2

> Référence officielle : https://owasp.org/Top10/
> Statut : `Not Applicable | Planned | Implemented | Verified`.
> Date : 2026-05-19.

## État de la couverture v0.2

| ID | Risque | Description | Mitigations Égide | Statut | Vérifié par |
|---|---|---|---|---|---|
| **A01** | Broken Access Control | Contournement contrôles d'accès cross-tenant ou IDOR | RLS PG + ownership check serveur + service-account scope · 2 layers d'isolation (app + DB) · test cross-tenant en CI | **Planned Sprint 1** (T-006 blocker) | @founder |
| **A02** | Cryptographic Failures | Données sensibles mal chiffrées · MDP faibles · TLS faible | TLS 1.3 partout · Argon2id m=64MB · AES-256 column-level PII · Ed25519 commandes edge · Scaleway KMS pour clés | **Planned Sprint 1** | @founder |
| **A03** | Injection | SQL · NoSQL · OS · XSS | Drizzle ORM 100 % paramétré · Zod / Pydantic schema validation · JSX échappement par défaut · CSP stricte | **Planned Sprint 1** | @founder |
| **A04** | Insecure Design | Défaut de conception sécu | Threat model STRIDE complet (23 menaces) · DoS appliquée à chaque PR · ADRs justifient les choix | **Implemented** (cf. `02-architecture/threat-model-stride.md`) | @founder |
| **A05** | Security Misconfiguration | Conf défaut · debug en prod · headers manquants | Helm chart hardened (runAsNonRoot · readOnlyRootFilesystem · drop ALL caps) · CSP · HSTS · headers via Hono middleware · CI vérifie config | **Planned Sprint 1** | @founder |
| **A06** | Vulnerable & Outdated Components | Dépendance vulnérable | Dependabot actif · osv-scanner CI bloquant HIGH/CRITICAL · trivy fs + image · OSS pinés par version · mailing list sécurité OSS suivies | **Planned Sprint 0** | @founder |
| **A07** | Identification & Auth Failures | Faiblesses auth/session | Better-Auth + argon2id · MFA TOTP obligatoire dirigeants & SOC · rate-limit login 5/min/IP · session 15 min + refresh rotatif · WebAuthn pour arbitrage critique | **Planned Sprint 2** | @founder |
| **A08** | Software & Data Integrity Failures | CI compromise · désérialisation non vérifiée · supply chain | SLSA-2 viser · cosign sign images · syft SBOM CycloneDX · GitHub Actions OIDC (pas PAT) · provenance attestée | **Planned Sprint 4** | @founder |
| **A09** | Security Logging & Monitoring Failures | Aveugle aux attaques | Logs structurés JSON · audit log ClickHouse immutable · alerting Grafana · rétention 7 ans · OTel traces correlation | **Planned Sprint 3** | @founder |
| **A10** | Server-Side Request Forgery (SSRF) | Serveur fait requête contrôlée par attaquant | Allowlist URL sortantes (Mistral, OVH S3, OVH Email) · pas d'IP privées · métadonnées cloud bloquées · pas d'endpoint « fetch URL » exposé en MVP | **Planned Sprint 1** | @founder |

## Tests sécurité Égide v0.2 — obligatoires en CI

| Catégorie | Test | Outil |
|---|---|---|
| **A01** | `tenant_A_cannot_read_resource_of_tenant_B` | Playwright e2e cross-tenant + Drizzle integration tests |
| **A01** | Service-account scope respecté (`pyramid:persist` ne peut pas appeler `audit:export`) | Go unit + tRPC integration |
| **A02** | Mots de passe Argon2id, jamais retournés en JSON | TS unit + audit revue |
| **A02** | TLS 1.3 forcé sur api.egide.fr et app.egide.fr | testssl.sh en CI nightly |
| **A03** | Injection SQL `' OR 1=1 --` sur 100 % des endpoints tRPC | Test suite générée |
| **A03 XSS** | `<script>alert(1)</script>` dans tous les champs texte (description salarié, nom tenant…) | Playwright snapshot |
| **A05** | Headers de sécurité présents (HSTS · CSP · COOP · Permissions-Policy) | curl + assert en CI |
| **A07** | Lockout après 5 échecs login | tRPC integration |
| **A07** | MFA obligatoire pour rôle `dirigeant` | Playwright e2e |
| **A10** | SSRF sur endpoint `audit_doc` qui peut fetch URL (si on en a un) | Garak / custom |

## Outillage Égide v0.2

| Catégorie | Outil | Quand |
|---|---|---|
| **SAST** | Semgrep CI + CodeQL GitHub | Pré-merge + nightly |
| **SAST Go** | gosec | Pré-merge |
| **SAST Python** | bandit + ruff-sec | Pré-merge |
| **SCA** | Dependabot + osv-scanner | Daily + pré-merge |
| **DAST** | OWASP ZAP baseline scan | Nightly staging |
| **Secret scan** | gitleaks | Pre-commit + CI |
| **Container scan** | Trivy (image + IaC) | Build image |
| **IaC scan** | Trivy + Checkov | Pré-merge Helm |
| **Pentest externe** | Cabinet ANSSI-qualifié (Algosecure ou Synacktiv) | Annuel post-M9 |

## Spécifique Égide — A01 cross-tenant (priorité absolue)

Le risque #1 dans notre threat model est la **fuite cross-tenant**. Pour chaque endpoint tRPC ou Server Action :

1. Middleware `tenantGuard` extrait `tenant_id` du JWT ou service-account token
2. `db.execute(sql\`SET LOCAL egide.current_tenant_id = ${tenantId}\`)` avant toute requête
3. Test cross-tenant écrit AVANT l'implémentation (TDD obligatoire pour A01)
4. Code reviewer obligatoire annote explicitement « A01 vérifié » dans la PR

## Statut global v0.2

- **Implemented** : 1 (A04)
- **Planned Sprint 1** : 5 (A01, A02, A03, A05, A10)
- **Planned Sprint 2** : 1 (A07)
- **Planned Sprint 3-4** : 3 (A08, A09, A06)
- **Verified** : 0 (en attente du pentest M9)

Gate sortie Phase 4 : **toutes les rows ≥ Planned avant Sprint 1** ✓
