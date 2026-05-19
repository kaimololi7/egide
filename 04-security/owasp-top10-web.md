# OWASP Top 10 Web 2021 — Checklist projet

> Référence officielle : https://owasp.org/Top10/
> Pour chaque risque : statut `Not Applicable | Planned | Implemented | Verified`.

| ID | Risque | Description | Mitigations clés | Statut | Vérifié par |
|---|---|---|---|---|---|
| **A01** | Broken Access Control | Contournement des contrôles d'accès | Vérif ownership serveur, RBAC/ABAC, deny by default, tests négatifs | | |
| **A02** | Cryptographic Failures | Données sensibles mal/non chiffrées | TLS 1.2+, AES-GCM, Argon2id, pas de crypto maison, KMS pour clés | | |
| **A03** | Injection | SQL/NoSQL/OS/LDAP injection, XSS | Requêtes paramétrées, ORM, validation entrée, escape sortie, CSP | | |
| **A04** | Insecure Design | Défaut de conception sécu | Threat modeling STRIDE, security requirements par story | | |
| **A05** | Security Misconfiguration | Conf par défaut, debug en prod, headers manquants | Hardening baseline, HSTS/CSP/COOP, désactivation debug, IaC | | |
| **A06** | Vulnerable & Outdated Components | Dépendance vulnérable | Dependabot, SBOM, SCA en CI, suppression dead deps | | |
| **A07** | Identification & Auth Failures | Faiblesses auth/session | MFA, rate-limit login, lockout, session rotation, JWT court + refresh | | |
| **A08** | Software & Data Integrity Failures | CI/CD compromise, désérialisation non vérifiée | SLSA, artefacts signés, no `eval`, intégrité lockfile | | |
| **A09** | Security Logging & Monitoring Failures | Aveugle aux attaques | Logs structurés d'audit, alerting, SIEM, rétention | | |
| **A10** | Server-Side Request Forgery (SSRF) | Serveur fait requête contrôlée par attaquant | Allowlist d'URL sortantes, pas d'IP privées, métadonnées cloud bloquées | | |

## Tests à écrire (au moins un par catégorie applicable)

- **A01** : test `user_A_cannot_read_resource_of_user_B`
- **A02** : test que les password sont hashés et jamais retournés en JSON
- **A03** : test injection SQL `' OR 1=1 --` sur tous les inputs serveur
- **A03 XSS** : test que `<script>alert(1)</script>` rendu côté UI ne s'exécute pas
- **A05** : test que les headers de sécurité sont présents
- **A07** : test que le lockout après N tentatives fonctionne
- **A10** : test SSRF sur tout endpoint qui fetch une URL utilisateur

## Outillage recommandé

- **SAST** : Semgrep (gratuit, règles communes) + CodeQL (GitHub natif)
- **SCA** : Dependabot, OSV-Scanner, Snyk
- **DAST** : OWASP ZAP (baseline scan en CI nightly)
- **Secret scan** : gitleaks (pre-commit + CI)
- **Container scan** : Trivy (image + IaC)
- **IaC scan** : Checkov, tfsec
