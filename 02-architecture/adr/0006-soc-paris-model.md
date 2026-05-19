# 0006 — SOC humain Paris 13/7 → 24/7 (M10)

- **Statut** : Accepted
- **Date** : 2026-05-19
- **Décideurs** : @founder
- **Tags** : #operations #security #service #v0.2

## Contexte et problème

La promesse Égide repose sur trois piliers :

1. Plateforme logicielle (14 Égide + 12 OSS)
2. **Supervision humaine** depuis Paris
3. Service géré (audit gratuit, déploiement 48 h, rapport COMEX)

Le SOC humain est **différenciateur clé** vs Vanta/Drata (pure SaaS) et vs antivirus grand public (zéro humain). Mais il consomme du temps fondateur Y1 et de la masse salariale Y2+.

Question : à quel modèle de couverture s'engager pour v0.2 ? 8/5, 13/7, 24/7 ?

## Drivers de décision

- D1 : **promesse de service** : un dirigeant TPE veut un numéro à appeler en cas de problème ; le 24/7 est aspirationnel mais difficile à tenir seul
- D2 : **coût d'opération** : 24/7 = 4-5 ETP minimum (3 rotations + remplaçants congés) ; 13/7 = 1-2 ETP suffisants
- D3 : **distribution des attaques** : 60-70 % des incidents critiques arrivent en heures ouvrées (CESIN 2024) ; le reste se concentre en soir/nuit/weekend → 13/7 capture l'essentiel
- D4 : **temps fondateur Y1** : il faut le préserver pour développement produit + commercial · pas pour des astreintes nuit
- D5 : **astreinte morale** : faire dormir un fondateur solo avec un téléphone qui peut sonner = burn-out garanti

## Options considérées

### Option A — 8/5 (lundi-vendredi 9-18 h) heures ouvrées strictes

- ✅ Simple, peu coûteux (1 SOC freelance suffit Y1)
- ❌ Ne couvre pas le risque réel (attaques en soirée fréquentes)
- ❌ Argument vente faible (« j'ai une question le samedi → débrouillez-vous »)
- 💰 Coût : faible
- 🔒 Crédibilité : ⭐⭐ insuffisante

### Option B — 24/7 dès lancement

- ✅ Argument vente maximal
- ❌ **4-5 ETP minimum** = ~250 K€ MS/an = infaisable Y1 (apport 120 K€ total)
- ❌ Promesse intenable → 1 incident raté = perte de réputation
- 💰 Coût : catastrophique
- 🔒 Crédibilité : ⭐⭐⭐⭐⭐ mais infaisable

### Option C — 13/7 (lundi-dimanche 7 h - 20 h) → 24/7 à partir de M10 — ✅ choisie

- ✅ Couvre 90 % du risque réel (heures ouvrées + soirée + weekend)
- ✅ **Faisable solo Y1** : fondateur 13/7 lundi-vendredi + 1 SOC freelance 30 h/semaine + rotation weekend
- ✅ Promesse honnête, tenable
- ✅ Upgrade 24/7 quand on a ≥ 30 clients (justifie 2-3 SOC analysts CDI)
- ❌ « 13/7 » est moins sexy que 24/7 dans l'écriture marketing
- 💰 Coût : raisonnable
- 🔒 Crédibilité : ⭐⭐⭐⭐

### Option D — 24/7 mutualisé via partenaire MSSP français

- ✅ 24/7 sans coût ETP
- ❌ Le partenaire ne connaît pas nos clients, qualité variable
- ❌ Marge entamée 30-40 %
- ❌ Risque branding (« vous avez sous-traité ? »)
- 💰 Coût : moyen
- 🔒 Crédibilité : ⭐⭐

## Décision

**Option C choisie : SOC humain Paris 13/7 en v0.2, upgrade 24/7 à M10.**

### Modèle opérationnel v0.2

| Phase | Période | Couverture | Équipe | Approche |
|---|---|---|---|---|
| **Y1 lean** | M0-M9 | 13/7 (7h-20h, 7j/7) | Fondateur + 1 SOC freelance 30h/sem | Fondateur lundi-vendredi 7h-19h ; freelance soirées (19h-20h) + weekends 7h-20h ; pas d'astreinte nuit ; pour les incidents nuit critiques : rappel sous 2h le lendemain matin |
| **Y2 consolidation** | M10-M18 | **24/7** | + 1 SOC analyst CDI + freelance maintenu | 3 shifts : matin 6h-14h · après-midi 14h-22h · garde nuit 22h-6h (1 personne d'astreinte téléphone) |
| **Y3 scale** | M19+ | 24/7 robuste | 2 SOC analysts CDI + 1 freelance + 1 senior | 5 personnes en rotation pour couvrir 24/7 + congés + maladie |

### Niveaux de service (SLA)

| Sévérité | Réponse 13/7 | Réponse 24/7 (M10+) |
|---|---|---|
| **Critique** (parc compromis, fuite confirmée) | &lt; 30 min | &lt; 15 min |
| **Élevé** (alerte forte non confirmée) | &lt; 2 h | &lt; 1 h |
| **Modéré** (question dirigeant, recommandation) | &lt; 4 h ouvrées | &lt; 4 h |
| **Bas** (demande info, accès, formation) | &lt; 24 h ouvrées | &lt; 24 h |

### Outillage SOC interne

- **soc-console** : application Next.js admin (tickets, alertes consolidées, vue tenant, runbooks)
- **Runbooks** : 30+ procédures documentées (réponse à un rançongiciel, compte compromis, …) versionnées Git
- **Téléphonie** : ligne directe Twilio Voice EU avec routage par horaire ; numéro affiché egide.fr
- **Tier 1 automation** : LLM Mistral classifie + propose actions ; le SOC valide ; objectif 60 % des tickets résolus auto en Y3
- **Astreinte nuit (post-M10)** : roulement de 1 personne, téléphone fourni par Égide, indemnité d'astreinte ; alertes critiques uniquement (Wazuh sévérité ≥ critical après debounce)

### Ratio postes / SOC analyst (économie unitaire)

| Y | ETP SOC | Postes couverts cibles | Ratio |
|---|---|---|---|
| Y1 | 1 freelance 30 h + founder | 500 | 500 |
| Y2 | 1 CDI + 1 freelance | 1 500 | 1 500 |
| Y3 | 2 CDI + 1 freelance + 1 senior | 4 000 | 1 000 |

Le ratio Y3 baisse (4 000 / 4 = 1 000) car le 24/7 demande plus de personnes par poste. Compensé par l'automatisation tier 1.

## Conséquences

- ✅ **Modèle économique soutenable** Y1 avec 120 K€ d'apport
- ✅ **Promesse honnête** : on n'annonce pas du 24/7 qu'on ne peut pas tenir
- ✅ **Argument vente différenciateur** : « SOC humain à Paris joignable » écrase Vanta / Drata
- ✅ **Trajectoire claire** vers le 24/7 acté à M10
- ⚠️ **Risque incident nuit Y1** : si un client subit une attaque à 2 h du matin, on rate la fenêtre des 15-30 min. Mitigation : automation tier 1 LLM + buffer offline edge agent
- ⚠️ **Marketing à calibrer** : ne JAMAIS écrire « 24/7 » avant M10 ; toujours dire « 13/7 (bientôt 24/7) »
- 🔁 **Réversibilité** : Facile à upgrader (recrutement) · difficile à downgrader (déception client)

## Suivi

- **Date de revue** : M9 (2027-02-19) pour acter l'upgrade 24/7
- **Métrique de validation** : 0 incident critique raté en heures couvertes ; MTTR critique &lt; 30 min ; satisfaction tier 1 (NPS) &gt; 50
- **Détection si décision mauvaise** : ≥ 2 incidents critiques nuit non couverts dans les 12 premiers mois → accélérer le 24/7 par sous-traitance partielle nuit

## Références

- v0.1 archive : pas de SOC formel (vente pure SaaS technique)
- CESIN 2024 baromètre cyber : 65 % des attaques critiques en heures ouvrées
- ANSSI 2025 : référentiel SOC managé minimum (à intégrer Phase 4 sécurité)
