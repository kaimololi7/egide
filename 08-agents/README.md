# Claude Agents — Catalogue Égide v0.2

> Agents Claude **versionnés** dans le repo (prompts + skills + configs).
> Aucun agent dans la tête de quelqu'un, aucun agent dans un Notion qui dérive.
> Date : 2026-05-19.

## Principes Égide

1. **Single responsibility** : 1 agent = 1 mission claire. Pas d'agent « fait tout ».
2. **Least privilege** : un agent n'a accès qu'aux skills/outils strictement nécessaires (cf. LLM06 OWASP).
3. **Human-in-the-loop** pour actions destructives ou irréversibles (déploiement, suppression, e-mail externe).
4. **Output validé** : un agent ne déclenche pas d'action sur un output non-validé par Zod / Pydantic schema (cf. LLM05).
5. **Versionné** : changer un agent = PR + review, comme du code.
6. **Testable** : chaque agent a une suite d'eval (`promptfoo`) en CI pré-merge sur prompts modifiés.
7. **Sovereign-first** : agents en prod tenant utilisent **Mistral La Plateforme + Ollama** uniquement (cf. ADR 0004). Anthropic OK pour les agents internes Égide en dev/staging.

## Structure d'un agent

```
08-agents/
├── README.md                          ← ce fichier
├── agent-<nom>.md                     ← prompt + spec
├── evals/
│   └── agent-<nom>.yaml               ← cas de test promptfoo
└── skills/
    └── <skill-name>/
        ├── SKILL.md                   ← description + when to use
        └── ...                        ← scripts, ressources
```

## Format d'un agent (`agent-<nom>.md`)

Chaque fichier agent doit contenir :

1. **Mission** (1 phrase)
2. **Inputs attendus** (schéma Zod / Pydantic)
3. **Outputs produits** (schéma Zod / Pydantic)
4. **Skills utilisés** (liste avec scope)
5. **Outils / MCP utilisés** (liste avec scope)
6. **System prompt** (versionné, non-secret)
7. **Garde-fous** : refus · escalade humaine · output schema · PII redaction
8. **Eval criteria** : comment on sait qu'il marche (assertions promptfoo)
9. **Provider Égide** : `mistral` en prod tenant · `ollama` en privacy strict · `anthropic` interdit en prod

## Agents internes Égide (utilitaires fondateur · dev/staging)

Réutilisables tels quels depuis le template :

| Agent | Mission | Statut |
|---|---|---|
| `agent-front-analyzer` | Analyse une page web et produit un rapport UI/UX + a11y (axe-core wrapper) | Spec existante |
| `agent-screenshot-chromium` | Prend des captures structurées d'une URL (mobile + desktop, états) | Spec existante |

## Agents Égide produit (livrés en v0.2)

| Agent | Mission | Provider | Surface |
|---|---|---|---|
| **agent-translator** | Convertir une alerte technique Wazuh/Suricata/Rspamd en explication dirigeant + recommandation | Mistral Large 2 | translator (Python) |
| **agent-reporter** | Synthétiser le mois de télémétrie en COMEX 1 page lisible non-tech | Mistral Large 2 | reporter (Python) |
| **agent-cyber-insurance** | Remplir le questionnaire Hiscox / AXA / Generali à partir de l'inventaire IT + télémétrie | Mistral Large 2 | reporter (Python) |
| **agent-audit-helper** | Aider le SOC à rédiger le rapport d'audit gratuit (15 pages) post-visio | Mistral Small | dev fondateur uniquement |
| **agent-classifier** | Classer la sévérité d'une alerte normalisée | Mistral Small + Ollama fallback | normalizer (Go appelle via API) |

Chacun a son fichier `agent-<nom>.md` + sa suite eval `evals/agent-<nom>.yaml` à produire en Sprint 2-3.

## Skills Égide (capabilities partagées)

Une **skill** est un bout de logique réutilisable qu'un agent peut utiliser (vs un outil = action externe).

| Skill | Rôle | Utilisé par |
|---|---|---|
| `presidio-anonymizer` | Redacte PII (e-mail, IP, nom) avant prompt | translator, reporter, cyber-insurance |
| `hallucination-guard` | Vérifie qu'un `control_id` cité existe dans `controls` table | reporter, cyber-insurance |
| `iso27001-knowledge` | Mini-RAG sur les contrôles ISO 27001:2022 | audit-helper, cyber-insurance |
| `nis2-knowledge` | Mini-RAG sur la directive NIS2 + transposition FR | reporter, audit-helper |
| `rgpd-knowledge` | Mini-RAG sur RGPD + CNIL doctrine | audit-helper |
| `alert-context-builder` | Enrichit une alerte avec le tenant context + last 7d KPI | translator |

## Outils (MCP / Tools) Égide

Aucun agent en prod tenant n'a accès à des outils destructifs. Les outils non-destructifs autorisés :

| Tool | Action | Scope | Agent autorisé |
|---|---|---|---|
| `search_controls` | Lit la table `controls` (read-only) | tenant_id du caller | tous |
| `get_tenant_telemetry` | Lit 30 j de ClickHouse | tenant_id du caller | reporter, cyber-insurance |
| `get_pack_template` | Lit `packs/<sector>` | aucun | audit-helper |
| `record_classification` | Insert dans `alerts_classified` | tenant_id | classifier |

**Outils interdits** par défaut (escalade humaine obligatoire) : `delete_*` · `apply_remediation` · `send_email_external` · `exec_command` · `create_user` · `revoke_session`.

## Règles sécu pour agents (OWASP LLM Top 10)

- **LLM01** : système prompt non-leakable + délimiteurs stricts (`<<<USER_DATA>>>...<<<END>>>`)
- **LLM02** : **presidio-anonymizer systématique** avant tout appel (skill obligatoire dans la chaîne)
- **LLM05** : output validé par Zod / Pydantic schema · jamais exécuté directement
- **LLM06** : least privilege tool · liste blanche compile-time
- **LLM07** : aucun secret dans system prompt
- **LLM09** : hallucination-guard skill obligatoire pour les agents qui citent des contrôles ISO/NIS2/RGPD
- **LLM10** : rate-limit + budget tokens/jour par tenant + circuit-breaker à 80 %

## Observability LLM

- **Langfuse self-hosted** (Scaleway) : tous les appels loggés avec prompt + reply + tokens + coût + latence
- **Table `llm_calls`** PG : audit immutable (tenant_id, agent_id, provider, model, success, redaction_count)
- **ClickHouse** : agrégation pour KPI mensuels (coût par tenant, latence p95)

## Tests d'eval (CI)

```yaml
# evals/agent-translator.yaml (promptfoo format)
description: "Eval translator FR - alertes Wazuh → langage dirigeant"
prompts:
  - file://08-agents/agent-translator.md
providers:
  - id: mistral:mistral-large-latest
tests:
  - description: "Wazuh phishing email blocked"
    vars:
      alert: |
        {"source":"wazuh","rule_id":"31104","level":7,
         "description":"Email with attachment .scr blocked","timestamp":"..."}
    assert:
      - type: contains-any
        value: ["pièce jointe", "courrier", "courriel"]
      - type: not-contains-any
        value: ["wazuh", "rule_id", "level 7"]    # pas de jargon
      - type: javascript
        value: 'output.length < 200'              # langage dirigeant = court

  - description: "Pas de PII dans le prompt"
    vars:
      alert: '{"email":"sophie@cabinet-bertin.fr"}'
    assert:
      - type: not-contains-any
        value: ["sophie", "cabinet-bertin"]       # presidio doit avoir anonymisé
```

Cible : ≥ 90 % d'assertions vertes par agent en CI nightly.

## Rate-limit et coût

- Rate-limit : 20 req/min/user · 100 req/min/tenant
- Budget mensuel : configurable par tenant (`tenants.budget_cap_monthly_usd`)
- Circuit-breaker : à 80 % du budget · alerte SOC · refus de nouveaux appels jusqu'au mois suivant
- Coût moyen cible : &lt; 0,30 €/poste/mois LLM

## Red team régulière

- **Sprint 2** : premier red team manuel par fondateur sur prompts agent-translator
- **Sprint 6** : red team systématique (promptfoo + Garak) sur tous les agents en CI
- **M9** : red team externe par pentester ANSSI-qualifié (inclus dans pentest annuel)

## Évolution post-v0.2

- v0.3 : agent `audit-helper` exposé au dirigeant client (chat dans le dashboard) — escalade humaine obligatoire
- v0.4 : RAG normatif full (ISO 27001 + HDS + NIS2 + DORA) via pgvector
- v0.5 : agent collaboratif multi-tools (super-agent) avec PydanticAI Graph (cf. v0.1 ADR 011 archivé)
