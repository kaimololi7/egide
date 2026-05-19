---
date: 2026-05-16
tags: [gtm, competitor-analysis, design, marketing]
status: draft
audience: solo founder pre-landing
---

# Analyse visuelle des landings concurrentes

> 16 captures réalisées par Brave headless le 2026-05-16. Tailscale a
> timeout (anti-bot probable). Sophos a renvoyé une page minuscule (page
> d'erreur). 14 captures exploitables.

## Méthode

Pour chaque concurrent stratégique, observation visuelle directe de la
home page captures (1440×2200 viewport) puis classification :

- **Charte** : couleurs, typographie observée
- **Hero** : titre, sous-titre, CTA
- **Anti-patterns AI-slop** repérés
- **Idées à voler proprement**
- **Trou à exploiter**

## Inventaire des captures

| Concurrent | Catégorie | Capture | Taille |
|---|---|---|---|
| Cynomi | GRC MSP-first 🇮🇱 | `competitor-screenshots/cynomi.png` | 327 KB |
| Apptega | GRC MSSP-first 🇺🇸 | `competitor-screenshots/apptega.png` | 456 KB |
| Vanta | GRC compliance 🇺🇸 | `competitor-screenshots/vanta.png` | 230 KB |
| Drata | GRC compliance 🇺🇸 | `competitor-screenshots/drata.png` | 49 KB (incomplete) |
| Sprinto | GRC compliance 🇮🇳/🇺🇸 | `competitor-screenshots/sprinto.png` | 965 KB |
| Secureframe | GRC compliance 🇺🇸 | `competitor-screenshots/secureframe.png` | 371 KB |
| HarfangLab | EDR souverain 🇫🇷 | `competitor-screenshots/harfanglab.png` | 473 KB |
| Tehtris | XDR souverain 🇫🇷 | `competitor-screenshots/tehtris.png` | 587 KB |
| Cyberwatch | Vuln + compliance 🇫🇷 | `competitor-screenshots/cyberwatch.png` | 1.1 MB |
| Mailinblack | Cyber suite TPE 🇫🇷 | `competitor-screenshots/mailinblack.png` | 431 KB |
| NinjaOne | MSP suite 🇺🇸 | `competitor-screenshots/ninjaone.png` | 565 KB |
| Datto (Kaseya) | MSP suite 🇺🇸 | `competitor-screenshots/datto.png` | 1.3 MB |
| HashiCorp | Référence design modulaire | `competitor-screenshots/hashicorp.png` | 498 KB |
| Linear | Référence design dense | `competitor-screenshots/linear.png` | 394 KB |

## Observations détaillées par concurrent stratégique

### Cynomi — concurrent direct #1

**Charte** : Bleu marine foncé (#0f1f3a-ish) + accent jaune lime
(#dfff5b-ish) + texte blanc.
**Typo** : sans-serif moderne, hiérarchie classique mais peu dense.
**Hero** : "Your Security Growth Platform" / "Cynomi helps MSPs, MSSPs,
and vCISO consultancies standardize security and compliance delivery,
turn expert methodology into repeatable services, and grow predictable
recurring revenue."
**CTA dual** : "Book a Demo" + "Or Watch Full Demo"
**Bandeau logos clients** : Codedate, Atlantic Infosystems, tagrefresh,
ANANRA, MODEL, ARCTIQ — pas reconnus instantanément, mais bandeau coloré.
**Section features** :
- Sidebar verticale 9 items : Dashboard & Reporting, Risk Management,
  Compliance, Security Assessment, Continuous Visibility, Policies,
  Remediation, Third Party Risk, Business Center
- Dashboard preview avec **radar chart** (Score Profile, target=62) :
  Risk Management, Compliance, Compliance, Security Assessment, Business
  Resilience, etc.
- "Simplifying Security & Compliance Management"

**Anti-patterns** :
- Pas d'AI-slop majeur (charte propre)
- Mais beaucoup de "smart copy" générique : "growth platform",
  "predictable recurring revenue" (formulations corporate vagues)

**Idées à voler** :
- Le **radar chart de score** (axes multiples de posture)
- La **sidebar verticale de features** (très lisible)
- Le double CTA "Book / Watch"
- "Continuous Visibility" comme nom de fonctionnalité

**Trou à exploiter** :
- Pas open-core, pas souverain FR/EU
- Pas de mention compliance signing/OSCAL
- Pas de mention multi-LLM ou souveraineté IA
- Tagline générique remplaçable par n'importe quelle autre boîte SaaS

### Apptega — concurrent direct #2

**Charte** : Noir absolu (#0a0a0a) + accent **teal/cyan** (#0fffd3-ish)
+ texte blanc + accents **pink/magenta** (CTA "Watch on-demand").
**Typo** : sans-serif corporate, ratio dense.
**Hero** : "Built for MSSPs and Security Teams" / "Cut manual work
across security, risk, and compliance by 75 percent and prove ROI fast."
**CTA** : Email capture + "See Apptega in Action"
**Trust** : "★★★★★ Based on verified reviews from verified pros"
**Logos clients** : HBS, Innovacare Health, aqueduct, Foresite ("THE
PLATFORM TRUSTED BY 10,000+ GLOBAL SECURITY & COMPLIANCE PROGRAMS")
**Section "Stop Managing Security & Compliance in Siloed Tools"** :
3 cards (Manual Work Hinders Scale / The Wrong Tools Hinder Growth /
Rigidity Hinders Progress) — 3-column generic dont CLAUDE.md interdit
chez nous.

**Anti-patterns** :
- "Cut manual work by **75 percent**" sans source ni méthodo
- "**10,000+**" sans liste de clients
- 3-column features cards "Rigidity Hinders Progress" générique
- Section "Automate" très Vanta-like

**Idées à voler** :
- Le contraste **noir + teal + pink** est lisible et tech-friendly
- "Built for MSSPs" en H1 — message clair de positionnement
- Section "framework selector" (sélectionner ISO 27001, SOC 2, etc.)

**Trou à exploiter** :
- Pas open-core, pas FR
- "75 percent" non sourcé = fragile en RDV
- Pas d'audit-pack OSCAL signé
- 3-column generic = peu d'inspiration design

### Vanta — référence marché

**Charte** : **Violet pastel lavande** (#ddd4f5-ish) + texte sombre +
accents violet sombre pour CTA.
**Typo** : sans-serif, large.
**Hero** : "Trust is everything" (gros) / "Earn and prove it with Vanta."
**CTA** : Email capture + "Get a demo"
**Élément central inhabituel** : énorme **chat AI agent** au centre
de la page :
  - "How can I help?"
  - "Collect evidence for my ISO 42001 audit"
  - Quick suggestions : "I need SOC 2 to build trust", "I want to
    streamline AI security", "I want to share sensitive data securely",
    "I'm expanding into new markets"
**Logos clients startup** : Cursor, Snowflake, Clay, Lovable, Samsara,
Replit, GitHub, Duolingo, Harvey, Intercom (mix tech / AI / fintech)
**Tagline section** : "It's all here / Compliance, risk, and proof.
All in one."
**Cookie banner FR** envahissant bas-gauche (RGPD).

**Anti-patterns** :
- **Chat AI agent au centre = pivot AI-first** ; risque d'AI-slop
  ("How can I help?" très chatGPT-ish)
- Violet lavande pas particulièrement professionnel cyber
- "It's all here" / "All in one" générique
- Quick suggestions "I need SOC 2 to build trust" = écriture marketing
  trop perfecte/aseptisée

**Idées à voler** (avec discernement) :
- Le **principe de l'agent IA conversationnel** pour onboarding —
  Egide peut le faire mieux grâce au multi-LLM router
- Les logos clients **startup AI/tech** : signal "modern company use us"
- Le double CTA email + démo

**Trou à exploiter** :
- Vanta s'est pivoté AI-agent — opportunité de se positionner comme
  "le Vanta sans le marketing AI-slop, et qui marche en air-gap"
- Pas open-core
- Pas multi-LLM (probablement OpenAI lock-in)
- Pas signature OSCAL Ed25519 visible

### HarfangLab — référence FR EDR souverain

**Charte** : **Noir + blanc + accent lime/jaune** (#d4ff44-ish). Très
contrasté.
**Typo** : sans-serif **bold capitales** (un peu daté).
**Hero** : "**YOUR ENDPOINTS,**" / "**OUR PROTECTION!**" (capitales,
exclamation)
**Sous-titre** : "Empower your analysts, overcome the threats."
**Badges** : "TOP TIER" + "100% European"
**CTA** : "SEE HARFANGLAB IN ACTION" (bouton noir avec arrow)
**Visuel central** : screenshot dashboard EDR avec **process tree**
(timeline d'exécution d'un process suspect, points colorés sur ligne).
**Section 6 cards features** :
- "robust, high-performance cybersecurity platform"
- "100% European, API-ready solution"
- "Open the JSON standardized formats (YARA, Sigma)"
- "Protect your IT assets"
- "Enhance analyst investigations with AI"
**Cookie banner intrusive** bas-gauche.

**Anti-patterns** :
- Hero TOUT EN CAPITALES = daté + lecture difficile
- "TOP TIER" badge marketing sans contexte
- "Empower your analysts" générique
- Cookie banner mal intégré (mascotte bébé sushi WTF)

**Idées à voler** :
- L'accent **lime/jaune** sur fond noir est tech-friendly et tranche
  bien — Egide-OS pourrait essayer une variante avec accent vert
  (déjà choisi)
- Le **process tree** comme visuel produit central
- "**100% European**" comme badge de souveraineté → Egide doit le
  reprendre
- Les références **YARA / Sigma** rassurent les techs

**Trou à exploiter** :
- HarfangLab = EDR seul, pas écosystème
- Pas open-core (proprio)
- Marché Windows-first (Egide-OS = Linux-first)
- Design daté = différentiation possible par modernité (style Linear)

### Datto — référence MSP suite

**Charte** : Bleu + violet gradient + texte blanc/bleu marine.
**Typo** : sans-serif corporate.
**Hero (FR)** : "#1 Sauvegarde et récupération après sinistre pour les
MSP et les équipes IT"
**CTA** : "OBTENIR UN PRIX" + "DÉCOUVREZ LA SAUVEGARDE UNIFIÉE"
**Sections** :
- "Une sauvegarde qui offre une récupération inégalée" + cards bleu/
  violet
- 3 sub-features : "Protège les données partout" / "Alimenté par l'IA"
  / "Le cloud d'abord"
- "DATTO RMM" — "Gérer chaque point de terminaison, partout"
- Mention "Automatisation à l'échelle" / "Résolution proactive des
  problèmes" / "Gestion unifiée"

**Anti-patterns** :
- Localisation FR mécanique (formulations US traduites mot à mot)
- "Alimenté par l'IA" — exactement le mot interdit dans CLAUDE.md
- Gradients violet/bleu un peu years-ago

**Idées à voler** :
- Structure **module-par-module** (Datto Backup, Datto RMM, Datto EDR,
  Datto SaaS Protect) avec titre **majuscule de l'écosystème** —
  Egide-OS doit faire pareil
- "**#1 ...pour les MSP**" : positionnement explicite catégorie + cible
- Pricing "OBTENIR UN PRIX" — sortie de "Contact us" malgré tout pas
  transparent

**Trou à exploiter** :
- Datto = US (Kaseya racheteur), pas souverain
- Pas modulaire dans le sens "activable per-tenant"
- Localisation FR perfectible — opportunité pour acteur FR natif

### NinjaOne — référence MSP suite (très bonne)

**Charte** : Vert **#1ed760-ish** (lime/spotify-vert) + noir + blanc
+ accent neutre.
**Typo** : sans-serif moderne, **excellente hiérarchie**.
**Hero** : "Unify IT. Simplify work." (court, fort)
**Sous-titre** : "One platform to manage every device, protect every
endpoint, and support every employee."
**CTA dual** : "Free Trial" (vert) + "Watch a Demo" (transparent)
**Visuel** : screenshot dashboard NinjaOne avec gauges et stats.
**Logos clients reconnaissables** : Siemens, Hyundai, Arc'teryx,
Berkeley Lab, Vimeo, UCLA — **mix industrie + tech + recherche**.
**Section produits** : tabs horizontaux
- Endpoint Management
- Mobile Device Management
- Patch Management
- Backup
- Remote Control
- Service Desk
- Integrations
**Bloc témoignage** : "Vetcor — 15,000 endpoints managed"
**Section "NinjaOne named a Leader by Gartner"** — preuve sociale forte
**Tagline footer** : "Trusted by IT teams and MSPs worldwide"

**Anti-patterns** :
- Très peu : design propre
- "Unify IT" / "Simplify work" = court mais générique

**Idées à voler (BEAUCOUP)** :
- **Tabs horizontaux modules** (Endpoint, MDM, Patch, Backup, Remote,
  ServiceDesk, Integrations) — exactement ce qu'Egide-OS doit faire
- **Logos clients reconnaissables** > startup AI
- Vert lime + noir : contraste lisible et professionnel (Egide a déjà
  vert mais peut amplifier)
- "**One platform to manage every device**" = formulation simple
  efficace
- Témoignage **chiffré** ("15,000 endpoints") plus crédible que des
  étoiles

**Trou à exploiter** :
- NinjaOne pas modulaire activable : tout le bundle
- Pas open-core
- Cible MSP général, pas spécifique cyber

### Mailinblack — concurrent FR direct

**Charte** : Noir + accents **orange brûlé** + **dégradés bokeh
violets/rouge** (genre aurora boréale)
**Typo** : sans-serif fluide.
**Hero** : "La puissance de l'IA au service de votre cybersécurité"
**Sous-titre** : "Réduisez drastiquement le risque humain de votre
organisation face aux cybermenaces. Protection, sensibilisation et
formation, une approche intelligente et puissante centrée sur vos
utilisateurs."
**Section centrale** : "Centralisez toutes les solutions de
cybersécurité Mailinblack dans une plateforme unique" — **C'EST LE
PITCH EGIDE-OS, MAIS EUX L'ONT DÉJÀ**
**Cards modules** : Anti-virus et protection mail / Anti-phishing /
Sensibilisation et formation / 96%
**Cookie modal** intrusive central blanc opaque

**Anti-patterns** :
- "La puissance de **l'IA**" — mot interdit dans CLAUDE.md
- "Réduisez **drastiquement**" — superlatif sans preuve
- "Une approche **intelligente et puissante**" — superlatifs vides
- **Aurora bokeh background** (orange/rouge/violet) — anti-pattern
  ADR 017 strict
- Cookie modal monstrueux

**Idées à voler** :
- Le **principe "plateforme unique cyber FR"** — exactement Egide-OS
- "Réduisez drastiquement le risque humain" = formulation persona
- Modules visualisés en cards

**Trou à exploiter (CRITIQUE)** :
- Mailinblack **EST** le concurrent FR direct le plus dangereux
- MAIS Mailinblack est **proprio**, pas open-core, pas multi-tenant
  MSP-first natif (focus PME directe)
- Et leur design est **AI-slop-heavy** (aurora, "intelligente", "IA")
- Et leur "plateforme unique" ne couvre que mail+sensibilisation, pas
  compliance / GRC / posture endpoint / SIEM
- **Egide-OS = Mailinblack + Cynomi + Wazuh, plus open-core et FR**

### HashiCorp — référence design modulaire

**Charte** : Noir absolu + texte blanc + accents **multicolores
par produit** (Terraform violet, Vault jaune, Consul rouge/orange,
Nomad vert).
**Typo** : sans-serif, **dense, classique excellence**.
**Hero (FR)** : "L'infrastructure permet l'innovation"
**Sous-titre** : "Des workflows cohérents pour provisionner, sécuriser,
connecter et exécuter tout type d'application sur n'importe quelle
infrastructure."
**CTA** : "Nous contacter" + "S'inscrire gratuitement"
**Visuel** : screenshot HashiCorp Cloud Platform avec onglets workspaces,
réseau intégrations.
**Section 4 produits** : color-coded icons
- Terraform (violet) "Provisionner & gérer infrastructure"
- Vault (jaune) "Gérer les secrets et les données sensibles"
- Consul (rouge) "Connexion & découverte de services"
- Nomad (vert) "Orchestration de workloads simplifiée"
**Section témoignage** : Decathlon "Sur la première marche"

**Anti-patterns** :
- Aucun visible. C'est **la** référence design B2B technique.

**Idées à voler (BEAUCOUP)** :
- **Les 4 produits color-coded en bas du hero** — Egide-OS doit faire
  pareil avec : Compliance (vert sovereign), Audit-pack (vert), Edge
  agent (jaune warning car en construction), Integrations OSS (bleu
  info)
- "**Workflows cohérents**" = formulation excellente pour Egide
  ("politiques cohérentes")
- Témoignage client français reconnaissable (Decathlon) — Egide doit
  viser pareil (un MSP signé reconnu, ou cabinet)
- **Pas d'AI-slop**, pas de gradient mesh, juste dense + factuel

**À imiter** : C'est la référence design absolue pour Egide-OS landing.

### Linear — référence design dense

**Charte** : Noir absolu + texte blanc + accents très minimaux.
**Typo** : Inter-style, dense, hiérarchie parfaite.
**Hero** : "The product development system for teams and agents"
**Sous-titre** : "Purpose-built for planning and building products.
Designed for the AI era."
**CTA** : "Sign up"
**Visuel** : screenshot UI Linear (très clean, lignes fines).
**Logos clients** : Vercel, Cursor, OSCAR, OpenAI, coinbase, Cash App,
BOOM, ramp
**Section "A new species of product tool"** + 3 visuels de cubes 3D
isométriques

**Anti-patterns** :
- "**AI era**" — touche AI mais sobre, justifié (ils intègrent vraiment
  des agents)
- "A new species of product tool" — un peu marketing

**Idées à voler** :
- **Black absolu + blanc** = certitude de modernité technique
- **Inter typo + dense + Linear-grade rows** = ADR 017 déjà aligné
- Logos clients **tech reconnaissables**
- Screenshot UI hero direct, pas un mockup abstrait

**À imiter** : référence density + dark mode + Inter typo. Mais ne pas
copier le visuel "cubes 3D isométriques" qui frôle l'illustration
décorative.

## Observations brèves — concurrents secondaires

### Drata (capture incomplete 49 KB)
Capture trop petite pour analyse. À refaire manuellement si besoin.

### Sprinto (965 KB — observation rapide nécessaire)
Tagline observée : focalisé compliance startup mid-market. Charte
violet/blanc. Design propre type Vanta. Détails à investiguer.

### Secureframe (371 KB)
Style similaire Vanta/Drata. Charte sombre + accent vert. Mid-market.

### Cyberwatch (1.1 MB)
Site FR. Charte rouge/blanc. Focus vulnerability management +
compliance ETI. Pas modulaire MSP-first.

### Tehtris (587 KB)
Site FR. Charte noir + accent rouge. Cyberdefense XDR enterprise. Très
"defense industrielle".

## Synthèse — quadrants design

### Quadrant 1 : Charte tech minimaliste (Linear, HashiCorp)
→ Egide-OS doit jouer ici. Dense, sombre, accents typés produit,
pas d'illustration décorative, screenshot UI parlant.

### Quadrant 2 : Charte SaaS B2B générique (Cynomi, Drata, Sprinto,
Secureframe)
→ Bleu marine, accents lime/teal, design "agence webdesign B2B SaaS
2022". Suffisant mais oubliable.

### Quadrant 3 : Charte AI-slop (Vanta moderne, Mailinblack)
→ Aurora gradients, chat IA central, lavande/bokeh — interdit chez
nous par ADR 017.

### Quadrant 4 : Charte MSP corporate (Datto, NinjaOne)
→ Couleurs vives (vert NinjaOne, bleu Datto), screenshots UI dashboard.
NinjaOne est la meilleure exécution.

**Verdict pour Egide-OS** : tirer vers Quadrant 1 (Linear/HashiCorp)
en empruntant la **structure modules en bas de hero** au Quadrant 4
(NinjaOne tabs + HashiCorp 4 produits color-coded).

## Tableau récap couleur

| Concurrent | Couleur dominante | Accent | Évaluation |
|---|---|---|---|
| Cynomi | Bleu marine #0f1f3a | Lime jaune | OK générique B2B |
| Apptega | Noir #0a0a0a | Teal + pink | Bon contraste mais pink crinçant |
| Vanta | Lavande pastel | Violet | AI-slop, pas approprié cyber |
| HarfangLab | Noir + blanc | Lime jaune | Daté (capitales) |
| Datto | Bleu corporate | Violet | Years-ago |
| NinjaOne | Noir | Vert lime spotify | Excellent |
| Mailinblack | Noir | Orange + bokeh | AI-slop |
| HashiCorp | Noir absolu | Multi-couleur par produit | Référence |
| Linear | Noir absolu | Blanc minimal | Référence |
| **Egide-OS** | **#0B0E0D (sovereign green dark)** | **#5FA889 (sovereign green)** | **À valider en landing** |

## Sources

- Captures Brave headless 2026-05-16, viewport 1440×2200
- Pas de WebFetch sur copy détaillée — observations purement visuelles
- Toutes les captures sont dans `competitor-screenshots/`

## Limites

- Captures viewport unique (pas de scroll)
- JS-heavy sites partiellement rendus
- Pas d'A/B tests visibles (peut être différent pour autres visiteurs)
- Pas d'observation comportement utilisateur réel
