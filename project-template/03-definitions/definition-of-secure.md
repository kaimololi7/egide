# Definition of Secure (DoS)

> Critères de sécurité **non-négociables** pour qu'un incrément aille en prod.
> S'ajoute à la DoD, ne la remplace pas.

## Principes

1. **Secure by default** — un défaut absent doit être l'option la plus sécurisée.
2. **Least privilege** — chaque composant/utilisateur a le minimum d'accès.
3. **Defense in depth** — pas un seul rempart, plusieurs en chaîne.
4. **Fail closed** — en cas d'erreur, on refuse, on n'autorise pas.
5. **Trust no input** — toute entrée est hostile jusqu'à preuve du contraire.

## Checklist par PR

### Authentification & Session
- [ ] Aucune route sensible accessible sans auth (route guard testé)
- [ ] Cookies de session : `HttpOnly`, `Secure`, `SameSite=Strict` ou `Lax`
- [ ] Tokens : durée de vie courte, refresh rotatif
- [ ] MFA possible pour comptes admin

### Autorisation
- [ ] Vérification d'**ownership** côté serveur sur chaque ressource (jamais juste filtré côté client)
- [ ] Vérification de **rôle/permission** explicite, pas implicite
- [ ] Test négatif écrit : « utilisateur A ne peut pas lire/modifier la ressource de B »

### Validation entrée / sortie
- [ ] Entrées validées par schéma typé (Zod / Pydantic / class-validator)
- [ ] Pas de concaténation de SQL — uniquement requêtes paramétrées / ORM
- [ ] Sortie HTML échappée par défaut (JSX, template engine)
- [ ] Upload fichier : type + taille + scan AV + stockage en bucket non-exécutable

### Secrets & Crypto
- [ ] Aucun secret en clair dans le repo (scanné par gitleaks / trufflehog)
- [ ] Secrets injectés via secret manager (Vault, AWS SM, Doppler…)
- [ ] Crypto = bibliothèques standard, pas de roll-your-own
- [ ] Mots de passe : Argon2id (ou bcrypt cost ≥ 12)
- [ ] TLS 1.2+ partout, 1.3 si possible

### Logs & Privacy
- [ ] Pas de PII dans les logs (ou hashées/redacted)
- [ ] Pas de secrets dans les logs (token, password, key)
- [ ] Logs d'audit pour actions sensibles (login, export, suppression compte)

### Dépendances & Supply chain
- [ ] Dependabot / Renovate actif
- [ ] SBOM généré (CycloneDX ou SPDX) en CI
- [ ] Lockfile commité, intégrité vérifiée
- [ ] Aucune dépendance avec CVE Critical/High non-mitigée
- [ ] Provenance SLSA niveau ≥ 2 visé pour artefacts

### LLM / IA (si applicable)
- [ ] Voir `04-security/owasp-top10-llm.md` — toutes les rows applicables `Mitigated`
- [ ] Pas de secret/PII envoyé dans un prompt
- [ ] Filtre prompt-injection sur entrée utilisateur (allowlist d'opérations)
- [ ] Output LLM jamais exécuté directement (eval, shell, SQL)
- [ ] Rate-limit + quotas par user sur appels LLM (DoS / coût)

### Sécurité runtime
- [ ] CSP stricte (pas de `unsafe-inline` sans nonce/hash)
- [ ] Headers de sécurité : HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- [ ] CORS configuré (allowlist explicite, pas `*`)
- [ ] Rate-limit par IP/user sur endpoints sensibles (login, signup, reset)

### Tests sécurité
- [ ] Test d'autorisation négatif présent dans la suite
- [ ] Scan SAST passé (Semgrep, CodeQL, Snyk Code)
- [ ] Scan SCA passé (dépendances vulnérables)
- [ ] DAST sur staging (OWASP ZAP) avant release majeure

### Incident readiness
- [ ] Mécanisme pour révoquer session / token côté serveur
- [ ] Procédure pour faire tomber une feature flag d'urgence
- [ ] Runbook minimum dispo (`09-ops/incident-response.md`)
