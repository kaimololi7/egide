# System Overview

> Vue d'ensemble lisible en 5 minutes par un nouvel arrivant.

## C4 — Niveau 1 : Context

Qui interagit avec le système ?

```
[User / Persona primaire] ──▶ [Notre Système] ──▶ [Système externe A]
                                       │
                                       ├──▶ [Système externe B]
                                       └──▶ [Provider LLM (ex: Anthropic API)]
```

## C4 — Niveau 2 : Containers

Quels sont les gros blocs déployables ?

| Container | Techno | Responsabilité | Stocke quoi ? |
|---|---|---|---|
| Web SPA | React / Next.js | UI utilisateur | rien (stateless) |
| API Gateway | … | Auth, rate-limit, routing | rien |
| Service Core | … | Business logic | DB principale |
| Worker async | … | Jobs longs, emails | queue |
| LLM Gateway | … | Calls vers LLMs, prompt-shield | logs prompts |
| DB | Postgres | données métier | PII chiffré |
| Cache | Redis | cache + queue | rien sensible |
| Object Storage | S3 / R2 | fichiers uploadés | scannés AV |

## Flux de données (high level)

1. User authentifié → SPA → API Gateway (JWT validé) → Service Core
2. Service Core → DB (lecture/écriture avec ownership check systématique)
3. Si IA : Service Core → LLM Gateway → provider LLM (avec prompt-shield + PII redaction)

## Frontières de confiance

- **Browser** (untrusted) ↔ **API Gateway** (frontière 1 — auth, validation entrée)
- **API Gateway** ↔ **Service Core** (frontière 2 — mTLS interne)
- **Service Core** ↔ **LLM externe** (frontière 3 — egress filtré, prompt sanitization)

## Hébergement / régions

- Région principale : …
- Région DR : …
- Données strictement EU ? Oui / Non
- Sous-traitants : à lister dans `09-ops/subprocessors.md`

## Décisions clés

Voir `adr/` pour le détail. Liens :
- ADR-0001 — Utilisation des ADR
- ADR-00XX — Choix du framework backend
- ADR-00XX — Choix de la DB
- ADR-00XX — Stratégie d'auth
- ADR-00XX — Intégration LLM
