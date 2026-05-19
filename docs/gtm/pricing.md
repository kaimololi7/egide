# Pricing — Egide

- **Date**: 2026-05-16
- **Status**: Public draft, défendable face à un prospect
- **Cited by**: `apps/web/src/components/landing/Pricing.tsx`,
  `apps/landing/...`, `docs/editions.md`

## Principe

**Annual pricing only, no contact-us tax.** Le persona (sysadmin /
DevOps / RSSI op ETI) déteste les pages "contact us" qui cachent le
prix. On affiche le prix, on défend le prix.

Les chiffres ci-dessous sont **assumés** : ils sont défendables face à
un prospect mais doivent être validés par les 5 premiers calls
découverte. Ne pas considérer comme gravés tant que 1 cabinet ou 3 ETI
n'ont pas signé.

## Tiers

### Community — 0 €

- Licence **AGPL-3.0-only**
- Self-hosted (Docker Compose / Helm)
- 1 tenant, 1 utilisateur, 1 edge agent
- Frameworks : ISO 27001:2022, NIS2, ISO 9001:2026
- Compiler targets : Rego, Ansible
- Mode AI : template-only (no LLM call requise)
- Audit : OSCAL export non signé, evidence chain non hash-chained
- Support : GitHub Issues, community Discord
- **Cible** : évaluateurs solo, étudiants, hobbyists, tester avant achat

### Professional — 8 000 € HT / an

*(prix précédent confirmé par `pricing/page.tsx`)*

- Tout Community +
- Jusqu'à **5 tenants**, **25 utilisateurs**, **50 edge agents**
- Compiler targets supplémentaires : Kyverno (M10+), CIS audit scripts (M9+)
- Collecteurs : Proxmox API, Ansible inventory, AWS / Azure / Scaleway / OVH read-only
- AI : BYOK (Anthropic, Mistral, Scaleway AI, OVH AI, OpenAI-compat, Ollama)
- Audit : OSCAL signé Ed25519, evidence chain hash-chained, auditor share link
- Continuous compliance (J4) : drift detection daily, Slack/Teams/email alerts
- Approval workflow (ADR 010) actif
- SLA : business hours email, 1 business day response
- **Cible** : ETI 50-300, première certification ISO 27001 / NIS2

### Enterprise — 35 000 € HT / an *(starting price)*

- Tout Professional +
- **Tenants illimités, agents illimités, utilisateurs illimités**
- Air-gapped deployment (Proxmox VM image + offline package mirror)
- Bundled local LLM (Mistral 7B / Qwen 14B pre-quantized)
- SSO / SAML / OIDC via Authentik
- White-label MSSP mode (cabinet partner channel)
- Customer-held signing keys (HSM-backed) post-M13
- Compiler cloud targets : AWS Config, Azure Policy, Scaleway IAM, GCP Org Policy, Falco
- Directive signature wizard (J6, M17+)
- Apply Ansible real (J9, M17+)
- SLA : 24/7 critical, 1h response, 4h resolution
- Onboarding : 5 jours / consultant inclus
- **Cible** : ETI 300+, OIV/OSE NIS2, secteurs réglementés (santé HDS, finance DORA)

### Reverse Audit — 3 500 € HT / one-shot

- **Service commercial, pas une édition.**
- Tu fournis une attestation Vanta / Drata / Sprinto / Secureframe existante.
- Egide produit un rapport de gap chiffré : contrôles ISO 27001:2022
  réellement couverts vs déclarés, citations OSCAL, recommandations
  par ordre de criticité.
- Livré sous 10 jours ouvrés.
- Délivrable PDF + OSCAL JSON.
- **Cible** : RSSI ETI qui doute de la couverture de son outil GRC actuel.
- **Conversion attendue** : 30 % vers Professional sous 6 mois.

## Pricing par cabinet d'audit (Channel program)

| Métrique | Pricing cabinet |
|---|---|
| **Licence cabinet** (utilisation interne par les auditeurs) | 12 000 € HT / an |
| **Per-client audit-pack signed** (le cabinet prescrit Egide chez ses audités) | 800 € HT / audit-pack |
| **Revenue share sur licences Pro/Enterprise signées via le cabinet** | 20 % récurrent les 2 premières années |
| **Co-branding white-label** (rapport audit avec logo cabinet) | inclus |

Justification :
- Un cabinet économise 30-50 % de temps par mission grâce à
  l'audit-pack OSCAL signé.
- 800 € / audit-pack vs 4-6 jours-auditeur économisés (= 4-6 K€ de
  P&L cabinet).
- Marge cabinet = 80 %.

## Comparatif marché (à l'oral, jamais sur site)

| Vendor | ARR class | Pricing entry | Note |
|---|---|---|---|
| Vanta | $200M ARR | ~$20 K USD / year SMB | Pas EU sovereign, pas air-gap, pas CLI |
| Drata | $300M ARR | ~$15 K USD / year SMB | Idem |
| Sprinto | indie | ~$10 K USD / year | Idem, plus léger |
| Secureframe | Series C | ~$18 K USD / year | Idem |
| **Egide** | bootstrap | **8 K € / year Pro** | **Sovereign + air-gap + CLI + cascade exécutable** |

À ne **pas** dire :
- "Vanta moins cher" — c'est pas le point, et c'est faux à long terme
  (chez Vanta tu paies l'auditeur en plus)
- "Open source donc gratuit" — Community est gratuit, mais l'audit
  réel demande Pro/Enterprise

À dire :
- "Le seul outil GRC qui marche air-gap"
- "Egide compile ta politique en règles OPA/Ansible/CIS que tu
  enforces réellement — Vanta te dit que ton bucket S3 n'est pas
  chiffré, Egide le rend impossible à déployer"
- "Audit-pack OSCAL signé : ton auditeur charge un JSON et c'est
  fini, plus de Zoom de 2h"

## Anti-patterns à éviter

- **Pas de "free trial 14 jours"** — Community est déjà gratuit ad
  vitam. Le trial = friction pour rien.
- **Pas de freemium dégradé sur Pro** — éviter d'avoir un Pro mutilé
  vs un Enterprise. Différenciation = volume (tenants/agents) +
  features (air-gap, SSO), pas qualité.
- **Pas de "annual contract minimum 3 ans"** — 1 an, on respecte
  l'autonomie du buyer.
- **Pas de pricing par utilisateur** — punir l'adoption interne =
  contre-incitatif. Pricing par tenant + agent.

## Open questions (à valider en discovery)

1. Est-ce que 8 K € / an est trop cher pour une ETI 50-100 personnes ?
   Hypothèse alternative : 4 800 € / an starter Pro.
2. Le reverse-audit à 3 500 € est-il un porte d'entrée ou un piège
   (les prospects se servent du rapport et ne prennent pas Pro
   ensuite) ?
3. La revenue share 20 % cabinet est-elle attractive ? Marché habituel
   = 10-15 %.

Ces 3 questions sont les premières à poser en discovery (cf.
`discovery-script.md` § Section 4).
