# Product Backlog — Égide v0.2

> Backlog priorisé MoSCoW. Vivant. Visible.
> Sourcé depuis `00-discovery/user-stories.md`.
> Date : 2026-05-19.

## Product Goal v0.2 (Q3 2026 - Q1 2027)

> **« Livrer 18 clients payants Sérénité d'ici M12 sur le segment TPE/PME française 1-100 personnes, avec une marge brute Y3 ≥ 70 %, sans logiciel payant revendu et avec un SOC humain à Paris. »**

## Vue d'ensemble — 5 epics, 18 stories rédigées

| Epic | Objectif business | Métrique d'impact |
|---|---|---|
| **E1 — Acquisition + audit gratuit** | Convertir visiteur → audit → client | 3 audits/mois M3 → 1+ payant M3 → 18 clients M12 |
| **E2 — Onboarding + déploiement 48 h** | Tenir la promesse 48 h | Temps déploiement médian &lt; 48 h sur 3 pilotes |
| **E3 — Dashboard dirigeant + rapports** | Marc voit tout en 2 min | 90 % dirigeants se connectent ≥ 1/semaine M6 |
| **E4 — Portail collaborateur** | Salariés autonomes | Activation Vault + MFA &gt; 95 % à J+30 |
| **E5 — Supervision SOC interne** | SOC FR mutualisé efficace | Ratio postes/SOC &gt; 800 M12, NPS &gt; 50 |

## Backlog priorisé — Top items (Sprint 1+2 Must)

| Rang | ID | Titre | Epic | Type | Size | WSJF | DoR | Sécu |
|---|---|---|---|---|---|---|---|---|
| 1 | 1.1 | Réserver audit gratuit &lt; 2 min via Cal.com | E1 | Story | S | 12.5 | ✅ | A05 · a11y |
| 2 | 1.2 | FAQ 8 questions dépliables sans JS | E1 | Story | XS | 11.0 | ✅ | a11y |
| 3 | 2.2 | Matchmaker propose pack + stack (Go) | E2 | Story | L | 10.5 | ✅ | RLS |
| 4 | 2.3a | NATS topic + signature Ed25519 payload | E2 | Story | S | 10.0 | ✅ | T-007 |
| 5 | 2.4 | Provisioning Vault + MFA en 1 clic | E2 | Story | L | 9.5 | ✅ | A07 |
| 6 | 1.4 | Rapport audit PDF généré sous 48 h | E1 | Story | M | 9.0 | ✅ | A09 |
| 7 | 3.1 | Vue d'ensemble dashboard 1 page | E3 | Story | L | 8.8 | ✅ | RLS |
| 8 | 3.2 | Rapport COMEX mensuel auto-généré | E3 | Story | M | 8.5 | ✅ | LLM01·02·09 |
| 9 | 3.3 | Dossier cyber-assurance Hiscox/AXA/Generali | E3 | Story | L | 8.0 | ✅ | A02 |
| 10 | 5.1a | Schema alert_normalized.v1 + Zod/Pydantic | E5 | Story | S | 7.8 | ✅ | RLS |
| 11 | 5.2 | Marquer alerte traitée + commentaire | E5 | Story | S | 7.5 | ✅ | A09 |
| 12 | 4.1 | Bouton « signaler ce mail » Outlook/Gmail | E4 | Story | L | 7.0 | ✅ | LLM02 |

**Types** : Story · Bug · Tech debt · Spike · Chore · Security

**Total Sprint 1+2 estimé** : ~70 points. **Velocity Sprint 1-2** attendue : 25 pts × 2 = 50 pts. 2.3 et 5.1 split en sous-stories pour rentrer dans la capacité.

## Backlog Sprint 3-4 (Must restants + Should)

| ID | Titre | Epic | Size | Priorité | DoR |
|---|---|---|---|---|---|
| 2.3b | Edge agent verify signature + dry-run | E2 | M | Must | ✅ |
| 2.3c | Edge agent apply mode + ACK + retry | E2 | M | Must | ✅ |
| 5.1b | Connecteur Wazuh → NATS → normalizer | E5 | M | Must | ✅ |
| 5.1c | Console SOC list + filter alertes | E5 | M | Must | ✅ |
| 5.1d | Ingestion ClickHouse + dedup 1 h | E5 | M | Must | ✅ |
| 1.3 | 3 témoignages clients (texte) | E1 | XS | Must | ✅ |
| 2.1 | Signer contrat Sérénité en ligne | E2 | M | Should | en refinement |
| 3.4 | Arbitrer alerte critique en 1 clic (push) | E3 | L | Should | en refinement |
| 4.2 | Suivre formations e-learning | E4 | L | Should | ✅ |
| 4.3 | Voir score cyber perso | E4 | M | Could | ✅ |

## Backlog Sprint 5+ (Could et Tech debt)

| ID | Titre | Type | Size |
|---|---|---|---|
| 1.3-video | Témoignages vidéo &lt; 90 s | Story | M |
| 4.4 | Demander accès nouvel outil | Story | M |
| T-001 | Migrer landing v1 archive → prototypes/ propre | Tech debt | M |
| T-002 | Restaurer agents/common (CircuitBreaker, HallucinationGuard) | Tech debt | M |
| T-003 | Restaurer packages/messaging NATS Zod | Tech debt | S |
| S-001 | Spike : ratio postes/SOC mesuré sur pilote n°1 | Spike | M |

## Icebox (idées non priorisées)

- Connecteurs cloud (AWS Config, Azure Defender, GCP Security Center)
- Édition Professional (Kyverno, CIS, AWS Config compiler)
- Édition Enterprise air-gappable (Proxmox bundle)
- White-label MSSP
- App native iOS / Android (PWA suffit en v0.2)
- Égide Agent Windows / macOS (Linux d'abord)
- TLPT automatisé
- Inspect AI eval framework

## Won't (différé v0.3+, hors scope v0.2)

Définis explicitement dans `00-discovery/user-stories.md` § « Won't v0.2 ».

## Stories à découper (split obligatoire avant Sprint 1)

### Story 2.3 (Deployer Ansible) — split en 3

- **2.3a** — NATS topic + signature Ed25519 payload (S, 1 j)
- **2.3b** — Edge agent consume + verify signature + exec dry-run (M, 3 j)
- **2.3c** — Apply mode + report ACK + retry policy (M, 3 j)

### Story 5.1 (Console SOC) — split en 4

- **5.1a** — Schema `alert_normalized.v1` + Zod/Pydantic (S, 1 j)
- **5.1b** — Connecteur Wazuh → NATS → normalizer (M, 3 j)
- **5.1c** — Console SOC TS list + filter (M, 3 j)
- **5.1d** — Ingestion ClickHouse + dedup 1 h (M, 3 j)

## Règles backlog

- Top 10 = toujours **Ready** (DoR satisfaite) — sinon le sprint suivant est compromis
- Aucune story &gt; L : doit être découpée
- Aucune story sans persona / sans valeur explicite
- **Tech debt + sécurité ≥ 15-20 %** de la capa sprint
- Rituel mercredi 1 h : Backlog Refinement
- Rituel vendredi 30 min : pruning (archiver obsolètes, reprioriser)

## Sources d'ajout au backlog

- **Discovery** : user-stories rédigées
- **Threat model** : risques HIGH/CRITICAL → story de mitigation
- **Pilotes** : feedback client direct
- **Marché** : veille concurrence + courtiers cyber-assurance
- **SOC** : pain points opérationnels remontés en daily

## Snapshot 2026-05-19

- **Ready** : 16 stories
- **À split** : 0 (2.3 et 5.1 déjà splittées)
- **Won't v0.2** : 7+ stories définies
- **Total story points Must Sprint 1+2** : ~70 (après split)
- **Velocity moyenne attendue** : 25 / sprint Y1 → break-even ARR M12-M18
