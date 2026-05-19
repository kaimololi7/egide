# GTM — Go-To-Market dossier

- **Date**: 2026-05-16
- **Status**: Active (90-day window starting 2026-05-16)
- **Strategic angle**: Channel cabinet d'audit (pivot C) primary,
  AI Act (pivot A) deferred but not killed.
- **Cited by**: STATUS.md (M6-M7 GTM pivot)

## Why this directory exists

Egide a 18 ADR techniques, 0 conversation client documentée. Cette
asymétrie est le risque produit principal aujourd'hui. Ce dossier
freeze la stratégie GTM 90 jours et porte les artefacts qui débloquent
les 5 actions humaines critiques :

1. Passer 5 calls découverte ICP (cf. `discovery-script.md`)
2. Pitcher 1 cabinet d'audit (cf. `cabinet-audit-pitch.md`)
3. Vendre 3 reverse-audits (cf. `reverse-audit-template.md`)
4. Tourner la demo killer (cf. `demo-storyboard.md`)
5. Publier pricing dur (cf. `pricing.md`)

## Files

| Fichier | Rôle | Audience |
|---|---|---|
| `pricing.md` | Pricing assumé, défendable, sans "contact us" | Site public + sales |
| `discovery-script.md` | Script 30 min + questionnaire 12 questions | Toi avant chaque call ICP |
| `icp-targeting.md` | Qui contacter sur LinkedIn et comment | Toi en prospection |
| `cabinet-audit-pitch.md` | Trame email + pitch 20 min cabinet | Toi avant RDV LRQA / AFNOR Cert |
| `reverse-audit-template.md` | Livrable commercial 3-5 K€ | Toi en delivery client |
| `demo-storyboard.md` | Storyboard 5 min "directive → enforcement" | Toi avant chaque demo |

## North star metric pour les 90 jours

> **"Au moins 1 cabinet d'audit ayant signé un POC commercial sur Egide
> ou 3 ETI ayant payé un reverse-audit 3-5 K€, d'ici 2026-08-16."**

Si ni l'un ni l'autre n'est atteint au 2026-08-16, le pivot doit être
remis en question (passage à A — AI Act, ou retour stratégie produit).

## Discipline

- Aucun chantier code M7+ (edge agent Phase 1, Kyverno, cloud
  collectors) tant que les 5 calls découverte ne sont pas faits.
- Chaque call découverte clos par un compte-rendu dans
  `docs/gtm/discovery-logs/YYYY-MM-DD-<role>-<sector>.md` (gabarit
  fourni en bas de `discovery-script.md`).
- Pas d'investissement marketing payant — découverte = LinkedIn DM
  + email cold + warm intros via réseau iTrust.
