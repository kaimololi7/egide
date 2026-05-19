# User Stories — Initial Backlog Égide v0.2

> Format INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable).
> Acceptation : Given / When / Then (Gherkin), 3 à 7 critères max.
> Priorité MoSCoW (Must / Should / Could / Won't pour cette release).
> Date : 2026-05-19.

## Légende des personas

- **M** = Marc Bertin (dirigeant TPE, persona primaire)
- **S** = Sophie Lefèvre (collaboratrice salariée, persona secondaire)
- **B** = Béatrice Daumas (courtière cyber-assurance, canal indirect)
- **SOC** = analyste SOC Égide (interne Paris)

---

## Epic 0 — Pré-audit &amp; questionnaire structuré

**Objectif business** : récolter 55 informations structurées avant la visio audit gratuit · alimenter matchmaker + EBIOS + devis + dossier cyber-assurance + score cyber baseline.
**Métrique d'impact** : taux complétion questionnaire &gt; 70 % · temps médian ≤ 22 min · taux conversion wizard → audit visio &gt; 60 %.

### Story 0.1 — Remplir le questionnaire pré-audit en ≤ 20 min

**En tant que** M (dirigeant TPE)
**Je veux** remplir un questionnaire 7 sections sur ma stack et ma maturité cyber actuelle en moins de 20 minutes
**Afin de** recevoir un audit personnalisé sans avoir à répondre 55 fois aux mêmes questions en visio

**Critères d'acceptation**
- **Given** un visiteur clique « Audit gratuit » sur la landing **When** il saisit son e-mail **Then** un magic link 7 j est envoyé et le wizard s'ouvre à la section 1/7
- **Given** M complète une section **When** il valide **Then** progress bar passe à la section suivante · save auto en fond
- **Given** M quitte au milieu **When** il revient via le lien e-mail **Then** il reprend exactement où il s'est arrêté
- **Given** M tente de valider une section avec champ obligatoire vide **When** il clique « suivant » **Then** un message d'erreur explique quel champ manque
- **Given** M finit la section 7/7 **When** il clique « envoyer » **Then** le score cyber + 3 recommandations s'affichent + CTA « réserver visio Cal.com »

**Critères de sécurité associés**
- **A01** : magic link à usage unique 7 j · regen impossible après usage
- **A02** : token signé Ed25519 · stocké hashé serveur
- **A03** : tous les champs Zod-validés serveur (autoritaire)
- **A09** : audit log dans `survey_responses` (start · save · submit · timestamps)

**NFR liés**
- Perf : section change p95 &lt; 500 ms · save auto &lt; 1 s
- A11y : navigable clavier, contraste AA, screen-reader · mobile-first 375 px
- Observability : event `survey_started` · `survey_section_completed_N` · `survey_submitted`

**Estimation** : XL (wizard 7 sections + magic link + save partial)
**Priorité** : **Must** Sprint 1+2 (à split en 0.1a wizard core · 0.1b magic link · 0.1c save partial · 0.1d UI sections 1-7)

---

### Story 0.2 — Score cyber initial 0-100 livré post-questionnaire

**En tant que** M (dirigeant TPE)
**Je veux** voir mon score cyber actuel sur 100 + 3 recommandations top
**Afin de** comprendre concrètement où je me situe et ce qu'Égide va améliorer

**Critères d'acceptation**
- **Given** M envoie son questionnaire complet **When** la sectiongating valide **Then** un score 0-100 calculé par 13 critères pondérés s'affiche (cf. `00-discovery/onboarding-questionnaire.md` § calcul)
- **Given** score &lt; 30 **Then** affichage « rouge · urgence » + message dédié
- **Given** score 30-60 **Then** affichage « orange · mature partielle »
- **Given** score &gt; 60 **Then** affichage « vert · déjà bien équipé · Égide vous mettra à 95+ »
- **Given** un score est calculé **Then** les 3 critères les plus faibles ressortent en recommandations prioritaires

**Estimation** : M (calcul déterministe + UI résultat)
**Priorité** : **Must** Sprint 1+2

---

### Story 0.3 — Devis personnalisé généré auto

**En tant que** M (dirigeant TPE)
**Je veux** voir un devis chiffré (postes × prix + add-ons + SLA + intégrations) à la fin du questionnaire
**Afin de** savoir combien Égide coûte exactement pour mon profil sans attendre un commercial

**Critères d'acceptation**
- **Given** le score + profil est calculé **When** la page « résultat » s'ouvre **Then** un devis estimé s'affiche : tier recommandé (Essentiel / Sérénité) · prix mensuel (postes × tarif) · add-ons recommandés · SLA proposé
- **Given** M veut détailler **When** il clique « voir le détail » **Then** la décomposition complète (33 services activés / 33 totaux selon tier) s'affiche
- **Given** M est OK **When** il clique « réserver audit visio pour signer » **Then** Cal.com s'ouvre avec son créneau dans 5 j max

**Estimation** : M (algorithme `recommended_tier` + UI devis)
**Priorité** : **Must** Sprint 1+2

---

### Story 0.4 — Workflow OAuth post-signature pour intégrations

**En tant que** M (dirigeant TPE post-signature)
**Je veux** connecter mes outils existants (M365 · Google · Proxmox · AWS) en 1 clic chacun
**Afin de** ne pas avoir à donner mes mots de passe admin à Égide

**Critères d'acceptation**
- **Given** M est connecté à app.egide.fr/integrations **When** il voit la liste **Then** chaque intégration recommandée par le matchmaker apparaît avec bouton « Connecter »
- **Given** M clique « Connecter Microsoft 365 » **When** il est redirigé vers login.microsoftonline.com **Then** Microsoft demande son admin consent pour les 4 scopes minimaux Égide
- **Given** M consent **When** le token revient **Then** Égide test la connection (1 appel Graph API) · statut passe à `connected` · audit log écrit
- **Given** M veut révoquer **When** il clique « Déconnecter » **Then** le token est révoqué côté Microsoft + supprimé Égide Secret Manager · audit log écrit

**Critères de sécurité associés**
- **A02 · A07** : OAuth 2.0 + PKCE obligatoire · refresh-token rotation 90 j
- **A09** : audit log immutable ClickHouse `integrations_audit`
- Scopes minimaux par intégration (cf. ADR 0008)

**Estimation** : L (Sprint 4+ · 1 connecteur par sprint après)
**Priorité** : Should Sprint 4 (post-pilote · OAuth M365 d'abord, puis Google, Proxmox, AWS)

---

## Epic 1 — Acquisition &amp; audit gratuit

**Objectif business** : convertir un visiteur landing en audit gratuit, puis en client payant Sérénité.
**Métrique d'impact** : 3 audits gratuits par mois en M3 → 1+ client payant M3, 18 clients payants M12.

### Story 1.1 — Réserver un audit gratuit en moins de 2 min

**En tant que** M (dirigeant TPE)
**Je veux** réserver un créneau d'audit gratuit en moins de 2 minutes depuis la landing
**Afin de** obtenir un diagnostic cyber sans avoir à remplir un long formulaire ni jouer au ping-pong d'e-mails

**Critères d'acceptation**
- **Given** un visiteur arrive sur https://egide.fr **When** il clique sur « Réserver un audit gratuit » **Then** il est redirigé vers un Cal.com Égide embarqué avec 3 créneaux visibles dans les 5 jours
- **Given** le visiteur choisit un créneau **When** il valide **Then** il reçoit un e-mail de confirmation + un lien visio + un lien d'annulation en moins de 30 sec
- **Given** l'audit est confirmé **When** SOC Égide ouvre son dashboard interne **Then** une nouvelle ligne audit apparaît avec nom, taille entreprise, secteur, créneau
- **Given** l'audit n'a pas eu lieu **When** 24 h avant le créneau **Then** un rappel e-mail + SMS est envoyé au prospect

**Critères de sécurité associés**
- **A01 Broken Access Control** — le SOC interne n'a accès qu'à ses propres audits via RBAC
- **A05 Security Misconfiguration** — Cal.com en SSO Égide, pas de compte Cal admin partagé
- **A07 Identification &amp; Authentication Failures** — pas de stockage du téléphone du prospect dans le cookie

**NFR liés**
- Perf : Cal.com embed p95 &lt; 800 ms
- A11y : navigable clavier, contraste AA WCAG 2.2
- Observability : event `audit_booked` émis avec hash du domaine prospect

**Estimation** : S
**Priorité** : **Must**

---

### Story 1.2 — Lire 8 questions courantes sans envoyer un e-mail

**En tant que** M (dirigeant TPE)
**Je veux** voir une FAQ avec 8 questions courantes (différence avec mon presta IT, vous voyez mes mails ?, antivirus déjà en place, etc.)
**Afin de** lever mes objections silencieuses avant l'audit gratuit

**Critères d'acceptation**
- **Given** le visiteur scrolle la landing **When** il atteint la section FAQ **Then** 8 questions sont affichées, dépliables une par une via `<details>` natif (zéro JS)
- **Given** une question est dépliée **When** elle est lue **Then** la réponse fait moins de 80 mots
- **Given** aucune des 8 questions ne correspond **When** le visiteur clique « écrivez-nous » **Then** un mailto: vers contact@egide.fr s'ouvre

**Estimation** : XS
**Priorité** : Must

---

### Story 1.3 — Voir 3 témoignages clients par secteur

**En tant que** M (dirigeant TPE)
**Je veux** lire 3 témoignages de clients anonymisés de mon secteur ou d'un secteur proche
**Afin de** valider que d'autres dirigeants comme moi ont fait confiance à Égide

**Critères d'acceptation**
- **Given** le visiteur arrive sur la landing **When** il scrolle entre HowItWorks et Pricing **Then** une section affiche 3 cards témoignages (cabinet juridique · clinique · industrie agro)
- **Given** un témoignage est lu **When** il est complet **Then** il cite secteur + ville + taille + 1 KPI tangible (« -30 % sur la prime cyber-assurance »)
- **Given** un témoignage est marqué « video » **When** le visiteur clique **Then** une vidéo &lt; 90 sec se lance dans une lightbox

**Estimation** : XS
**Priorité** : Must (témoignages texte) · Should (vidéos)

---

### Story 1.4 — Le rapport d'audit gratuit (livrable post-visio)

**En tant que** SOC (analyste interne)
**Je veux** générer un rapport d'audit PDF de 15 pages sous 48 h après l'audit visio
**Afin de** livrer un livrable concret au prospect, même s'il ne signe pas

**Critères d'acceptation**
- **Given** un audit a eu lieu **When** le SOC clique « générer rapport » dans son dashboard interne **Then** un PDF est produit en moins de 60 secondes (template + données saisies pendant la visio)
- **Given** le rapport est généré **When** le SOC le relit + valide **Then** un e-mail au prospect part avec PDF en pièce jointe + lien signé 7 j de téléchargement S3
- **Given** 7 jours se sont écoulés **When** le lien S3 expire **Then** un rappel commercial est créé pour le SOC

**Critères de sécurité associés**
- **A01 Broken Access Control** — lien S3 signé avec expiration courte, ne fonctionne qu'une fois
- **A02 Cryptographic Failures** — PDF chiffré au repos sur S3 OVH (SSE-S3)
- **A09 Logging Failures** — chaque téléchargement loggé avec timestamp + IP

**NFR liés**
- Perf : génération PDF p95 &lt; 60 s
- A11y : PDF accessible (tags ARIA, contraste AA)
- Observability : event `audit_report_sent` + `audit_report_downloaded`

**Estimation** : M
**Priorité** : **Must**

---

## Epic 2 — Onboarding &amp; déploiement 48 h

**Objectif business** : transformer la signature en parc 100 % équipé sous 48 h pour tenir la promesse marketing.
**Métrique d'impact** : temps médian de déploiement &lt; 48 h, mesuré sur 3 pilotes Sprint 5.

### Story 2.1 — Signer le contrat Sérénité en ligne

**En tant que** M (dirigeant TPE)
**Je veux** signer mon contrat Sérénité 100 % en ligne en moins de 10 minutes (sans imprimer ni scanner)
**Afin de** démarrer la protection immédiatement après mon audit

**Critères d'acceptation**
- **Given** le SOC envoie le devis **When** M clique « accepter » **Then** un parcours signature Yousign-API (gratuit en v0.2 via Égide simple eSign maison) s'ouvre
- **Given** M signe **When** la signature est validée KYC **Then** un e-mail de bienvenue part avec le calendrier de déploiement
- **Given** M signe **When** moins de 5 min plus tard **Then** un SOC analyst reçoit une tâche « préparer matchmaker pour le client X »

**Critères de sécurité associés**
- **A02 Cryptographic Failures** — signature Ed25519 horodatée + tamper-evident
- **A04 Insecure Design** — workflow ne permet pas de revenir en arrière sans annulation explicite
- **A09 Logging Failures** — toute action sur le contrat audit-loggée immutable

**Estimation** : M
**Priorité** : Should (en v0.2 on peut accepter une signature manuelle PDF en démarrage)

---

### Story 2.2 — Matchmaker propose le pack + la stack

**En tant que** SOC (analyste interne)
**Je veux** que le matchmaker me propose automatiquement le pack métier + la stack logiciels à déployer en fonction du profil client
**Afin de** ne pas réinventer la roue à chaque nouveau client

**Critères d'acceptation**
- **Given** un client a signé **When** le SOC ouvre sa fiche **Then** le matchmaker affiche : pack métier (cabinet juridique / médical / industrie / commerce / BE), stack OSS à déployer (12 services), variables Ansible à personnaliser
- **Given** le matchmaker propose **When** le SOC ajuste manuellement (ex. retire WireGuard car le client n'a pas de télétravail) **Then** les variables Ansible sont régénérées
- **Given** le plan est validé **When** le SOC clique « lancer le déploiement » **Then** le deployer prend la suite (Story 2.3)

**Critères de sécurité associés**
- **A01 Broken Access Control** — le SOC ne voit que les clients de son équipe (RLS Postgres)
- **A05 Security Misconfiguration** — chaque pack métier est revu trimestriellement, versionné Git

**NFR liés**
- Perf : matchmaker p95 &lt; 200 ms (lookup PG + recursive CTE)
- Observability : event `matchmake_proposed` avec hash client + pack_id

**Estimation** : L (premier service Go natif Égide)
**Priorité** : **Must**

---

### Story 2.3 — Deployer push Ansible vers les postes

**En tant que** SOC (analyste interne)
**Je veux** que le deployer pousse les playbooks Ansible vers les postes clients via l'Égide Agent
**Afin de** déployer en parallèle sur 12-30 postes en moins de 4 heures wall-clock

**Critères d'acceptation**
- **Given** le matchmaker a validé un plan **When** le deployer lance le déploiement **Then** un command-dispatch signé Ed25519 est publié sur NATS `egide.v1.deploy.command.<tenant>`
- **Given** chaque Égide Agent est en ligne **When** il reçoit la commande **Then** il exécute le playbook Ansible local en mode dry-run d'abord, puis apply
- **Given** un poste est offline **When** le deployer essaie 3 fois en 1 h **Then** le ticket est escaladé au SOC pour intervention manuelle
- **Given** un déploiement échoue **When** le code de retour est ≠ 0 **Then** le poste est marqué « failed » et le SOC reçoit une notif Slack

**Critères de sécurité associés**
- **A01 Broken Access Control** — le command-dispatch n'est exécutable que par l'agent qui correspond au tenant
- **A02 Cryptographic Failures** — payload Ed25519 signé avec nonce + expiry
- **A08 Software &amp; Data Integrity Failures** — Ansible playbooks pinned par hash, pas de `latest`

**NFR liés**
- Perf : 30 postes équipés en parallèle en &lt; 4 h
- Observability : event `deploy_started` / `deploy_completed` / `deploy_failed` par poste

**Estimation** : XL (cœur technique)
**Priorité** : **Must**

---

### Story 2.4 — Salariés inscrits au coffre-fort et MFA en 1 clic

**En tant que** SOC (analyste interne)
**Je veux** provisionner tous les salariés dans Vaultwarden + Authentik (MFA) en 1 clic depuis la fiche client
**Afin de** éviter les saisies manuelles propices aux erreurs

**Critères d'acceptation**
- **Given** la liste salariés est importée (CSV ou API M365) **When** le SOC clique « provisionner » **Then** chaque salarié reçoit un e-mail de bienvenue avec un lien à usage unique d'activation
- **Given** un salarié active **When** il scanne le QR code MFA **Then** son compte Vault + MFA est actif en moins de 2 min
- **Given** 7 jours après activation **When** un salarié n'a pas activé **Then** un rappel auto est envoyé au dirigeant pour relance

**Critères de sécurité associés**
- **A07 Identification &amp; Authentication Failures** — lien d'activation à usage unique, expire 48 h
- **A02 Cryptographic Failures** — MFA TOTP RFC 6238 minimum (FIDO2/WebAuthn proposé en option)

**Estimation** : L
**Priorité** : **Must**

---

## Epic 3 — Dashboard dirigeant &amp; rapports

**Objectif business** : que Marc voie tout en 2 minutes, sans formation.
**Métrique d'impact** : 90 % des dirigeants consultent leur dashboard ≥ 1 fois/semaine au M6.

### Story 3.1 — Vue d'ensemble en 1 page

**En tant que** M (dirigeant)
**Je veux** voir mon statut cyber sur 1 seule page avec un score global et 5 piliers en feux tricolores
**Afin de** comprendre en 2 min ce qui va et ce qui demande mon attention

**Critères d'acceptation**
- **Given** M se connecte au dashboard **When** il atterrit sur l'overview **Then** un score 0-100 + 5 cards piliers (couleur · KPI · 1 phrase d'explication non-tech) sont visibles
- **Given** un pilier est rouge **When** M clique dessus **Then** il accède à la page détail du pilier avec actions recommandées
- **Given** une alerte est critique **When** M se connecte **Then** un bandeau rouge en haut de page demande son arbitrage (avec boutons « approuver » / « rejeter »)

**Critères de sécurité associés**
- **A01 Broken Access Control** — RLS Postgres + scope tenant systématique
- **A03 Injection** — toutes les requêtes via Drizzle ORM, pas de string concatenation
- **A07 Authentication** — Better-Auth + MFA obligatoire pour le dirigeant

**NFR liés**
- Perf : overview p95 &lt; 1,2 s (incluant 4 KPI calculés)
- A11y : navigable clavier seul, contraste AA, screen-reader friendly
- Observability : event `dashboard_overview_viewed` avec dwell time

**Estimation** : L
**Priorité** : **Must**

---

### Story 3.2 — Télécharger le rapport COMEX mensuel

**En tant que** M (dirigeant)
**Je veux** télécharger un PDF d'1 page synthétisant le mois écoulé (incidents, KPI, recommandations)
**Afin de** le présenter au conseil d'administration ou à mon expert-comptable

**Critères d'acceptation**
- **Given** le mois M est terminé **When** le 1er jour du mois M+1 à 8 h **Then** un rapport COMEX PDF est généré automatiquement (LLM Mistral) et e-mail à M
- **Given** M veut le télécharger **When** il clique « rapports » dans le dashboard **Then** les 12 derniers rapports sont listés avec date + bouton télécharger
- **Given** un rapport est généré **When** il contient une recommandation prioritaire **Then** elle est mise en avant dans le sujet de l'e-mail

**Critères de sécurité associés**
- **LLM01 Prompt Injection** — données client passées au LLM sont nettoyées (Pydantic) ; pas d'instructions exécutables
- **LLM06 Sensitive Information Disclosure** — le prompt LLM ne contient jamais de PII (hash uniquement)
- **A02 Cryptographic Failures** — PDF stocké chiffré sur S3 OVH

**Estimation** : M
**Priorité** : **Must**

---

### Story 3.3 — Télécharger le dossier cyber-assurance

**En tant que** M (dirigeant)
**Je veux** télécharger en 1 clic le dossier cyber-assurance pré-rempli pour Hiscox / AXA / Generali
**Afin de** négocier ma prime annuelle ou répondre à un audit assureur en 30 min au lieu de 4 h

**Critères d'acceptation**
- **Given** M clique « dossier cyber-assurance » **When** il choisit son assureur **Then** un PDF spécifique au template assureur est généré (questionnaire pré-rempli depuis la télémétrie + signature Égide)
- **Given** le dossier est généré **When** M le télécharge **Then** la version est horodatée et conservée 24 mois en S3
- **Given** le dossier change **When** un changement significatif a lieu (nouveau parc, nouvelle politique) **Then** M est notifié que la prochaine génération sera différente

**Critères de sécurité associés**
- **A09 Logging Failures** — chaque génération est audit-loggée (qui / quand / quelle version)
- **A02 Cryptographic Failures** — signature Ed25519 du PDF par Égide (vérifiable par l'assureur)

**Estimation** : L (custom template par assureur + signature)
**Priorité** : **Must**

---

### Story 3.4 — Arbitrer une alerte critique en 1 clic

**En tant que** M (dirigeant)
**Je veux** approuver ou rejeter une action critique (ex. mise en quarantaine d'un poste) en 1 clic depuis mon téléphone
**Afin de** ne pas bloquer la remédiation quand je suis en réunion ou en déplacement

**Critères d'acceptation**
- **Given** une alerte critique nécessite mon arbitrage **When** elle est créée **Then** je reçois une push notif (PWA) + un SMS (option Twilio) + un e-mail
- **Given** je clique sur la push **When** je suis authentifié biométriquement **Then** la page « arbitrer » s'ouvre avec 2 boutons (approuver / rejeter) + 1 phrase de contexte non-tech
- **Given** je clique « approuver » **When** l'action est validée **Then** le SOC exécute (max 5 min de délai), je reçois une confirmation

**Critères de sécurité associés**
- **A07 Authentication** — biométrique (WebAuthn) obligatoire avant arbitrage
- **A04 Insecure Design** — chaque approbation est immutable + audit-loggée

**Estimation** : L
**Priorité** : Should (peut démarrer en mode « le SOC appelle Marc » en v0.2)

---

## Epic 4 — Portail collaborateur

**Objectif business** : que les salariés aient des outils du quotidien sans déranger le dirigeant.
**Métrique d'impact** : taux d'activation Vault + MFA &gt; 95 % à J+30 du déploiement.

### Story 4.1 — Signaler un mail suspect en 1 clic

**En tant que** S (salariée)
**Je veux** cliquer sur un bouton « signaler ce mail » dans Outlook / Gmail
**Afin de** ne plus jamais avoir à demander à mon patron si c'est du phishing

**Critères d'acceptation**
- **Given** S a installé l'extension Égide **When** elle ouvre un mail **Then** un bouton « signaler ce mail » est visible dans la barre d'actions
- **Given** S clique **When** le mail est envoyé à notre équipe **Then** une notif « merci, on analyse » s'affiche
- **Given** notre équipe analyse **When** le verdict est « phishing confirmé » **Then** S reçoit un e-mail pédagogique de 80 mots expliquant les signes
- **Given** le verdict est « légitime » **When** le rapport est prêt **Then** S est notifiée + le mail revient dans sa boîte

**Critères de sécurité associés**
- **A03 Injection** — contenu du mail signalé encodé HTML avant affichage SOC
- **LLM06 Sensitive Information Disclosure** — analyse LLM nettoie les PII des en-têtes
- **A05 Security Misconfiguration** — extension Outlook + Gmail signée + revue Microsoft AppSource

**Estimation** : L (extension navigateur + intégration M365)
**Priorité** : **Must**

---

### Story 4.2 — Suivre mes formations e-learning

**En tant que** S (salariée)
**Je veux** suivre des modules courts (3 min chacun) sur les bons gestes cyber
**Afin de** ne pas rester un maillon faible sans avoir à passer 1 jour de formation

**Critères d'acceptation**
- **Given** S se connecte au portail **When** elle clique « mes formations » **Then** la liste des 18 modules est affichée avec son statut (complété / en cours / pas commencé)
- **Given** S démarre un module **When** elle le finit **Then** elle gagne des points et son score perso monte
- **Given** S termine 10 modules **When** elle atteint le palier « Champion » **Then** elle reçoit un badge visible dans le portail

**NFR liés**
- Perf : module e-learning charge en &lt; 2 s (vidéo CDN OVH)
- A11y : sous-titres FR sur toutes les vidéos, navigable clavier

**Estimation** : L (18 modules à produire + UI)
**Priorité** : Should

---

### Story 4.3 — Voir mon score cyber perso

**En tant que** S (salariée)
**Je veux** voir mon score cyber personnel (mots de passe forts, MFA, formations suivies, signalements)
**Afin de** savoir si je fais ma part et si je peux faire mieux

**Critères d'acceptation**
- **Given** S se connecte au portail **When** elle atterrit sur sa page **Then** 4 KPI sont affichés : 1) qualité de ses mots de passe, 2) MFA activé, 3) % formations complétées, 4) signalements le mois écoulé
- **Given** un KPI est rouge **When** S clique dessus **Then** une explication non-tech + 1 action à faire (lien direct) sont proposées
- **Given** S a tout au vert pendant 3 mois consécutifs **When** le bilan est fait **Then** un message de remerciement est affiché + badge

**Estimation** : M
**Priorité** : Could

---

### Story 4.4 — Demander un accès à un nouvel outil

**En tant que** S (salariée)
**Je veux** demander un accès à un nouvel outil métier via le portail (workflow d'approbation auto)
**Afin de** ne pas envoyer un e-mail à mon patron qui sera oublié

**Critères d'acceptation**
- **Given** S clique « demander un accès » **When** elle remplit un mini-formulaire (outil + justification) **Then** une demande est créée et notifiée à M
- **Given** M reçoit la demande **When** il clique approuver **Then** le SOC provisionne (manuel en v0.2, auto en v0.3)
- **Given** 48 h sans réponse **When** S relance **Then** une notif est renvoyée à M

**Estimation** : M
**Priorité** : Could

---

## Epic 5 — Supervision SOC interne

**Objectif business** : que l'équipe SOC à Paris (1 puis 2 personnes) supervise efficacement 25 clients = ~800 postes au M9.
**Métrique d'impact** : ratio postes / SOC &gt; 800 à M12 ; MTTR alerte critique &lt; 1 h ; satisfaction client (NPS) &gt; 50.

### Story 5.1 — Consolider les alertes des 12 OSS en 1 file

**En tant que** SOC
**Je veux** que toutes les alertes Wazuh / Suricata / Rspamd / GoPhish / etc. soient normalisées dans un seul schéma JSON et affichées dans une console unique
**Afin de** ne pas devoir naviguer entre 12 dashboards différents

**Critères d'acceptation**
- **Given** une alerte Wazuh est levée **When** elle arrive sur NATS **Then** elle est normalisée en `alert_normalized.v1` (sévérité, source, fingerprint, contexte tenant) et stockée ClickHouse
- **Given** la console SOC ouvre la vue alertes **When** elle filtre par sévérité « critique » **Then** les 50 dernières alertes critiques tous tenants sont listées en moins de 500 ms
- **Given** une alerte est dupliquée 5 fois en 1 h **When** elle arrive **Then** elle est groupée (1 ligne avec compteur)

**Critères de sécurité associés**
- **A01 Broken Access Control** — un SOC junior voit certaines alertes ; un SOC senior voit tout
- **A03 Injection** — chaque champ alerte passe Zod schema validation

**Estimation** : XL (normalizer + console SOC + storage ClickHouse)
**Priorité** : **Must**

---

### Story 5.2 — Marquer une alerte comme traitée + commentaire

**En tant que** SOC
**Je veux** marquer une alerte comme traitée avec un commentaire structuré (cause, action, durée)
**Afin de** alimenter le rapport mensuel COMEX du client + KPI personnels

**Critères d'acceptation**
- **Given** SOC clique « traité » **When** il saisit cause + action **Then** l'alerte passe en statut « clos » avec horodatage + identité SOC
- **Given** l'alerte est clôturée **When** le rapport COMEX du tenant est généré **Then** elle est intégrée à la synthèse

**Estimation** : S
**Priorité** : Must

---

## Récap MoSCoW pour Sprint 0 / 1

| Priorité | Stories prêtes (DoR) |
|---|---|
| **Must** Sprint 1 | 1.1, 1.2, 1.4, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3, 4.1, 5.1, 5.2 |
| **Must** Sprint 2 | (les Must non livrés Sprint 1) |
| **Should** | 2.1 (signature en ligne), 3.4 (arbitrage push), 4.2 (e-learning) |
| **Could** | 1.3 (témoignages vidéo), 4.3, 4.4 |
| **Won't** v0.2 | Connecteurs cloud (AWS Config, Azure), édition Pro/Enterprise, white-label MSSP, app native iOS/Android, support Windows Égide Agent |
