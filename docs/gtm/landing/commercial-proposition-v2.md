---
date: 2026-05-16
tags: [gtm, value-prop, sales, pitch]
status: draft
audience: solo founder, pre-MSP calls
---

# Proposition commerciale Egide-OS — v2

> Refondue après analyse des 14 concurrents + identification des 10
> features killer. À utiliser en RDV MSP / cabinet d'audit / PME RSSI.

## Le pitch en 1 phrase

> **Egide-OS est le seul écosystème cyber TPE/PME qui prouve
> cryptographiquement que la politique signée par le dirigeant est
> appliquée sur le dernier serveur — open-core souverain FR,
> MSP-first.**

## Le pitch en 30 secondes

Vanta vous fait un PDF. Cynomi vous fait un dashboard. Mailinblack vous
fait l'IA. Mais aucun ne **prouve** que ce qui est écrit dans votre
politique signée est vraiment appliqué sur vos serveurs. Egide-OS oui
— et c'est signé cryptographiquement, ouvert au code, et installable
en air-gap sur vos infra françaises. Vous voulez voir une démo de 5
minutes où une politique PDF descend jusqu'à refuser un déploiement
Kubernetes non conforme ?

## Le pitch en 3 minutes (RDV MSP)

### 1. Le problème — 30s

"Vous gérez 30 clients PME. Chacun veut RGPD, beaucoup NIS2 light,
quelques-uns ISO 27001 pour répondre aux appels d'offres B2B. Pour les
servir, vous assemblez aujourd'hui : un Cyberwatch pour les scans, un
Cynomi à 120 €/mois/tenant pour la compliance, un Vade pour
l'anti-phish, un Bitwarden pour les mots de passe. Six factures, six
onboarding clients, et **aucune cohérence cryptographique** entre la
politique signée et ce qui tourne réellement chez votre client. Quand
l'auditeur LRQA débarque, vous repassez 5 jours à reconstituer des
preuves PDF."

### 2. Notre angle — 60s

"Egide-OS résout ce problème en deux directions :

D'abord, **une plateforme MSP modulaire** : une seule console pour vos
30 clients, modules activables par client (compliance, audit-pack,
edge posture, mdp Vaultwarden, inventaire GLPI, SIEM Wazuh, ZTNA
Headscale). Vous facturez vos clients comme vous voulez, vous payez
nous **400 € à 1 500 €/mois selon le nombre de clients gérés**, marge
50-70 %. Le tout open-core AGPL-3.0, déployable air-gap, en FR.

Ensuite, **la fonctionnalité différenciante** : Egide compile la
politique de vos clients en règles Rego, Ansible, ou scripts d'audit
CIS qui s'**enforcent réellement** sur les serveurs via un agent
souverain. Et il signe l'audit-pack en OSCAL Ed25519 — l'auditeur le
télécharge, vérifie la signature en CLI, et fait l'audit en 30 minutes
au lieu de 2 jours."

### 3. Pourquoi maintenant + pourquoi nous — 60s

"Trois drivers qui se cumulent en 2026-2027 :

- **NIS2** transposition FR via Loi REIA : 10 M€ ou 2 % CA d'amende
  potentielle, ~5 000 PME industrielles concernées
- **AI Act** août 2026 : tout client qui déploie de la GenAI rentre en
  scope
- **Cyber-assurance** : les assureurs Hiscox / AXA / Allianz exigent
  désormais MFA + EDR + backup immuable + formation comme pré-requis

Le tout sur un marché où Vanta/Drata/Cynomi sont US, Cyberwatch /
Sealwell sont mid-market only, et où **aucun acteur n'est à la fois
open-core, souverain, MSP-first et modulaire**.

Le code est fait à 70 %. v0.1.0 publiée le 7 mai 2026. 9 images
Docker prêtes. Solo, je cherche 5 MSP pilotes dans les 90 prochains
jours. Si la POC marche, vous payez l'année 1 à 50 %, et vous avez 6
mois de support à 100 %."

### 4. Appel à l'action — 30s

"Concrètement, deux options.

- **Soit** on programme 45 minutes en visio la semaine prochaine, je
  vous montre la démo killer "directive PDF → enforcement live", et
  on regarde si ça matche votre besoin
- **Soit** je vous envoie en attendant un audit gratuit (reverse-audit)
  sur l'outil compliance que vous utilisez aujourd'hui pour 1 de vos
  clients. Je vous sors un rapport des trous de couverture en 10 jours.
  Vous gardez le rapport quoi qu'il arrive.

Lequel des deux vous parle plus ?"

## Les 5 arguments qui ferment la vente

### Argument 1 — **Couverture exclusive cryptographique de la cascade**

> "Vous montrez à votre client PME que sa politique signée descend
> jusqu'aux règles techniques qui s'appliquent vraiment. **Cosigning
> Ed25519, chaîne de hash, OSCAL.** Aucun outil GRC FR ne le fait."

**Quand l'utiliser** : RSSI + auditeur dans la pièce. Argument
technique fort.

### Argument 2 — **MSP-friendly économique**

> "À 400 €/mois pour 10 clients, c'est 40 €/mois/client. Vous le
> revendez à 100-200 €/mois/client à vos clients PME, marge 60-80 %.
> Cynomi vous coûterait 1 200-1 500 €/mois pour la même couverture."

**Quand l'utiliser** : dirigeant MSP qui compte les marges.

### Argument 3 — **Air-gap + souverain FR**

> "Vos clients santé HDS / défense-adjacent / OIV refusent le cloud
> US ? Egide-OS s'installe sur vos serveurs Proxmox en air-gap, avec
> un LLM local Mistral 7B inclus. Vanta ne peut pas vous suivre là."

**Quand l'utiliser** : MSP avec clients réglementés (santé, OIV).

### Argument 4 — **Open-core AGPL-3.0**

> "Le code est sur GitHub, AGPL-3.0. Vous pouvez l'auditer ligne par
> ligne. Si Egide ferme demain, vous gardez le code. Vous n'êtes
> jamais verrouillés."

**Quand l'utiliser** : MSP technique paranoïaque (souvent les bons
clients).

### Argument 5 — **Reverse-audit gratuit comme door-opener**

> "Vous avez Cynomi/Apptega/Drata aujourd'hui ? Donnez-moi un export
> sur 1 client. Je vous rends en 10 jours un rapport des trous gratuit.
> Vous me devez rien, mais si ça vous plaît, on parle d'un POC."

**Quand l'utiliser** : MSP indécis qui résiste à un POC engageant.

## Les 3 objections à anticiper

### "Vous êtes seul, qui me supporte si ça pète ?"

**Réponse** :

"Vrai et juste. Voici comment je gère le risque :
- Le code est open-source AGPL-3.0, vous pouvez l'auditer et même le
  forker
- Les modules que j'intègre (Wazuh, Vaultwarden, GLPI, Headscale) sont
  upstream OSS établis, leur communauté survit même si je disparais
- L'export OSCAL natif vous permet de migrer ailleurs sans perte
- Pour les tiers Pro/Enterprise, j'inclus un SLA support 24h ouvré

Concrètement, vous prenez moins de risque qu'avec Vanta qui pourrait
vous lever les prix x3 du jour au lendemain."

### "Cynomi/Apptega font la même chose pour pas plus cher."

**Réponse** :

"Vraie question. Trois différences que **Cynomi et Apptega ne peuvent
pas avoir** :
1. **Souveraineté** — Cynomi est israélien, hébergé US. Vous avez un
   client santé HDS ? Vous le perdez.
2. **Cascade exécutable** — Cynomi vous donne un score posture.
   Egide-OS vous donne en plus les règles Rego/Ansible qui font
   **respecter** la politique sur les serveurs.
3. **Open-core** — Cynomi est proprio. Egide est AGPL-3.0. Vous gardez
   le contrôle.

Mais soyons honnêtes : si vous n'avez pas de client santé/défense,
si vous ne voulez pas d'enforcement réel, et si vous vous fichez de
l'open-source, Cynomi est un produit OK. Egide est pour les MSP qui
veulent les trois."

### "Le marché est déjà saturé."

**Réponse** :

"Le marché GRC en général est saturé. Le marché GRC **souverain + MSP-
first + open-core** est vide. J'ai capturé 14 landings concurrentes
le 16 mai 2026 (montrer écran). Vous voyez le quadrant top-droit ?
Personne. C'est notre fenêtre. Elle se ferme en 18-24 mois quand
Cynomi ou Apptega localiseront FR. C'est maintenant qu'on prend
position."

## Tableau comparatif sortie en RDV (1 slide)

| Capacité | Vanta | Cynomi | Mailinblack | HarfangLab | **Egide-OS** |
|---|---|---|---|---|---|
| Cascade exécutable | ✗ | ✗ | ✗ | ✗ | **✓** |
| Audit-pack signé crypto | ✗ | ✗ | ✗ | ✗ | **✓** |
| Air-gap | ✗ | ✗ | ✗ | ✗ | **✓** |
| Multi-LLM souverain | ✗ | ✗ | ✗ | ✗ | **✓** |
| Open-core AGPL-3.0 | ✗ | ✗ | ✗ | ✗ | **✓** |
| MSP-first multi-tenant | partiel | ✓ | ✗ | ✗ | **✓** |
| Modulaire (10+ modules) | ✗ | ✗ | partiel | ✗ | **✓** |
| Edge agent + actions signées | ✗ | ✗ | ✗ | partiel | **✓** |
| Pricing transparent | ✗ | ✗ | ✗ | ✗ | **✓** |
| FR / EU | ✗ | ✗ | ✓ | ✓ | **✓** |

## Le slogan à choisir parmi 5 candidats

À tester en discovery MSP (lequel résonne le plus) :

1. **"L'OS de la cyber TPE/PME — souverain par défaut"**
2. **"Une console. Cinq modules. Tous vos clients cyber, packagés."**
3. **"De la politique au serveur, prouvé cryptographiquement."**
4. **"Le seul outil GRC que vous pouvez forker."**
5. **"La cascade exécutable de la cybersécurité française."**

**Recommandation interne** : **#2** pour les MSP (focus
opérationnel), **#3** pour les RSSI (focus preuve), **#1** pour la
landing publique (focus identité).

## Les 3 demos killer à monter

### Demo 1 — "Directive PDF → enforcement live" (5 min)

Story :
1. *(0:00)* — "Voici une politique de gestion des changements en PDF
   signée par le directeur"
2. *(0:30)* — "Je la glisse dans Egide-OS. Egide extrait, classifie,
   ancre aux contrôles ISO 27001 A.8.32 et NIS2 21.2.f"
3. *(1:30)* — "Egide génère la procédure, la BPMN, les KPIs, et
   surtout la règle OPA qui interdit en production tout changement
   non-RFC"
4. *(2:30)* — "Je tente un `kubectl apply` d'un Deployment non-conforme.
   OPA refuse en 200 ms"
5. *(3:30)* — "Je télécharge l'audit-pack OSCAL signé Ed25519, et je
   le vérifie en CLI : `egide audit verify`"
6. *(4:30)* — "Voilà la cascade exécutable. Du PDF du PDG au refus
   live sur le cluster, traçable, signée, ouverte."

### Demo 2 — "Reverse-audit Vanta → Egide" (10 min, asynchrone)

Story (à montrer en async ou call dédié) :
1. *(jour 1)* MSP fournit un export Vanta
2. *(jour 2)* Egide import auto, génère pyramide équivalente
3. *(jour 5)* Egide produit le rapport "voici les 17 trous de votre
   couverture Vanta actuelle"
4. *(jour 10)* RDV débrief 1h

Délivrable : PDF + OSCAL JSON. Coût pour MSP : 0 €.

### Demo 3 — "Insurance Pre-flight" (5 min)

Story :
1. "Votre client a renouvellement Hiscox dans 3 mois ?"
2. Egide active le module Insurance Pre-flight
3. Le wizard tire les preuves nécessaires : statut MFA tous endpoints
   (via edge agent), backup testé (via Restic), formation phishing
   (via GoPhish module), EDR actif, etc.
4. Génération du pack PDF + OSCAL en 30 secondes
5. "Voilà ce que vous envoyez à votre courtier."

## Le calendrier de pitches Sprint 1 (semaines 3-6 / juin)

| Semaine | Objectif | Action |
|---|---|---|
| S3 | 10 contacts LinkedIn par jour | DM cibles MSP |
| S4 | 30 connexions acceptées | Follow-up |
| S5 | 5 calls bookés | Pitch 3 min + demo killer 1 |
| S6 | 5 calls réalisés | Compte-rendu standardisé |

**Conversion attendue** : 5 calls → 2-3 POC ou reverse-audits signés.

## Sources

- `competitor-analysis.md` (analyse visuelle 14 captures)
- `new-features-proposition.md` (10 features killer)
- `docs/gtm/market-research/03-competitive-landscape.md`
- `docs/gtm/market-research/06-pricing-strategy.md`

## À itérer après les 5 premiers calls

- Quel pitch ouverture marche le mieux (problème → angle → driver) ?
- Quel argument ferme la vente (parmi les 5) ?
- Quel objection revient le plus (sur les 3) ?
- Quel slogan résonne (parmi les 5) ?
- Quelle feature est citée comme "killer" (parmi F1-F10) ?

Ces 5 retours réécrivent ce document. Le doc actuel est V2, version
de bataille pour le premier mois.
