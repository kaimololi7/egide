# 0008 — Catalogue d'intégrations clients (OAuth + API)

- **Statut** : Accepted
- **Date** : 2026-05-19
- **Décideurs** : @founder
- **Tags** : #integrations #security #onboarding #v0.2

## Contexte et problème

Après signature du contrat Sérénité, Égide doit se connecter à l'environnement IT du client pour superviser et déployer. Sans intégrations sécurisées, le SOC est aveugle et le déploiement Ansible nécessite des mots de passe admin envoyés par e-mail (catastrophe sécurité).

Il faut un **catalogue d'intégrations standardisé** : workflow OAuth pour les SaaS, IAM cross-account pour les clouds, token API pour les on-prem.

## Drivers de décision

- D1 : **Sécurité** : aucun mot de passe admin tenant en clair, jamais. Tout via OAuth ou tokens scopés.
- D2 : **Persona non-tech** : le dirigeant clique sur « Autoriser Égide » dans Microsoft Admin Center · pas de copier-coller de clés
- D3 : **Least privilege** : scopes minimaux par intégration (read-only sauf rare exception explicite)
- D4 : **Conformité** : audit log immutable par intégration (création, modification, révocation)
- D5 : **Multi-tenant strict** : aucune intégration ne peut accéder aux données d'un autre tenant (RLS PG + Secret Manager partitions)
- D6 : **Reversibilité** : révocation client-side testée trimestriellement (procédure GDPR Article 17)

## Options considérées

### Option A — Une intégration unifiée « Égide Connect » avec des connecteurs propriétaires

- ❌ Pas de standard, chaque vendor a son propre flow OAuth
- ✅ UX cohérente
- 💰 Coût : élevé (12+ connecteurs à coder de zéro)

### Option B — Interface Go uniforme `Integration` + connecteur par vendor — ✅ choisie

- ✅ Interface contractuelle (Configure · Status · IngestAlerts · TestConnection · Revoke)
- ✅ Connecteurs interchangeables (peut swap Wazuh ↔ Splunk plus tard sans casser l'API)
- ✅ Tests E2E uniformes (chaque connecteur doit passer 5 scenarios)
- ✅ Cohérent avec ADR 0005 (OSS-first orchestré)
- 💰 Coût : modéré (1 sprint par intégration)
- 🔒 Sécurité : centralisée (PII redaction, audit log, secret manager) par le router

### Option C — Bring-your-own-credentials (BYOC) sans OAuth

- ❌ Le client devrait coller des clés admin dans le dashboard Égide
- ❌ Mauvaise expérience + risque sécurité énorme
- 🔒 Refusé

## Décision

**Option B choisie : interface `Integration` Go + 11 connecteurs prioritaires.**

### Interface contractuelle

```go
package integrations

type Integration interface {
    Name() string                                  // "microsoft365" · "proxmox" · "aws" · ...
    Vendor() Vendor                                // identité fournisseur
    RequiredScopes() []Scope                       // scopes OAuth ou IAM permissions
    Configure(ctx context.Context, tenantId string, credentials Credentials) error
    TestConnection(ctx context.Context, tenantId string) (Status, error)
    IngestAlerts(ctx context.Context, tenantId string, since time.Time) ([]NormalizedAlert, error)
    IngestInventory(ctx context.Context, tenantId string) (Inventory, error)
    Revoke(ctx context.Context, tenantId string) error  // GDPR Art. 17
}

type Status struct {
    Healthy        bool
    LastSync       time.Time
    LatencyMs      int64
    ErrorMessage   string
}
```

Chaque connecteur vit dans `services/integrations/<vendor>/` (séparé pour CI/CD indépendant).

### Catalogue prioritaire v0.2

| Priorité | Intégration | Mode | Scopes minimaux |
|---|---|---|---|
| **Sprint 4** | **Microsoft 365** | OAuth 2.0 + admin consent | `Directory.Read.All`·`SecurityEvents.Read.All`·`Mail.ReadBasic`·`DeviceManagementManagedDevices.Read.All` |
| Sprint 4 | **Google Workspace** | OAuth 2.0 + domain-wide delegation | `directory.user.readonly`·`gmail.metadata`·`drive.readonly_metadata` |
| Sprint 5 | **Proxmox VE** | API Token (PVEAuditor role) + IP allowlist | `Datastore.Audit`·`VM.Audit`·`Sys.Audit` |
| Sprint 5 | **Synology DSM** | App password DSM ReadOnly | minimal · audit log + backup status |
| Sprint 6 | **QNAP QTS** | API key (Viewer) | minimal |
| Sprint 7 | **AWS** | STS AssumeRole + ExternalId | rôle `egide-reader` (SecurityHub + Config + CloudTrail read) |
| Sprint 7 | **Azure** | Service Principal + admin consent | `SecurityEvents.Read.All`·`AuditLog.Read.All`·`Defender.Read.All` |
| Sprint 8 | **GCP** | Service Account JSON | `securitycenter.viewer`·`logging.viewer` |
| Sprint 8 | **pfSense / OPNSense** | API key + IP allowlist | read-only firewall config + logs |
| Sprint 9 | **Stormshield / Fortinet / Sophos** | API key (selon vendor) | read-only |
| Sprint 10+ | **Sage / Cegid / Pennylane** | OAuth (selon vendor) | facturation read-only |

### Stockage des credentials

| Type | Stockage | Rotation |
|---|---|---|
| OAuth refresh tokens | **Scaleway Secret Manager** (chiffré KMS · path `/tenants/<uuid>/integrations/<vendor>`) | 90 jours auto |
| API tokens (Proxmox, NAS, pfSense) | Scaleway Secret Manager | annuel (notification client) |
| AWS Role ARN + ExternalId | PG `tenant_integrations` table (RLS) | jamais (juste ARN) |
| Service Account JSON GCP | Scaleway Secret Manager (chiffrement supplémentaire AES-256 column-level) | annuel |

**Aucun secret en PG en clair**. Toujours via Secret Manager.

### Workflow OAuth (UX dirigeant)

```
1. Marc se connecte à app.egide.fr/integrations
2. Voit la liste des intégrations à activer (selon le pack métier matchmaker)
3. Click « Connecter Microsoft 365 »
4. Redirect → login.microsoftonline.com (page Microsoft officielle)
5. Marc s'authentifie (MFA M365 obligatoire)
6. Consent screen Microsoft : Égide demande les 4 scopes minimaux
7. Marc accepte (ou refuse · audit log dans tous les cas)
8. Redirect Égide → token reçu → stocké Secret Manager
9. TestConnection() lance un appel test Graph API
10. Status passe à `connected` · ligne dans `integrations_audit` créée
```

### IAM cross-account AWS (UX dirigeant)

Plus complexe (Marc doit créer un rôle IAM) · doc step-by-step + CloudFormation template fourni :

```yaml
# template.yml fourni par Égide
Resources:
  EgideReaderRole:
    Type: AWS::IAM::Role
    Properties:
      RoleName: egide-reader
      AssumeRolePolicyDocument:
        Statement:
          - Effect: Allow
            Principal:
              AWS: arn:aws:iam::<EGIDE_ACCOUNT>:role/egide-cross-account
            Action: sts:AssumeRole
            Condition:
              StringEquals:
                sts:ExternalId: <TENANT_EXTERNAL_ID>  # généré par Égide, unique tenant
      ManagedPolicyArns:
        - arn:aws:iam::aws:policy/SecurityAudit
        - arn:aws:iam::aws:policy/AWSCloudTrailReadOnlyAccess
```

Marc lance `aws cloudformation deploy --template-file template.yml` (ou clic « Launch Stack » CloudFormation Quick Create URL).

### Audit log immutable

Table `integrations_audit` (ClickHouse) :

```
timestamp · tenant_id · integration · action · scope · who_initiated · ip · success · error_message
```

Actions : `oauth_started` · `oauth_consented` · `oauth_refused` · `connected` · `test_passed` · `test_failed` · `token_refreshed` · `revoked` · `revoked_by_egide`.

Rétention 7 ans (NIS2 + obligation comptable + cyber-assurance preuve).

### Révocation client-side (GDPR Art. 17)

- Bouton « Déconnecter » dans `app.egide.fr/integrations`
- Click → confirmation modale · révocation OAuth côté vendor (best effort) · suppression token Secret Manager · audit log
- **Test trimestriel** : un tenant test révoque toutes ses intégrations + vérifie que Égide ne peut plus accéder

### Anti-patterns rejetés

- ❌ Cookies d'auth partagés entre tenants (toujours scopé par tenant_id)
- ❌ Token long-lived sans rotation (90 j max)
- ❌ Scope `*` ou « admin » même si « pour faire simple »
- ❌ Stockage de secrets dans des variables d'env (Secret Manager obligatoire)
- ❌ Refresh token réutilisable sans rotation (one-time use)

## Conséquences

- ✅ **UX dirigeant claire** : 1 clic par intégration (sauf AWS · workflow CloudFormation expliqué)
- ✅ **Sécurité élevée** : aucun mot de passe en clair, scopes minimaux, audit immutable
- ✅ **Reversibilité GDPR** : révocation testée trimestriellement
- ✅ **Multi-tenant strict** : Secret Manager partitionné, RLS PG, audit log par tenant
- ⚠️ **Complexité OAuth** : 11 vendors = 11 dialectes OAuth/SAML/IAM légèrement différents
- ⚠️ **Onboarding plus long** post-signature : ~30 min de plus pour configurer les intégrations
- 🔁 **Réversibilité** : Facile (ajouter un connecteur = nouveau service Go conforme à l'interface)

## Suivi

- **Date de revue** : 2026-12-19 (7 mois, après 5 clients en prod)
- **Métrique de validation** : 100 % des clients ont au moins 1 intégration active à J+7 · 0 incident sécurité lié aux intégrations dans 12 premiers mois · révocation testée OK trimestriellement
- **Détection si décision mauvaise** : &gt; 30 % de clients refusent OAuth M365 (« je ne veux pas que mon prestataire IT touche M365 ») → fournir mode dégradé sans M365

## Références

- ADR 0005 (OSS-first orchestré) — fournit le contexte
- ADR 0007 (questionnaire) — la section 8 alimente ce workflow post-signature
- Story 0.4 dans `00-discovery/user-stories.md`
- `00-discovery/onboarding-questionnaire.md` § Section 8 — table des intégrations
- OWASP Top 10 Web : A02 Cryptographic Failures · A07 Auth Failures
- OWASP API Security Top 10 2023 : API2 Broken Auth · API8 Security Misconfiguration
