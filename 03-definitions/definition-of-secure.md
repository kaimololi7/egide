# Definition of Secure (DoS) — Égide v0.2

> Critères de sécurité **non-négociables** pour qu'un incrément aille en prod.
> S'ajoute à la DoD, ne la remplace pas.
> Égide est un **produit de sécurité** : nous tenir au plus haut standard est structurel.
> Date : 2026-05-19.

## Principes Égide

1. **Secure by default** — un défaut absent doit être l'option la plus sécurisée. Exemple : RLS PG enforced, jamais en opt-in.
2. **Least privilege** — chaque service / utilisateur / token a le minimum d'accès. Service-account scope précis (ex. `pyramid:persist` pas `*`).
3. **Defense in depth** — RLS app-level + RLS PG + tenant prefix NATS + S3 IAM = 4 couches, pas 1.
4. **Fail closed** — en cas d'erreur, on refuse, on n'autorise pas. Exemple : si `tenant_id` absent du header, 401 systématique.
5. **Trust no input** — toute entrée est hostile jusqu'à preuve du contraire. Pareil pour les sorties LLM.
6. **Souveraineté EU** — aucun service tenant US dans le path critique en prod (cf. ADR 0004).

## Checklist par PR

### Authentification & Session

- [ ] Aucune route sensible accessible sans auth (route guard testé)
- [ ] Cookies session : `HttpOnly` · `Secure` · `SameSite=Strict`
- [ ] JWT court (15 min) + refresh rotatif (7 j) HttpOnly cookie
- [ ] **MFA obligatoire** pour dirigeants (TOTP minimum, WebAuthn recommandé) et SOC analystes
- [ ] **Biométrique** (WebAuthn) obligatoire avant arbitrage critique (T-021 threat-model)

### Autorisation

- [ ] Vérif **ownership tenant côté serveur** sur chaque ressource (jamais filtré côté client)
- [ ] Vérif **rôle** explicite (`dirigeant` · `salarié` · `soc-junior` · `soc-senior` · `admin`)
- [ ] Test négatif obligatoire : « tenant A ne peut pas lire la ressource de B » (Story 5.1 user-stories)
- [ ] RLS PG enforced sur les 15+ tables tenant-scoped (cf. ADR 0003)
- [ ] Service-account scope précis (ex. `pyramid:persist`) — pas de wildcard

### Validation entrée / sortie

- [ ] Entrées validées par **Zod / Pydantic / class-validator** (jamais d'`any`)
- [ ] Pas de concaténation SQL — uniquement **Drizzle ORM paramétré**
- [ ] Sortie HTML échappée par défaut (JSX) ; React `dangerouslySetInnerHTML` interdit sauf justification ADR
- [ ] Upload fichier : type MIME + taille (max 50 Mo audit, 500 Mo evidence) + scan ClamAV + S3 IAM `egide-evidence` non-exécutable

### Secrets & Crypto

- [ ] Aucun secret en clair (gitleaks bloque les commits)
- [ ] Secrets injectés via **Scaleway Secret Manager** ou Kubernetes Secrets chiffrés (sealed-secrets)
- [ ] Crypto = bibliothèques standard (Go `crypto/`, Node `subtle`, Python `cryptography`) — jamais de roll-your-own
- [ ] Mots de passe : **Argon2id** m=64MB t=3 p=4 (cf. security-requirements.md)
- [ ] TLS 1.3 partout (1.2 minimum si externe imposé)
- [ ] Edge agent : Ed25519 pour signature commandes, mTLS pour transport (cf. v0.1 ADR 019 archivé)

### Logs & Privacy

- [ ] **Pas de PII en clair** dans les logs (presidio redaction avant log)
- [ ] Pas de secrets dans les logs (token, password, API key, MDP MFA)
- [ ] Logs d'audit pour : login, export rapport, suppression compte, approval, deploy command
- [ ] Audit logs immutables (ClickHouse append-only) · rétention 7 ans (NIS2 + assureur)

### Dépendances & Supply chain

- [ ] Dependabot actif sur tous les manifests (`package.json`, `go.mod`, `pyproject.toml`)
- [ ] **SBOM CycloneDX** généré par release (syft)
- [ ] Lockfiles commités, intégrité vérifiée
- [ ] Aucune dépendance CVE Critical/High non-mitigée (osv-scanner bloque la merge)
- [ ] **SLSA niveau ≥ 2** visé pour artefacts Égide (cosign sign + provenance)
- [ ] OSS hébergés (Wazuh, Vaultwarden, …) : versions pinnées + mailing list sécurité suivie

### LLM / IA (si applicable)

- [ ] Voir `04-security/owasp-top10-llm.md` — toutes les rows applicables `Mitigated`
- [ ] **Aucun secret/PII envoyé dans un prompt** (presidio anonymise avant l'appel)
- [ ] Délimiteurs system/user prompt stricts (`<<<USER_DATA>>>`)
- [ ] Output LLM **jamais exécuté directement** (eval / shell / SQL) — validation Zod schema obligatoire
- [ ] Rate-limit + quota tokens/jour par tenant
- [ ] Circuit-breaker à 80 % du budget mensuel tenant
- [ ] **Anthropic interdit en prod tenant** (audit log immédiat si tentative — cf. ADR 0004)
- [ ] Hallucination guard : tout `control_id` cité vérifié dans la base

### Sécurité runtime

- [ ] **CSP stricte** (pas de `unsafe-inline` sans nonce/hash · script-src 'self')
- [ ] Headers sécurité : HSTS · X-Content-Type-Options · Referrer-Policy · Permissions-Policy · COOP / CORP
- [ ] CORS allowlist explicite (`https://app.egide.fr` + `https://portal.egide.fr`) — pas de `*` si credentials
- [ ] Rate-limit Cloudflare + Bun middleware : login 5/min/IP · signup 3/h/IP · LLM 20/min/user
- [ ] WAF Cloudflare règles managées + custom

### Tests sécurité

- [ ] **Test d'autorisation négatif** présent dans la suite (cross-tenant + role-based)
- [ ] **SAST** semgrep + gosec + bandit + ruff-sec passé
- [ ] **SCA** osv-scanner + Dependabot passé
- [ ] **DAST OWASP ZAP** baseline scan en CI nightly sur staging
- [ ] **Pentest externe** annuel post-M9 (CESIN ou cabinet ANSSI-qualifié)

### Incident readiness

- [ ] Mécanisme **révoquer session / token côté serveur** (deny list Redis + rotation clé)
- [ ] Procédure **feature flag emergency-off** pour désactiver une feature en 1 min
- [ ] **Runbook minimum** dans `09-ops/observability-and-incident-response.md`
- [ ] Procédure **notification CNIL / ANSSI** documentée (NIS2 24 h + RGPD 72 h)
- [ ] Backup PG + S3 récupération testée trimestriellement

## Spécifique Égide v0.2 — incidents critiques

| Type | SLA détection | SLA notification | SLA remédiation |
|---|---|---|---|
| Fuite cross-tenant | &lt; 5 min (audit log alert) | &lt; 1 h dirigeants impactés + 24 h CNIL | &lt; 4 h |
| Compromission edge agent | &lt; 15 min | &lt; 1 h tenant | &lt; 4 h (révocation cert) |
| Compromission console SOC | &lt; 5 min | Immédiat tous tenants | &lt; 1 h (rotation clés + audit) |
| Indisponibilité &gt; 1 h | &lt; 5 min (Prometheus) | &lt; 30 min status page | Dépend cause |

## Refus de DoS

Si la DoS n'est pas remplie sur un PR, la merge est **bloquée par la CI** :
- gitleaks · osv-scanner · trivy · semgrep · gosec · bandit · sonarcloud quality gate
- Aucun bypass `--no-verify` autorisé
- Exception possible **uniquement** via ADR explicite (« risque accepté, mitigation Y »)
