# 0002 — Stack technique : TypeScript + Go + Python

- **Statut** : Accepted
- **Date** : 2026-05-19
- **Décideurs** : @founder
- **Tags** : #stack #architecture #v0.2

## Contexte et problème

Égide v0.2 doit délivrer simultanément :

- **3 surfaces utilisateur** (landing, dashboard dirigeant, portail collaborateur)
- **14 services Égide natifs** + **12 connecteurs OSS**
- **1 binaire edge** déployé sur des postes Linux/Windows/macOS clients
- **5 ADRs livrés en 6 semaines** (cycle Sprint 0 + 1) avec un fondateur solo

Le choix de stack doit équilibrer : **vélocité du fondateur**, **typé strict end-to-end**, **performance des services backend**, **bibliothèques mûres pour LLM + sécurité**, **portabilité edge agent**.

## Drivers de décision

- D1 : le fondateur est **fluent TS + Python**, intermédiaire Go (consultant cyber + master Guardia avec Policy-as-Code Rego/Ansible)
- D2 : ratio postes / SOC analyst critique pour la marge → backend doit être **performant** (matchmaker / normalizer doivent encaisser 10 K events/s en Y3)
- D3 : edge agent doit être **statique CGO=0** pour packaging .deb/.rpm/.msi sans dépendances système
- D4 : typage end-to-end (client → API → DB) pour réduire les bugs en mode solo
- D5 : écosystème LLM **mûr en Python** (PydanticAI, Instructor, presidio-anonymizer)
- D6 : la v0.1 archivée valide déjà la combo TS+Go+Python sur ~21 kLOC livrés v0.1.0 ; pas de raison de tout réécrire dans 1 langage

## Options considérées

### Option A — Stack 100 % TypeScript (Bun + Hono + Effect-TS + Bun.Native pour le agent)

- ✅ **Cohérence langage** : un seul langage côté dev
- ✅ **Bun rapide** au démarrage et runtime
- ❌ **Edge agent Bun** : Bun.Native compile en binaire mais l'écosystème est immature pour FIM / collecte process / network (besoin de wrap libC)
- ❌ **Écosystème LLM TS** : LangChain.js banni par CLAUDE.md ; il manque un équivalent PydanticAI mature
- ❌ **Performance services hot path** : matchmaker / normalizer sur 10 K events/s en Bun = faisable mais plus risqué que Go natif
- 💰 Coût : effort réécriture LLM/agent + risque débogage edge
- 🔒 Sécurité : moins d'outils mûrs (gosec, govulncheck → équivalents TS sont jeunes)

### Option B — Stack TS frontend + Rust backend (Axum + Tokio + candle pour LLM)

- ✅ Performance optimale + sécurité mémoire
- ✅ Edge agent Rust = idéal
- ❌ Fondateur **non-fluent Rust** → courbe d'apprentissage 3-6 mois, incompatible Sprint 0 dans 6 sem
- ❌ Écosystème LLM Rust **immature** vs Python
- ❌ Drizzle / Better-Auth seraient à remplacer par sqlx/sea-orm + own auth → big rewrite
- 💰 Coût : énorme (6 mois solo → infaisable)

### Option C — Stack TS + Go + Python (la combo v0.1) — ✅ choisie

- ✅ Le fondateur connaît les 3
- ✅ **3 langages, isolation stricte par service** (pas de mixing dans 1 binaire) : permet de choisir le bon outil par tâche
- ✅ TS : surfaces user (Next.js 15, Bun, Hono, tRPC, Better-Auth, Drizzle) — mature, productif
- ✅ Go : services performants (matchmaker, deployer, normalizer, integrations × 12, edge agent) — statique, perf, mTLS facile
- ✅ Python : AI workers (translator, reporter, extractor) — écosystème LLM mûr (PydanticAI, Instructor, presidio, Docling)
- ✅ Validation v0.1 : ~21 kLOC livrés en cette combo, pas de drama technique
- ❌ Cognitive overhead : 3 langages = 3 toolchains, 3 linters, 3 testing frameworks
- 💰 Coût : nul (re-utilisation v0.1 + connaissances acquises)
- 🔒 Sécurité : 3 SAST différents (semgrep TS + gosec + ruff-sec + bandit) = surface élargie mais chacune mature

### Option D — Stack TS + Go (sans Python, LLM via API HTTP générique)

- ✅ Réduit à 2 langages
- ❌ Perd PydanticAI, Instructor, presidio (équivalents Go sont médiocres)
- ❌ Docling (extracteur PDF) n'a pas d'équivalent Go natif
- ❌ Ajoute du friction sur le translator / reporter

## Décision

**Option C choisie : TypeScript + Go + Python, isolation stricte par service.**

Stack figée pour v0.2 :

| Couche | Stack |
|---|---|
| Surfaces user (landing, dashboard, portal) | Next.js 15 + Tailwind v4 + React 19 RC + Server Actions |
| API Gateway | **Bun + Hono + tRPC + Better-Auth + Drizzle + Zod** |
| CLI interne (SOC) | Bun single binary |
| Services métier (matchmaker, deployer, normalizer, integrations × 12) | **Go hexagonal · CGO=0 · Echo / chi** |
| Edge agent (Lin/Win/Mac) | **Go statique CGO=0 + systemd + nfpm** |
| AI workers (translator, reporter, extractor) | **Python 3.13 + PydanticAI + Instructor + presidio + Docling** |
| Bus événements | NATS JetStream 2.10 typé Zod (TS) + Pydantic (Python) + tygo (Go) |
| Persistance | Postgres 17 + pgvector · ClickHouse 24.8 · Redis 7 · S3 OVH |

**Anti-tools forbidden** (sans nouvel ADR) : LangChain·LangChain.js, Temporal, Neo4j, Kafka, Elasticsearch, MongoDB, HashiCorp Sentinel, CrewAI/AutoGen/DSPy, Anthropic Agent SDK direct.

## Conséquences

- ✅ **Réutilisation v0.1** : `packages/messaging`, `packages/db`, `agents/common`, `services/extractor` pourront être restaurés depuis l'archive et adaptés
- ✅ **Stack mature** : chaque brique a déjà été testée en prod par d'autres (Bun + Hono + tRPC en B2B SaaS, Go pour services réseau, PydanticAI chez plusieurs startups)
- ✅ **Sécurité full-strict possible** : SAST mûr pour chaque langage (semgrep TS, gosec, bandit + ruff-sec Python)
- ⚠️ **Dette acceptée** : 3 toolchains à maintenir (pnpm + go.work + uv) ; mitigé par Turbo monorepo + go workspace + uv workspace + 1 seul `.github/workflows/ci.yml` orchestré
- ⚠️ **Onboarding équipe** plus complexe (Y2) ; mitigé en spécialisant les recrues (1 dev TS, 1 dev Go, 1 dev Python)
- 🔁 **Réversibilité** : Difficile (One-way door). Un changement de stack coûterait 3-6 mois de réécriture.

## Suivi

- **Date de revue** : 2027-05-19 (12 mois)
- **Métrique de validation** : ratio bugs critiques / kLOC ≤ 0.5 ; vélocité Sprint stable (10-15 stories Must/sprint) ; CI verte sur les 3 toolchains
- **Détection si décision mauvaise** : si vélocité &lt; 5 stories/sprint pour cause d'overhead 3-langages, OU si recrutement Y2 bloqué faute de candidats polyglottes → reconsidérer l'isolation TS+Go uniquement (différer Python).

## Références

- v0.1 archive : `git show archive-v0.1.0-grc-pivot:CLAUDE.md`
- STATUS.md v0.1 : ~21 kLOC TS+Go+Python livrés
- ADR amendé : v0.1 ADR 003 (Stack decision) — superseded par celui-ci
