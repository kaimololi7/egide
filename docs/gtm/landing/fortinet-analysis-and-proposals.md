---
date: 2026-05-16
tags: [gtm, landing, fortinet, analysis, proposals]
status: draft
---

# Comment les méga-vendors gèrent 30-40+ produits — analyse + 4 propositions de landing pour Egide-OS

> Captures Brave headless du 2026-05-16 : Fortinet (homepage + products A-Z),
> Palo Alto Networks, Cisco Security, Cloudflare, Microsoft Security, IBM
> Security. Égide-OS a 27 modules. Comment ne pas perdre le visiteur.

## TL;DR

Les méga-vendors résolvent la complexité par **5 patterns convergents** :

1. **Hero court + sous-tagline narrative** (Fortinet : "Unify Defenses with AI-Driven SecOps", Cloudflare : "Everything we learned from powering 20 % of the Internet")
2. **3-4 piliers macro** au lieu de catalogue produits (Fortinet : Unified SASE / Security Operations / Secure Networking — soit 40+ produits regroupés)
3. **Photos pro humaines ou industrielles** dans le hero (SOC analyst, salle serveur, dirigeant)
4. **Page produits A-Z séparée** avec **color-coded categories** par grid 3 colonnes
5. **Section "innovations récentes"** type actualité pour montrer la vitalité

Pour Egide-OS, **27 modules tiennent en 4 piliers macro** :
- **P1 — Compliance & Governance** (8 modules built)
- **P2 — Identity & Access** (4 modules · IAM/PAM/Secrets/IGA · ⭐ nouveau)
- **P3 — Endpoint & Posture** (9 modules · agent + SIEM + inventory + ZTNA)
- **P4 — Detection & Response** (6 modules · threat intel + WAF + anti-phish)

## Méthode

Pour chaque méga-vendor, observation visuelle des captures du 2026-05-16 :
- **Hero composition** (texte, photo, CTAs)
- **Comment les produits sont organisés** (catalogue, piliers, persona)
- **Sections séquencées** (hero → trust → piliers → innovations → CTA)
- **Trust signals** (logos clients, press releases, awards)

Captures dans `competitor-screenshots/` : `fortinet.png`, `fortinet-products.png`,
`paloalto.png`, `cisco-security.png`, `cloudflare.png`,
`microsoft-security.png`, `ibm-security.png`.

## Analyse · Fortinet

### Homepage `fortinet.com`

- **Hero plein écran** : photo SOC analyst monitor wall + texte "Unify Defenses with AI-Driven SecOps · Transform your SOC with real-time insights, automated workflows, and integrated protection"
- **Charte** : noir + rouge corporate Fortinet (#E51028) + photos pro
- **2 CTAs** : "Learn more" + "Register for webinar | May 21"
- **Section "Latest from Fortinet"** : 3 cards press releases / research (Innovator 2026, NVIDIA integration, Skills Gap Report 2026)
- **Section "Fortify Your Network Through the Convergence of Networking and Security"** : 3 grandes tuiles verticales pleine couleur — **Unified SASE** (rouge), **Security Operations** (cyan), **Secure Networking** (bleu)

**Insight clé** : 40+ produits regroupés en **3 piliers macro** (Unified SASE, Security Operations, Secure Networking). Le visiteur ne voit jamais 40 noms en homepage, juste 3 directions.

### Page Products A-Z `fortinet.com/products`

- **Hero** : "Products A-Z · The 2026 Global Threat Landscape Report reveals how AI is accelerating attacks—and why organizations must respond faster with intelligence-led defense"
- **2 CTAs** : "Download the Report" + "Product Compare Tool"
- **Tabs** : Category | Products | Demos
- **Grid 3 colonnes** ultra-dense — chaque card :
  - **Top color bar** par catégorie (rouge=Secure Networking, bleu=Unified SASE, teal=Threat Intel & Response, etc.)
  - **Icône produit** monochrome
  - **Sous-titre catégorie** en petit
  - **Nom produit** en gras (ex. "Next-Generation Firewall", "FortiSASE")
  - **Description 1 ligne**
  - **"Learn More"** lien

**Insight clé** : Le catalogue de 40+ produits tient dans une page avec **structure ultra-cohérente**. Color-coding par catégorie + grille régulière = visiteur scrolle vite et trouve. **Le pattern à imiter pour Egide-OS.**

## Analyse · Palo Alto Networks

- **Hero** : photo pro femme + smartphone + texte "Control the chaos. Secure every identity. · Introducing Iris, the next-gen identity security platform that secures every identity in the AI enterprise."
- **Charte** : noir + orange #F04D23 corporate
- **2 CTAs** : "Discover Iris" + "Read the launch blog"
- **Bandeau carousel "Recommended"** : 4 articles thématiques (Combat Bots, Acquire Protégé, Fight AI with AI…)
- **Navigation horizontale** : Why Palo Alto Networks? / Platforms / Solutions / Proven Success / Engage With Us / Demos and Trials
- **Section "A new AI world is here"** : 2 énormes pourcentages (78 % usage GenAI 1.5x growth · 94 % development GenAI software)
- **Section "The bad news"** : 3 stats violemment colorées (Increase in exploited zero-days +18 %, ransomware +73 %, data breaches +56 %)

**Insight clé** : Palo Alto **narrative-driven** plutôt que catalogue. Story arc : "Le monde de l'IA est arrivé → voici les menaces nouvelles → on est ceux qui répondent". Une **identité produit phare ("Iris")** plutôt que 30 produits égaux.

## Analyse · Cloudflare

- **Hero ULTRA COURT** : "Everything we learned from powering 20 % of the Internet—yours by default." Bouton "Start building for free."
- **Charte** : orange Cloudflare #F38020 sur orange clair, puis noir
- **Sous-section "The cloud that works for you, not the other way around"** + visuel central : **diagramme connectivité** avec onglets (AI Agents · Identity · Platform · Marketplace · Data Platform)
- **Section "Region: Earth"** + world map dot pattern

**Insight clé** : Stat killer en hero ("20 % of the Internet" = preuve sociale écrasante). **Architecture diagram interactif** comme visuel central. Vocabulaire mémorable ("Region: Earth" = on est partout).

## Analyse · Cisco Security

- **Hero gradient violet→bleu** + texte "Security for the agentic era. Open by design. AI by default."
- **Sub-tagline** : "Redefine security for a new era of agents, AI, and innovation with an open, network-native platform purpose-built to enable and secure the agentic enterprise at scale."
- **4 colonnes piliers** : Secure the agentic enterprise at scale (heading) → Protect the workforce from agents · Protect agents from the world · Empower the agentic SOC · (4ème)
- **Section "Latest security innovations"** : 4 cards images grandes (Hybrid Mesh Firewall, Cisco AI Defense, Zero trust for agentic AI, Agentic SOC)
- **Section "Reimagining security for the agentic workforce"** + video pitch CTO

**Insight clé** : Cisco joue **timing 2026** = "agentic era". Tout est mis en perspective autour d'un thème dominant. **Pillars (4) + innovations (4)** = structure narrative cohérente, pas catalogue.

## Analyse · Microsoft Security

- **Hero split horizontal** : photo professionnelle femme à droite + texte gauche "Get ahead of risk, so you move securely forward"
- **Sous-tagline** : "Anticipate and stop threats sooner with Microsoft Security Copilot agents built into the flow of work"
- **3 tabs persona** : For enterprise · For business · For home
- **Charte** : pastel beige doré + texte noir corporate + photo humaine grande
- **Section "Secure from end to end"** + 4 accordions :
  - Protect with agentic AI
  - Safeguard your AI
  - Empower your team to detect threats faster
  - Lower total cost of ownership
- **Video block** "Vasu Jakkal, Microsoft Security Business"

**Insight clé** : **Persona segmentation** (Enterprise / Business / Home) directement dans le hero. Visiteur choisit son tunnel en 1 clic. Modules cachés derrière accordions = pas overwhelming.

## Synthèse · 5 patterns convergents

| # | Pattern | Fortinet | Palo Alto | Cisco | Cloudflare | Microsoft |
|---|---|---|---|---|---|---|
| 1 | Hero court + photo pro | ✓ | ✓ | ✓ | ✓ | ✓ |
| 2 | 3-4 piliers macro | ✓ (3) | partiel | ✓ (4) | ✓ (5 tabs) | ✓ (4 accordions) |
| 3 | Story narrative dominante | partiel | ✓ Iris AI | ✓ agentic era | ✓ 20% Internet | ✓ Copilot agents |
| 4 | Page produits A-Z séparée | ✓ | ✓ Platforms | ✓ | ✓ | ✓ |
| 5 | Section innovations / actualité | ✓ Latest | ✓ Recommended | ✓ Latest innov | partiel | partiel |

**Pour Egide-OS, la combinaison gagnante** : Pattern 1 (hero court photo) + Pattern 2 (4 piliers) + Pattern 4 (page modules A-Z séparée).

## Les 27 modules Egide-OS regroupés en 4 piliers

### Pillar 1 · 🛡 Compliance & Governance (8 modules built)

| Module | Type |
|---|---|
| M01 Compliance MSP | Built |
| M02 Audit-pack OSCAL | Built |
| M17 DSAR Automation | Built |
| M18 Cyber-Insurance Pack | Built |
| M19 AI Act Compliance | Built |
| M24 IGA Access Governance | Built |
| Reverse-Audit Tool | Built |
| NIS2 Wizard | Built |

### Pillar 2 · 🔑 Identity &amp; Access (4 modules · ⭐ NEW)

| Module | Mode |
|---|---|
| M21 IAM (Authentik / federate Entra Okta) | Integrated · Federate + Deploy |
| M22 PAM (Teleport / federate CyberArk) | Integrated · Federate + Deploy |
| M23 Secrets Vault (OpenBao / federate AWS) | Integrated · Federate + Deploy |
| M05 Password Manager (Vaultwarden) | Integrated · Deploy |

### Pillar 3 · 💻 Endpoint &amp; Posture (8 modules)

| Module | Type |
|---|---|
| M03 Edge agent posture | Built |
| M04 GLPI inventory | Integrated |
| M06 Wazuh SIEM | Integrated |
| M07 Headscale ZTNA | Integrated |
| M09 OpenVAS vulnerability scan | Integrated |
| M11 Restic backup | Integrated |
| M27 Fleet MDM mobile | Integrated · NEW |
| M13 EDR enterprise | Partner |

### Pillar 4 · 🔍 Detection &amp; Response (7 modules)

| Module | Type |
|---|---|
| M08 Anti-phishing IA (Rspamd + LLM) | Integrated |
| M10 GoPhish awareness | Integrated |
| M12 MISP threat intel | Integrated |
| M15 CrowdSec WAF | Integrated |
| M25 Logging Loki | Integrated · NEW |
| M26 PKI step-ca | Integrated · NEW |
| M20 OT/IoT (Stormshield) | Partner |

## Quatre propositions de landing page

### Proposition A · Fortinet-style "4 piliers + catalogue A-Z"

**Structure** :

```
[ HEADER : nav 7 items + CTA "Request Demo" ]

[ HERO ] photo SOC FR + tagline + sub-tagline + 2 CTAs
  ► "The sovereign operating system for SMB cyber compliance."
  ► "27 modules, 4 pillars, one MSP console — federate your stack or deploy ours."

[ TRUST BAR ] 5 badges ANSSI / ISO / NIS2 Ready / RGPD / AGPL-3.0

[ LIVE STATS ] 4 KPIs (412 endpoints · 87% compliance · 23 tenants · 17 audit-packs)

[ 4 PILLARS ] 4 grandes tuiles verticales pleine couleur :
  ► 🛡 Compliance & Governance (rouge accent)
  ► 🔑 Identity & Access (cyan)
  ► 💻 Endpoint & Posture (violet)
  ► 🔍 Detection & Response (orange)
  Chaque pillar : icône + nom + 1 ligne value + count modules + "Explore →"

[ ARCHITECTURE DIAGRAM ] 3-layer (Console / Modules / Platform Core)

[ DEMO killer ] terminal replay 5 min "directive PDF → enforcement"

[ COMPARE TABLE ] vs Vanta, Cynomi, Apptega, Mailinblack

[ PRICING ] 4 tiers transparent

[ RESOURCES ] 3 cards (Whitepaper NIS2 · Demo replay · ADRs 19)

[ FINAL CTA ] gradient + "Ready to scale?" + dual CTA

[ FOOTER ] 5 columns dense
```

**Pour les modules** : page séparée `/modules` style Fortinet A-Z avec grid 3-col + color-coded categories.

**Avantages** :
- Structure éprouvée (Fortinet a $1.7B ARR avec ce modèle)
- Scalable jusqu'à 40 modules
- Visiteur trouve immédiatement par pillar

**Inconvénients** :
- Risque "encore une cyber landing classique"
- Pas de différenciation forte

---

### Proposition B · Cloudflare-style "Stat hook + architecture story"

**Structure** :

```
[ HEADER minimal ]

[ HERO ULTRA-COURT ] full-width orange/red
  ► "Everything we learned from 23 MSP pilots — yours by default."
  ► "Start free with one command."
  Big "Start with one command" button

[ BIG NARRATIVE ] "The platform that works for you, not the other way around"
  + interactive architecture diagram (tabs : Compliance / Identity / Endpoint / Detection)
  Chaque tab montre les modules de ce pillar avec leur statut Built/Integrated

[ STAT CARDS ] 3 énormes stats :
  ► 27 modules unified
  ► 100% sovereign FR
  ► Aucune dépendance US-cloud

[ ECOSYSTEM MAP ] "Region: France" + carte FR avec pins des MSPs pilotes

[ MODULES BY PILLAR ] sections chacune avec 4-7 cards par pillar (catalogue inline)

[ PRICING TEASER ] 4 cards

[ CTA double ]
```

**Avantages** :
- Forte personnalité distinctive
- Story-driven mémorable
- Interactive architecture = engagement

**Inconvénients** :
- Pas de page modules A-Z dédiée = saturation potentielle si on monte à 40+
- Moins navigable directement

---

### Proposition C · Cisco-style "Narrative thématique + 4 piliers + innovations"

**Structure** :

```
[ HEADER ]

[ HERO gradient navy → red ]
  ► "Compliance for the post-Vanta era. Sovereign by default. Open by design."
  ► "Egide-OS unifies 27 cyber capabilities in one MSP console — federate your existing stack, or deploy our OSS variants."

[ 4 PILLARS COLUMNS ] heading "Secure the SMB at scale"
  ► Compliance · Identity · Endpoint · Detection
  Chaque colonne avec 1 phrase + "Explore the X capabilities →"

[ SECTION "Latest Egide innovations" ] 4 cards images grandes :
  ► Cryptographic audit-pack OSCAL Ed25519
  ► Identity federation: Authentik + Entra ID hybrid
  ► Edge agent posture: ADR 019 frozen
  ► AI Act compliance: GPAI-ready in 2026

[ VIDEO PITCH ] founder testimonial 90s

[ MODULES catalogue ] grid 4-col color-coded par pillar (27 modules visibles)

[ TRUST + customer logos ]

[ PRICING ]

[ FINAL CTA ] + footer
```

**Avantages** :
- Combine narrative dominante + piliers + actualité
- Tone "post-Vanta era" = différenciation immédiate
- Cohérent avec Cisco / Microsoft / Palo Alto en 2026

**Inconvénients** :
- Risque d'être daté quand le buzzword "post-Vanta era" passe

---

### Proposition D · Microsoft-style "Persona-first 3 tunnels"

**Structure** :

```
[ HEADER ]

[ HERO split ] photo MSP toulousain bureau + texte gauche
  ► "Ship cyber compliance to your SMB clients — without the manual work."

[ 3 BIG TABS persona ] visiteur choisit son tunnel :
  ► I'm an MSP (default) → vue avec compliance + identity + edge
  ► I'm an SMB (direct) → vue avec audit-pack + insurance + simple pricing
  ► I'm an Auditor → vue avec OSCAL spec + sandbox + verification

[ SELECTED TUNNEL ] sections personnalisées par persona

[ 4 ACCORDIONS ] "Why Egide-OS"
  ► Cryptographic compliance
  ► Sovereign FR + open-core
  ► Federate OR deploy modes
  ► 30 minutes audit instead of 5 days

[ MODULES via accordion par pillar ]

[ TRUST + pricing + CTA ]
```

**Avantages** :
- Conversion rate plus haute (chaque persona arrive sur son contenu)
- Différenciation immédiate ("on parle MSP" vs Vanta qui parle SMB B2B startup)
- Scalable à 40 modules cachés derrière accordions

**Inconvénients** :
- 3x le travail design + copywriting
- Risque "qui fait tout fait rien"

## Recommandation honnête

**Proposition A · Fortinet-style** modifiée avec **une touche de C (narrative)** dans le hero.

Pourquoi :
1. **Fortinet a fait $1.7B ARR avec ce modèle** — c'est l'arrangement le plus vendeur sur le segment cyber B2B
2. **Tu as 27 modules à montrer** — il te faut une page modules A-Z dédiée (style fortinet.com/products) dès le départ
3. **Tu n'as pas le temps marketing pour D** (3 tunnels = 3x le travail copywriting)
4. **B est trop pour démarrer** (Cloudflare a $1B ARR pour se permettre ce minimalisme — pas toi)
5. **C est tentant mais risqué** sur le tagline daté

**La V1 idéale Egide-OS** :
- Landing principale = structure A (Fortinet-style 4 piliers)
- Hero avec narrative tagline (touche de C) : *"Sovereign cyber compliance for the post-Vanta era. 27 modules, 4 pillars, one MSP console."*
- Page `/modules` séparée avec grid 4-col color-coded (style Fortinet A-Z)
- Page `/solutions` avec **3 sub-pages persona** (MSP / SMB / Cabinet d'audit) — version light de D, peut s'ajouter en V2

## Estimation effort par proposition

| Proposition | Pages | LOC HTML/CSS | Effort solo | Risque |
|---|---|---|---|---|
| A · Fortinet-style | 2 (landing + /modules) | ~1500 | 4-6h | Bas |
| B · Cloudflare-style | 1 longue page | ~1200 | 4-5h | Moyen |
| C · Cisco-style | 1 longue page + /modules | ~1400 | 5-6h | Moyen |
| D · Microsoft persona-tabbed | 4 (landing + 3 tunnels) | ~2400 | 12-15h | Élevé |

## À valider avant code

1. **Choix proposition** : A modifiée (recommandé) / B / C / D / autre ?
2. **Tagline hero** :
   - "From the boardroom PDF to the last server — cryptographically proven." (existant)
   - "Sovereign cyber compliance for the post-Vanta era."
   - "The sovereign operating system for SMB cyber compliance — 27 modules, one console."
   - "Compliance for the post-Vanta era. Sovereign by default. Open by design."
   - autre ?
3. **Photo hero** : SOC analyst (Fortinet) / dirigeant (Palo Alto) / abstrait architecture (Cloudflare) / aucune (sobriété Linear) ?
4. **Page modules A-Z** : oui dès V1 / non, attendre V2 ?
5. **Persona tunnels** : non / oui (3 pages séparées) / oui mais 1 seule page avec ancres ?

## Sources

- Captures Brave headless 2026-05-16 (`competitor-screenshots/`)
- Pas de WebFetch sur copy — observations purement visuelles
- Connaissance générale du segment cyber B2B 2024-2026
