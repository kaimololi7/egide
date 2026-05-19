# Security Requirements — Égide v0.2

> Exigences sécurité transverses, applicables à toutes les stories.
> Date : 2026-05-19.

## Authentification

- **Mots de passe** : ≥ 12 caractères, vérifiés contre HaveIBeenPwned (k-anonymity API gratuite)
- **Hash** : **Argon2id** m=64MB, t=3, p=4 (cf. Better-Auth config) — bcrypt cost ≥ 12 en fallback historique
- **MFA** : TOTP RFC 6238 minimum · WebAuthn / FIDO2 recommandé · **obligatoire pour dirigeants et SOC**
- **Reset password** : token à usage unique · expiration ≤ 1 h · single-click + confirmation par e-mail
- **Lockout** : 5 échecs → 15 min · rate-limit IP global 5/min · rate-limit user 10/h

## Session

- **JWT** court (15 min) + **refresh token rotatif** (7 jours, HttpOnly cookie)
- **Logout** = révocation côté serveur (deny list Redis avec TTL = expiration originale)
- **Détection session anormale** : changement device fingerprint ou IP géoloc → e-mail user + ré-auth obligatoire
- **Biométrique** (WebAuthn) obligatoire avant arbitrage critique dirigeant (cf. user-stories Story 3.4)

## Données personnelles (RGPD obligatoire)

- **Consentement** : opt-in explicite et granulaire (analytics, témoignages, e-mails marketing) journalisé en `consent_log`
- **Droits user** : export portabilité (JSON), suppression, rectification — opérationnels avant lancement v0.2
- **DPO** : fondateur jusqu'à Y2 ; DPO externalisé après (à confirmer)
- **Registre des traitements** : tenu dans `09-ops/gdpr-records.md` (à créer Phase 9)
- **DPIA** : réalisée pour le traitement « supervision postes clients » (high risk)
- **Sous-traitants** listés (`09-ops/subprocessors.md`) avec DPA / clauses contractuelles :
  - Scaleway (hébergement compute + DB managées)
  - OVH (S3 + Email Pro)
  - Mistral AI (LLM)
  - Cloudflare (proxy / WAF · sous accord DPA EU)
- **Notification breach** : procédure CNIL 72 h + DPO via `09-ops/observability-and-incident-response.md`

## Headers HTTP de sécurité (obligatoires sur app.egide.fr + api.egide.fr + portal.egide.fr)

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Content-Security-Policy: default-src 'self';
                         script-src 'self' 'nonce-{request-nonce}';
                         style-src 'self' 'unsafe-inline';
                         font-src 'self' data:;
                         img-src 'self' data: https://*.egide.fr;
                         connect-src 'self' https://api.egide.fr wss://api.egide.fr;
                         frame-ancestors 'none';
                         base-uri 'self';
                         form-action 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-site
X-Frame-Options: DENY
```

## Cookies

```
Set-Cookie: egide_session=...; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=900
Set-Cookie: egide_refresh=...; HttpOnly; Secure; SameSite=Strict; Path=/api/auth; Max-Age=604800
```

## CORS

- **Allowlist explicite** : `https://app.egide.fr` · `https://portal.egide.fr` · `https://egide.fr` (landing)
- Aucun `*` quand `credentials: true`
- Méthodes : seulement celles nécessaires par endpoint
- Preflight cache : 1 heure

## Rate-limit (minimum, Cloudflare + Bun middleware)

| Endpoint | Limite |
|---|---|
| `/api/auth/login` | **5/min/IP** + 10/h/user |
| `/api/auth/signup` | 3/h/IP |
| `/api/auth/reset` | 3/h/email |
| `/api/trpc/*` (auth) | 60/min/user |
| `/api/llm/*` | **20/min/user** + quota 50K tokens/jour/tenant |
| `/api/audit/book` (Cal.com proxy) | 10/min/IP |
| `/api/edge-agent/posture` (server side) | 100/min/agent |

## Vulnerability management

| Sévérité | SLA correctif prod | SLA notification client |
|---|---|---|
| **Critical** (CVSS 9-10) | 24 h | 1 h |
| **High** (CVSS 7-8.9) | 7 jours | 24 h |
| **Medium** (CVSS 4-6.9) | 30 jours | dans le COMEX mensuel |
| **Low** (CVSS &lt; 4) | opportuniste max 90 jours | non |

**Disclosure** : `SECURITY.md` à la racine avec contact PGP + bug bounty plus tard (post-M12).

## Conformité applicable Égide v0.2

| Norme | Applicable ? | Statut | Échéance |
|---|---|---|---|
| **RGPD** | ✅ obligatoire (siège FR, clients FR/UE) | À documenter Phase 9 | Avant 1er client payant |
| **AI Act** | ✅ applicable (LLM utilisé) — risque limité (translator/reporter non-décisionnel) | À évaluer | Q2 2026 |
| **NIS2** | ⚠️ Égide elle-même : seuils dépassés probablement à M18-24 (50+ sal.) | Anticipation | À M12 audit interne |
| **DORA** | ❌ Non (pas dans services financiers) | N/A | — |
| **HDS** | ⚠️ Si client santé : Égide doit être hébergeur HDS certifié (Scaleway HDS) | Reporté v0.4 | Q2 2027 |
| **HIPAA** | ❌ Non (pas de clients US) | N/A | — |
| **PCI-DSS** | ❌ Non (pas de paiement carte stocké — Stripe ou GoCardless externalisé) | N/A | — |
| **SOC 2** | ❌ Non Y1-Y2 (pas obligatoire en France) · à reconsidérer si clients exigent | Reporté | Post-v0.5 |

## Intégrations clients (OAuth + IAM + API) — cf. ADR 0008

Pour chaque intégration vendor connectée par le dirigeant :

- **OAuth 2.0 + PKCE** obligatoire (M365, Google, Sage, Cegid, Pennylane)
- **Scopes minimaux** documentés par intégration (read-only par défaut · jamais `*` ou « admin »)
- **Refresh-token rotation 90 jours** automatique
- **AWS** : STS AssumeRole + ExternalId unique par tenant · CloudFormation template fourni
- **GCP** : Service Account JSON chiffré AES-256 column-level en plus de Scaleway KMS
- **Proxmox / NAS / Firewall** : API tokens + IP allowlist des serveurs Égide
- **Stockage credentials** : **Scaleway Secret Manager** uniquement (jamais PG en clair)
- **Révocation client-side** : bouton « Déconnecter » dans `app.egide.fr/integrations` → révocation côté vendor (best effort) + suppression token + audit log immutable
- **Test de révocation trimestriel** : 1 tenant test révoque toutes ses intégrations, on vérifie qu'Égide ne peut plus accéder
- **Audit log immutable** dans `integrations_audit` (ClickHouse) · rétention 7 ans · actions tracées (`oauth_started`, `consented`, `refused`, `connected`, `test_passed`, `revoked`, `revoked_by_egide`)
- **GDPR Art. 17** : la révocation supprime aussi toutes les données collectées via cette intégration (sauf obligation de rétention légale)

### Catalogue intégrations supportées v0.2

11 intégrations prioritaires (cf. ADR 0008 pour scopes détaillés) :

| Vendor | Mode | Sprint |
|---|---|---|
| Microsoft 365 | OAuth 2.0 + admin consent | 4 |
| Google Workspace | OAuth 2.0 + domain-wide delegation | 4 |
| Proxmox VE | API Token (PVEAuditor) + IP allowlist | 5 |
| Synology DSM | App password ReadOnly | 5 |
| QNAP QTS | API key Viewer | 6 |
| AWS | STS AssumeRole + ExternalId | 7 |
| Azure | Service Principal + admin consent | 7 |
| GCP | Service Account JSON | 8 |
| pfSense / OPNSense | API key + IP allowlist | 8 |
| Stormshield / Fortinet / Sophos | API key vendor | 9 |
| Sage / Cegid / Pennylane | OAuth vendor | 10+ |

## Standards techniques obligatoires

- **TLS 1.3** partout · 1.2 minimum si externe imposé
- **Algorithmes** approuvés ANSSI : AES-256-GCM, ChaCha20-Poly1305, Ed25519, X25519, SHA-256/SHA-384
- **Algorithmes interdits** : RC4, DES, 3DES, MD5, SHA-1, RSA &lt; 2048, courbes NIST non-recommandées
- **Key management** : Scaleway KMS pour les clés au repos · Vault interne pour secrets applicatifs · rotation annuelle minimum

## Audit annuel externe

- **Pentest** complet post-M9 par cabinet ANSSI-qualifié (Algosecure, Synacktiv, Wavestone) — budget cible 8-15 K€
- **Audit RGPD** par DPO externalisé annuel à partir de M12
- **Audit financier** comptable annuel (obligation SAS)

## SECURITY.md à la racine

À écrire en Phase 9 (cf. `09-ops/observability-and-incident-response.md`) :
- Contact disclosure : security@egide.fr
- Clé PGP publique
- SLA reconnaissance bug : 24 h
- SLA fix : selon sévérité ci-dessus
- Hall of fame (à partir de M12)
