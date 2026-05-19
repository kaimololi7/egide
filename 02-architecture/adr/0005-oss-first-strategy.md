# 0005 — Stratégie OSS-first : 0 logiciel payant revendu en v0.2

- **Statut** : Accepted
- **Date** : 2026-05-19
- **Décideurs** : @founder
- **Tags** : #strategy #pricing #stack #v0.2

## Contexte et problème

La promesse Égide v0.2 (33 services pour TPE/PME 1-100) doit s'appuyer sur un catalogue logiciels. Trois sources possibles :

1. **Égide natif** — développé en interne (le moat)
2. **OSS hébergé** — installé et maintenu sur notre infra
3. **Payant revendu** (Vade, KnowBe4, 1Password Business, Veeam M365, Constella, Tailscale, Yousign)

La v0.1 prévoyait un mix 14+12+7. Pour v0.2 cleanroom, on doit décider si on inclut les 7 payants ou non.

## Drivers de décision

- D1 : **vélocité Sprint 0** : intégrer 7 contrats revendeurs ralentit le go-to-market de 4-6 semaines (négociations, KYC, conditions financières)
- D2 : **marge unitaire** : revendre un payant à 15-30 % de marge dilue notre 67 % marge Essentiel
- D3 : **risque dépendance** : si Vade ou KnowBe4 change ses conditions, on subit
- D4 : **clarté commerciale** : « 100 % OSS + Égide » est plus simple à expliquer que « OSS + payants partenaires »
- D5 : **équivalent OSS existe** pour 5 des 7 services payants (Vade ≈ Rspamd, KnowBe4 ≈ GoPhish + Égide Learning, 1Password ≈ Vaultwarden, Tailscale ≈ WireGuard, Yousign ≈ Égide eSign simple)
- D6 : **2 services n'ont pas d'OSS mature** : Veeam M365 (pas d'équivalent OSS qui parse Microsoft Graph API à ce niveau) et Constella Dark Web Pro (HIBP gratuit a une API rate-limitée)

## Options considérées

### Option A — Mix initial v0.1 : 14 Égide + 12 OSS + 7 payants

- ✅ Couverture fonctionnelle maximale dès Sérénité
- ✅ Crédibilité marketing (marques connues : Vade, KnowBe4, 1Password)
- ❌ 7 contrats à négocier avant lancement → retard 4-6 semaines
- ❌ Marge Sérénité Y1 = 28 % (vs 44 % en OSS-only)
- ❌ Dépendance externe x7 = risque
- 💰 Coût : modéré
- 🔒 Sécurité : OK (les payants ont leur propre supply chain)

### Option B — OSS-first pur v0.2 (14 Égide + 12 OSS + 0 payant) — ✅ choisie

- ✅ Démarrage rapide : zéro négociation revendeur
- ✅ Marge Sérénité Y1 = 44 % (gain +16 pts)
- ✅ Indépendance totale
- ✅ Pricing v0.2 simplifié (passe de 29 € à 25 € sur Sérénité, ou marge conservée à 29 €)
- ❌ 2 services en mode dégradé : sauvegarde M365 (différée v0.3) + Dark Web Pro (HIBP rate-limité)
- ❌ Argument marketing « Vaultwarden » moins fort que « 1Password » pour un dirigeant non-tech
- 💰 Coût : minimal
- 🔒 Sécurité : OK (12 OSS pinés version + osv-scanner quotidien)

### Option C — Hybride sélectif (12 OSS + 14 Égide + 2 payants critiques : Veeam M365 + HIBP)

- ✅ Couverture acceptable
- ❌ 2 contrats à signer = 1-2 semaines retard
- ❌ Casse la lisibilité « OSS-first »
- 💰 Coût : faible
- 🔒 Sécurité : OK

## Décision

**Option B choisie : OSS-first pur en v0.2. Aucun logiciel payant revendu.**

### Catalogue v0.2 figé

**14 services Égide natifs** : Dashboard dirigeant · Portail collaborateur · App mobile · Égide Agent · Mail Plugin · Identity Workflow · Restore Orchestrator · BCM Templates · Learning · HR Sec Workflow · GRC Suite · Cyber-Insurance Generator · COMEX Reporter · Access Review

**12 OSS hébergés** : Wazuh · Suricata · AdGuard Home · Rspamd · Vaultwarden · Authentik · WireGuard · Teleport Community · Restic · GoPhish · GLPI · Headwind MDM

**0 payant**. Les 7 payants v0.1 sont **différés v0.3** ou remplacés par leur équivalent OSS :

| Service payant v0.1 | Décision v0.2 | Équivalent OSS |
|---|---|---|
| Microsoft Defender for Business | Hors scope · garde la licence M365 du client | — |
| Vade for M365 | Différé v0.3 | **Rspamd** (qualité ~75 %) |
| 1Password Business | Différé v0.3 | **Vaultwarden** (Bitwarden compat 100 %) |
| Veeam Backup M365 | **Retiré de Sérénité v0.2** | Pas d'OSS mature → annoncer comme « bientôt » |
| KnowBe4 packs avancés | Différé v0.3 | **GoPhish + Égide Learning** |
| Tailscale | Hors scope | **WireGuard** suffit |
| Yousign | Différé v0.3 | **Égide eSign simple** natif |
| Constella Dark Web Pro | **Retiré de Sérénité v0.2** | HIBP gratuit rate-limité |

### Impact pricing v0.2

| Offre | v0.1 pricing | v0.2 pricing (OSS-only) | Marge Y1 |
|---|---|---|---|
| Essentiel | 19 €/poste | **19 €** | 67 % |
| Sérénité | 29 €/poste | **25 €** (recommandé) ou rester à 29 € | 44 % (à 25 €) · 51 % (à 29 €) |
| Direction | +149 €/mois forfait | **+149 €** inchangé | 22 % |

Le différentiel marge en faveur d'OSS-only finance le **SOC humain à Paris** sans avoir à monter le prix.

### Gouvernance OSS

- Chaque OSS pinné à une version exacte dans Helm
- **osv-scanner quotidien** en CI (HIGH/CRITICAL bloquant)
- Plan de patch d'urgence (4 h SLA pour les 0-day)
- Inscription aux mailing lists sécurité de chaque OSS (Wazuh, Vaultwarden, Authentik, …)
- Veille trimestrielle : alternatives OSS émergentes (ex. Cisco/Apache Edge Manager qui pourrait remplacer Headwind MDM)

## Conséquences

- ✅ **Time-to-market accéléré** : démarrage Sprint 1 sans attendre 7 négociations revendeurs
- ✅ **Marge boostée Y1** : Sérénité passe de 28 % à 44 %
- ✅ **Indépendance** : pas de risque de rupture supplychain externe
- ⚠️ **Couverture initiale moins riche** : Sauvegarde M365 + Dark Web Pro retirés temporairement
- ⚠️ **Discours marketing à ajuster** : la fiche Sérénité v0.2 doit clarifier ce qui est inclus vs « bientôt »
- 🔁 **Réversibilité** : Facile (ajouter un payant prend 1-2 semaines · décision déjà cadrée par v0.3)

## Suivi

- **Date de revue** : 2026-11-19 (6 mois, début v0.3)
- **Métrique de validation** : ≥ 80 % de satisfaction sur les piliers OSS chez les 3 premiers pilotes ; refus commercial &lt; 20 % à cause d'absence de Veeam M365
- **Détection si décision mauvaise** : &gt; 30 % de prospects refusent l'audit pour cause d'absence de Veeam M365 → réintroduction prioritaire en v0.3 (Q3 2026)

## Références

- v0.1 catalogue : `docs/roadmap-cleanroom.md` archivé (`git show 13bc2c8:docs/roadmap-cleanroom.md`)
- Wazuh license : GPLv2 → compatible AGPL Égide
- Vaultwarden license : AGPLv3 → compatible
- Authentik license : MIT → compatible
- Audit license complet : `04-security/security-requirements.md` (à compléter Phase 4)
