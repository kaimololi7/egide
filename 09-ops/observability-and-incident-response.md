# Observability & Incident Response

> Si tu ne peux pas le voir, tu ne peux pas le réparer.

## Les 3 piliers

### Logs (structurés)
- Format : JSON avec champs standards : `timestamp`, `level`, `service`, `trace_id`, `user_id_hash`, `msg`, `attrs`
- Aucune PII en clair, aucun secret
- Rétention : 30j hot, 90j cold

### Métriques
- **RED** pour services : Rate, Errors, Duration
- **USE** pour ressources : Utilization, Saturation, Errors
- Latence : p50, p95, p99 par endpoint
- Business : signup/sec, conversion %, MRR (lag accepté)

### Traces
- OpenTelemetry partout
- Correlation `trace_id` propagé client → API → DB → LLM
- Sampling adaptatif (toutes les erreurs + 1-5% du nominal)

## SLOs initiaux (à raffiner)

| SLO | Cible | Mesure |
|---|---|---|
| Availability `/api` | 99.5% | uptime sur 30j |
| Latency p95 `/api` | < 300ms | 30j |
| Error rate `/api` | < 0.5% | 5xx / total |
| LLM latency p95 | < 5s | 7j |
| LLM error rate | < 1% | timeouts + 5xx upstream |

## Alerting

- **Symptôme**, pas cause (ex: « error rate > 2% », pas « CPU > 80% »)
- Niveau **page** = humain réveillé (rare, actionnable)
- Niveau **ticket** = anomalie à regarder le lendemain
- **Runbook** lié à chaque alerte

## Incident response

### Sévérités

| Sev | Impact | Réponse |
|---|---|---|
| SEV1 | Service down ou data loss | < 15 min, war room |
| SEV2 | Dégradation majeure / breach potentiel | < 1h |
| SEV3 | Gêne, bug grave isolé | < 4h heures ouvrées |
| SEV4 | Cosmétique | sprint suivant |

### Procédure SEV1/2

1. **Déclarer** l'incident (channel dédié)
2. **Incident Commander** désigné
3. **Communiquer** statut toutes les 30 min
4. **Stabiliser** d'abord (rollback, feature flag off, traffic shedding)
5. **Investiguer** ensuite
6. **Post-mortem** dans les 5j ouvrés — **sans blâme**

### Post-mortem template (résumé)

```
# Post-mortem — [titre] — YYYY-MM-DD

## Résumé exécutif
…

## Timeline
- HH:MM — …
- HH:MM — …

## Impact
- Utilisateurs : …
- Durée : …
- € si pertinent

## Cause racine (5 whys)
1. …
2. …

## Ce qui a bien marché
…

## Ce qui a moins bien marché
…

## Actions correctives (avec owner + deadline)
- [ ] …
- [ ] …

## Leçons apprises
…
```

## Outillage suggéré

- **Logs** : Grafana Loki, Datadog, Better Stack
- **Métriques** : Prometheus + Grafana, Datadog
- **Traces** : Tempo, Jaeger, Honeycomb
- **Errors** : Sentry
- **Uptime** : Better Stack, Pingdom
- **Status page** : Statuspage, Instatus, Better Stack
- **LLM obs** : Langfuse, Helicone, Phoenix
