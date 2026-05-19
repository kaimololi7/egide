# Design Directions — Egide-OS

3 propositions complètes de design system + direction artistique
pour comparaison côte à côte **avant** de coder la vraie landing.

Chaque direction = 1 PDF de 3 pages :
- **Page 1** : Identité visuelle (logo, palette, typographie, voix, anti-AI-slop)
- **Page 2** : Mockup textuel/visuel de la landing
- **Page 3** : Mockup textuel/visuel du dashboard MSP

## Synthèse comparative

| | **A · Sovereign Sober** | **B · Commander** | **C · Lab Notebook** |
|---|---|---|---|
| **Mode** | Dark | Dark deep | Light |
| **Tonalité** | Dense, technique | Autoritaire, gravé | Pédagogique, ouvert |
| **Référence** | HashiCorp + Linear | Stormshield + Tehtris + ANSSI | Stripe Docs + Tailscale + Sigstore |
| **Persona** | MSP technique, RSSI tech, OSS | Dirigeant, cabinet audit, gouvernemental | Communauté OSS, investor, PME directe |
| **Couleur primaire** | `#0B0E0D` charcoal | `#0A0907` deep charcoal | `#FAFAF8` paper |
| **Accent principal** | `#5FA889` sovereign green | `#B8865F` bronze + `#D4B26A` gold | `#2D5F40` forest green |
| **Typo display** | Inter Tight 600 | Instrument Serif italic | Newsreader 500 |
| **Typo UI** | Inter Tight | DM Sans | Inter |
| **Typo mono** | JetBrains Mono | JetBrains Mono | JetBrains Mono |
| **Logo concept** | Monogramme É en box border | Sceau notarié circulaire double-bordure | Bloc serif italique sur fond accent |
| **Density** | Linear-grade 32px | Medium cérémoniel | Aérée long-read |
| **Border-radius** | 4 / 6 / 8 max | 0 (gravé) | 4 / 6 / 8 |
| **Section markers** | Mono uppercase | Romains I / II / III | Numéro circle + § |
| **Vocabulaire UI** | Clients, Compliance, Edge agents | Registre, Cérémonie, Sceaux, Garnison | Clients, Library, Settings |
| **Hero tagline ex.** | "From the boardroom PDF to the last server — cryptographically proven." | "De la directive du conseil — au dernier serveur." | "From the boardroom PDF to the last server. Cryptographically proven." |
| **Mood adjectifs** | sobre · ingénieur · respecté | étatique · solennel · imposant | curieux · ouvert · pédagogique |

## Forces et faiblesses de chaque

### Direction A — Sovereign Sober

**Forces** :
- Aligne avec ADR 017 actuel — zéro coût de pivot pour le code existant
- Reconnaissable par la communauté tech (Linear, Vercel, HashiCorp style)
- Crédibilité immédiate auprès des dev / sysadmin
- Maintenance simple, scalable

**Faiblesses** :
- Risque "encore un SaaS B2B sombre indistinguable"
- Persona "dirigeant non-tech" peut le trouver intimidant
- Cible accessible aux PME directes : moyenne

**À choisir si** : ton ICP principal est le MSP technique + RSSI op + dev cybersec community. Tu veux que ton produit "ressemble" à un outil sérieux dès la première impression.

### Direction B — Commander

**Forces** :
- Différenciateur radical sur le marché GRC (personne ne fait ça)
- Crédibilité institutionnelle (cabinet d'audit, ministère, défense)
- Évoque la gravité de la conformité — "Egide" devient une institution
- Le bronze sur noir profond est mémorable

**Faiblesses** :
- Risque "trop pompeux, trop solennel, trop années 2000"
- La typo italique serif peut sembler peu pratique pour un dashboard quotidien
- Coût de refonte du code existant (charte différente d'ADR 017)
- Vocabulaire institutionnel ("Registre", "Cérémonie", "Sceaux") demande de l'audace marketing
- Les chiffres romains dans le dashboard peuvent gêner l'usage opérationnel

**À choisir si** : ton ICP est le cabinet d'audit (LRQA, AFNOR Cert, Bureau Veritas, Apave) et les ETI réglementées (santé, finance, défense). Tu veux créer une marque qui se distingue des SaaS génériques et qui parle à la France institutionnelle.

### Direction C — Lab Notebook

**Forces** :
- Maximise la lisibilité et la pédagogie — top pour onboarding
- Aligne avec le pitch "open-core, transparent, code auditable"
- Light mode = différenciation forte vs tout le marché cyber (qui est sombre)
- Accessible aux audiences non-tech (journalistes, dirigeants, étudiants)
- Newsreader serif rappelle Stripe Docs (référence d'excellence)

**Faiblesses** :
- Light mode = moins "cyber serious" pour les techs cybersec (qui aiment le sombre)
- Coût de refonte du code existant (ADR 017 dark mode default)
- Risque "trop léger" pour une vente d'enterprise (RSSI, comité direction)
- L'esthétique "papier" peut sembler décorative à certains

**À choisir si** : ta priorité est la communauté open-source, les investors early-stage, les médias / journalistes cyber FR, et les PME directes plutôt que les MSP. Tu veux qu'Egide devienne un projet de référence intellectuelle, citable, partageable.

## Combinaison hybride possible

Tu peux choisir :
- **A pour le produit** (dashboard, app)
- **C pour la documentation** (docs.egide.io en light)
- **B pour le marketing institutionnel** (présentations à cabinets d'audit, livre blanc)

C'est ce que fait Stripe (dashboard sombre, docs claires).
C'est ce que fait HashiCorp (UI sombre, docs claires, marketing ambidextre).

## Comment regarder

```bash
# Build all 3 PDFs in one shot
./build-all.sh

# Open them side by side on macOS
open direction-a/onepager.pdf direction-b/onepager.pdf direction-c/onepager.pdf
```

Lis dans cet ordre :
1. **Direction A** d'abord (c'est le baseline ADR 017)
2. **Direction C** ensuite (le contre-point lumineux)
3. **Direction B** en dernier (le plus radical)

Tu repères vite laquelle te parle.

## Comment décider

Pour t'aider, voici les 3 questions clés :

1. **Si tu vendais à 5 cabinets d'audit FR demain matin, lequel les
   impressionnerait le plus ?**
   - A : "OK, sérieux, on regarde."
   - B : "Voilà du sérieux français, peu de boîtes osent ça."
   - C : "Lisible, intellectuel, je peux le lire au calme."

2. **Si tu publiais sur Show HN demain matin, lequel attire le plus
   de stars GitHub ?**
   - A : ~600 stars (le tech crowd respecte)
   - B : ~200 stars (clivant, intriguant)
   - C : ~1 200 stars (lisible, "I want to read this")

3. **Si tu devais maintenir ça solo pendant 24 mois, lequel est le
   plus simple à étendre ?**
   - A : ⭐⭐⭐⭐⭐ (déjà fait pour 70 %, zéro coût)
   - B : ⭐⭐ (typo serif italique partout, beaucoup de friction UI)
   - C : ⭐⭐⭐⭐ (light mode nouveau, mais structure simple)

## Recommandation honnête (à ignorer si tu sens autre chose)

**Top choix solo réaliste** : **A** comme base produit, **C** comme
doc/marketing site.

**B** est tentant mais coûteux à maintenir + l'italique serif partout
dans une UI de dashboard quotidien fatigue l'œil.

## Fichiers

```
design-directions/
├── README.md                          ← ce fichier
├── build-all.sh                       ← build les 3 PDFs
├── direction-a/
│   ├── onepager.html
│   └── onepager.pdf                  (567 KB)
├── direction-b/
│   ├── onepager.html
│   └── onepager.pdf                  (400 KB)
└── direction-c/
    ├── onepager.html
    └── onepager.pdf                  (530 KB)
```

## Prochaine étape

Tu choisis 1 direction → je code la **landing comprehensive** en HTML/CSS
standalone dans cette direction. Si tu choisis un hybride (ex : A pour
landing, C pour docs), je le note.

Si tu veux un **mix** de 2 directions (par ex. logo de C + palette de A),
dis-le explicitement — je peux composer.
