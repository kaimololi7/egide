---
date: 2026-05-16
tags: [gtm, market-research, modules, catalog, oss, integration]
status: draft
---

# 09 — Catalogue des modules Egide-OS

> **Question.** Quels modules, dans quel ordre, par quelle méthode
> (built / integrated / marketplace), pour couvrir les besoins
> cyber des TPE/PME ?

## TL;DR

**Catalogue priorisé : 20 modules** classés en 4 tiers d'intégration.

| Tier | Description | Volume |
|---|---|---|
| **T0 — Plateforme** | Core Egide, indispensable | 1 (déjà 70 % fait) |
| **T1 — MVP modules** | Doivent shipper M9 | 3 (Compliance, Audit-pack, Edge agent) |
| **T2 — Year 1** | M9 → M18 | 4 (Inventaire, Mdp, SIEM, ZTNA) |
| **T3 — Year 2** | M18 → M24 | 5 (Anti-phish, Vuln, Awareness, Backup, Threat Intel) |
| **T4 — Marketplace / partenaires** | M24+ | 7 (EDR, MDM, WAF, etc.) |

**Méthodologie** : pour chaque module : description, besoin résolu,
OSS candidat, effort intégration, score solo-viabilité.

## Légende

- **Built** : codé par Egide (différenciateur, moat)
- **Integrated** : OSS intégré dans la plateforme (packagé, supporté)
- **Marketplace** : tiers propose le module, revenu share
- **Partner** : produit tiers commercialisé via partenariat (pas dans
  la plateforme)

Effort intégration :
- **S** : < 1 mois solo
- **M** : 1-3 mois solo
- **L** : 3-6 mois solo
- **XL** : > 6 mois solo

## Tier 0 — Plateforme (Egide core)

### M00 — Plateforme Egide

**Statut** : 70 % déjà construit (cf. STATUS.md v0.1.0)

**Composants** :
- Multi-tenant PG RLS
- Auth Better-Auth + service accounts
- LLM router (Anthropic, Mistral, Ollama, vLLM, OpenAI-compat)
- NATS JetStream bus
- Audit trail + evidence chain
- API REST + tRPC
- CLI `egide`
- Dashboard MSP unifié (Next.js)
- OSCAL serializer
- Cosign + Ed25519 primitives

**Reste à faire pour MVP MSP** :
- Pivot UI dashboard pour persona MSP (vue multi-clients)
- Module SDK (interface standardisée pour modules)
- White-label complet (logo, couleurs, domaine custom)
- API publique stable v1
- Helm umbrella chart (orchestration des modules)

**Effort restant** : 2-3 mois solo.

## Tier 1 — MVP modules (M6 → M9)

### M01 — Compliance MSP (Built)

**Besoin résolu** : Le MSP doit produire des audits RGPD / NIS2 light
/ ISO 27001 entry pour ses 30 clients PME sans embaucher un consultant.

**Statut** : 60 % déjà construit (Egide compliance super-agent + 25
règles validator + RAG ontologies 10 clusters).

**Reste à faire pivot MSP** :
- Multi-tenant pyramid generation
- Templates pré-remplis par taille PME / secteur
- Workflow "audit en 30 min" guidé
- Génération PDF white-label avec logo MSP
- Liaison auto avec audit-pack OSCAL

**Effort** : 2-3 mois.

**Différenciation Egide** : aucun concurrent ne le fait MSP-first +
souverain + open-core (cf. doc 03).

### M02 — Audit-pack OSCAL signé (Built)

**Besoin résolu** : L'auditeur externe charge un fichier signé
cryptographiquement et fait son audit en 30 min au lieu de 2 jours.

**Statut** : OSCAL serializer fait. Reste signature + UX télécharge-
ment.

**Reste à faire** :
- Signature Ed25519 + cosign sur le pack
- UI dashboard "Télécharger audit-pack" en 1 clic
- Variantes par framework (RGPD pack, ISO 27001 pack, NIS2 pack)
- Auditor view (read-only access via lien signé)

**Effort** : 1 mois.

**Différenciation** : Vanta produit un PDF, Egide produit un OSCAL
signé. C'est un argument fort en RDV.

### M03 — Edge agent posture (Built)

**Besoin résolu** : Le MSP doit prouver que les politiques
déclarées dans Egide sont **réellement appliquées** sur les hôtes
clients PME.

**Statut** : ADR 019 figé. Phase 0 (threat model + ADR) livrée. Code
encore scaffold 12 lignes.

**Reste à faire** : cf. ADR 019 Phase 1-2 (port aegis ~2,9 kLOC + ingest
pipeline + packaging Linux).

**Effort** : 2-3 mois.

**Différenciation** : aucun acteur GRC MSP n'a un edge agent EDR-like
souverain.

## Tier 2 — Year 1 (M9 → M18)

### M04 — Inventaire IT (Integrated — GLPI)

**Besoin résolu** : Le MSP a besoin d'un inventaire central des
postes/serveurs/imprimantes/contrats de ses clients PME, déjà
demandé par RGPD / NIS2 (cartographie des actifs).

**OSS candidat** : **GLPI** (gestion libre de parc informatique)
- Origine : FR (Teclib)
- Licence : GPLv3
- Maturité : 20+ ans, leader OSS FR
- Multi-tenant : entité native
- Helm chart : disponible communautaire

**Pourquoi GLPI** :
- Connu de tous les sysadmins FR (formation école)
- API REST mature
- Active Directory / LDAP intégré
- Inventaire auto via agent GLPI-Inventory
- Conformité RGPD documentée

**Effort intégration** : M (1-2 mois).

**Alternatives** :
- **Snipe-IT** : moins FR mais plus moderne UX
- **i-doit** : DACH, commercial

**Score solo-viabilité** : 4/5. GLPI est ultra-mature, integration
simple, doc abondante.

### M05 — Gestion mots de passe (Integrated — Vaultwarden)

**Besoin résolu** : Le MSP fournit à ses clients PME un gestionnaire
de mdp self-host souverain. Bitwarden Cloud est US, alternative
souveraine quasi-inexistante.

**OSS candidat** : **Vaultwarden** (re-implémentation Bitwarden API en
Rust, OSS, self-host friendly)
- Origine : Spain
- Licence : AGPL-3.0
- Maturité : 10K+ stars GitHub, 5 ans
- Multi-tenant : pas natif, isolation par instance par tenant
- Helm chart : disponible communautaire

**Pourquoi Vaultwarden** :
- API compatible Bitwarden → les clients Bitwarden marchent
- Légèreté (200 Mo RAM vs 4 Go pour Bitwarden self-host)
- AGPL-3.0 cohérent avec Egide
- FR communauté active

**Effort intégration** : S (3-4 semaines).

**Alternatives** :
- **Passbolt** : FR-LU, MSP-friendly, mais commercial pro tier
- **KeePass + KeePassXC + KeePassDX** : non-cloud, pas adapté multi-PME

**Score solo-viabilité** : 5/5. Intégration triviale, Helm dispo,
demande client garantie.

### M06 — SIEM léger (Integrated — Wazuh)

**Besoin résolu** : Le MSP doit ingérer les logs serveurs/postes de
ses clients pour détection incidents, conformité NIS2 (surveillance),
et evidence audit.

**OSS candidat** : **Wazuh** (XDR open-source, fork OSSEC)
- Origine : Spain / US
- Licence : GPLv2
- Maturité : largement utilisé, 5K+ entreprises
- Multi-tenant : pas natif, isolation par cluster ou tenant_id custom
- Helm chart : officiel

**Pourquoi Wazuh** :
- Combine SIEM + EDR léger + FIM + Compliance
- Agents Windows/Linux/macOS/Solaris/AIX
- Compliance dashboards intégrés (PCI-DSS, HIPAA, GDPR)
- Ruleset extensif (40K+ règles)

**Effort intégration** : M-L (2-4 mois).

**Difficultés à anticiper** :
- Multi-tenant pas natif → architecture à concevoir (1 cluster Wazuh
  partagé avec isolation logique, ou 1 cluster par grosse PME)
- Volume de logs élevé → coût infra du MSP à modéliser
- Apprentissage Wazuh non trivial (config XML)

**Alternatives** :
- **OSSEC** (ancêtre Wazuh, moins maintenu)
- **Elastic SIEM** (lourd, licence SSPL controversée)
- **Graylog** (focus log management, moins SIEM)
- **OpenSearch** (Amazon fork Elastic, similaire)

**Score solo-viabilité** : 3/5. Faisable mais coûteux en effort. À
phaser sur 2-3 mois solides.

### M07 — ZTNA / VPN (Integrated — Headscale)

**Besoin résolu** : Le MSP fournit aux salariés de ses clients PME un
accès distant sécurisé moderne (post-VPN traditionnel), souverain et
sans dépendre de Tailscale cloud (US).

**OSS candidat** : **Headscale** (serveur Tailscale OSS souverain)
- Origine : community-driven (auteur DE)
- Licence : BSD-3-Clause
- Maturité : 25K+ stars GitHub, 4 ans
- Multi-tenant : multi-users natif
- Helm chart : disponible

**Pourquoi Headscale** :
- Compatible client Tailscale officiel (multi-OS)
- WireGuard sous-jacent (très performant)
- ACL natives
- DNS magique (MagicDNS)
- Multi-utilisateur isolé

**Effort intégration** : M (2-3 mois) — l'enrôlement utilisateur via
Egide UI demande du travail.

**Alternatives** :
- **NetBird** (DE, alternative open-source moderne, plus jeune)
- **OpenZiti** (NetFoundry, ZTNA pur)
- **OpenVPN** (legacy VPN, non recommandé)
- **WireGuard direct** (sans plan de contrôle, pour techs uniquement)

**Score solo-viabilité** : 4/5. Headscale est solide, intégration
faisable.

## Tier 3 — Year 2 (M18 → M24)

### M08 — Anti-phishing email (Integrated — Rspamd + propriétaire IA)

**Besoin résolu** : Filtrer les emails phishing avant arrivée dans la
boîte de l'utilisateur PME. Concurrents : Mailinblack, Vade.

**OSS candidat** : **Rspamd** (moteur antispam multi-protocol)
- Licence : Apache-2.0
- Maturité : 15+ ans, leader OSS antispam
- Multi-tenant : isolation par config

**Approche hybride Egide** :
- Rspamd pour le filtre de base
- Module Egide propriétaire IA qui appelle le LLM router pour
  analyser les emails suspects (use case parfait pour multi-LLM)
- White-label rapports d'analyse

**Effort intégration** : L (3-5 mois) avec la partie IA propriétaire.

**Score solo-viabilité** : 3/5. Effort important, marché tenu par
Mailinblack/Vade.

### M09 — Vulnerability scan (Integrated — OpenVAS / Greenbone)

**Besoin résolu** : Scanner les vulnérabilités CVE sur les actifs des
clients PME, requis par NIS2 (article 21.2.a).

**OSS candidat** : **OpenVAS / Greenbone Community Edition**
- Origine : DE
- Licence : GPLv2 (community)
- Maturité : 15+ ans, leader OSS scan vuln
- Multi-tenant : par instance

**Effort intégration** : M (2-3 mois).

**Difficultés** :
- Version "Pro" Greenbone est payante avec feed VT plus à jour
- Volume CVE élevé → faux positifs à filtrer

**Alternatives** :
- **OpenVAS standalone** (sans Greenbone manager)
- **Nuclei** (templates community-driven, plus moderne)
- **Trivy** (focus container/image, mais excellent OSS)

**Score solo-viabilité** : 3/5. Faisable mais maintenance des CVE
feeds coûteuse.

### M10 — Sensibilisation / phishing simulation (Integrated — GoPhish)

**Besoin résolu** : Le MSP envoie des campagnes de phishing simulé
aux employés des clients PME pour les former. Marché Mantra-dominé.

**OSS candidat** : **GoPhish** (framework phishing simulation OSS)
- Origine : community US
- Licence : MIT
- Maturité : 11K+ stars GitHub, 8 ans
- Multi-tenant : pas natif

**Effort intégration** : M (1-2 mois).

**Différenciateur potentiel** :
- Templates de phishing **français + sectoriels** (manque sur GoPhish
  qui est très US-centric)
- Reporting white-label MSP

**Score solo-viabilité** : 3/5. Marché concurrentiel (Mantra), mais
demande forte des MSP.

### M11 — Backup (Integrated — Restic + serveur Egide)

**Besoin résolu** : Backup chiffré déduplifié pour les postes/serveurs
PME, immutable contre ransomware.

**OSS candidat** : **Restic** (backup CLI OSS, déduplification,
chiffrement)
- Licence : BSD-2-Clause
- Maturité : 20K+ stars GitHub, 9 ans
- Excellent backup tool

**Approche Egide** :
- Backend Restic via S3 (MinIO ou OVH/Scaleway Object)
- UI Egide pour configurer les jobs, voir l'historique, lancer un
  restore
- Multi-tenant via isolation S3 bucket

**Effort intégration** : M (2-3 mois).

**Alternatives** :
- **Borg** (similaire, légèrement moins UX)
- **Kopia** (plus jeune, prometteur)
- **Duplicati** (plus accessible, moins serveur-friendly)

**Score solo-viabilité** : 3/5. Marché Veeam-dominé, mais OSS dispo
solide.

### M12 — Threat Intelligence (Integrated — MISP)

**Besoin résolu** : Le MSP ingère et corrèle les IOC (Indicators of
Compromise) pour ses clients, requis NIS2 article 21.2.j (info
sharing).

**OSS candidat** : **MISP** (Malware Information Sharing Platform)
- Origine : CIRCL Luxembourg
- Licence : AGPL-3.0
- Maturité : référence mondiale threat intel sharing
- Multi-tenant : sharing groups natifs

**Effort intégration** : M (2-3 mois).

**Alternatives** :
- **OpenCTI** (Filigran FR — bon mais plus enterprise)
- **TheHive** (incident response, complémentaire MISP)

**Score solo-viabilité** : 3/5. Bonus : c'est FR-friendly (CIRCL LU,
OpenCTI FR).

## Tier 4 — Marketplace / partenaires (M24+)

### M13 — EDR avancé (Partner — Bitdefender / HarfangLab / Sophos)

**Besoin résolu** : EDR niveau enterprise (au-delà du basique Wazuh).

**Approche** : revente partenariale, pas développement. Egide reste
agnostique, le MSP choisit son EDR.

**Effort** : 0 (juste contrats de revente).

### M14 — MDM mobile (Marketplace ou partner)

**Besoin résolu** : Gestion des smartphones/tablettes pro.

**OSS candidats** : Headwind MDM, WSO2 IoT Server, Tinfoil
**Commercial** : Intune, JAMF

**Score solo-viabilité** : 1/5. Marché complexe, recommander revente.

### M15 — WAF / DDoS protection (Integrated — CrowdSec)

**Besoin résolu** : Protection des sites web clients du MSP.

**OSS candidat** : **CrowdSec** (FR souverain, MIT engine)
- Origine : FR
- Licence : MIT (engine) + commercial (hub premium)
- Maturité : 8K+ stars, 4 ans

**Effort intégration** : M (1-2 mois).

**Score solo-viabilité** : 3/5. Bonus : 100 % FR souverain.

### M16 — Tabletop / BCP exercises (Marketplace)

**Besoin résolu** : Exercices de gestion de crise cyber.

**Approche** : pas d'OSS solide, marketplace tiers.

### M17 — DSAR automation (Built — extension compliance)

**Besoin résolu** : Automatiser les demandes d'accès / portabilité /
oubli RGPD.

**Effort** : M (2-3 mois) — extension du module compliance.

**Score solo-viabilité** : 4/5. Niche claire, demande croissante.

### M18 — Cyber-assurance prep (Built — extension compliance)

**Besoin résolu** : Préparer les dossiers d'assurance cyber avec les
preuves techniques (MFA, EDR, backup, formation).

**Effort** : S (1 mois) — extension du module compliance.

**Score solo-viabilité** : 5/5. Driver d'achat émergent fort (cf.
doc 01).

### M19 — AI / LLM security (Built — émergent)

**Besoin résolu** : AI Act compliance pour PME déployant GenAI.

**Effort** : L (4-6 mois).

**Score solo-viabilité** : 4/5. Niche émergente, ton infra multi-LLM
est un avantage de base.

### M20 — OT / IoT security (Partner)

**Besoin résolu** : Sécurité OT pour PME industrielles NIS2.

**Approche** : partnership Stormshield ou similaire.

**Effort** : 0.

## Synthèse — matrice prioritaire

| ID | Module | Tier | Build/Integrate | Effort | Solo score |
|---|---|---|---|---|---|
| M00 | Plateforme Egide | T0 | Built | 70 % fait | 5/5 |
| M01 | Compliance MSP | T1 MVP | Built | M | 5/5 |
| M02 | Audit-pack OSCAL | T1 MVP | Built | S | 5/5 |
| M03 | Edge agent posture | T1 MVP | Built | M-L | 4/5 |
| M04 | Inventaire IT (GLPI) | T2 | Integrated | M | 4/5 |
| M05 | Gestion mdp (Vaultwarden) | T2 | Integrated | S | 5/5 |
| M06 | SIEM (Wazuh) | T2 | Integrated | M-L | 3/5 |
| M07 | ZTNA (Headscale) | T2 | Integrated | M | 4/5 |
| M08 | Anti-phish + IA | T3 | Hybrid | L | 3/5 |
| M09 | Vuln scan (OpenVAS) | T3 | Integrated | M | 3/5 |
| M10 | Awareness (GoPhish) | T3 | Integrated | M | 3/5 |
| M11 | Backup (Restic) | T3 | Integrated | M | 3/5 |
| M12 | Threat Intel (MISP) | T3 | Integrated | M | 3/5 |
| M13 | EDR avancé | T4 | Partner | 0 | n/a |
| M14 | MDM mobile | T4 | Marketplace | 0 | 1/5 |
| M15 | WAF (CrowdSec) | T4 | Integrated | M | 3/5 |
| M16 | Tabletop | T4 | Marketplace | 0 | n/a |
| M17 | DSAR automation | T4 | Built | M | 4/5 |
| M18 | Cyber-insurance | T4 | Built | S | 5/5 |
| M19 | AI security | T4 | Built | L | 4/5 |
| M20 | OT/IoT | T4 | Partner | 0 | n/a |

## Roadmap modules sur 24 mois

```
M0 (mai 2026) : v0.1.0 livrée (M00 plateforme à 70 %)
                ↓
M3 (août 2026) : M00 polish + module SDK
                ↓
M6 (nov 2026) : M01 Compliance MSP + M02 Audit-pack — MVP MSP shipped
                Cible : 1er MSP signé
                ↓
M9 (févr 2027) : M03 Edge agent Phase 1 + M05 Vaultwarden
                 Cible : 3 MSP signés
                ↓
M12 (mai 2027) : M04 GLPI + M07 Headscale
                 Cible : 5 MSP, ARR 30-60 K€
                ↓
M18 (nov 2027) : M06 Wazuh + M18 Cyber-insurance + M17 DSAR
                 Cible : 8-12 MSP, ARR 80-150 K€
                ↓
M24 (mai 2028) : M08 Anti-phish + M09 Vuln + M10 Awareness + M11 Backup
                 + M12 Threat intel + M19 AI security
                 Cible : 15-25 MSP, ARR 150-300 K€
```

**Vérification réalité** : 20 modules sur 24 mois = ~1 module/mois. C'est
**hyper-optimiste**. Avec un solo, comptez 1 module tous les 1,5-2
mois en moyenne, soit **12-15 modules livrés à M24** dans le meilleur
des cas.

## Anti-patterns à éviter

### 1. "Marketplace day 1"

**Tentation** : ouvrir un marketplace tiers dès le départ pour
"couvrir les besoins en quantité".

**Réalité** : un marketplace sans masse critique (50+ tenants) =
vide = pas de tiers qui propose des modules.

**Discipline** : marketplace seulement à M24+, après validation
plateforme.

### 2. "Tout intégrer en parallèle"

**Tentation** : "je peux intégrer GLPI ET Vaultwarden ET Wazuh ET
Headscale en parallèle parce que c'est de l'OSS".

**Réalité** : chaque intégration demande tests, doc, support. Solo
= focus sur 1 intégration à la fois jusqu'à livraison stable.

### 3. "On verra le multi-tenant plus tard"

**Tentation** : "on commence single-tenant pour aller vite".

**Réalité** : refactoring multi-tenant après coup = 3x plus coûteux
qu'au début. Egide est déjà multi-tenant — **toute intégration
doit l'être dès le jour 1**.

### 4. "On code notre EDR comme Wazuh ne suffit pas"

**Tentation** : "Wazuh n'est pas un vrai EDR, codons le nôtre".

**Réalité** : HarfangLab a 50 ingés depuis 5 ans. Tu ne ferais que
40 % de leur travail en 3 ans. **Accepter** que l'EDR avancé soit un
module Partner / Marketplace, pas un module Built.

## Sources

- État de l'art OSS cyber 2024-2025 : OSS Trends, GitHub Octoverse 2024
- Documentation officielle des projets cités (consulté mai 2026)
- Cybersecurity Stack par taille d'entreprise (Gartner SMB 2024)
- Discussion communautés MSP FR (Reddit /r/sysadmin, podcasts cyber)
- Awesome Security lists GitHub
- HackTricks OSS tools catalog

## Ce que ce document ne fait pas

- Détailler l'architecture technique de chaque intégration (à faire
  par module au moment de l'intégration)
- Garantir que les versions des OSS cités restent stables (à
  monitorer trimestriellement)
- Couvrir les modules très spécialisés (industrial IoT, médical
  devices) — hors scope TPE/PME générique
