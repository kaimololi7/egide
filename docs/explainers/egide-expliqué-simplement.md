---
date: 2026-05-16
tags: [explainer, gtm, non-technical, fr]
status: draft
audience: RSSI politique · DG · manager qualité · auditeur externe · journaliste · investisseur
reading-time: 6 minutes
---

# Egide expliqué simplement

> Une explication sans jargon pour comprendre ce que fait Egide, à qui ça
> s'adresse, et pourquoi ça compte. Si vous lisez Rego, Ansible ou OPA
> couramment, lisez plutôt [`docs/architecture.md`](../architecture.md).

## Le problème qu'on connaît tous

Une organisation se met en règle avec une norme (ISO 27001, NIS2, DORA, RGPD) à coup de **documents Word**.

D'abord le PDG signe une déclaration d'engagement.
Puis le RSSI rédige des **politiques** ("notre politique de gestion des changements").
Puis les chefs d'équipe écrivent des **procédures** ("voici comment on traite une demande de changement").
Puis les techniciens exécutent des **opérations** sur les serveurs.
Puis on mesure des **indicateurs** ("on a fait 47 changements ce mois, 2 ont échoué").

C'est cohérent sur le papier.

**Sur le terrain c'est cassé.** Au bout de six mois :

- La politique signée n'a aucun lien vérifiable avec ce qui tourne réellement sur les serveurs en production.
- Les procédures sont dans un Confluence que personne n'a relu.
- Les techniciens font *à peu près* ce qu'il faut, *à peu près* dans les temps.
- Au moment de l'audit, on passe trois semaines à reconstituer des preuves PDF pour rassurer l'auditeur.

L'organisation a *écrit* qu'elle était conforme. Elle n'est pas conforme — elle est juste **documentée**.

## Ce que fait Egide

Egide convertit la **chaîne humaine de gouvernance** en une **chaîne exécutable et vérifiable**.

Concrètement : le même document qui décrit *ce que l'entreprise s'engage à faire* devient automatiquement les **règles techniques** qui *forcent les serveurs à respecter cet engagement*.

Une métaphore utile : Egide, c'est comme si **votre organigramme d'entreprise** (PDG → directeurs → managers → équipes → employés) était **automatiquement traduit en droits d'accès informatiques** vérifiables sur chaque ordinateur, en temps réel. Si le PDG change un poste sur l'organigramme, tous les accès se réajustent. Si quelqu'un tente de faire quelque chose qui contredit l'organigramme, la machine refuse.

Egide fait ça pour la conformité réglementaire : la directive du conseil d'administration descend, par couches, jusqu'aux règles techniques appliquées sur chaque serveur de production. Et inversement, chaque serveur **remonte** des preuves de ce qu'il a réellement appliqué.

## Les 5 niveaux de la pyramide Egide

Egide structure tout autour d'une pyramide à 5 niveaux. C'est la même structure que tout cadre normatif sérieux (ISO, NIST, ITIL) — mais Egide la rend **vivante**.

| Niveau | Nom | Qui l'écrit | Métaphore |
|---|---|---|---|
| **N1** | Directive | Conseil d'administration / Direction générale | La constitution de l'entreprise |
| **N2** | Politique | RSSI / responsable qualité | Les lois fondamentales (« on chiffre les données client ») |
| **N3** | Procédure | Chef d'équipe | Le règlement intérieur (« voici les étapes pour publier en production ») |
| **N4** | Processus | Équipe technique | Le geste opérationnel concret |
| **N5** | KPI | Direction | Le tableau de bord qui mesure si tout ça fonctionne |

Le **lien magique** entre les niveaux : chaque ligne en haut est **citée** par les lignes en bas. La direction ne peut pas modifier la directive sans que les politiques en dessous soient automatiquement marquées « à revoir ». Inversement, un technicien ne peut pas modifier un script en production sans que sa politique parente soit vérifiée.

C'est ce qu'on appelle la **cascade** dans le vocabulaire Egide. Et c'est **exécutable** parce qu'à la fin de la chaîne, ce sont de vraies règles techniques que les machines appliquent — pas des paragraphes dans un PDF.

## Le moment "ah, je comprends"

Imaginons une PME industrielle de 200 personnes. Elle veut être certifiée ISO 27001 fin 2026.

**Sans Egide** :
- 3 mois de rédaction par un consultant à 1 200 €/jour
- 47 politiques en Word, 80 procédures en Confluence
- Un classeur partagé "preuves" que personne ne maintient
- 5 jours d'audit blanc, puis 5 jours d'audit réel, l'auditeur fait des allers-retours en Zoom pour comprendre
- Coût total : 60 à 100 K€ par cycle d'audit. À renouveler tous les 3 ans.

**Avec Egide** :
- Le PDG dépose un PDF de directive dans Egide. 5 minutes plus tard, Egide a généré une première pyramide complète, ancrée aux 93 contrôles ISO 27001:2022.
- Le RSSI relit, ajuste, signe. Les ajustements descendent automatiquement aux procédures.
- Egide **compile** les politiques en règles techniques (Rego pour Kubernetes, Ansible pour les serveurs Linux, scripts d'audit pour Windows).
- Sur chaque serveur, un petit programme Egide vérifie continuellement que la configuration respecte ces règles. Si quelqu'un déploie un bucket S3 non chiffré, Egide refuse.
- Le jour de l'audit, l'auditeur télécharge un **fichier signé cryptographiquement** contenant toute la chaîne de preuves. 30 minutes au lieu de 2 semaines.

Le coût de l'audit est divisé par 3 à 5. Et surtout, **entre deux audits, l'organisation reste réellement conforme**, pas juste documentée.

## À qui Egide s'adresse

Egide a deux audiences distinctes qui se complètent :

### L'utilisateur principal : le technicien forcé à faire de la GRC

Sysadmin, DevOps, ingénieur SRE, ou RSSI opérationnel d'une PME / ETI. C'est lui qui installe Egide, qui le branche au parc informatique, qui lit les rapports. Il a l'habitude de Linux, de Docker, du terminal. Il déteste les interfaces sur-marketées qui cachent ce que fait vraiment l'outil. C'est pour lui qu'Egide est d'abord conçu : Egide se manipule en ligne de commande, génère du code lisible (Rego, Ansible), et fonctionne hors-ligne.

### Le décideur qui regarde : RSSI politique, DG, comité, auditeur

Celui qui valide, qui signe, qui s'expose juridiquement. Il n'a pas besoin de comprendre Rego. Il a besoin :
- d'un **score de conformité** clair (0 à 100, par norme)
- des **3 actions les plus critiques à mener cette semaine**
- de la **preuve cryptographique** qu'au moment de l'audit, l'organisation est bien dans l'état déclaré
- d'un **rapport téléchargeable** à donner à l'auditeur ou au comité

Egide propose pour lui une vue "Direction" simplifiée — peu de jargon, gros chiffres, focus sur les obligations légales et les sanctions financières associées.

## Ce qui rend Egide différent des concurrents

Le marché de la conformité est encombré : Vanta, Drata, Sprinto, Secureframe, OneTrust, AuditBoard… Quatre choses distinguent Egide.

**1. Souveraineté.** Egide est conçu pour fonctionner **chez vous** (sur vos propres serveurs ou ceux d'un hébergeur français comme Scaleway ou OVH), pas dans le cloud américain. Pour les acteurs santé (HDS), publics (OIV/OSE NIS2), ou défense, c'est la condition d'achat. Aucun concurrent américain ne peut s'y aligner sans refonte complète.

**2. Hors-ligne possible.** Egide fonctionne **sans Internet** si nécessaire. Pour les usines, les banques, les hôpitaux. Vanta ne peut pas — c'est un service cloud.

**3. Cascade exécutable.** Egide ne se contente pas de dire « il faudrait que tous vos buckets S3 soient chiffrés ». Egide **génère** la règle technique qui rend impossible le déploiement d'un bucket non chiffré. La politique et son enforcement sont le même objet. Aucun concurrent ne fait ça.

**4. Choix de l'intelligence artificielle.** Egide peut utiliser une IA pour vous aider à rédiger les politiques (gain de temps énorme). Mais vous choisissez quelle IA : Anthropic, Mistral (FR), OVH (FR), un modèle local Ollama sur votre propre machine. Vous pouvez aussi désactiver complètement l'IA et utiliser uniquement les modèles déterministes — utile pour les environnements sensibles. Aucun concurrent ne propose ce choix.

## Ce qu'Egide n'est pas

Pour éviter les confusions :

- **Egide n'est pas un antivirus / EDR de sécurité.** Egide ne détecte pas les malwares, ne chasse pas les pirates, ne fait pas d'investigation forensic. Egide vérifie la **conformité** : est-ce que la machine est configurée comme la politique l'exige ? C'est différent de la sécurité défensive.
- **Egide n'est pas un outil de conseil.** Egide ne remplace pas le consultant qui écrit la stratégie de sécurité. Egide rend exécutable la stratégie une fois qu'elle est définie.
- **Egide n'est pas un GED (gestion électronique de documents).** Egide ne stocke pas les PDF des audits passés. Egide produit des artefacts vérifiables (signés cryptographiquement), eux-mêmes stockables où vous voulez.

## Les chiffres du marché qui motivent Egide

- **NIS2** (cybersécurité, UE) : amende jusqu'à **10 millions d'euros ou 2 % du chiffre d'affaires mondial**. Application en France via la Loi REIA, en cours 2025-2026.
- **AI Act** (UE) : amende jusqu'à **35 millions d'euros ou 7 % du CA mondial**. Application août 2026 pour les modèles IA généralistes.
- **DORA** (résilience numérique, secteur financier UE) : amende jusqu'à **2 % du CA mondial**. En application depuis janvier 2025.
- **ISO 27001:2022** : ~50 000 entreprises certifiées en Europe, **cycle de renouvellement** des certifications 2013 → 2022 à boucler avant fin 2025.
- **HDS** (santé, France) : obligatoire pour tout hébergeur de données de santé. Référentiel en vigueur 2018, en cours de révision.

Pour ~5 000 ETI françaises uniquement en Annexe II NIS2, c'est entre 10 et 30 K€ par an de budget conformité qui va se créer. Egide vise une part de ce flux.

## Comment Egide se finance

- **Édition Communauté** : gratuite, sous licence open-source (AGPL-3.0). Pour les évaluateurs, les solos, les hobbyists, ou les très petites structures.
- **Édition Professional** : 8 000 €/an pour une PME / ETI jusqu'à 50 machines surveillées. C'est le cœur cible commercial.
- **Édition Enterprise** : à partir de 35 000 €/an pour les ETI 300+, les acteurs réglementés (santé, finance), les MSSP (prestataires de sécurité).
- **Reverse Audit** : 3 500 € one-shot — un service où Egide analyse votre attestation Vanta/Drata actuelle et chiffre ce qu'elle ne couvre pas réellement. Une porte d'entrée commerciale.
- **Partenariat cabinet d'audit** : modèle de canal où un cabinet (LRQA, AFNOR Cert, Bureau Veritas, Apave…) prescrit Egide chez ses audités, avec partage de revenu.

## L'équipe et le statut actuel

Egide est porté en 2026 par un fondateur solo, consultant cybersécurité chez iTrust à Toulouse. Le produit est issu d'un mémoire de fin d'études en cybersécurité (Guardia, juin 2025) sur le sujet "Policy-as-Code et Audit-as-a-Service pour ISO 27001:2022 sur architecture GitOps".

État technique à la date de ce document (mai 2026) :

- Version `v0.1.0` publiée le 7 mai 2026
- 9 images Docker disponibles
- ~21 500 lignes de code, ~140 tests automatisés
- 18 décisions d'architecture publiées (les ADR)
- Déployable en local en une commande (`docker compose up`)
- Compatible Linux x86 et ARM

Prochaines étapes (90 jours) : 5 entretiens découverte avec des RSSI ETI, 1 cabinet d'audit pilote, 3 reverse-audits vendus, ouverture du dépôt en public sur GitHub.

## Glossaire

| Terme | Signification | Image mentale |
|---|---|---|
| **Pyramide** | Structure à 5 niveaux qui descend de la directive aux KPI | L'organigramme des règles de l'entreprise |
| **Cascade** | Le fait que chaque niveau dépend du niveau du dessus | Une chaîne de poupées russes |
| **Ancre normative** | La citation précise d'une clause ISO/NIS2/DORA | Le numéro de l'article de loi qu'on applique |
| **Cluster** | Un thème de conformité (gestion des changements, des incidents, etc.) | Un dossier suspendu dans un classeur |
| **Intent IR** | Le format intermédiaire qui décrit *l'intention* d'une règle, indépendamment de la techno qui l'exécute | Le brouillon de loi avant qu'on le traduise en décret d'application |
| **Compilateur** | Le composant qui transforme l'Intent en règle technique (Rego, Ansible…) | L'interprète qui traduit le brouillon en allemand, anglais, japonais |
| **Validator** | Le composant qui vérifie que la pyramide est cohérente | Le correcteur qui relit le contrat avant signature |
| **Edge agent** | Le petit programme installé sur chaque serveur surveillé | Le surveillant de musée qui veille sur les œuvres |
| **OSCAL** | Un format standard NIST pour représenter la conformité de manière lisible par machine | Le format Excel des auditeurs sérieux |
| **mTLS** | Une connexion chiffrée à double sens entre l'agent et le serveur Egide | Une lettre cachetée à la cire, où l'expéditeur et le destinataire vérifient chacun leur sceau |
| **Ed25519** | Une signature cryptographique moderne, courte et rapide à vérifier | Un tampon notarial numérique infalsifiable |
| **Air-gap** | Le fait que l'installation fonctionne sans aucune connexion Internet | Un système qu'on peut faire tourner dans un sous-marin |
| **AGPL-3.0** | La licence open-source du cœur d'Egide | Le code est consultable et modifiable, à condition de partager les améliorations sous la même licence |

## Pour aller plus loin

| Si vous êtes… | Lisez |
|---|---|
| RSSI politique / DG | Le pitch en 4 pages : `docs/gtm/onepager/onepager.pdf` |
| Manager qualité | `docs/explainers/egide-pour-la-qualité.md` *(à venir)* |
| Auditeur externe | `docs/explainers/egide-pour-les-auditeurs.md` *(à venir)* |
| Technicien / DevOps | `README.md` et `docs/architecture.md` |
| Investisseur | `docs/gtm/onepager/onepager.pdf` puis `docs/roadmap.md` |
| Journaliste | Ce document, puis `docs/adr/001-foundation.md` |
| Étudiant cybersec | Ce document, puis `docs/architecture.md` et les 18 ADR |

## Contact

Mushhyé Krief — fondateur, consultant cybersécurité chez iTrust.
`mkrief@itrust.fr` — `egide.io` — `github.com/kaimololi7/egide`

Le projet est ouvert à la critique et à la contribution. Si vous repérez une affirmation trop forte, un raccourci douteux, un mot anglais qui n'a pas sa place — écrivez. La crédibilité de la souveraineté qu'on prétend défendre se construit page par page.
