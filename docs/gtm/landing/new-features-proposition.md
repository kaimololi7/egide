---
date: 2026-05-16
tags: [gtm, features, value-prop, msp]
status: draft
---

# Features killer inspirées des concurrents + nouvelles propositions

> Basé sur l'analyse `competitor-analysis.md` du 2026-05-16. Pour
> chaque feature : qui le fait, comment Egide peut le faire mieux,
> effort, score différenciation.

## TL;DR — Top 10 features killer Egide-OS

| # | Feature | Inspirée de / Trou | Score différenciation | Effort |
|---|---|---|---|---|
| F1 | **Audit-pack OSCAL Ed25519 signé** — l'auditeur télécharge un JSON signé et fait l'audit en 30 min | Trou : aucun concurrent | 5/5 | Déjà 70 % fait |
| F2 | **Cascade exécutable directive → enforcement** — du PDF du PDG aux règles Rego/Ansible sur les serveurs | Trou : Egide-only | 5/5 | Déjà fait |
| F3 | **Multi-LLM + degraded mode** — choix souverain de l'IA, mode template sans IA | Trou : Vanta = OpenAI only | 5/5 | Déjà fait |
| F4 | **Edge agent posture + actions signées Ed25519 approval-gated** — RCE-safe par design | HarfangLab fait Windows EDR | 4/5 | ADR 019 figé |
| F5 | **Cyber-insurance pre-flight pack** — preuves prêtes pour l'assureur cyber | Driver émergent fort | 5/5 | 1 mois |
| F6 | **NIS2 Wizard PME** — 10 questions → plan NIS2 prêt à appliquer | Aucun outil FR ne le fait correctement | 4/5 | 1-2 mois |
| F7 | **Auditor Sandbox URL signée** — l'auditeur lit en read-only, commente, sans compte | Vanta = compte requis | 4/5 | 2-3 sem |
| F8 | **Audit Replay** — rejouer la posture historique à un instant T | Aucun concurrent | 5/5 | 1-2 mois |
| F9 | **Compliance Diff visualisé** — impact downstream d'un changement | Aucun concurrent | 4/5 | 2-3 sem |
| F10 | **Tenant Migration Tool** — importer Vanta/Drata/Cynomi en 1 clic | Aucun concurrent | 4/5 | 1 mois |

**Couverture stratégique** : F1-F4 sont déjà construites ou figées
(MOAT déjà présente). F5-F10 sont à construire mais small/medium
effort (~6-12 mois solo total).

## Méthode

Pour chaque feature :
1. **Le besoin résolu** — quel pain MSP/PME
2. **Inspiration / trou** — concurrent observé OU trou identifié
3. **Comment Egide le fait mieux**
4. **Effort réaliste**
5. **Persona de la feature** (à qui ça parle dans le RDV commercial)

## F1 — Audit-pack OSCAL Ed25519 signé

### Besoin résolu

L'auditeur externe d'un MSP (en mission chez un client PME) doit
collecter des preuves. Aujourd'hui : 2-5 jours de Zoom et de PDF
échangés. Avec Egide : 30 minutes de vérification du fichier signé.

### Inspiration / trou

**Aucun concurrent ne fait ça.**

- Vanta produit des PDFs unsigned
- Cynomi a des rapports PDF
- Apptega a des "frameworks selector" mais pas de signature crypto
- OneTrust a un peu d'OSCAL mais payant niveau enterprise

**OSCAL** (NIST standard) + **Ed25519 signature** + **cosign attestation**
= aucun concurrent.

### Comment Egide le fait mieux

- Export OSCAL 1.1.x natif (déjà construit)
- Signature Ed25519 du pack avec clé tenant
- Hash chain pour l'historique
- L'auditeur télécharge un seul `.json.sig` qu'il valide avec une
  commande CLI gratuite (`egide audit verify`)
- Le pack référence les chunks ontologiques utilisés → traçabilité
  des contrôles

### Effort

**Déjà 70 % fait.** Reste à :
- Ajouter l'API REST `GET /v1/audit-pack/:tenant/:framework`
- UI dashboard "Télécharger pack signé"
- Page publique `egide.io/verify-audit-pack` pour vérification
- 2-3 semaines.

### Persona

**Auditeur externe** — c'est lui le tipping point. S'il accepte les
audit-packs Egide, il prescrit Egide chez ses audités.

**Pitch en RDV** :
> "Vanta vous envoie un PDF. Egide vous envoie un OSCAL JSON signé
> Ed25519. Vous le validez en 30 secondes en CLI, l'audit prend 30
> minutes au lieu de 5 jours."

## F2 — Cascade exécutable directive → enforcement

### Besoin résolu

Une politique signée par le PDG doit **réellement** descendre jusqu'à
ce qui tourne sur les serveurs. Aujourd'hui : disjonction totale.
Personne ne sait si la politique signée est appliquée.

### Inspiration / trou

**Egide-only.** C'est la cascade exécutable décrite dans ADR 001 +
ADR 005.

### Comment Egide le fait mieux

- **Validator** Go (25 règles déterministes) garantit la cohérence
  inter-couches
- **Compiler** Go produit Rego/Ansible/CIS depuis l'Intent IR
- **Edge agent** Go applique sur les hôtes
- **Audit trail** retrace chaque écart entre intent et reality
- Démo live possible en 5 min : PDF directive → kubectl deploy refusé
  par OPA car non conforme

### Effort

**Déjà fait** côté validator, compiler, base architecture. La **demo
killer** (PDF → enforcement live) est à monter (1-2 semaines).

### Persona

**RSSI / consultant cyber / auditeur** — la démo killer est ce qui
fait la différence vs Vanta en RDV.

**Pitch en RDV** :
> "Voici une politique en PDF signée. [5 min plus tard] Voici la même
> politique compilée en règle Rego sur ce cluster Kubernetes en test.
> Je tente de déployer un bucket S3 non chiffré → refusé par OPA car
> non conforme. Vanta ne sait pas faire ça. Personne ne sait."

## F3 — Multi-LLM + degraded mode

### Besoin résolu

**Souveraineté IA** + **liberté de choix** + **mode sans IA**.

### Inspiration / trou

**Vanta = OpenAI seul** (lock-in US). **Cynomi/Apptega** = pas de
mention IA souveraine. **Mailinblack** = "puissance de l'IA" sans
détail.

### Comment Egide le fait mieux

LLM router déjà construit avec 8 providers :
- Anthropic, Mistral, Scaleway AI, OVH AI, OpenAI-compat, Ollama, vLLM,
  LM Studio

Mode `template_only` : aucun appel LLM, juste templates déterministes.

### Effort

**Déjà fait.** Reste à : mettre en avant dans le marketing.

### Persona

**RSSI sensibles HDS / OIV / Défense** — exigent une LLM 100 % FR ou
local.

**Pitch en RDV** :
> "Vous voulez l'IA ? Choisissez Anthropic, Mistral, Scaleway, OVH,
> ou un modèle local Ollama sur votre serveur. Vous voulez pas d'IA ?
> Mode template_only, zéro appel cloud. Vanta vous donne OpenAI ou rien."

## F4 — Edge agent posture + actions signées Ed25519 approval-gated

### Besoin résolu

Le MSP doit prouver que les politiques sont **appliquées** sur les
endpoints clients, et pouvoir y appliquer des actions correctives
sans devenir un primitif RCE.

### Inspiration / trou

- **HarfangLab** fait EDR Windows souverain. Pas d'Egide-style
  compliance integration ni approval workflow
- **Wazuh** fait XDR open-source mais sans signature workflow
  Ed25519
- **Egide** combine : edge agent Linux open-core + actions Ed25519
  signées + workflow approval ADR 010 + compliance evidence
  automatique

### Comment Egide le fait mieux

- ADR 019 figé : threat model OWASP + 10 décisions architecturales
- Posture + FIM + process + network collectors (port aegis ~2,9 kLOC)
- Executor avec 5 actions allow-listed : `ping`, `posture_scan_now`,
  `kill_process`, `quarantine_file`, `apply_ansible_playbook`
- Chaque action critique signée Ed25519 par le command-dispatcher
- Aucune action sans approbation explicite dans `approval_requests`
- Dry-run default + `--apply` explicite

### Effort

ADR 019 figé. **Phase 1** (port + ingest) : 2-3 mois selon plan.

### Persona

**RSSI / DSI** sensible à la souveraineté + au risque RCE.

**Pitch en RDV** :
> "L'agent EDR Crowdstrike vous donne le contrôle distant — sans
> approval workflow, c'est un primitif RCE qu'un attaquant peut
> détourner. Egide-OS : aucune action sans approve documenté, signée
> Ed25519, audit trail complet. C'est ce que NIS2 article 21.2.f vous
> demande de toute façon."

## F5 — Cyber-insurance pre-flight pack

### Besoin résolu

L'assureur cyber demande **8-12 preuves techniques** (MFA, EDR, backup
testé, formation, etc.) avant de couvrir ou de renouveler. Aujourd'hui :
le RSSI passe 3 jours à les rassembler en PDF disparates.

### Inspiration / trou

**Driver d'achat émergent fort** (cf. doc 01 § 2.5 — assureurs).
**Aucun concurrent** ne le packagise.

### Comment Egide le fait mieux

- Module dédié "Insurance Pack"
- Mapping pré-rempli : pré-requis Hiscox / Allianz / AXA / Beazley
  → contrôles Egide
- Génération PDF + OSCAL signé en 1 clic
- Suivi annuel automatique (l'assureur revient chaque année)

### Effort

**1 mois** — extension du module Compliance existant. Mappings
assureurs à recueillir (1-2 calls avec courtiers).

### Persona

**Dirigeant PME** + **DAF** — c'est eux qui négocient la prime.

**Pitch en RDV** :
> "Votre client a renouvellement Hiscox dans 3 mois ? Vous lui sortez
> son insurance pack signé en 5 minutes. Il économise 3 jours de
> consultant, vous gagnez le client à vie."

## F6 — NIS2 Wizard PME

### Besoin résolu

PME industrielle dans Annexe II NIS2. Sait pas par où commencer.

### Inspiration / trou

**Cyberwatch FR** fait du vulnerability scan mais pas du wizard NIS2.
**Sealwell FR** fait du conseil. **Aucun outil grand public** type
"questionnaire → plan".

### Comment Egide le fait mieux

- Wizard 10-15 questions adaptatives (secteur, taille, criticité)
- Génération automatique : pyramide pré-remplie + 21.2.a-j checklists
  + plan 90 jours
- Anchors directs vers ANSSI guides sectoriels (quand publiés)

### Effort

**1-2 mois** — réutilise validator + ontologies + super-agent
compliance. Surtout du copywriting persona.

### Persona

**Dirigeant PME industrielle** + son **MSP**.

**Pitch en RDV** :
> "Votre client PME a 50 employés et est dans Annexe II NIS2. Vous
> connaissez votre plan ? Egide-OS Wizard : 15 questions, plan NIS2
> chiffré en 30 minutes. À 10 M€ d'amende potentielle, le pricing du
> wizard est dérisoire."

## F7 — Auditor Sandbox URL signée

### Besoin résolu

L'auditeur externe doit lire les preuves. Aujourd'hui : il faut lui
créer un compte, gérer ses droits, manager le revocation. Lourd.

### Inspiration / trou

**Vanta** demande un compte invite. **Aucun ne fait l'URL signée
temporaire**.

### Comment Egide le fait mieux

- Génération d'une URL signée Ed25519 valable X jours
- Read-only sur un snapshot pyramide + audit-pack
- Commentaires possibles (l'auditeur écrit, le tenant lit)
- Pas de compte requis
- Expiration automatique

### Effort

**2-3 semaines** — UI + sign URL service.

### Persona

**Auditeur externe** + **RSSI** content de ne pas créer un énième
compte temporaire.

**Pitch en RDV** :
> "Vous envoyez un lien à votre auditeur LRQA. Il clique, lit, commente,
> repart. Pas de compte créé, pas de password à manager. Le lien expire
> tout seul."

## F8 — Audit Replay

### Besoin résolu

Question d'auditeur 6 mois après une certification : "Étiez-vous
conforme le 12 mars à 14h ?". Aujourd'hui : impossible de répondre
sauf à fouiller dans des logs disparates.

### Inspiration / trou

**Aucun concurrent ne le fait.** Vanta a un historique mais pas un
replay précis.

### Comment Egide le fait mieux

- Hash chain `evidence_blobs` + `pyramid_versions` event-sourced
- Reconstitution d'un état exact à une date T
- Visualisation "au 12 mars, voici ce que disait votre Egide"
- Export OSCAL daté pour preuve juridique

### Effort

**1-2 mois** — le schéma DB est déjà event-sourced (pyramid_versions),
reste UI + indexes temporels.

### Persona

**Auditeur externe** + **avocat en cas de contentieux**.

**Pitch en RDV** :
> "Vous êtes en contentieux RGPD CNIL 2 ans après la fuite ? Egide
> Audit Replay : vous prouvez à la CNIL exactement quel était votre
> état de conformité au jour J, signé cryptographiquement. Vanta vous
> donne un screenshot."

## F9 — Compliance Diff visualisé

### Besoin résolu

Le RSSI veut savoir : "Si je change cette politique, quelles
procédures + KPIs + Rego/Ansible générés en dépendent ?"

### Inspiration / trou

**Aucun concurrent** n'a la cascade descendante donc personne ne peut
faire ce diff. Egide-only.

### Comment Egide le fait mieux

- Calcul de l'impact downstream via le graph
- Visualisation "avant / après" type git diff
- Liste des artefacts compilés affectés
- Estimation de la durée de re-déploiement

### Effort

**2-3 semaines** — le graph est déjà construit, reste UI.

### Persona

**RSSI / process owner** qui doit défendre un changement devant le
comité.

**Pitch en RDV** :
> "Vous changez votre Politique de gestion des changements ? Egide
> Compliance Diff : 3 procédures impactées, 2 KPIs à recalibrer, 1
> règle Rego à recompiler, déploiement 2h. Vanta vous laisse deviner."

## F10 — Tenant Migration Tool

### Besoin résolu

Le MSP / la PME a déjà Vanta / Drata / Cynomi / Apptega. Pour migrer
vers Egide, il faut **import gratuit en 1 clic**, sinon friction tue.

### Inspiration / trou

**Aucun concurrent ne le fait** (chacun protège ses verrouillages).

### Comment Egide le fait mieux

- Adapter `import-vanta-export.py` qui parse l'export Vanta
- Mapping automatique → pyramide Egide
- Re-running des validators 25 règles
- Rapport "Voici les 17 trous que Vanta ne vous montrait pas"

### Effort

**1 mois** — adapter pour Vanta (le plus gros), puis Drata, puis Cynomi
(format différent).

### Persona

**MSP** en train de quitter un concurrent. **Sales accelerator**.

**Pitch en RDV** :
> "Vous avez Drata depuis 2 ans ? Donnez-moi l'export. Je vous rends
> votre pyramide dans Egide en 1h, avec un rapport gratuit des 15-20
> trous que Drata n'a pas vu chez vos clients. Si vous aimez ce que
> vous voyez, vous restez. Sinon, vous gardez le rapport gratuit."

## Features bonus (Year 2)

### F11 — AI Compliance Advisor (LLM agent ancré pyramide)

Comme l'agent IA de Vanta MAIS **ancré dans la pyramide du tenant**
(pas dans le vide).

L'IA répond aux questions de l'auditeur en citant **les anchors
ontologiques précis** de la pyramide. Aucune hallucination car la
contrainte de citation est dure (Q01 hallucination guard déjà
implémenté).

### F12 — Marketplace de modules tiers

Vu plus haut (doc 08, M30+). 70/30 revenue share. Ouvre l'écosystème
sans coder.

### F13 — Compliance Score Public (badge embeddable MSP)

Le MSP affiche sur son site "92 % de mes clients PME sont
ISO 27001-ready" avec un badge cliquable qui ouvre la preuve OSCAL
publique d'un échantillon de clients. Marketing organique.

### F14 — Drift Detection avec mutation proposée

Si la config change sur un endpoint, Egide propose **automatiquement**
une mutation de la pyramide pour refléter le nouvel état (ou alerte
si non-conforme). Auto-cicatrisation pilotée.

### F15 — Sectorial Templates "30-min audit"

Templates pré-rédigés par secteur :
- "Clinique 50 employés HDS audit en 30 min"
- "Manufacturing 100 employés NIS2 audit en 30 min"
- "Cabinet conseil 20 employés ISO 27001 audit en 30 min"

Le MSP charge le template, le client répond à 15 questions, l'audit
sort.

## Comparatif global concurrent vs Egide-OS sur features killer

| Feature | Vanta | Drata | Sprinto | Cynomi | Apptega | Mailinblack | Cyberwatch | Tehtris | HarfangLab | **Egide-OS** |
|---|---|---|---|---|---|---|---|---|---|---|
| F1 Audit-pack OSCAL signé | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | partiel | ✗ | ✗ | **✓** |
| F2 Cascade exécutable | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** |
| F3 Multi-LLM degraded | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** |
| F4 Edge agent signed actions | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | partiel | partiel | partiel | **✓** |
| F5 Insurance pre-flight | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** (à dev) |
| F6 NIS2 Wizard PME | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** (à dev) |
| F7 Auditor Sandbox URL signée | ✗ | partiel | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** (à dev) |
| F8 Audit Replay | partiel | partiel | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** (à dev) |
| F9 Compliance Diff | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** (à dev) |
| F10 Migration Tool | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** (à dev) |
| Sovereign FR/EU | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | **✓** |
| Open-core | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | **✓** |
| MSP-first multi-tenant | partiel | partiel | ✗ | ✓ | ✓ | partiel | ✗ | ✗ | partiel | **✓** |

**Score Egide-OS : 13/13 dimensions. Aucun concurrent ne dépasse 4/13.**

## Quelle est la VRAIE différence Egide-OS ?

Si on devait résumer en 1 phrase :

> **Egide-OS est le seul outil qui prouve cryptographiquement que la
> politique signée par le PDG est appliquée sur le dernier serveur,
> en open-core souverain FR, intégrable dans la stack MSP.**

Aucun concurrent ne combine **les 4 ancres** : (a) preuve crypto, (b)
cascade exécutable, (c) open-core souverain, (d) MSP-first multi-tenant.

## Sources

- `competitor-analysis.md` (analyse visuelle 14 captures)
- `docs/gtm/market-research/03-competitive-landscape.md`
- `docs/gtm/market-research/02-needs-analysis.md`
- Connaissance de l'état de l'art OSCAL / NIST / cosign / Sigstore
- Discussions publiques MSP cyber FR (NoLimitSecu, Cyber Sciences,
  Distributique)

## À valider en discovery MSP

5 questions clé :

1. Le **point #1 différenciateur** que tu retiens d'Egide, c'est quoi
   parmi F1-F10 ?
2. Quel concurrent te fait peur le plus aujourd'hui ?
3. Quelle feature te ferait dire **"je signe"** ?
4. Quelle feature, à l'inverse, te paraît gadget ?
5. Si tu devais payer pour 1 feature parmi F1-F10, ce serait laquelle ?

Ces 5 questions remplacent 50 % d'un script discovery. À tester dans
le Sprint 1.
