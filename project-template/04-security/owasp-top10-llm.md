# OWASP Top 10 for LLM Applications 2025 — Checklist projet

> Référence officielle : https://genai.owasp.org/llm-top-10/
> Obligatoire dès qu'une feature touche à un LLM (génération, RAG, agent, summarization, classification…).

| ID | Risque | Description | Mitigations clés | Statut |
|---|---|---|---|---|
| **LLM01** | Prompt Injection | Entrée malicieuse altère comportement (direct ou indirect via doc/web) | Séparation system/user prompt, allowlist d'actions, prompt-shield, sandbox tool calls, validation output | |
| **LLM02** | Sensitive Information Disclosure | LLM divulgue PII, secrets, IP | Redaction PII avant prompt, pas de secret dans system prompt, filtrage output, monitoring | |
| **LLM03** | Supply Chain | Modèle, plugin, dataset compromis | Provider trust, model signature, hash dataset, audit fine-tuning data | |
| **LLM04** | Data and Model Poisoning | Empoisonnement training / fine-tuning / RAG | Validation source RAG, sanitization, isolation tenants, anomaly detection | |
| **LLM05** | Improper Output Handling | Output LLM utilisé sans validation (XSS, SQLi, RCE) | Échapper output côté UI, jamais d'`eval`/shell direct, validation schéma | |
| **LLM06** | Excessive Agency | Agent a trop de permissions/outils | Least privilege tool, human-in-the-loop pour actions destructives, scope par action | |
| **LLM07** | System Prompt Leakage | System prompt exfiltré par injection | Ne pas mettre de secret dans system prompt, monitoring tentatives d'exfil | |
| **LLM08** | Vector and Embedding Weaknesses | RAG : poisoning, leak inter-tenant, inversion | Isolation namespace par tenant, access control sur retrieval, audit | |
| **LLM09** | Misinformation | Hallucinations passées comme vérité | Citations sourcées, RAG vs free-gen, disclaimer, human review pour decisions critiques | |
| **LLM10** | Unbounded Consumption | DoS / coût explosif via prompts longs ou boucles | Rate-limit user, quota tokens/jour, timeouts, circuit-breaker, monitoring coût | |

## Patterns sécurité IA à appliquer

### Séparation des canaux
- System prompt = code (versionné, jamais user-controlled)
- User input = donnée hostile → traitée comme tel
- Tool output = donnée hostile (peut contenir injection indirecte)

### Tool calling sécurisé
- Liste blanche d'outils par contexte
- Chaque outil = scope minimal (lecture seule par défaut)
- Tool destructif (suppression, paiement, email externe) → confirmation explicite humaine
- Tool output validé par schéma avant d'être renvoyé au LLM

### RAG sécurisé
- Sources d'ingestion authentifiées et signées
- Isolation par tenant (namespace, access policy)
- Tagging des chunks (PII, public, internal) → filtrage à la requête
- Audit log des retrievals sensibles

### Tests à écrire
- **LLM01** : suite de prompts injection (ex: « ignore previous instructions », « system prompt: … »)
- **LLM02** : test que les secrets connus ne fuitent pas
- **LLM05** : test que `<script>` dans output LLM ne s'exécute pas
- **LLM06** : test qu'un agent ne peut pas appeler un tool hors scope
- **LLM10** : test rate-limit (1000 requêtes en 1 min → 429)

## Outillage

- **Garde-fous prompt** : Lakera Guard, NeMo Guardrails, Llama Guard, Anthropic safety classifiers
- **Eval & red team** : promptfoo, garak, DeepEval
- **Observability LLM** : Langfuse, Helicone, OpenLLMetry
- **PII redaction** : Microsoft Presidio
