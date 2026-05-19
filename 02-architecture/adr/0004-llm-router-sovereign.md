# 0004 — LLM Router : Mistral La Plateforme + Ollama en prod tenant (sovereign-first)

- **Statut** : Accepted
- **Date** : 2026-05-19
- **Décideurs** : @founder
- **Tags** : #ai #security #sovereignty #v0.2

## Contexte et problème

Égide utilise des LLM pour deux usages tenant-facing :

1. **Translator** : convertit alertes techniques (Wazuh, Suricata, Rspamd) en langage dirigeant non-tech.
2. **Reporter** : génère le rapport COMEX mensuel + remplit le dossier cyber-assurance.

Les données passées au LLM peuvent contenir des **PII partielles** (adresses e-mail, noms de salariés, IP) et du **contexte tenant sensible**. La cible TPE/PME française est très **souveraineté-sensible** (NIS2, RGPD article 44+).

## Drivers de décision

- D1 : **conformité GDPR + souveraineté EU** = exigence non négociable pour la cible TPE FR
- D2 : **qualité de génération** doit rester acceptable (le translator est lu par le dirigeant)
- D3 : **coût** maîtrisé (budget cap par tenant ; objectif &lt; 0,30 €/poste/mois LLM)
- D4 : **portabilité** : on doit pouvoir basculer en quelques heures si un provider est compromis ou bloque
- D5 : **dev / staging** : on peut utiliser des providers US (Anthropic) en interne Égide pour iterer rapidement, **mais jamais en prod tenant**

## Options considérées

### Option A — Anthropic Claude en prod tenant

- ✅ Qualité top tier (Sonnet 4.6 / Opus 4.7)
- ✅ Caching natif (économise 80 % de tokens)
- ❌ **US** : viole D1 (souveraineté) ; CLOUD Act USA applicable
- ❌ Risque commercial : « pourquoi mes mails vont aux États-Unis ? » = objection vente fatale pour TPE FR
- ❌ Pas air-gappable
- 💰 Coût : moyen avec caching
- 🔒 Sécurité : ⭐⭐ (juridiction US)

### Option B — Mistral La Plateforme uniquement

- ✅ **EU sovereign** : siège Paris, datacenters FR/UE
- ✅ Qualité « bon » : Mistral Large 2 ≈ 90 % qualité Sonnet 4.5 sur le français (benchmarks LMSys 2025)
- ✅ Tool use + structured output (compatible PydanticAI + Instructor)
- ❌ Pas de cache natif aussi mature que Anthropic
- ❌ Pas air-gappable
- 💰 Coût : faible (1-2 € / M tokens en moyenne)
- 🔒 Sécurité : ⭐⭐⭐⭐⭐ (souverain)

### Option C — Mistral + fallback Ollama (sovereign + air-gappable) — ✅ choisie

- ✅ Tout B + capacité **on-prem 100 % offline** via Ollama (gemma-3, mistral-small)
- ✅ Préparation édition Enterprise air-gappable (v0.4+)
- ✅ Privacy mode strict pour les clients HDS / défense → routing forcé Ollama local
- ❌ Qualité Ollama (Mistral 7B local) &lt; Mistral Large cloud
- ❌ Coût compute self-host à anticiper (GPU L4 ou CPU+vLLM)
- 💰 Coût : modéré
- 🔒 Sécurité : ⭐⭐⭐⭐⭐

### Option D — Multi-provider router (cloud + local + Anthropic dev only)

- ✅ Flexibilité maximale
- ❌ Complexité opérationnelle élevée (3+ providers à monitorer)
- 💰 Coût : raisonnable

## Décision

**Option C choisie. Politique LLM Égide v0.2 :**

### En production tenant

1. **Mistral La Plateforme** = provider par défaut (Mistral Large 2 pour génération · Mistral Small 3 pour classification)
2. **Ollama auto-hébergé** sur Scaleway (gemma-3, mistral-small) = fallback automatique si Mistral indisponible OU si tenant `privacy_mode = "strict"`
3. **vLLM** réservé Enterprise self-host (post-v0.4)
4. **Aucun provider US autorisé en prod tenant** (config hardcodée + audit log immédiat si tentative)

### En dev / staging Égide interne

- Anthropic OK pour le fondateur en dev (debug rapide, qualité Opus pour debugger les prompts)
- Variable d'environnement `EGIDE_ENV=dev` autorise Anthropic ; `EGIDE_ENV=prod` la bloque

### Garde-fous obligatoires (tous appels LLM)

| Garde-fou | Implémentation |
|---|---|
| PII redaction | `presidio-anonymizer` Python · remplace e-mails, IP, noms par tokens `<EMAIL_1>`, `<IP_1>`, `<NAME_1>` |
| Prompt-shield | Délimiteur `<<<USER_DATA>>>...<<<END>>>` + system prompt non-leakable |
| Output schema | Zod / Pydantic schema enforced ; réessai si parse fail (max 2) ; fallback déterministe si 2 échecs |
| Hallucination guard | Vérification que chaque `control_id` cité existe dans la table `controls` |
| Audit log | Insert dans `llm_calls` (tenant_id, provider, model, input_tokens, output_tokens, cost_micro_usd, latency_ms, success, redaction_count) |
| Budget cap | Per-tenant `budget_cap_monthly_usd` ; circuit-breaker à 80 % du budget |
| Timeout | 30 s hard timeout par appel ; retry exponentiel max 2 |

### Architecture `@egide/llm-router`

```ts
interface LLMProvider {
  name: 'mistral' | 'ollama' | 'vllm' | 'anthropic';  // anthropic dev only
  capabilities: { caching: bool; tools: bool; structured: bool; };
  complete(req: LLMRequest, ctx: TenantContext): Promise<LLMResponse>;
}

class LLMRouter {
  async route(req: LLMRequest, tenant: TenantContext): Promise<LLMResponse> {
    if (env !== 'dev' && provider === 'anthropic') throw new SovereignViolation();
    const target = this.pickProvider(tenant);  // privacy_mode → Ollama
    return this.withGuardRails(target, req, tenant);
  }
}
```

## Conséquences

- ✅ **GDPR + NIS2 conformité naturelle** : aucun transfert international de PII tenant
- ✅ **Argument commercial fort** : « vos données restent en France, hébergées chez Mistral à Paris »
- ✅ **Préparation Enterprise air-gappable** : Ollama est l'infrastructure du future Pro/Enterprise
- ⚠️ **Qualité légèrement inférieure** à Sonnet/Opus pour certaines tâches (français bien, anglais OK, code moins bon)
- ⚠️ **Coût Ollama self-host** : GPU L4 Scaleway ~1 600 €/mois si on monte à 100+ clients
- 🔁 **Réversibilité** : Facile via le router (1 ligne de config par tenant)

## Suivi

- **Date de revue** : 2026-11-19 (6 mois)
- **Métrique de validation** : 0 appel Anthropic en prod (auditable) · qualité translator validée par dirigeants pilote · coût LLM &lt; 0,30 €/poste/mois
- **Détection si décision mauvaise** : taux de retry &gt; 15 % (qualité Mistral insuffisante) OU 1 dirigeant pilote refuse les rapports COMEX traduits par Mistral → reconsidérer provider EU alternatif (Scaleway AI Endpoints, OVH AI Endpoints)

## Références

- v0.1 `packages/llm-router` : déjà supporte Anthropic + Mistral + Ollama → réutilisable
- presidio : https://microsoft.github.io/presidio/
- Mistral docs : https://docs.mistral.ai
