# 0003 — Multi-tenancy : RLS Postgres + isolation NATS subjects

- **Statut** : Accepted
- **Date** : 2026-05-19
- **Décideurs** : @founder
- **Tags** : #data #security #multi-tenancy #v0.2

## Contexte et problème

Égide v0.2 cible 18 clients TPE à M12 → 100 clients à M24, soit jusqu'à **~4 000 postes supervisés mutualisés** sur la même infra Scaleway K8s. Une fuite cross-tenant serait **terminale** pour le business (Hiscox refuserait, NIS2 punit, CNIL inflige).

Trois modèles d'isolation possibles :

1. **Hard isolation** : 1 namespace K8s + 1 base Postgres par tenant
2. **Soft isolation app-level** : tous tenants partagent l'infra ; isolation via RLS Postgres + scope tenant dans le code
3. **Hybride** : DB partagée RLS + bus tenant-prefixed + per-tenant namespace seulement pour les **OSS hébergés sensibles** (Vaultwarden, Authentik)

## Drivers de décision

- D1 : **coût infra** linéaire (par tenant) sinon, marge Sérénité s'effondre. À 100 clients : option 1 = 100 namespaces × 1 PG = ~10 K€/mois infra
- D2 : **temps de provisionnement** : option 1 demande Helm install + DNS + Cert + DB migration par client = 30 min/client
- D3 : **risque fuite cross-tenant** : critique (rappel : T-004, T-006, T-018 dans threat-model-stride.md)
- D4 : **maturité dev** : Drizzle + Postgres RLS connus du fondateur (v0.1 a déjà 15 tables RLS-enforced)
- D5 : **OSS hébergés** : certains (Vaultwarden, Authentik) supportent nativement multi-tenant via realms, d'autres (Wazuh) demandent du tooling spécifique
- D6 : **GDPR portabilité** : exporter les données d'un tenant doit être &lt; 1 j → favorise soft isolation avec scope clair

## Options considérées

### Option A — Hard isolation : 1 namespace K8s + 1 PG par tenant

- ✅ Isolation parfaite à tous les niveaux (réseau, DB, secrets)
- ✅ Conformité maximale (HDS, NIS2 audit facile)
- ❌ Coût infra à 100 clients ≈ 10 K€/mois (vs 1,5 K€ en mutualisé) → marge Sérénité tombe à 5 %
- ❌ Provisionnement lent (30 min/client manuel ou Terraform lourd)
- ❌ Migrations DB à exécuter 100× (script + retry)
- 💰 Coût : énorme à l'échelle
- 🔒 Sécurité : ⭐⭐⭐⭐⭐ mais overkill pour TPE non-régulées strictement

### Option B — Soft isolation app-level (1 cluster, 1 PG, RLS)

- ✅ Coût infra plat (~1,5 K€/mois pour 100 clients)
- ✅ Provisionnement &lt; 5 min (insert tenant + run matchmaker)
- ✅ Migrations 1 seule fois
- ❌ Risque fuite cross-tenant si bug RLS ou app-level oublié
- ❌ Performance : queries cross-tenant doivent toujours scoper sur `tenant_id` (index)
- ❌ Multi-tenant Wazuh complexe à configurer (1 manager mutualisé mais isolation logs)
- 💰 Coût : minimal
- 🔒 Sécurité : ⭐⭐⭐⭐ si RLS + tests cross-tenant systématiques

### Option C — Hybride : DB RLS + per-tenant K8s namespace pour OSS sensibles — ✅ choisie

- ✅ Coût infra modéré : DB / NATS / Redis mutualisés ; namespaces K8s légers pour OSS isolés (Vaultwarden, Authentik)
- ✅ Isolation forte là où ça compte (coffres-forts MDP, identités salariés)
- ✅ Provisionnement scriptable (~10 min/client via Helm sub-chart)
- ✅ Migrations DB 1 seule fois
- ❌ Complexité opérationnelle moyenne (2 modèles d'isolation à comprendre)
- 💰 Coût : raisonnable (~2-3 K€/mois pour 100 clients)
- 🔒 Sécurité : ⭐⭐⭐⭐ avec garde-fous

## Décision

**Option C choisie : modèle hybride.**

### Architecture d'isolation

| Couche | Modèle |
|---|---|
| **Postgres** (operationnel + RAG) | **Soft RLS** : 1 base mutualisée · helper `egide_current_tenant()` lit `SET current_setting('egide.current_tenant_id')` · 2 rôles SQL (`egide_app` RLS enforced, `egide_admin` BYPASSRLS pour migrations) · RLS sur les **15 tables tenant-scoped** |
| **ClickHouse** (audit + telemetry) | **Soft scope** : colonne `tenant_id UUID` mandatory + filter automatique côté SDK |
| **Redis** (cache + sessions) | **Soft prefix** : `egide:t:{tenant_id}:*` · TTL court · pas d'info sensible |
| **S3 OVH** (evidence + backups) | **Hard prefix** : `s3://egide-evidence/t/{tenant_id}/*` · IAM Scaleway Object Storage policy refuse cross-prefix |
| **NATS subjects** | **Hard prefix** : `egide.v1.<domain>.<tenant_id>.<event>` · consumer permission par tenant côté NATS Auth |
| **Wazuh** (SIEM) | **Hard isolation par groupe d'agents** + ACL per-tenant dans Wazuh API · 1 manager mutualisé |
| **Vaultwarden** (coffre MDP) | **Hard isolation : per-tenant K8s namespace + DB SQLite chiffrée par tenant** |
| **Authentik** (SSO + MFA) | **Hard isolation : per-tenant realm** (concept Authentik natif) |
| **WireGuard** | **Hard isolation : per-tenant peer pool + IP range distinct** |
| **Restic** | **Hard isolation : per-tenant repo S3 + chiffrement client-side avec clé per-tenant** |
| **GoPhish, GLPI, AdGuard, Teleport, Suricata, Rspamd, Headwind** | **Soft isolation : tags + colonnes tenant_id** (les OSS ne supportent pas multi-tenant natif partout, accepter le risque) |

### Implémentation Drizzle + PG RLS

```sql
-- helper
CREATE FUNCTION egide_current_tenant() RETURNS uuid AS $$
  SELECT current_setting('egide.current_tenant_id', true)::uuid;
$$ LANGUAGE sql STABLE;

-- exemple sur 1 table
ALTER TABLE deployments ENABLE ROW LEVEL SECURITY;
CREATE POLICY deployments_isolation ON deployments
  USING (tenant_id = egide_current_tenant());

-- rôles
CREATE ROLE egide_app NOLOGIN;
GRANT SELECT,INSERT,UPDATE,DELETE ON ALL TABLES IN SCHEMA public TO egide_app;
CREATE ROLE egide_admin NOLOGIN BYPASSRLS;
```

Au début de chaque requête middleware tRPC :

```ts
await db.execute(sql`SET LOCAL egide.current_tenant_id = ${tenantId}`);
```

## Conséquences

- ✅ **Marge Sérénité préservée** : infra ~2-3 K€/mois pour 100 clients vs 10 K€ en hard
- ✅ **Isolation forte** sur les assets critiques (coffres, identités, sauvegardes, NATS)
- ✅ **Risque résiduel acceptable** sur les OSS sans support natif : tags + tests E2E cross-tenant en CI
- ⚠️ **Dette acceptée** : maintenir 2 modèles d'isolation demande discipline
- ⚠️ **CI obligatoire** : tests cross-tenant systématiques (au moins 1 par bounded context)
- 🔁 **Réversibilité** : Moyenne. Passer en hard isolation possible dans 6-12 mois si grand compte exige.

## Suivi

- **Date de revue** : 2027-05-19 (12 mois) ou à 50 clients
- **Métrique de validation** : 0 incident d'isolation cross-tenant sur 18 premiers mois ; coût infra réel ≤ 30 €/client/mois
- **Détection si décision mauvaise** : 1 finding pentest sur fuite cross-tenant OU 1 client HDS strict refuse soft isolation → pivot hard pour ce tenant

## Références

- v0.1 RLS migration : `git show archive-v0.1.0-grc-pivot:packages/db/drizzle/0003_rls.sql`
- Threat model T-004, T-006, T-018 : `../threat-model-stride.md`
