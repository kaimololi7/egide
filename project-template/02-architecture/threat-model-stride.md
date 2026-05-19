# Threat Model — STRIDE

> À faire **avant** la première ligne de code, sur la base du `system-overview.md`.
> Revisité à chaque ajout de container, intégration externe, ou changement de frontière de confiance.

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

## Tableau menaces

| ID | Asset/Flux | Menace (STRIDE) | Scénario d'attaque | Impact | Likelihood | Risque | Mitigation | Statut | Owner |
|---|---|---|---|---|---|---|---|---|---|
| T-001 | API Gateway | S — Spoofing | Token JWT volé via XSS | Haut | Moyen | Élevé | HttpOnly+SameSite=Strict, rotation refresh, CSP stricte | Planned | @sec |
| T-002 | Service Core → DB | T — Tampering | SQL injection via input non-validé | Critique | Faible | Élevé | ORM paramétré + validation Zod/Pydantic, tests unitaires | Planned | @backend |
| T-003 | LLM Gateway | I — Disclosure | Prompt injection exfiltre des données système | Haut | Moyen | Élevé | Prompt-shield, allowlist sources, redaction PII | Planned | @ai |
| T-004 | Service Core | E — Elevation | IDOR : changer user_id dans l'URL | Critique | Moyen | Critique | Vérif ownership systématique côté serveur | Planned | @backend |
| T-005 | … | … | … | … | … | … | … | … | … |

## Hypothèses de sécurité explicites

- L'environnement d'hébergement (cloud) est considéré comme **honest-but-curious**.
- Les administrateurs internes sont **trusted** mais leurs actions sont **logguées et auditables** (R).
- Les LLM externes peuvent être **malveillants ou compromis** : aucun secret n'est passé dans les prompts.

## Données sensibles — Classification

| Donnée | Classe | Chiffrement repos | Chiffrement transit | Rétention | Pseudonymisable ? |
|---|---|---|---|---|---|
| Email user | PII | ✅ AES-256 (DB-level) | ✅ TLS 1.3 | … | Hash sha256+sel pour analytics |
| Mot de passe | Secret | ✅ Argon2id | n/a | jusqu'à suppression compte | n/a |
| Prompts user | PII potentiel | ✅ | ✅ | 30 jours max | Redaction PII avant log |
| Logs business | Interne | ✅ | ✅ | 90 jours | user_id → hash |

## Revue

- [ ] STRIDE complet pour chaque container : ✅
- [ ] Chaque ligne a un **Owner** et un **Statut** (≠ "à voir")
- [ ] Risques `Critique` et `Élevé` ont une mitigation **Planned** ou **Implemented** avant Sprint 1
- [ ] Threat model relu par quelqu'un d'extérieur à l'auteur
