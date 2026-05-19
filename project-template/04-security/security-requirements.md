# Security Requirements — Baseline projet

> Exigences sécu transverses, applicables à toutes les stories.

## Authentification

- Mots de passe : ≥ 12 caractères, vérifiés contre HaveIBeenPwned (k-anonymity)
- Hash : Argon2id (m=64MB, t=3, p=4) — sinon bcrypt cost ≥ 12
- MFA : TOTP + backup codes ; obligatoire pour admin
- Reset password : token à usage unique, expiration ≤ 1h, lien single-click + confirmation
- Lockout : 5 échecs → 15 min ; rate-limit IP global

## Session

- JWT court (15 min) + refresh token rotatif (7 jours, stocké HttpOnly)
- Logout = révocation côté serveur (deny list ou rotation clé)
- Détection session anormale (changement device/IP → mail user)

## Données personnelles (RGPD si EU)

- **Consentement** : opt-in explicite, granulaire, journalisé
- **Droits user** : export (portabilité), suppression, rectification — opérationnels avant lancement
- **DPO** identifié si applicable
- **Registre des traitements** tenu (`09-ops/gdpr-records.md`)
- **DPIA** réalisée si traitement à risque
- **Sous-traitants** listés (`09-ops/subprocessors.md`) avec clauses contractuelles
- **Notification breach** : procédure CNIL/DPO 72h

## Headers HTTP de sécurité

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-{...}'; ...
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-site
```

## Cookies

```
Set-Cookie: session=...; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=900
```

## CORS

- Allowlist explicite d'origines (pas de `*` si credentials)
- Méthodes : seulement celles nécessaires
- Preflight cache raisonnable

## Rate-limit (minimum)

| Endpoint | Limite |
|---|---|
| `/auth/login` | 5/min/IP + 10/h/user |
| `/auth/signup` | 3/h/IP |
| `/auth/reset` | 3/h/email |
| `/api/*` (auth) | 60/min/user |
| `/llm/*` | 20/min/user + quota tokens/jour |

## Vulnerability management

- SLA correctif :
  - Critical : 24h en prod
  - High : 7 jours
  - Medium : 30 jours
  - Low : opportuniste, max 90 jours
- Disclosure : `SECURITY.md` à la racine, contact + PGP

## Conformité

- [ ] RGPD applicable ? Voir `09-ops/gdpr-records.md`
- [ ] AI Act applicable ? Classifier le système (risque minimal / limité / haut)
- [ ] DORA applicable (finance) ?
- [ ] NIS2 applicable ?
- [ ] HIPAA (santé US) ?
- [ ] PCI-DSS (paiements) ?
