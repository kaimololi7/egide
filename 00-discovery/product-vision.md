# Product Vision — Égide v0.2

> Document de référence Discovery · à valider avant de commencer le design.
> Date : 2026-05-19 · Auteur : Mushhyé Krief (fondateur).

## Elevator Pitch

> Pour les **dirigeants de TPE et PME françaises de 1 à 100 personnes** qui **n'ont ni équipe IT interne ni compétence en cybersécurité**, **Égide** est une **plateforme cyber managée tout-en-un** qui couvre 95 % des risques avec un seul forfait, déployée en 48 h, supervisée 13 h/7 j par un SOC humain à Paris.
> Contrairement aux outils US (Vanta, Drata) qui documentent sans protéger, et aux prestataires informatiques locaux qui réparent sans superviser, Égide **livre la prévention, la supervision et la conformité dans une seule équipe joignable**.

## Problème

### Quel problème résolvons-nous

Les dirigeants de TPE/PME françaises de 1 à 100 personnes sont la **cible n°1 des cyber-attaques en 2026** (rapport ANSSI 2025 : 73 % des victimes de rançongiciel sont des PME), mais ils n'ont **aucun outil adapté** :

- Les **plateformes US** (Vanta, Drata, Secureframe) facturent &gt; 20 K€/an, documentent sans protéger, et n'incluent ni supervision ni hotline.
- Les **antivirus grand public** (Norton, McAfee, Bitdefender Total Security) couvrent ~15 % du périmètre (postes seulement, pas la sauvegarde, ni l'accès, ni la conformité).
- Le **prestataire informatique local** répare ce qui casse, à la demande, sans contrat de supervision continue, sans documentation, sans conformité réglementaire.
- Les **MSSP traditionnels** (Cyna, I-Tracing, Almond) vendent ≥ 50 K€/an et ciblent ETI 200+.

### Pour qui

**Persona primaire** : le dirigeant de TPE/PME française non-tech, secteurs prioritaires : cabinet juridique, cabinet médical, industrie agroalimentaire, commerce-services, bureau d'études.

### Quelle est la douleur actuelle

| Mesure | Réalité 2025 |
|---|---|
| Coût moyen d'une attaque sur PME française | **49 000 €** (rapport AXA 2024) |
| Temps de remédiation moyen | **8 jours d'activité interrompue** |
| Prime cyber-assurance refusée ou multipliée par 3 | **47 %** des dossiers PME en 2025 |
| Temps qu'un dirigeant passe sur la cyber par semaine | 3 à 6 h (mal géré, anxiogène) |
| Connaissance du dirigeant sur EBIOS RM / NIS2 / RGPD | **&lt; 10 %** des dirigeants TPE peuvent les définir |
| Pression réglementaire NIS2 transposée en France | depuis **17 octobre 2024** |

### Que font les gens aujourd'hui sans nous

1. Acheter un antivirus grand public (Norton, McAfee) — protection partielle, faux sentiment de sécurité.
2. Sous-traiter à un prestataire informatique local — facturation à la demande, pas de supervision, pas de doc.
3. Acheter Vanta/Drata pour décrocher la cyber-assurance — documentation seulement, pas de protection réelle.
4. Ne rien faire — 38 % des PME 10-50 selon ANSSI 2025.

## Solution

### Quoi

Égide est une **plateforme orchestratrice** qui assemble en une seule expérience :
- **14 logiciels Égide natifs** (dashboard dirigeant, GRC suite, mail plugin, identity workflow, learning, COMEX reporter…).
- **12 OSS hébergés** par nous (Wazuh, Suricata, Vaultwarden, Authentik, WireGuard, Restic, GoPhish, GLPI, AdGuard, Teleport, Rspamd, Headwind MDM).
- **Un SOC humain à Paris**, 13 h/7 j, joignable par téléphone, qui supervise tous les clients en mutualisé.

### Pourquoi nous

- Le **fondateur** (Mushhyé Krief) est consultant cybersécurité depuis 5 ans (iTrust), pentester de formation, master spécialisé cyber (Guardia 2025) avec mémoire sur Policy-as-Code et orchestration sécurité.
- Le **moat n'est pas la techno** (chaque brique est remplaçable) mais **l'intégration verticale** : packs métier × 5 secteurs + 26 logiciels orchestrés + SOC FR humain + dossier cyber-assurance auto-généré.
- **Personne d'autre n'assemble les 4 dimensions** : Vanta documente, l'antivirus protège, le presta IT répare, l'assurance rembourse. Égide fait les 4 simultanément.

### Pourquoi maintenant

- **NIS2 transposée en France** (loi REIA, 17 oct. 2024) crée une urgence réglementaire pour les PME &gt; 50 sal.
- L'**ANSSI publie ses guides sectoriels** 2025-2026, qui deviendront référentiels d'audit pour assureurs et clients B2B.
- Les **assureurs cyber** (Hiscox, AXA, Generali) exigent un dossier pré-rempli — création d'un point d'entrée commercial très net.
- Le coût des **attaques rançongiciel sur PME** a triplé entre 2022 et 2025 (rapport CESIN 2025).
- L'**écosystème OSS cyber est mature** (Wazuh 4.10, Suricata 7, Authentik 2024.x) — assembler devient économiquement viable pour un opérateur solo.

## Métriques de succès

| Métrique | Définition | Cible 3 mois (M3) | Cible 12 mois (M12) |
|---|---|---|---|
| **North Star** : clients payants Sérénité | Contrats Sérénité signés et actifs | 1 | 18 |
| Conversion audit gratuit → signature | % d'audits qui deviennent client payant | 25 % | 40 % |
| Temps de déploiement médian | du « contrat signé » au « 100 % postes équipés » | < 60 h | **< 48 h** |
| NPS client | enquête trimestrielle post-COMEX | n/a (1 client) | > 50 |
| ARR (Annual Recurring Revenue) | sum(MRR × 12) | 6 000 € | 104 000 € |
| Rétention 12 mois | % de clients renouvelés | n/a | 95 % |
| Ratio postes / SOC analyst | postes supervisés ÷ ETP SOC | n/a | 800 |
| Coût d'acquisition (CAC) | budget marketing ÷ nouveaux clients | < 2 000 € | < 1 500 € |
| LTV / CAC | Lifetime value ÷ CAC | n/a | > 10 |

## Anti-objectifs (ce qu'on ne fait PAS)

1. **Ne pas devenir un Vanta-FR**. Égide n'est pas une plateforme de documentation pure. Si le client veut juste un dashboard de checklists ISO 27001 sans protection réelle, ce n'est pas pour nous.
2. **Ne pas servir les ETI > 100 personnes** en v0.2. Leur ratio besoin/budget exige des connecteurs entreprise (Azure AD, Okta natif, Splunk, etc.) que nous ne livrons pas avant v0.4.
3. **Ne pas vendre l'IA générative comme moat**. Égide utilise du LLM pour traduire les alertes techniques en langage dirigeant, pas pour « générer votre cybersécurité ». L'IA est un outil, pas un argument marketing.
4. **Ne pas faire d'audit de certification ISO 27001 ou HDS**. On prépare le dossier client, on accompagne l'audit, mais l'auditeur certificateur reste indépendant. C'est un anti-objectif structurel (conflit d'intérêts).
5. **Ne pas revendre de logiciels payants en v0.2** (Vade, KnowBe4, 1Password Business, Veeam M365). Stack 100 % Égide + OSS. Les payants reviennent à partir de v0.3 (Q2 2027) si la demande client est forte.
6. **Ne pas embaucher** avant **25 clients actifs** (sauf 1 SOC freelance temps partiel). Bus factor accepté.
7. **Ne pas développer de connecteur cloud public** (AWS Config, Azure Defender, GCP) avant v0.4. Focus on-prem + M365 client.
8. **Ne pas faire de white-label MSSP** avant v0.5. Tous les clients sont en direct avec la marque Égide.
9. **Ne pas développer pour Windows/macOS Égide Agent** au lancement. Linux d'abord, Windows à partir de v0.3.
10. **Ne pas faire de prospection sortante** type Lemlist / Apollo cold outbound. Acquisition par réseau, content marketing, LinkedIn et bouche-à-oreille uniquement.

## Contraintes connues

| Catégorie | Détail |
|---|---|
| Budget | ≤ 120 K€ d'apport Y1 (fondateur + BPI prêt d'honneur + Bpifrance ARI) |
| Temps fondateur | Solo founder Y1, mode lean ; embauche 1 SOC analyst au-delà de 25 clients |
| Stack imposée | TS + Go + Python (existant) ; LLM Mistral La Plateforme + Ollama uniquement en prod tenant (sovereign-first) |
| Réglementaire | RGPD obligatoire (siège France) ; NIS2 anticipée ; HDS si client santé ; pas de PCI-DSS prioritaire |
| Souveraineté | Hébergement EU uniquement (Scaleway / OVH) ; pas de cloud US ; air-gappable reporté v0.5 |
| Plateformes utilisateur | Web prioritaire (dashboard + portail) ; mobile PWA d'abord ; apps natives iOS/Android à partir de v0.3 ; Égide Agent Linux/Windows/macOS |
| Licensing | Core AGPL-3.0 maintenu ; commercial license pour features Pro/Enterprise post-v0.3 |

## Hypothèses critiques à valider

Chaque hypothèse = une expérience à designer en Sprint 0/1.

| # | Hypothèse | Risque si fausse | Comment valider | Statut |
|---|---|---|---|---|
| **H1** | Le dirigeant TPE non-tech accepte de signer 25-29 €/poste/mois pour un service géré (~870 €/mois pour 30 postes). | Pricing à revoir : descendre à 14-19 €/poste = marge écrasée. Pivot ETI. | 5 entretiens dirigeants Paris secteurs prioritaires ; pricing card lab-tested. | **À valider Sprint 0** |
| **H2** | Le déploiement complet (12 OSS + 14 Égide) sur un parc de 15-30 postes prend &lt; 48 h. | Promesse marketing fausse, churn risque. | Chronométrer le pilote n°1 (cabinet juridique 12 postes) bout-en-bout. | **À valider Sprint 1-2** |
| **H3** | Un SOC analyst FR confirmé peut superviser ≥ 800 postes après automatisation tier 1 (LLM + playbooks). | Marge Sérénité < 25 %, modèle non viable. | Mesurer charge tickets tier 1 vs tier 2 dans premiers 3 pilotes. | **À valider Sprint 3-4** |
| **H4** | Les TPE françaises acceptent que leurs outils soient des OSS hébergés (Vaultwarden, Wazuh) plutôt que des marques connues (1Password, SentinelOne). | Frein commercial : doit ré-introduire des payants en v0.2 ou refuser des clients. | A/B test sur landing + 10 conversations dirigeants. | **À valider Sprint 0-1** |
| **H5** | Un dirigeant non-tech accepte de réserver un audit via Cal.com (créneau direct) plutôt qu'un formulaire de contact. | Conversion landing → audit divisée par 2. | Mesurer taux de clic sur le CTA Cal.com vs e-mail mailto. | **À valider Sprint 1** |
| **H6** | Le dossier cyber-assurance auto-généré (Hiscox / AXA / Generali) est accepté tel quel par les assureurs, sans modifications. | Promesse cassée, friction commerciale. | Faire valider 2 dossiers types par des courtiers Paris en Sprint 0. | **À valider Sprint 0** |
| **H7** | Le SOC FR à 13/7 (et non 24/7) est acceptable en v0.2 pour les premiers clients. | Refus des clients sécurité-sensibles. | Tester la promesse à l'audit ; si > 30 % de refus, prioriser 24/7. | **À valider Sprint 2-3** |
| **H8** | Le ratio CAC / LTV (cycle vente 3-8 semaines × ARPU 8 K€/an × LTV 36 mois) reste sain (LTV/CAC > 10). | Pas de marge pour scale commercial. | Mesurer le cycle de vente moyen et le coût d'acquisition sur les 5 premiers clients. | **À valider Sprint 5+** |
| **H9** | Un dirigeant TPE accepte de passer 20 min sur un questionnaire pré-audit en ligne (55 questions 7 sections) avant la visio gratuite. | Si taux complétion &lt; 50 %, le matchmaker manque d'input · le devis est imprécis · l'audit visio devient une collecte plutôt qu'une validation. | Mesurer le taux complétion sur les 20 premiers visiteurs ayant cliqué « audit gratuit ». A/B test version courte 30 questions si &lt; 50 %. | **À valider Sprint 1-2** |
| **H10** | Les workflows OAuth post-signature (M365 · Google · Proxmox · AWS) déclenchent &lt; 20 % de friction (refus client ou blocage IT interne). | Si &gt; 30 % de refus, le supervision est partielle, marge Sérénité écrase, on doit fournir mode dégradé. | Mesurer le taux d'acceptation OAuth sur les 5 premiers clients post-signature. | **À valider Sprint 4-6** |

## Prochaines étapes Discovery

- [ ] Valider H1 + H4 + H6 par 5 entretiens dirigeants TPE Paris (5-6 secteurs prioritaires) en Sprint 0.
- [ ] Construire les personas détaillés ([personas.md](./personas.md)).
- [ ] Décliner en user stories priorisées MoSCoW ([user-stories.md](./user-stories.md)).
- [ ] Gate sortie Discovery : problem statement validé + 3/8 hypothèses critiques testées.
