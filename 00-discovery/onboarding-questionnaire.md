---
date: 2026-05-19
tags: [discovery, onboarding, questionnaire, source-of-truth]
status: draft
---

# Questionnaire d'onboarding — Égide v0.2

> **Source of truth produit** pour le wizard `survey-web`.
> Chaque champ a son type Zod, sa contrainte de validation, et son output structuré pour le matchmaker.
> 7 sections pré-audit (≤ 20 min) + 1 section post-signature (workflow OAuth séparé).
> Date : 2026-05-19.

## Conventions

- **Type** : `string · number · enum · multi · bool · email · phone · siren · uuid · date · file`
- **Required** : ✅ obligatoire · ⚠️ recommandé · ⬜ optionnel
- **Visible** : qui voit la question (`tous · sector:medical` · `effectif>30`)
- **Output** : nom du champ dans `profil_tenant.json`

## Section 1 — Identité entreprise (8 questions · 3 min)

| # | Question | Type | Required | Validation | Output JSON |
|---|---|---|---|---|---|
| 1.1 | Raison sociale | string | ✅ | 2-150 chars | `entity.legal_name` |
| 1.2 | SIREN | siren | ✅ | regex `^\d{9}$` + checksum Luhn | `entity.siren` |
| 1.3 | Secteur d'activité principal | enum | ✅ | `juridique`·`medical`·`industrie_agro`·`commerce_services`·`bureau_etudes`·`autre` (si autre → champ libre) | `entity.sector` |
| 1.4 | Effectif total (postes informatiques) | number | ✅ | 1-500 | `entity.workforce_total` |
| 1.5 | Effectif bureau / terrain / mobile | multi number | ⚠️ | somme = 1.4 | `entity.workforce_split` |
| 1.6 | Adresse siège (CP + ville) | string | ✅ | CP 5 chiffres FR | `entity.hq_address` |
| 1.7 | Nombre de sites secondaires | number | ⚠️ | 0-20 | `entity.sites_count` |
| 1.8 | Chiffre d'affaires N-1 (€) | enum | ⬜ | `<1M`·`1-5M`·`5-10M`·`10-50M`·`>50M`·`prefer_not_say` | `entity.revenue_band` |

## Section 2 — Stack actuelle (12 questions · 5 min)

| # | Question | Type | Required | Validation | Output JSON |
|---|---|---|---|---|---|
| 2.1 | Suite bureautique principale | enum | ✅ | `m365_business_basic`·`m365_business_standard`·`m365_business_premium`·`m365_e3`·`m365_e5`·`google_workspace`·`ovh_hosting`·`mix`·`aucune` | `stack.office_suite` |
| 2.2 | Nombre de licences M365 / Google (si applicable) | number | ⚠️ | 0-500 | `stack.office_licences` |
| 2.3 | Antivirus actuel sur les postes | multi enum | ✅ | `windows_defender`·`defender_business`·`sentinelone`·`bitdefender`·`crowdstrike`·`norton`·`mcafee`·`trend_micro`·`autre`·`aucun` | `stack.endpoint_av` |
| 2.4 | Coffre-fort de mots de passe utilisé | enum | ✅ | `1password`·`bitwarden`·`lastpass`·`keepass`·`fichier_excel_navigateur`·`aucun` | `stack.password_vault` |
| 2.5 | MFA activé sur quels services ? | multi enum | ✅ | `m365`·`banque`·`crm`·`comptabilite`·`drive_cloud`·`aucun`·`autres_libre` | `stack.mfa_services` |
| 2.6 | Sauvegardes : solution | multi enum | ✅ | `disque_externe_occasionnel`·`nas_synology`·`nas_qnap`·`cloud_drive`·`cloud_dropbox`·`acronis`·`veeam_community`·`datto`·`restic`·`autre`·`aucune` | `stack.backup_solution` |
| 2.7 | Fréquence des sauvegardes | enum | ✅ | `continue`·`quotidienne`·`hebdomadaire`·`mensuelle`·`ad_hoc`·`jamais` | `stack.backup_frequency` |
| 2.8 | Dernier test de restauration | enum | ✅ | `jamais`·`>1an`·`6_12_mois`·`<6_mois` | `stack.last_restore_test` |
| 2.9 | Pare-feu / périmètre réseau | enum | ✅ | `box_operateur`·`stormshield`·`pfsense`·`opnsense`·`fortinet`·`sophos`·`cloudflare`·`autre`·`aucun` | `stack.perimeter_firewall` |
| 2.10 | VPN d'entreprise | enum | ✅ | `aucun`·`os_built_in`·`openvpn`·`wireguard`·`tailscale`·`nordlayer`·`outil_pro`·`autre` | `stack.vpn_solution` |
| 2.11 | MDM mobile / sécurisation tablettes | enum | ⚠️ | `aucun`·`intune`·`headwind`·`hexnode`·`workspace_one`·`mosyle`·`autre` | `stack.mdm_solution` |
| 2.12 | Anti-phishing email (au-delà du natif) | enum | ⚠️ | `aucun_natif_uniquement`·`vade`·`mailinblack`·`mimecast`·`proofpoint`·`rspamd_self`·`autre` | `stack.anti_phishing` |

## Section 3 — Infrastructure (8 questions · 3 min)

| # | Question | Type | Required | Validation | Output JSON |
|---|---|---|---|---|---|
| 3.1 | Nombre de sites avec LAN | number | ✅ | 0-20 | `infra.lan_sites` |
| 3.2 | Wi-Fi invité séparé du LAN pro ? | bool | ⚠️ | — | `infra.wifi_guest_isolated` |
| 3.3 | Adressage IP (siège) | enum | ⚠️ | `ip_fixe`·`dhcp_dynamique`·`ipv6_dual_stack`·`je_ne_sais_pas` | `infra.ip_addressing` |
| 3.4 | Serveurs internes | multi enum | ✅ | `nas_synology`·`nas_qnap`·`win_server`·`linux_server`·`mac_server`·`aucun` | `infra.on_prem_servers` |
| 3.5 | Virtualisation utilisée | enum | ⚠️ | `aucune`·`proxmox`·`vmware_esxi`·`hyperv`·`xcp_ng`·`autre`·`je_ne_sais_pas` | `infra.hypervisor` |
| 3.6 | Si Proxmox : version | string | conditionnel | `8.x`·`7.x`·`autre` | `infra.proxmox_version` |
| 3.7 | Cloud public utilisé | multi enum | ⚠️ | `aws`·`azure`·`gcp`·`scaleway`·`ovh`·`autre`·`aucun` | `infra.public_cloud` |
| 3.8 | Téléphonie professionnelle | enum | ⬜ | `ipbx_physique`·`aircall`·`ringover`·`3cx`·`ovh_voip`·`mobile_uniquement`·`autre` | `infra.telephony` |

## Section 4 — Applications métier (6 questions · 3 min)

| # | Question | Type | Required | Validation | Output JSON |
|---|---|---|---|---|---|
| 4.1 | CRM principal | enum | ⚠️ | `salesforce`·`hubspot`·`pipedrive`·`zoho`·`monday`·`notion`·`custom_excel`·`aucun`·`autre` | `apps.crm` |
| 4.2 | Outil comptabilité | enum | ⚠️ | `sage`·`cegid`·`pennylane`·`sellsy`·`quickbooks`·`autre`·`externalisé_expert` | `apps.accounting` |
| 4.3 | ERP / gestion | enum | ⬜ | `sap`·`cegid`·`divalto`·`odoo`·`netsuite`·`custom`·`aucun` | `apps.erp` |
| 4.4 | Outil métier sectoriel critique | string | ⬜ | libre · ex. « Predictice » (juridique) · « Doctolib » (santé) · « Sage 100 » | `apps.sector_specific` |
| 4.5 | Signature électronique | enum | ⬜ | `docusign`·`yousign`·`adobe_sign`·`papier`·`aucun` | `apps.esign` |
| 4.6 | Communication équipe | multi enum | ⚠️ | `teams`·`google_chat`·`slack`·`whatsapp`·`telegram`·`signal`·`mattermost`·`autre` | `apps.communication` |

## Section 5 — Sécurité & conformité actuelle (10 questions · 4 min)

| # | Question | Type | Required | Validation | Output JSON |
|---|---|---|---|---|---|
| 5.1 | PSSI (Politique de Sécurité du SI) | enum | ✅ | `oui_a_jour_<12mois`·`oui_obsolete_>12mois`·`partielle`·`non` | `compliance.pssi` |
| 5.2 | Charte informatique signée par les salariés | enum | ✅ | `oui_tous`·`oui_partiel`·`non`·`je_ne_sais_pas` | `compliance.charter_signed` |
| 5.3 | Registre des traitements RGPD | enum | ✅ | `oui_a_jour`·`oui_obsolete`·`non`·`je_ne_sais_pas` | `compliance.rgpd_registry` |
| 5.4 | Procédures sauvegarde écrites | bool | ⚠️ | — | `compliance.backup_procedures` |
| 5.5 | Plan de continuité d'activité (PRA) | enum | ⚠️ | `oui_teste`·`oui_non_teste`·`non` | `compliance.bcp_status` |
| 5.6 | Incidents cyber 12 derniers mois | multi enum | ✅ | `phishing_clique`·`compte_compromis`·`ransomware`·`vol_materiel`·`fraude_au_president`·`fuite_donnees`·`aucun_connu` | `compliance.incidents_12m` |
| 5.7 | Cyber-assurance souscrite | enum | ✅ | `hiscox`·`axa`·`generali`·`allianz`·`cfc`·`autre`·`non`·`en_reflexion` | `compliance.cyber_insurance` |
| 5.8 | Prime annuelle cyber-assurance (€) | number | ⬜ | si 5.7 ≠ non | `compliance.insurance_premium` |
| 5.9 | NIS2 — entité concernée ? | enum | ✅ | `essentielle`·`importante`·`non_concernée`·`je_ne_sais_pas` | `compliance.nis2_class` |
| 5.10 | Pentest réalisé | enum | ⚠️ | `<2ans`·`>2ans`·`jamais` | `compliance.last_pentest` |

## Section 6 — RH & sensibilisation (5 questions · 2 min)

| # | Question | Type | Required | Validation | Output JSON |
|---|---|---|---|---|---|
| 6.1 | Télétravail | enum | ✅ | `aucun`·`1_2j_sem`·`3_4j_sem`·`100_pct`·`hybride_libre` | `hr.remote_work` |
| 6.2 | BYOD (appareils perso au pro) | enum | ✅ | `interdit`·`autorise_supervise`·`autorise_libre`·`mixte` | `hr.byod_policy` |
| 6.3 | Formation cyber sensibilisation déjà reçue | enum | ⚠️ | `non`·`>1an`·`<1an`·`continue_regulière` | `hr.last_training` |
| 6.4 | Onboarding sécurité formalisé pour nouveaux | bool | ⚠️ | — | `hr.security_onboarding` |
| 6.5 | Quelqu'un en interne est-il référent IT/cyber ? | enum | ⚠️ | `oui_dedie`·`oui_partage`·`prestataire_externe`·`personne` | `hr.it_referent` |

## Section 7 — Préférences & priorités (6 questions · 2 min)

| # | Question | Type | Required | Validation | Output JSON |
|---|---|---|---|---|---|
| 7.1 | Budget cyber annuel envisagé (€) | enum | ✅ | `<10k`·`10_25k`·`25_50k`·`50_100k`·`>100k`·`a_definir` | `prefs.annual_budget` |
| 7.2 | Top 3 préoccupations cyber | multi enum (max 3) | ✅ | `ransomware`·`phishing`·`perte_donnees`·`rgpd_cnil`·`cyber_assurance`·`nis2_conformite`·`reputation_image`·`fraude_president`·`continuite_activite`·`autre_libre` | `prefs.top_concerns` |
| 7.3 | Timeline pour démarrer | enum | ✅ | `asap`·`1_3_mois`·`q_plus_1`·`q_plus_2_plus`·`exploration` | `prefs.timeline` |
| 7.4 | SLA de réponse souhaité (incidents critiques) | enum | ✅ | `4h`·`1h`·`30min`·`15min`·`indifferent` | `prefs.target_sla` |
| 7.5 | Couverture supervision souhaitée | enum | ✅ | `13_7`·`24_7`·`heures_ouvrees`·`indifferent` | `prefs.coverage` |
| 7.6 | Préférence audit/certification visée | multi enum | ⬜ | `iso_27001`·`hds_sante`·`soc_2`·`nis2_attestation`·`aucune`·`autre` | `prefs.certification_goals` |

---

**Total Sections 1-7 : 55 questions · ≤ 20 min · taux de complétion cible ≥ 70 %**

État de complétion sauvegardé après chaque section · reprise possible · validation finale par section avant passage à la suivante.

---

## Section 8 — Identifiants techniques (post-signature · workflow sécurisé)

> Cette section **n'est PAS visible** dans le wizard pré-audit. Elle s'ouvre uniquement **après la signature du contrat** via un workflow OAuth dédié sur `app.egide.fr/setup`.

| Intégration | Mode | Scopes minimaux | Stockage |
|---|---|---|---|
| **Microsoft 365** | OAuth 2.0 + admin consent | `Directory.Read.All`·`Mail.ReadBasic`·`SecurityEvents.Read.All`·`DeviceManagementManagedDevices.Read.All` | Scaleway Secret Manager |
| **Google Workspace** | OAuth 2.0 (domain-wide delegation) | `directory.user.readonly`·`gmail.metadata`·`drive.readonly_metadata` | Scaleway Secret Manager |
| **AWS** | STS AssumeRole + ExternalId | rôle Égide cross-account `egide-reader` (SecurityHub + Config + CloudTrail read) | rôle ARN par tenant |
| **Azure** | Service Principal + admin consent | `SecurityEvents.Read.All`·`AuditLog.Read.All`·`Defender.Read.All` | Scaleway Secret Manager |
| **GCP** | Service Account JSON (key file) | `securitycenter.viewer`·`logging.viewer` | Scaleway Secret Manager |
| **Proxmox VE** | API Token (PVEAuditor role) | `Datastore.Audit`·`VM.Audit`·`Sys.Audit` | Scaleway Secret Manager + IP allowlist Égide |
| **Synology DSM** | App password DSM (ReadOnly) | minimal · audit log + backup status | Scaleway Secret Manager |
| **QNAP QTS** | API key (Viewer) | minimal | Scaleway Secret Manager |
| **pfSense / OPNSense** | API key + IP allowlist | read-only firewall config + logs | Scaleway Secret Manager |
| **Stormshield / Fortinet / Sophos** | API key (selon vendor) | read-only | Scaleway Secret Manager |
| **Sage / Cegid / Pennylane** | OAuth (selon vendor) | facturation read-only (pour conformité) | Scaleway Secret Manager |

**Règles** :
- Tous les tokens : refresh-token rotation 90 jours
- Révocation client-side **testée pré-prod** (story 0.4 doit le valider)
- Audit log dans `integrations_audit` (qui · quand · IP · scope · action)

---

## Output final — `profil_tenant.json`

Le wizard produit un objet TypeScript validé par Zod :

```ts
const ProfilTenantSchema = z.object({
  entity: EntitySchema,           // section 1
  stack: StackSchema,             // section 2
  infra: InfraSchema,             // section 3
  apps: AppsSchema,               // section 4
  compliance: ComplianceSchema,   // section 5
  hr: HrSchema,                   // section 6
  prefs: PrefsSchema,             // section 7
  // section 8 stockée séparément dans tenant_integrations
  meta: z.object({
    completed_at: z.string().datetime(),
    completion_rate: z.number().min(0).max(1),
    cyber_maturity_score: z.number().min(0).max(100), // calculé auto (cf. règles)
    recommended_pack: z.enum(['juridique', 'medical', 'industrie_agro', 'commerce', 'bureau_etudes']),
    recommended_tier: z.enum(['essentiel', 'serenite', 'serenite_direction']),
    integrations_to_activate: z.array(z.string()),
    estimated_deployment_hours: z.number(),
  }),
});
```

## Calcul du `cyber_maturity_score` (algorithme)

100 points répartis :

| Critère | Points max | Règle |
|---|---|---|
| PSSI à jour | 10 | 10 si oui_a_jour · 5 si oui_obsolete · 0 sinon |
| Sauvegardes testées | 15 | 15 si <6_mois · 10 si 6_12_mois · 0 si jamais |
| MFA activé M365 + banque | 10 | 5 par service activé (max 10) |
| Antivirus pro (pas grand public) | 8 | 8 si defender_business/sentinelone/crowdstrike · 4 sinon · 0 si aucun |
| Coffre-fort pro (pas Excel) | 7 | 7 si 1pw/bitwarden/keepass · 0 si excel/aucun |
| Charte signée par tous | 5 | 5 oui_tous · 2 partiel · 0 non |
| Registre RGPD à jour | 8 | 8 a_jour · 4 obsolete · 0 sinon |
| PRA présent et testé | 7 | 7 teste · 3 non_teste · 0 absent |
| Cyber-assurance souscrite | 5 | 5 oui · 0 non |
| Pentest < 2 ans | 5 | 5 <2ans · 0 sinon |
| 0 incident 12 mois | 10 | 10 aucun · -3 par incident |
| Formation cyber < 1 an | 5 | 5 <1an · 2 >1an · 0 jamais |
| Référent IT/cyber interne ou prestataire | 5 | 5 oui_dedie · 3 partage/prestataire · 0 personne |

Score &lt; 30 = **rouge** (urgence) · 30-60 = **orange** (mature partielle) · &gt; 60 = **vert** (déjà bien équipé).

## Recommandation `recommended_tier` (algorithme)

| Profil | Tier recommandé |
|---|---|
| Score &lt; 30 OU effectif ≥ 30 OU NIS2 essentielle/importante OU incident dans 12m | **Sérénité** |
| Score 30-60 ET effectif &lt; 30 | **Essentiel + add-ons sélectifs** |
| Score &gt; 60 ET effectif &lt; 15 | **Essentiel** suffisant |
| Budget &lt; 10K€ ET effectif &gt; 30 | **Essentiel** (forcé budget) |
| Sector = `medical` OU `juridique` ET effectif ≥ 20 | **Sérénité** systématique |
| 7.6 contient `iso_27001` ou `hds_sante` | **Sérénité + Direction** + accompagnement ISO/HDS option |
