# Egide — Current status

**Phase**: M6 → M7 transition — edge agent foundation Phase 0 livrée 2026-05-16.
**Date**: 2026-05-16

## v0.1.0 milestone

- **Tag `v0.1.0`** cut and pushed to GitHub `kaimololi7/egide` (still
  private — open-sourcing decision pending, see open questions below).
- **9 OCI images published** to `ghcr.io/kaimololi7/*` via the
  `release.yml` GitHub Actions pipeline:
  - `egide-validator`, `egide-pipeline`, `egide-datalake`,
    `egide-compiler`, `egide-extractor`, `egide-orchestrator`,
    `egide-edge-agent`, `egide-api`, `egide-web`
- **CI green** on all 10 workspaces (10 × typecheck + 10 × lint + Go
  tests + 113 Python tests passing).
- **CI/release pipeline stable** after ~12 fix(ci) commits debugging
  semgrep + osv-scanner v2 + golangci-lint + biome config + ghcr
  registry path + Dockerfile Go base.

## What is in this repo right now

- Working multi-language application (TS + Go + Python) totalling
  **~21.5 kLOC** of source (excluding tests). All sprints M0–M5 livrés ;
  M5–6 follow-ups (RLS, Helm, providers, Better-Auth, NatsClient,
  agents/common tests, landing UX) livrés ; **Batch U**
  (service-account auth + SSE NATS subscribe + OSCAL SSP export +
  real LLM drafting via `/v1/llm/complete`) livré et **commité** le
  2026-05-07.
- Monorepo structure: `apps/` (api, cli, landing, web — 4 apps),
  `services/` (validator, compiler, pipeline, datalake, extractor — 5),
  `agents/` (common, compliance, orchestrator), `edge/agent`,
  `packages/` (db, llm-router, messaging, oscal, policy-targets, ui — 6),
  `ontologies/` (10 clusters), `deploy/` (docker compose + Helm chart
  with 5 vendored deps), `docs/` (18 ADRs + threat models + tutorials),
  `scripts/e2e-demo.sh`.
- Root manifests: `package.json` (pnpm workspace), `pnpm-workspace.yaml`,
  `turbo.json`, `go.work`, `pyproject.toml` (uv workspace),
  `.gitleaks.toml`, `osv-scanner.toml`, `.dockerignore`.
- 10 Dockerfiles (one per service + apps).
- License: AGPL-3.0-only (`LICENSE`) + commercial placeholder (`LICENSE-COMMERCIAL.md`).
- **18 ADRs gravé** (cf. `docs/adr/`):
  - 001 Foundation (positioning, audience, scope)
  - 002 Licensing (AGPL + commercial dual)
  - 003 Stack (TS + Go + Python) — *amended 2026-05-05*
  - 004 Multi-LLM router with degraded mode — *amended 2026-05-05*
  - 005 Policy-as-Code multi-target — *MVP scope reduction 2026-05-05*
  - 006 Graph persistence (PG recursive CTE + JSONB)
  - 007 RAG normative (pgvector)
  - 008 Job queue (NATS JetStream from M1)
  - 009 Eval framework (custom pytest, Inspect AI later)
  - 010 Approval workflow primitives
  - 011 Agent strategy (super-agent + PydanticAI)
  - 012 Terminology (agents / AI workers / collectors)
  - 013 MVP persona (technical staff + operational RSSI)
  - 014 Security by design (OWASP Web + LLM Top 10)
  - 015 Architectural principles (hexagonal selective + DDD + 12-factor)
  - 016 Secure SDLC (full-strict from M1)
  - 017 Front-end identity and design system
  - **018 Marketing split into apps/landing (static export) — closes M6 open question**
  - **019 Edge agent — Go binary, mTLS, posture + gated enforcement (2026-05-16)**
- Architecture, roadmap (recalibrated to 18-24 months), editions matrix,
  migration plan, Intent IR spec, security overview, architecture
  principles guide, threat model template, design system reference,
  landing page blueprint, dashboard blueprint.
- 10 ontology clusters migrated from `process-pyramid` (~2 250 lines YAML).
- Drizzle DB schema with **3 migrations** (initial + better_auth + RLS)
  + reversible down scripts.
- 18 Claude Code skills + 4 threat models in `docs/threat-models/`.

## What lands in v0.1.0 (delivered + committed)

### Backend services (all built, tested, dockerized)

- **services/validator (Go, 1.9 kLOC)** — hexagonal, 25 deterministic
  rules, Echo HTTP, pgx Postgres, RAG search endpoint.
- **services/compiler (Go, 2.0 kLOC)** — Rego target with 5 production
  controls (db_backup, encryption_at_rest, access_logging, mfa_enforcement,
  network_egress) + Ansible target with Molecule scenarios.
- **services/extractor (Python, 0.9 kLOC)** — Docling + pypdf + docx +
  MarkItDown + dispatch + ingest_ontologies pgvector bootstrap.
- **services/{pipeline,datalake} (Go)** — scaffolds for M7+ refactor.
- **edge/agent (Go)** — scaffold for M7+ refactor.

### Apps (all built and dockerized)

- **apps/api (Bun + Hono + tRPC + Better-Auth, 2.2 kLOC)** — 5 bounded
  context routers (pyramid, compilation, compliance, audit, governance)
  + REST `/v1/llm/complete` for service-to-service LLM calls + health
  + service-account auth (Authorization: Bearer + X-Egide-Tenant-Id).
- **apps/web (Next.js 15 + Tailwind v4, 4.8 kLOC)** — full landing
  (7 sections per blueprint) + dashboard skeleton + marketing pages
  (10 routes) + SSE `/api/pyramid-progress/[id]` subscribing to NATS
  `egide.v1.pyramid.progress` with synthetic fallback.
- **apps/landing (separate marketing app)** — landing isolated from
  the dashboard for build leanness.
- **apps/cli (Bun-built egide CLI, 0.7 kLOC)** — auth/ping/pyramid/
  compile/approval subcommands.

### AI workers (Python, 2.2 kLOC)

- **agents/common** — PydanticAI + Instructor + CircuitBreaker (ported
  from aegis) + LLMRouterClient + audit + hallucination guard. 27 tests.
- **agents/compliance** — multi-step super-agent (cf. ADR 011 Strategy B)
  with 5 tools: classify_chunk, draft_policy, gap_analysis, search_anchors,
  validate.
- **agents/orchestrator** — deterministic state machine + dual NATS
  consumer driving the full J1 pipeline (CLASSIFYING → ANCHORING →
  DRAFTING → VALIDATING → STORING → DONE) with progress events.

### Packages (TS, ~5 kLOC)

- **@egide/ui** — design system tokens + 8 signature components
  (AnchorChip, CascadeNode, EvidenceChain, ApprovalTrail, ImpactDiff,
  FrameworkMatrix, TraceBreadcrumb, RegoSyntax).
- **@egide/llm-router** — multi-provider router with audit, budget,
  rate limit, PII scrubbing + Ollama/Anthropic/Mistral implementations.
- **@egide/messaging** — typed NATS JetStream client with Zod payloads.
- **@egide/oscal** — minimal NIST OSCAL 1.1.x SSP serializer
  (`audit.exportOSCAL` reads pyramid_versions.graph_snapshot and emits
  signed SSP JSON).
- **@egide/policy-targets** — types for compiler artifacts.
- **@egide/db** — Drizzle schema + 3 migrations.

### J1 end-to-end pipeline (real, not stubbed)

1. **Drop docs** : `compliance.requestUpload` returns a real S3 signed
   PUT URL (tenant-scoped key) via `@aws-sdk/s3-request-presigner`.
2. **Extract** : extractor service parses PDF/Word/MD, publishes
   `egide.v1.extractor.completed`.
3. **Classify + Anchor** : orchestrator consumes, calls `services/validator`
   `/v1/rag/search` per chunk to resolve real pgvector anchors.
4. **Draft** : real LLM call to `apps/api /v1/llm/complete` (service-
   account auth, scope `llm:complete`) when `EGIDE_AI_MODE != template_only` ;
   fallback to cluster-grouped templated drafts otherwise.
5. **Validate** : HTTP to validator (25 deterministic rules in Go).
6. **Persist** : HTTP to `apps/api /trpc/v1.pyramid.persist` (service-
   account, scope `pyramid:persist`) with idempotent content_hash check
   + audit_logs entry.
7. **Compile** : Rego or Ansible bundle ready for download.
8. **Progress** : every phase publishes to `egide.v1.pyramid.progress` ;
   web SSE filters by pyramid_id and streams to client live.

### Security baseline

- 18 ADRs published, OWASP Web Top 10 + LLM Top 10 mapped to controls.
- 4 threat models (multi-tenant-isolation, api-gateway, llm-router,
  README template).
- Full-strict CI: lint + typecheck + tests + semgrep + gosec + ruff-sec
  + bandit + gitleaks + osv-scanner + trivy + license audit + SBOM.
- `release.yml` pipeline producing 9 OCI images per tag.
- PG RLS enforced on all tenant-scoped tables.
- Service-account auth with Ed25519-token-hash + scopes + tenant
  allow-list (cf. `apps/api/src/middleware/tenant.ts`).

## What is still scaffold or deferred

- **Real PydanticAI tool wiring** in `agents/compliance` — the 5 tools
  exist but the super-agent doesn't run them in production yet. The
  orchestrator currently calls `/v1/llm/complete` with a single-shot
  prompt rather than orchestrating tool use. Real tool-loop ships at M7.
- **Per-tenant BYOK LLM keys** — at MVP all providers use server env
  keys ; the `tenants.aiConfigEncrypted` field exists but decryption
  pipeline is M5+.
- **Continuous compliance / drift detection (J4)** — pipeline service
  scaffolded only.
- **Auditor view (J5)** — partial : OSCAL export works, comments + share
  links pending.
- **Edge agent posture collection** — Phase 0 (architectural lock) livrée
  2026-05-16 : ADR 019 + threat-model `edge-agent.md` figent le périmètre
  (Linux-first, mTLS, Ed25519 signed commands, executor gated by
  approval_requests, packaging nfpm). Phases 1-4 cf. ADR 019 §
  Implementation plan. Le code dans `edge/agent/cmd/server/main.go`
  reste un scaffold de 12 lignes jusqu'à Phase 1.
- **Directive signature wizard (J6)** — Enterprise feature, M17+.
- **Apply Ansible real (J9)** — Enterprise feature, M17+.

## Open questions for M6 / M7

1. **Open-source the repo** — pitch is « 18 ADRs publicly tracked » but
   the repo is still private at `kaimololi7/egide`. Each day private
   forfeits Show HN / r/sysadmin discoverability. Decide before tag
   `v0.2.0`.
2. **Trademark "Egide" / "Égide" in EU** — still pending. Required
   before public release if we want to defend the brand. Estimated
   cost ~€1 200 via INPI direct (FR + EU class 9 + 42).
3. **Repo owner** — `kaimololi7/` is personal ; transfer to an org
   `egide-io/egide` before M9 if we want a credible commercial face.
4. ~~**`apps/landing` separation**~~ — **closed by ADR 018**
   (2026-05-07) : keep static `apps/landing` separate from
   `apps/web` server-runtime. Anti-drift via `@egide/ui` shared
   primitives + paired-PR review.

## Decisions taken (2026-05-05)

Beyond the original ADR set, the following have been gravé:

- **MVP persona** (cf. ADR 013): technical staff "forced" into GRC +
  operational RSSI of PME/ETI 50-500. NOT the quality manager. NOT the
  political CISO.
- **Stack additions**: NATS JetStream (M1, not M5+), pgvector (M1),
  PydanticAI + Instructor (replaces direct Anthropic SDK port from aegis),
  Better-Auth (replaces Supabase as default), Docling (replaces
  Unstructured as primary).
- **Compiler MVP**: Rego only (Ansible deferred to M6).
- **Architecture**: hexagonal selective (strict on validator + compiler,
  ports & adapters elsewhere, Next.js conventions on web).
- **Security**: full-strict SDLC from M1 (cosign + SBOM + SAST + SCA
  bloquants), threat model per non-trivial feature, OWASP Web + LLM
  Top 10 mapping mandatory.
- **Roadmap**: recalibrated to MVP at M5-M6, public release at M6, first
  paying customer at M9-M10, 5-10 customers at M18-M24 (vs original
  M3 MVP / M12 5-10 customers).

## Anti-tools forbidden (cf. CLAUDE.md)

- LangChain / LangChain.js (PydanticAI replaces)
- Temporal (NATS suffices for solo)
- Neo4j (PG recursive CTE suffices)
- Kafka / Redpanda (NATS suffices)
- Elasticsearch (PG tsvector + pgvector replace)
- MongoDB
- HashiCorp Sentinel (BSL ; CloudFormation Guard / regula instead)
- CrewAI / AutoGen / DSPy
- Anthropic Agent SDK (locks to Claude)

## M1 sprint S1 progress (2026-05-05)

### Done

- ✅ `.github/workflows/ci.yml` with full-strict SDLC pipeline (lint
  TS+Go+Python, typecheck, tests, semgrep, gosec, ruff-sec, bandit,
  gitleaks, osv-scanner, trivy fs, helm lint, syft SBOM).
- ✅ `.github/PULL_REQUEST_TEMPLATE.md` with OWASP Web + LLM + architecture
  + front-end checklists.
- ✅ `SECURITY.md` (responsible disclosure + 90-day policy).
- ✅ `CONTRIBUTING.md` (DCO, branches, threat-model requirement).
- ✅ `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1).
- ✅ Empty Go modules (`services/{validator,compiler,pipeline,datalake}` +
  `edge/agent`) — `go work sync` passes.
- ✅ Empty Python packages (`services/extractor` + `agents/{common,
  compliance,orchestrator}`) — `uv sync` ready when uv installed.
- ✅ `deploy/docker/compose.yaml` with PG+pgvector + ClickHouse + Redis +
  NATS JetStream + MinIO ; Ollama and OTel collector profile-gated.
- ✅ `deploy/docker/postgres-init/01-extensions.sql` (pgvector, pg_trgm,
  pg_stat_statements, pgcrypto).
- ✅ `deploy/scripts/init-db-rls.sql` skeleton.
- ✅ `packages/ui/` workspace with `tokens.css` (full design system per
  ADR 017) + `base.css` + `README.md`.
- ✅ `docs/threat-models/multi-tenant-isolation.md`,
  `api-gateway.md`, `llm-router.md` (3 STRIDE models per ADR 016).
- ✅ `packages/llm-router/` scaffold — `LLMProvider` interface, typed
  errors, router (budget + rate limit + privacy_mode + audit), PII
  scrubber, edition gating, 3 provider stubs (Ollama, Anthropic,
  Mistral). Typecheck + lint green.
- ✅ `packages/messaging/` scaffold — typed NATS subjects (12 subjects
  with Zod schemas), 4 stream definitions, NatsClient skeleton.
  Typecheck + lint green.
- ✅ `apps/api/` scaffold — Bun + Hono + tRPC + secure-headers + CORS +
  pino logger with PII redaction + 5 bounded context routers under v1
  namespace + health/ready/version endpoints. Typecheck + lint green.

### Verified

- `pnpm typecheck` ✅ all 5 workspaces pass
- `pnpm lint` ✅ all 5 workspaces pass
- `go work sync` ✅ all 5 modules registered

## M4-M5 sprint (2026-05-15)

### Done

- ✅ **Compiler service** (`services/compiler/`) — Go hexagonal, port 8003.
  - Domain: `Intent` IR types (5 layers, anchors, fixtures, severity).
  - Generator: Intent IR → Rego via `text/template`. Imports `rego.v1`, METADATA annotations, `allow` + `violation` rules.
  - 5 built-in controls: C01 db.backup, C02 storage.encryption, C03 logging.access, C04 iam.mfa, C05 network.egress. Each with ISO 27001:2022 + NIS2 anchors + 3-5 test fixtures.
  - Application layer: `CompileUseCase`, `CompileTestUseCase`.
  - HTTP handler (Echo v4): `POST /v1/compile`, `POST /v1/compile/test`, `GET /v1/intents`, `GET /healthz`.
  - Pure-Go fixture evaluator (no OPA binary). `go build ./...` + `go test` — all green.

- ✅ **tRPC compilation router** (`apps/api/src/contexts/compilation/router.ts`) — 3 procedures: `listIntents`, `compile`, `compileTest`. Proxies to `COMPILER_URL`.

- ✅ **CLI compile commands** (`apps/cli/src/commands/compile.ts`):
  - `egide compile rego <intent-id>` — writes `.rego` or stdout.
  - `egide compile test <intent-id>` — renders fixture pass/fail table.
  - `egide compile list` — offline fallback with 5 built-ins.

- ✅ **`CompiledArtifact` component** (`apps/web/src/components/CompiledArtifact.tsx`) — ADR 017 signature component. shiki Rego syntax highlighting, 32px rows, `<AnchorChip>`, `<DecisionBadge>`, fixture results table.

- ✅ **Compile dashboard page** (`apps/web/src/app/(dashboard)/compile/page.tsx`) — intent selector, compile + run-fixtures buttons, `CompiledArtifact` viewer.

- ✅ **Eval extension** (50 clf + 10 gen + 15 coh fixtures):
  - 50 classification fixtures (6 annotated `xfail_heuristic: true` — French/ambiguous, require LLM).
  - 10 generation fixtures (`expect_contains` / `expect_not_contains` on Rego output).
  - 15 coherence fixtures with Python fallback validator (11 rules covered).
  - **Test results: 81 passed, 10 skipped, 6 xfailed — 0 failures.**

- ✅ **Validator unit tests** (`services/validator/internal/rules/rules_test.go`) — 77 test cases (27 top-level + 50 sub-tests) covering all 25 rules. Each rule has `pass` + `fail` fixtures ; `TestAll_ValidGraphPassesAllRules` regression-guards the canonical valid graph. `go test ./internal/rules/... -count=1` ✅.

### Verified

- `go build ./... && go test ./internal/generators/rego/...` ✅ compiler
- `go build ./... && go test ./internal/rules/...` ✅ validator (77 tests)
- `pnpm typecheck` ✅ apps/api, apps/cli, apps/web
- `uv run pytest tests/eval/ -q` ✅ 81 passed, 10 skipped, 6 xfailed

## Sprint M5-M6 (2026-05-15) — Persistence + Helm

### Done

- ✅ **Drizzle migrations** (`packages/db/drizzle/`):
  - `0002_better_auth.sql` + down — Better-Auth tables (account, session, verification, rate_limit) + patches `users` (email_verified, image, updated_at).
  - `0003_rls.sql` + down — RLS policies on 15 tenant-scoped tables. `egide_current_tenant()` helper reading `current_setting('egide.current_tenant_id')`. Roles `egide_app` (RLS-enforced) and `egide_admin` (BYPASSRLS for migrations).
  - `deploy/scripts/init-db-rls.sql` simplifié pour pointer vers `0003_rls.sql`.

- ✅ **RLS coverage** — 15 tables enforced (tenants, users, licenses, pyramids, pyramid_versions, mutations, directives, intents, compiled_artifacts, llm_calls, evidence_blobs, audit_logs, integrations, kpi_actuals, approval_requests). `ontology_chunks` global. Better-Auth tables hors RLS.

- ✅ **Helm chart** (`deploy/helm/`) :
  - `Chart.yaml` v0.1.0, AGPL-3.0-only.
  - `values.yaml` — défauts souverains : NetworkPolicy on, runAsNonRoot, readOnlyRootFilesystem, drop ALL caps, registres EU only.
  - `templates/_helpers.tpl` — labels/selectors/image helpers.
  - `templates/NOTES.txt` — pre-install fail si `auth.secret` vide/<32 chars ou `global.edition` invalide.
  - `templates/secret.yaml` — assemble `BETTER_AUTH_SECRET` + URLs DB/Redis/NATS + clés LLM.
  - `templates/api-deployment.yaml` — Deployment + Service api hardcés (liveness/readiness `/health`).
  - `templates/serviceaccount.yaml` — `automountServiceAccountToken: false`.
  - `helm lint` ✅ ; `helm template` rend Deployment + Service + Secret + ServiceAccount.

- ✅ **Confirmé déjà fait dans sprints précédents** :
  - **Better-Auth wiring** : `apps/api/src/auth.ts` (Postgres adapter, argon2id, secure cookies, rate-limit), `server.ts` monte `/api/auth/*`, `trpc.ts` expose `protectedProcedure`/`adminProcedure`.
  - **LLM providers** : `ollama.ts` (245 LOC), `anthropic.ts` (358 LOC), `mistral.ts` (368 LOC) — implémentations réelles, no stubs.
  - **NatsClient** (`packages/messaging/src/client.ts`, 256 LOC) — connect/publish/consume + Zod + JetStream + DLQ.

### Verified

- `helm lint deploy/helm` ✅
- `helm template egide deploy/helm` ✅
- `pnpm typecheck` ✅ apps/api, packages/llm-router, packages/messaging
- `go build ./... && go test ./internal/rules/...` ✅ validator (77 tests)
- `go build && go test ./internal/generators/rego/...` ✅ compiler

### Remaining

- ~~Templates Helm pour `validator`, `compiler`, `extractor`, `web`~~ ✅ (5 deployments + ingress + networkpolicy + PDB)
- ~~Subcharts dependencies (postgresql, redis, nats, minio)~~ ✅ (5 pinned in `Chart.yaml`)
- ~~post-install Job pour appliquer la migration RLS~~ ✅ (`templates/migrations-job.yaml`, post-install/upgrade hook, sépare `DATABASE_URL` egide_app de `PG_ADMIN_URL` BYPASSRLS)
- ~~DB lookup réel dans `apps/api/src/middleware/tenant.ts`~~ ✅ (Drizzle `db.query.users.findFirst`)
- Drizzle Better-Auth adapter (au lieu du Pool brut) — optionnel
- Ingress + TLS template + NetworkPolicy templates ✅

### Sprint Batch U (2026-05-06) — service-account auth + SSE NATS + OSCAL + real LLM drafting

- ✅ **Service-account auth** (`apps/api/src/middleware/tenant.ts` +
  `trpc.ts`) :
  - `EGIDE_SERVICE_TOKENS` JSON env (label, sha256 tokenHash, scopes,
    allowedTenants) ; tokens never stored in DB.
  - `Authorization: Bearer` + `X-Egide-Tenant-Id` header pattern,
    timing-safe hash compare, fail-closed on parse error.
  - `serviceProcedure(scope)` wrapper for tRPC + `authenticateServiceAccount()`
    helper for direct Hono routes.
  - `EGIDE_SYSTEM_USER_ID` (default `0…beef`) used as `created_by` when
    a service account writes (FK preserved). Seeded by
    `deploy/scripts/seed-system-user.sql`.
  - `pyramid.persist` now `serviceProcedure("pyramid:persist")`.

- ✅ **Web SSE → NATS `egide.v1.pyramid.progress`**
  (`apps/web/src/app/api/pyramid-progress/[id]/route.ts` +
  `apps/web/src/lib/nats.ts`) :
  - Singleton NATS connection (Node runtime, edge-incompatible by design).
  - Ephemeral JetStream consumer on the EVENTS stream, deliver-all replay,
    auto-cleanup after 60s of inactivity.
  - Frame filter by `pyramid_id` ; terminates on `DONE`/`FAILED` ;
    heartbeat 15s ; overall timeout 5min ; abort cleanup.
  - Synthetic-phase fallback when NATS is unreachable (dev mode).

- ✅ **OSCAL SSP serializer** (`packages/oscal/`) :
  - Pure-function `serializePyramidToSSP()` producing valid OSCAL 1.1.2
    `system-security-plan` shape (deterministic UUIDs, framework → profile
    href mapping, components/by-policy + implemented-requirements/by-anchor).
  - 3 Vitest cases passing.
  - `audit.exportOSCAL` no longer a stub: returns `{ ssp, meta }` and writes
    `audit_logs` entry. Tenant-scoped lookup ; FK-safe.

- ✅ **`POST /v1/llm/complete`** (`apps/api/src/contexts/llm/routes.ts`) :
  - Direct Hono route (not tRPC) for service-account workers.
  - Scope `llm:complete` enforced ; provider selection env-driven
    (Ollama / Anthropic / Mistral) ; 503 in `template_only`.
  - Per-call audit row in `llm_calls` (success + failure paths).
  - Returns `{content, tool_uses, usage, cache_hit, est_cost_micro_usd,
    latency_ms, finish_reason, provider, model}`.

- ✅ **Real LLM drafting** in `agents/orchestrator/.../worker.py` :
  - `_phase_drafting` calls `/v1/llm/complete` per anchor cluster when
    `EGIDE_LLM_ENABLED=1` + `EGIDE_ORCHESTRATOR_TOKEN` set.
  - JSON-only contract from the model ; cited anchors re-attached
    machine-side (Q01 hallucination guard preserved).
  - Per-cluster fallback to deterministic template on HTTP / parse error.

- ✅ **Worker auth wired** : orchestrator now sends `Authorization: Bearer`
  + `X-Egide-Tenant-Id` on `/trpc/v1.pyramid.persist` so the API can
  authenticate it as a service account.

### Verified

- `pnpm --filter @egide/api typecheck` ✅
- `pnpm --filter @egide/web typecheck` ✅
- `pnpm --filter @egide/oscal typecheck` + `vitest` ✅ (3/3)
- `pnpm --filter @egide/llm-router typecheck` ✅
- `uv run pytest tests/eval/runners/test_j1_state_machine.py` ✅ (10/10)
- `uv run mypy agents/orchestrator/src` ✅ on new code (1 pre-existing
  unused `# type: ignore` warning at line 68, unrelated)

### Sprint M5-M6 follow-ups (2026-05-15)

- ✅ **Landing UX sprint** : 7 leviers (cascade cliquable hash-driven, install one-liner + cosign badge, LiveStatus GitHub API ISR 1h, TerminalReplay one-shot + bouton replay, OG/favicon/apple-icon dynamiques `next/og`, footer cosign verify + PGP, ShowMeTheCode hashchange listener).
- ✅ **agents/common tests** (`agents/common/tests/`) : 27 tests pytest async — `CircuitBreaker` state machine (CLOSED→OPEN→HALF_OPEN avec timeout + reset failure-count + concurrent calls), `HallucinationGuard` Q01 (extract regex 6 frameworks + verify lookup async), `errors` (codes uniques + retryable invariants), `audit` (AuditContext/Wrapper). `uv run pytest` ✅ 27/27.
- ✅ **Compiler test fix** : double `package` declaration in `services/compiler/internal/generators/rego/generator_test.go` corrigé. `go test ./...` ✅.

### Sprint M6 (2026-05-07) — v0.1.0 release + closure of pending scaffolds

- ✅ **Release pipeline** stabilized after ~12 fix(ci) iterations
  (semgrep + osv-scanner v2 + golangci-lint + biome + ghcr registry path).
  9 OCI images pushed to `ghcr.io/kaimololi7/*` on every tag.
- ✅ **Tag `v0.1.0`** cut and published.
- ✅ **Service-account auth** in `apps/api` — bearer token middleware
  with sha256 hash validation, scope check, tenant allow-list.
  `serviceProcedure(scope)` + `seed-system-user.sql` for FK targets.
- ✅ **Web SSE → NATS subscribe** — `apps/web/src/app/api/pyramid-progress/[id]/route.ts`
  uses `nats` lib with ephemeral JetStream consumer, filter by pyramid_id,
  heartbeat every 15s, 5min idle timeout, synthetic fallback on connect failure.
- ✅ **OSCAL minimal SSP export** — `audit.exportOSCAL` produces NIST
  OSCAL 1.1.x JSON via `@egide/oscal serializePyramidToSSP`. Audit
  trail entry written. Tenant-isolated lookup.
- ✅ **Real LLM drafting** — `apps/api /v1/llm/complete` REST route
  (service-account auth, scope `llm:complete`) selects provider from
  env (Ollama if `EGIDE_AI_MODE=local`, else Anthropic/Mistral if keys
  set). Orchestrator `_phase_drafting` calls it per anchor cluster ;
  falls back to templated draft on any failure.
- ✅ **`pyramid.persist` migrated to `serviceProcedure("pyramid:persist")`**
  — orchestrator can write through the API gateway via service-account
  bearer + X-Egide-Tenant-Id header.
- ✅ **Ruff format pass** — uniformized Python style across orchestrator
  + agents + tests. CI `astral-sh/setup-uv@v6` with caching.

### Verified for v0.1.0

- `pnpm typecheck` ✅ all 10 workspaces
- `pnpm lint` ✅ all 10 workspaces
- `go test ./...` ✅ validator (25 rules) + compiler (Rego + Ansible)
- `uv run pytest` ✅ 113 passed, 10 skipped, 6 xfailed
- `git status` ✅ clean
- `release.yml` ✅ 9 OCI images on each tag

### Sprint M6-M7 (2026-05-16) — Edge agent Phase 0 (architectural lock)

#### Context

Le directory `edge/agent/` était un scaffold de 12 lignes
(`edge/agent/cmd/server/main.go`) sans transport, sans collecteur, sans
service système. La matière première (~2 896 LOC Go fonctionnels +
~1 200 LOC d'ingest réutilisable) existe dans
`~/projects/aegis-platform/edge/endpoint-agent/` et `services/intake/`.

Avant de coder, cf. ADR 014 § 1-8 et ADR 016 (full-strict from M1), un
threat-model et un ADR figent le périmètre. Phase 0 livre exactement
ça (aucune ligne de code Go modifiée).

#### Done

- ✅ **ADR 019 — Edge agent: Go binary, mTLS, posture + gated
  enforcement** (`docs/adr/019-edge-agent.md`, ~450 lignes) :
  - **Decision 1** : Go statique, CGO_ENABLED=0, matrice
    {linux/amd64, linux/arm64}.
  - **Decision 2** : périmètre MVP — posture + FIM + process + network
    + heartbeat + buffer offline ; executor gated. **Anti-scope** : pas
    de Sigma/kill-chain/threat-intel (reste dans aegis), pas de Windows/
    macOS au MVP, pas d'eBPF, pas d'auto-update, pas de `shell_exec` ni
    `isolate_network`.
  - **Decision 3** : edge-gateway = module de `services/pipeline`
    pour le MVP (split en binaire séparé reporté à la première demande
    client de scaling indépendant).
  - **Decision 4** : mTLS TLS 1.3, jamais d'API key (refactor du
    transport aegis durant le port).
  - **Decision 5** : single Egide root CA → per-tenant intermediates →
    per-agent leaf 90 j. Customer-held root CA = Enterprise M13+.
  - **Decision 6** : Ed25519 per-tenant signing keys ; canonical JSON
    payload avec nonce + expiry + approval_id ; agent rejette tout
    écart.
  - **Decision 7** : action allow-list compile-time = {ping,
    posture_scan_now, kill_process, quarantine_file,
    apply_ansible_playbook} ; approval_requests obligatoire pour les 3
    dernières ; dry-run par défaut.
  - **Decision 8** : packaging nfpm → `.deb` + `.rpm` + `.tar.gz`,
    systemd unit hardenée (NoNewPrivileges, ProtectSystem=strict,
    SystemCallFilter=@system-service, MemoryDenyWriteExecute), sysusers
    `egide-agent`.
  - **Decision 9** : 2 nouvelles tables Drizzle (`edge_agents` avec
    fingerprint hardware-rooted + cert pinning + posture score ;
    `command_dispatches` avec signed payload + one-shot retrieval
    token + ACK). RLS sur les deux.
    `approval_requests.entityType` étendu à `'command_dispatch'`.
  - **Decision 10** : finding-handler dans `apps/api` qui matche
    `compliance.findings` ↔ `intents` via `candidate_anchors`. Closes
    the "cascade reaches the host" loop (CLAUDE.md § non-negotiable
    principle 1).
  - **Implementation plan** : Phase 1 (port + ingest, 2-3 sem.) →
    Phase 2 (packaging Linux, 2-3 sem.) → Phase 3 (executor + approval,
    4-6 sem.) → Phase 4 (eBPF / auto-update / Windows-macOS, post-M9
    sur demande client).

- ✅ **Threat model `docs/threat-models/edge-agent.md`** (~280 lignes)
  STRIDE complet sur l'agent, l'edge-gateway, le command-dispatcher :
  - Assets identifiés (binaire, clés mTLS, clé publique tenant,
    télémétrie, payload signé, quarantine vault, hôte client).
  - Trust boundaries (host root vs `egide-agent` user, agent vs
    gateway, server vs host).
  - STRIDE catégorie par catégorie : spoofing (cert pinning,
    fingerprint hardware-rooted, one-shot enrolment) ; tampering
    (chattr +i, self-SHA, HMAC sur buffer) ; repudiation (chaîne
    approval ↔ dispatch ↔ ACK, prevHash) ; info disclosure (per-tenant
    scrub, tenant-prefixed subjects) ; DoS (per-agent rate-limit +
    buffer cap) ; **EoP** (executor allow-list compile-time, deny-list
    pour kill/quarantine, pid <= 1 refusé).
  - 12 mitigations table avec mapping fichier ↔ vérification (test
    unitaire, fixture eval, intégration).
  - 3 risques résiduels acceptés explicitement (rootkit kernel,
    compromission clé tenant côté Egide staff jusqu'à M13, timing
    side-channel).
  - 4 questions ouvertes adressées par l'ADR 019.

#### Pas fait (= Phase 1+)

- Aucun code Go modifié dans `edge/agent/` ni `services/pipeline/`.
  Le port d'aegis est explicitement Phase 1.
- Aucune migration Drizzle `0004_edge_agent.sql` créée. Phase 1.
- Aucun fichier nfpm.yaml ni systemd unit. Phase 2.
- Aucun finding-handler dans `apps/api`. Phase 1 (mini) puis
  Phase 3 (full).

#### Verified

- `docs/adr/019-edge-agent.md` créé, ~450 lignes, ADR 018 → 019 dans
  l'index `STATUS.md` + `CLAUDE.md` à mettre à jour.
- `docs/threat-models/edge-agent.md` créé, conforme au template
  `docs/threat-models/README.md`.
- `docs/threat-models/README.md:131` listait déjà `edge-agent.md`
  comme attendu M7+ — la case est cochée en avance.
- Aucun secret, aucun chemin sensible commit (gitleaks blanc).

## How to use this repo today

Future Claude Code sessions should:

1. Open this `STATUS.md` for current phase + delivered scope.
2. Read `CLAUDE.md` for principles, terminology, security rules.
3. Read the relevant ADR before touching a service (18 ADRs).
4. Read `docs/architecture-principles.md` before writing code.
5. Read `docs/security.md` before any security-relevant change.
6. Consult `docs/migration.md` for "where does X come from".
7. Update this `STATUS.md` whenever a phase completes.

## Local dev quick-reference

```bash
# Boot stack
docker compose -f deploy/docker/compose.yaml up -d

# Apply DB schema + RLS + system user seed
psql $POSTGRES_URL -f packages/db/drizzle/0001_initial.sql
psql $POSTGRES_URL -f packages/db/drizzle/0002_better_auth.sql
psql $POSTGRES_URL -f packages/db/drizzle/0003_rls.sql
psql $POSTGRES_URL -f deploy/scripts/seed-system-user.sql

# Generate a service-account token (one-shot, store hash in
# EGIDE_SERVICE_TOKENS, raw token in EGIDE_ORCHESTRATOR_TOKEN)
TOKEN=$(openssl rand -hex 32)
echo "tokenHash: $(echo -n $TOKEN | shasum -a 256 | awk '{print $1}')"

# Run E2E demo
./scripts/e2e-demo.sh           # full pipeline with k3d
./scripts/e2e-demo.sh --no-k3d  # offline OPA eval
```

## Source repositories (frozen, not deleted)

- `~/dev/process-pyramid/` — frontend + ontologies + Python validator. Do
  not commit there. Read-only reference.
- `~/projects/aegis-platform/` — Go services + Python agent framework + edge
  agent. Do not commit there. Read-only reference.

Both remain on disk as a fallback if a migration choice proves wrong.
