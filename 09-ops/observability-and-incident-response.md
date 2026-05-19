# Observability & Incident Response — Égide v0.2

> « Si tu ne peux pas le voir, tu ne peux pas le réparer. »
> Date : 2026-05-19.

## Les 3 piliers d'observability

### Logs structurés

- **Format** : JSON avec champs standards :
  - `timestamp` (ISO 8601)
  - `level` (debug / info / warn / error / fatal)
  - `service` (matchmaker / deployer / api-gateway / translator / …)
  - `trace_id` (W3C traceparent format)
  - `tenant_id` (hash SHA-256 + 8 chars, jamais en clair)
  - `user_id_hash` (SHA-256 + sel pour analytics)
  - `msg` (court, factuel)
  - `attrs` (objet libre, validé Zod côté TS)
- **Aucune PII en clair**, aucun secret. Presidio appliqué en amont si le payload est LLM-touchant.
- **Rétention** : 30 j hot (ClickHouse) · 90 j cold (S3 OVH archive)

Stack Égide v0.2 : **OpenTelemetry → Grafana Loki self-hosted** (Scaleway K8s).

### Métriques

- **RED pour services** : Rate · Errors · Duration
- **USE pour ressources** : Utilization · Saturation · Errors
- **Latence** : p50, p95, p99 par endpoint
- **Business** : `audit_booked` · `tenant_signed` · `deploy_completed` · `comex_sent` · MRR (lag accepté 1 h)
- **LLM** : `llm_call_count` · `llm_input_tokens` · `llm_output_tokens` · `llm_cost_micro_usd` · `llm_redaction_count` par tenant

Stack Égide v0.2 : **Prometheus self-hosted + Grafana** (Scaleway K8s).

### Traces

- **OpenTelemetry** partout (TS via `@opentelemetry/auto-instrumentations-node` · Go via `otelhttp` · Python via `opentelemetry-instrumentation`)
- Correlation `trace_id` propagé client → API → DB → LLM → ClickHouse
- Sampling adaptatif : 100 % des erreurs + 5 % du nominal
- Backend : **Grafana Tempo self-hosted** (Scaleway K8s)

## Dashboards Grafana Égide v0.2

| Dashboard | Public | Métriques |
|---|---|---|
| **Plateforme overview** | Founder · SOC | RED par service · uptime · deploys |
| **Multi-tenant health** | Founder · SOC | Top tenants en alerte · top tenants en charge LLM |
| **LLM cost & quality** | Founder | Coût/tenant/mois · taux retry · taux refus presidio |
| **Onboarding funnel** | Founder | Audits bookés → signés → déployés (sankey) |
| **SOC console operational** | SOC | Files alertes par sévérité · MTTR par catégorie |

## SLO Égide v0.2

| SLO | Cible | Mesure |
|---|---|---|
| **Availability `/api`** | 99,5 % | uptime sur 30 j (downtime budget = 3,6 h/mois) |
| **Latency p95 `/api`** | &lt; 300 ms | 30 j |
| **Error rate `/api`** | &lt; 0,5 % | 5xx / total |
| **LLM latency p95** | &lt; 3 s | 7 j |
| **LLM error rate** | &lt; 1 % | timeouts + 5xx upstream |
| **Deploy edge-agent p95** | &lt; 4 h (parc 30 postes) | 7 j |
| **MTTR alerte critique SOC** | &lt; 30 min | 30 j |

## Alerting

Principe : **alerter sur symptômes**, pas sur causes (« error rate > 2 % », pas « CPU > 80 % »).

| Niveau | Quand | Réponse |
|---|---|---|
| **page** (sonne le téléphone SOC) | SEV1/SEV2 actifs · SLO breach &gt; 5 min | humain immédiat |
| **ticket** | SLO breach &lt; 5 min ou SEV3 | regarder le lendemain |

Stack : Grafana Alerting → PagerDuty Free (Y1) / Opsgenie · webhook Slack `#egide-alerts`.

Chaque alerte a un **runbook lié** dans `09-ops/runbooks/<alert-name>.md`.

## Sévérités

| Sev | Impact | Exemples | Réponse |
|---|---|---|---|
| **SEV1** | Service down ou data loss confirmé · fuite cross-tenant | api-gateway 5xx 100 % · 1 tenant voit les données d'un autre | &lt; 15 min · war-room founder + SOC |
| **SEV2** | Dégradation majeure · breach potentiel · compromission edge | LLM down · 30 % erreurs · agent compromis | &lt; 1 h |
| **SEV3** | Bug grave isolé sur 1 client | rapport COMEX non généré pour 1 tenant | &lt; 4 h ouvrées |
| **SEV4** | Cosmétique | typo dashboard | sprint suivant |

## Procédure SEV1 / SEV2

1. **Déclarer** l'incident dans `#egide-incidents` Slack + créer issue GitHub `incident-YYYY-MM-DD-NN`
2. **Incident Commander (IC)** désigné : founder par défaut · SOC analyst d'astreinte si nuit (post-M10)
3. **Communiquer** statut toutes les 30 min dans `#egide-incidents` + status page publique
4. **Stabiliser** d'abord :
   - Rollback ArgoCD si récent deploy lié
   - Feature flag off (Unleash) si feature suspecte
   - Traffic shedding (rate-limit Cloudflare à 0) si DDoS
5. **Investiguer** ensuite : logs Loki + traces Tempo + métriques Prometheus
6. **Notifier les clients impactés** sous **24 h max** (1 h pour SEV1 fuite cross-tenant) — courrier rédigé par founder · validé par DPO si breach RGPD
7. **CNIL notification** si breach PII : sous **72 h** maximum (formulaire CNIL en ligne)
8. **Post-mortem** dans les 5 j ouvrés — **sans blâme** (cf. template ci-dessous)

## Post-mortem template

```
# Post-mortem — [titre court] — YYYY-MM-DD

## Résumé exécutif (3 phrases max)
…

## Timeline (UTC)
- HH:MM — détection
- HH:MM — déclaration SEV
- HH:MM — IC désigné
- HH:MM — stabilisation
- HH:MM — résolution

## Impact
- Utilisateurs touchés : N tenants · M postes
- Durée : XX min
- Données : aucune perte / N enregistrements / fuite cross-tenant ?
- Argent : N € manqués / N € de coût LLM exceptionnel

## Cause racine (5 whys)
1. …
2. …
3. …
4. …
5. → cause profonde

## Ce qui a bien marché
- …

## Ce qui a moins bien marché
- …

## Actions correctives (owner + deadline)
- [ ] Action court terme — @founder — DD/MM
- [ ] Action long terme — @founder — DD/MM
- [ ] Update threat-model — @founder — DD/MM
- [ ] Update runbook — @founder — DD/MM

## Leçons apprises
…

## Communication client
- [ ] Courrier rédigé + envoyé (template `runbooks/client-incident-email.md`)
- [ ] CNIL notifiée si applicable (lien formulaire + référence)
```

## Backups & Disaster Recovery

| Asset | Backup | Restauration testée |
|---|---|---|
| **Postgres** (Scaleway Managed DB) | PITR + snapshot quotidien S3 OVH | trimestriel (1/4) |
| **ClickHouse** (OVH Public Cloud Managed) | Snapshot quotidien S3 OVH | trimestriel (1/4) |
| **S3 evidence + sauvegardes Restic** | Réplication cross-région (Paris ↔ Roubaix) | trimestriel restauration aléatoire d'1 tenant |
| **NATS JetStream** | snapshot quotidien | mensuel |
| **Secrets Scaleway Secret Manager** | Auto + journal d'accès | rotation annuelle |

**RPO** (Recovery Point Objective) : 1 h max
**RTO** (Recovery Time Objective) : 4 h max pour les services métier · 24 h pour le SOC console interne

## Status page publique

URL : **status.egide.fr**
Outil : **Cachet** self-hosted ou **Instatus** Free
Composants exposés : api · dashboard · portail · edge agent ingest · LLM
Mise à jour : automatique (sondes Better Stack) + manuelle pendant incident

## Outillage Égide v0.2 vs alternatives

| Catégorie | Choix | Pourquoi |
|---|---|---|
| Logs | **Grafana Loki self-hosted** | Sovereign · multi-tenant natif · pas cher |
| Métriques | **Prometheus self-hosted + Grafana** | Standard · gratuit · OTel-friendly |
| Traces | **Grafana Tempo self-hosted** | Pile Grafana unifiée |
| Errors | **Sentry self-hosted** | RGPD-friendly · API riche |
| Uptime | **Better Stack** (EU) | Pings depuis EU · alerting fiable |
| Status page | **Cachet self-hosted** ou Instatus Free | Sovereign possible |
| LLM obs | **Langfuse self-hosted** | OSS · RGPD-compatible |
| Anti-choix : Datadog · New Relic · LogRocket | — | US providers, coûts élevés à l'échelle |

## Procédures CNIL / ANSSI (NIS2)

| Type | Délai notification | Document |
|---|---|---|
| **Breach PII** (RGPD) | 72 h | CNIL en ligne via le portail dédié + courrier client |
| **Incident significatif** (NIS2 si Égide ≥ 50 sal.) | 24 h alerte + 72 h détaillée + 1 mois rapport final | CSIRT-FR |
| **Incident cyber-assurance** (Hiscox / AXA) | dans le contrat (souvent &lt; 24 h) | mail + dossier |

Templates pré-rédigés : `09-ops/runbooks/notification-cnil.md` · `notification-csirt-fr.md` · `client-incident-email.md` (à créer Sprint 1).

## Onboarding nouveau dev (Y2+)

Lecture obligatoire avant tout PR sur services critiques :
1. Ce document
2. `02-architecture/threat-model-stride.md`
3. `04-security/owasp-top10-web.md`
4. Procédure post-mortem
5. Test pratique : déclencher un faux SEV3 en staging et écrire le post-mortem

## Évolution post-v0.2

- v0.3 : ajout MDR (Managed Detection & Response) interne automatisé sur top 10 patterns d'attaque
- v0.4 : chaos engineering programmé (Gremlin ou outil OSS) en staging
- v0.5 : bug bounty public (HackerOne ou YesWeHack EU)
