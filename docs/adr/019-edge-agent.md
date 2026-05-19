# ADR 019 — Edge agent (`edge/agent`): Go binary, mTLS, posture + gated enforcement

- **Status**: Accepted
- **Date**: 2026-05-16
- **Deciders**: solo founder
- **Refines / depends on**: ADR 003 (stack), ADR 008 (NATS), ADR 010
  (approval workflow), ADR 012 (terminology), ADR 013 (MVP persona), ADR
  014 (security by design), ADR 015 (architecture principles), ADR 016
  (secure SDLC).
- **Cited by**: `docs/threat-models/edge-agent.md`, STATUS.md (M6–M7
  sprint), `docs/roadmap.md` (M7–M9 deliverables).

## Context

The repository ships an `edge/agent/` directory that is currently a
12-line scaffold (`edge/agent/cmd/server/main.go:14-19`). `CLAUDE.md` and
ADR 012 reserve the term **agent** specifically for this binary
deployed on customer hosts — distinct from the Python **AI workers** in
`agents/`. `docs/architecture.md:165-171` describes its intended role :
cross-platform single binary, mTLS to a server-side `edge-gateway`,
posture collection (encryption, MFA at machine level, patch level,
AV/EDR presence), and optional Proxmox / Ansible-inventory reflection.

Two upstream realities make the timing right now :

1. **Aegis Platform reuse**. `~/projects/aegis-platform/edge/endpoint-agent/`
   contains a working endpoint agent (~2 896 LOC of Go, tested) covering
   posture, FIM, process / network collection, threat heuristics with
   MITRE tagging, and a signed-command response executor with Ed25519
   verification. `docs/migration.md:188+` already states the policy:
   "COPY then REFACTOR". Refactoring is bounded — drop SOC normalization
   (OCSF), drop Sigma/kill-chain enrichers, keep the structural code.
2. **Server-side substrate is ready**. NATS subject
   `egide.v1.compliance.findings` already exists in the design (`docs/
   architecture.md:212-230`); `approval_requests` already exists in the
   Drizzle schema (`packages/db/src/schema.ts:462-496`); the
   service-account auth + audit pattern is implemented (`apps/api/src/
   middleware/tenant.ts`). The agent does not require new architectural
   substrate, only new operational tables.

The user-facing demand pattern is the GRC + sysadmin persona (ADR 013) :
they want a binary they can `apt install` and a systemd unit they can
read. They are explicitly **not** asking for an EDR in the anti-malware
sense (Sigma rules, kill-chain detection, threat-intel feeds) — that
remains in aegis. They want a binary that **proves the cascade reaches
the host**: a directive signed by the COMEX produces an Intent IR
compiled to Ansible / Rego / CIS audit, which the agent **collects
evidence against on the actual host** and reports back, closing the
"executable cascade" promise that is the Egide moat (CLAUDE.md §
non-negotiable principle 1).

## Forces

| Force | Pulls toward… |
|---|---|
| Egide stays a GRC / posture / enforcement product, **not** an anti-malware EDR | Reduced palette : drop Sigma/threat-intel/kill-chain; keep posture + FIM + process visibility + signed remediation |
| Persona is sysadmin / DevOps / op RSSI (ADR 013) | systemd-first, `.deb`/`.rpm`, `apt install` ergonomics, plaintext config, journald output |
| Sovereignty by design (CLAUDE.md § 5) | No third-party telemetry dependency, no auto-update to a US CDN, packages signed cosign, mTLS with Egide-rooted CA |
| Security is structural, not bolted on (CLAUDE.md § 7, ADR 014) | mTLS + Ed25519 signed commands, deny-by-default executor, approval workflow as the only path to destructive actions |
| Solo founder constraint, Linux-first feasibility | Linux MVP only; Windows + macOS deferred until first paying customer asks |
| Reuse aegis matter (~2.9 kLOC tested) | Port lift-and-shift inside `edge/agent/` with namespace + event-shape refactor only |
| Air-gapped Enterprise must work (CLAUDE.md § 5) | Packages installable from local mirror, no internet calls for normal operation, only outbound to tenant's `edge-gateway` |

## Decision

### Decision 1 — Language and binary shape

The agent is a **single statically-compiled Go binary**. `CGO_ENABLED=0`,
`GOOS=linux`, matrix `{amd64, arm64}`. Distroless Docker image is kept
for K8s users; the **primary distribution channel is OS packages**, not
containers. Go version pinned to the workspace's current `1.25.x`.

This continues ADR 003 (Go for system services on customer infrastructure).

### Decision 2 — Scope (what the agent does and does NOT do)

**In scope for MVP (Phase 1 — see plan below)** :

| Capability | Source | Notes |
|---|---|---|
| Posture assessment | aegis `internal/posture/posture.go` (367 LOC) | Linux only at MVP — firewall, LUKS, unattended-upgrades, SSH hardening, root login, password policy. Rename: `egide.posture.*` |
| FIM | aegis `internal/collector/fim.go` (113 LOC) | Default paths : `/etc/passwd`, `/etc/shadow`, `/etc/sudoers`, `/etc/ssh/sshd_config`, `/etc/hosts`. Per-tenant additions via config. |
| Process inventory | aegis `internal/collector/process.go` (184 LOC) | Polling-based (eBPF deferred — see Phase 4). |
| Network connections | aegis `internal/collector/network.go` (206 LOC) | `/proc/net/{tcp,udp}` parsing. |
| Heartbeat + registration | aegis `internal/transport/register.go` (90 LOC) | Refactored to mTLS-based enrolment (one-shot token + cert). |
| Local buffer (offline mode) | aegis `internal/transport/http.go` (201 LOC) | Hard cap 100 MB default; FIFO eviction; HMAC tag on each batch. |
| Response executor (gated) | aegis `internal/executor/{executor,actions}.go` (588 LOC) | **`shell_exec` and `isolate_network` excluded from MVP**; only `kill_process`, `quarantine_file`, `apply_ansible_playbook` ship. All signed Ed25519. All require an `approval_requests` resolution server-side. |

**Out of scope for MVP** :

- **Sigma rule evaluation, kill-chain detection, threat-intel
  enrichment** — these stay in aegis. Egide is not an anti-malware
  product.
- **Windows and macOS support** — Linux only at MVP. macOS posture
  collectors in aegis are kept as reference for Phase 4 / M13+.
- **eBPF-based detection** — polling intervals are acceptable for GRC
  posture; eBPF complexity is deferred. Revisit at first paying
  customer with a high-throughput requirement.
- **Auto-update** — manual upgrade via `apt upgrade` / `yum update`
  at MVP. Signed auto-update is Phase 4.
- **Tamper protection beyond `chattr +i`** — no LSM module, no kernel
  driver. Documented residual risk.

### Decision 3 — Edge-gateway is a module of `services/pipeline`

The mTLS terminator + agent-facing HTTP server is implemented **as a
sub-module of `services/pipeline`** (Go), not as a separate binary,
**until** the first paying customer asks for independent scaling of the
ingest path. Rationale :

| Option | Pros | Cons |
|---|---|---|
| Module of `services/pipeline` (chosen for MVP) | Reuses pipeline's NATS publisher, audit logger, config; one less binary to ship, one less Helm Deployment; cheaper for solo founder | Couples the lifecycle of mTLS terminator and event normalizer; harder to scale ingest independently |
| Separate `services/edge-gateway/` | Independent scaling, isolated blast radius, simpler reasoning | Doubles operational surface; requires its own Helm chart, its own threat-model entry; not justified for the first paying customer scale |

Migration path : when split, the gateway becomes its own Go module with
its own `cmd/server/main.go`; the publisher interface remains the same
(NATS publish on `egide.v1.compliance.findings`). The split is a
mechanical refactor, not a redesign — so the upfront cost of forcing it
in MVP is not worth it.

Reusable code from aegis : `services/intake/internal/{handler,
middleware/ratelimit,transport/{publisher,router},config}` —
approximately 1 200 LOC. These slot into `services/pipeline/internal/
gateway/` without architectural friction.

### Decision 4 — Transport : mTLS, no exception

The agent and the gateway authenticate each other with **mutual TLS**,
TLS 1.3 only, with a per-tenant cipher allow-list. No fallback to API
key auth (which aegis uses by default at
`aegis-platform/edge/endpoint-agent/internal/config/config.go:38`); we
upgrade this during port. The aegis `transport/http.go` is refactored
to consume a `*tls.Config` built from the on-disk cert/key, not from an
`X-API-Key` header.

Rationale : the agent crosses the customer host trust boundary; a
stolen API key is a much wider blast radius than a stolen client cert
bound to a hardware fingerprint.

### Decision 5 — Certificate Authority model

**Single Egide root CA, per-tenant intermediate, per-agent leaf**.

```
Egide root CA               (offline, kept in HSM, only used to sign intermediates)
   │
   └── Tenant <slug> intermediate CA   (online, signs agent certs)
          │
          ├── agent-fingerprint-1.crt    (leaf, short-lived ~90 d)
          ├── agent-fingerprint-2.crt
          └── ...
```

- The Egide root CA public certificate is pinned at agent install time
  (`/etc/egide/server-ca.pem`, mode `0444`).
- The tenant intermediate CA signs agent leaf certs at enrolment.
- Leaf cert rotation : automatic every 60 d via the same enrolment
  endpoint (`POST /v1/enrolment/renew`), gated by the live agent cert
  to bootstrap rotation without an out-of-band token.
- Revocation : leaf certs carry the agent fingerprint in CN; gateway
  consults an in-memory revocation set populated from `edge_agents.
  revoked_at` at boot and on each NATS `egide.v1.edge_agent.revoked`
  message.

This is per-tenant intermediates by default for blast-radius
containment, single Egide root for the operator simplicity. Customer-
held root CA is **Enterprise edition only**, deferred to M13+.

### Decision 6 — Command signing : per-tenant Ed25519

Every destructive command is **Ed25519-signed by the command-dispatcher
in `apps/api`** using a per-tenant signing key. The agent pins the
tenant's public key at enrolment (received in the same response as the
leaf cert, written to `/etc/egide/tenant.pub`, mode `0444`,
`chattr +i`).

Signed payload shape (canonical JSON before signature) :

```json
{
  "tenant_id": "<uuid>",
  "agent_id": "<fingerprint>",
  "command_id": "<uuid>",
  "nonce": "<32 random bytes b64>",
  "issued_at": "2026-05-16T14:00:00Z",
  "expires_at": "2026-05-16T14:05:00Z",
  "action": "quarantine_file",
  "params": { "path": "/var/tmp/suspicious.bin" },
  "approval_id": "<uuid of approval_requests row>",
  "dry_run": false
}
```

The agent rejects the command if : signature invalid, `expires_at`
past, nonce already seen, `tenant_id` does not match its enrolled
identity, `agent_id` does not match its own fingerprint, `approval_id`
empty, or `action` not in its compile-time allow-list.

Tenant signing keys are held in `apps/api`'s KMS slot (Community / Pro
edition) or in customer-held HSM (Enterprise, M13+).

### Decision 7 — Action allow-list and approval coupling

MVP allow-list (compile-time, not runtime configurable) :

| Action | Privilege required on host | Approval required |
|---|---|---|
| `ping` | none | no (liveness check, harmless) |
| `posture_scan_now` | none | no (read-only, on-demand collection) |
| `kill_process` | `CAP_KILL`, agent enables only at exec | yes — `approver_role ∈ {admin, process_owner}` |
| `quarantine_file` | filesystem write to `/var/lib/egide/quarantine/`, atomic rename | yes |
| `apply_ansible_playbook` | the playbook itself drives privilege; agent shells out to ansible-playbook with `--check` by default, `--apply` only on signed payload `dry_run=false` | yes — and the playbook must be a `compiled_artifacts` row with `target='ansible'` whose `signature` cosign-verifies |

`shell_exec` and `isolate_network` are **excluded** until a separate
ADR amendment with an updated threat-model. The reason for the
exclusion is documented in
`docs/threat-models/edge-agent.md` § 3 Elevation of privilege.

The wiring to the approval workflow :

```
Web UI ─POST /trpc/v1.governance.requestApproval─▶ apps/api
                                                     │
                                                     ├─ insert approval_requests
                                                     └─ on resolution=approved:
                                                          │
                                                          └─ command-dispatcher:
                                                                ├─ sign payload
                                                                ├─ insert command_dispatches
                                                                └─ publish egide.v1.edge_agent.commands.<agent_id>
                                                                   (or wait for poll)
```

`approval_requests.entityType` enum is extended to include
`'command_dispatch'` (Drizzle migration `0004_command_dispatch.sql`,
reversible). A new operational table `command_dispatches` carries the
signed payload, retrieval token (one-shot), agent ack, result, and
links to `approval_requests` + `compiled_artifacts` (when the action is
`apply_ansible_playbook`).

### Decision 8 — Packaging : nfpm produces `.deb`, `.rpm`, `.tar.gz`

Single tool, single `nfpm.yaml` at `deploy/packaging/`, produces three
artifacts per architecture per Go build. The `.tar.gz` is for hosts
without a package manager (Alpine, NixOS as escape hatch). All three
are signed cosign and published as **GitHub Releases assets** alongside
the existing OCI images at `ghcr.io/kaimololi7/egide-edge-agent`.

systemd unit (`deploy/packaging/egide-agent.service`) :

```ini
[Unit]
Description=Egide edge agent
Documentation=https://egide.io/docs/edge-agent
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=egide-agent
Group=egide-agent
ExecStart=/usr/bin/egide-agent
Environment="EGIDE_CONFIG=/etc/egide/agent.yaml"
Restart=on-failure
RestartSec=10s

# Hardening
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
PrivateDevices=true
ReadWritePaths=/var/lib/egide /var/log/egide
CapabilityBoundingSet=CAP_KILL
AmbientCapabilities=
LockPersonality=true
MemoryDenyWriteExecute=true
RestrictRealtime=true
RestrictNamespaces=true
SystemCallArchitectures=native
SystemCallFilter=@system-service
SystemCallFilter=~@privileged @resources

[Install]
WantedBy=multi-user.target
```

`CAP_KILL` is in the bounding set but not in ambient capabilities; the
agent obtains it via `setcap`-style elevation only inside the
`kill_process` executor path (deferred — Go does not natively support
per-syscall capability gain, so we'll likely set ambient `CAP_KILL`
and document it; revisit when porting executor).

Sysusers file (`deploy/packaging/egide-agent.sysusers`) :

```
u egide-agent - "Egide edge agent" /var/lib/egide /usr/sbin/nologin
```

Post-install script :

1. Creates `/etc/egide/`, `/var/lib/egide/`, `/var/log/egide/` with
   correct ownership and modes.
2. Generates an agent UUID if not present.
3. Sets `chattr +i` on `/usr/bin/egide-agent` (informational warn if
   the FS does not support it).
4. Enables the systemd unit but **does not start it** — the operator
   must drop the enrolment token at `/etc/egide/agent.yaml` first and
   then `systemctl start egide-agent`.

### Decision 9 — Operational tables (Drizzle migrations)

Two new tables in `0004_edge_agent.sql` (reversible up + down) :

```ts
// packages/db/src/schema.ts
export const edgeAgents = pgTable("edge_agents", {
  id: uuid("id").defaultRandom().primaryKey(),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  /** Stable agent fingerprint = sha256(machine-id || first-mac || persistent UUID). */
  fingerprint: text("fingerprint").notNull(),
  hostname: text("hostname").notNull(),
  /** "linux" — only Linux at MVP. */
  platform: text("platform", { enum: ["linux"] }).notNull(),
  arch: text("arch", { enum: ["amd64", "arm64"] }).notNull(),
  agentVersion: text("agent_version").notNull(),
  /** SHA-256 of the running binary, reported at startup. */
  binarySha256: text("binary_sha256"),
  /** Leaf cert SHA-256, pinned per fingerprint. */
  certFingerprint: text("cert_fingerprint").notNull(),
  /** Counter-incremented every successful heartbeat. */
  heartbeatCount: bigint("heartbeat_count", { mode: "number" }).notNull().default(0),
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true }),
  /** Aggregated posture score 0-100 from the last assessment. */
  lastPostureScore: integer("last_posture_score"),
  /** Set when the operator revokes the agent (offboarding). */
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
  enrolledAt: timestamp("enrolled_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => ({
  tenantFingerprintUnique: uniqueIndex("edge_agents_tenant_fingerprint_unique")
    .on(t.tenantId, t.fingerprint),
}));

export const commandDispatches = pgTable("command_dispatches", {
  id: uuid("id").defaultRandom().primaryKey(),
  tenantId: uuid("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  agentId: uuid("agent_id").notNull().references(() => edgeAgents.id, { onDelete: "cascade" }),
  approvalId: uuid("approval_id").notNull().references(() => approvalRequests.id),
  /** Optional link when action = apply_ansible_playbook. */
  compiledArtifactId: uuid("compiled_artifact_id").references(() => compiledArtifacts.id),
  action: text("action", {
    enum: ["ping", "posture_scan_now", "kill_process", "quarantine_file", "apply_ansible_playbook"],
  }).notNull(),
  /** Canonical signed JSON payload (the bytes the agent verifies). */
  signedPayload: text("signed_payload").notNull(),
  signature: text("signature").notNull(),
  /** One-shot retrieval token, hashed; consumed on agent fetch. */
  retrievalTokenHash: text("retrieval_token_hash").notNull(),
  retrievedAt: timestamp("retrieved_at", { withTimezone: true }),
  ackStatus: text("ack_status", { enum: ["pending", "success", "failure", "expired"] })
    .notNull().default("pending"),
  ackMessage: text("ack_message"),
  ackData: jsonb("ack_data"),
  ackedAt: timestamp("acked_at", { withTimezone: true }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => ({
  agentStatusIdx: index("command_dispatches_agent_status_idx").on(t.agentId, t.ackStatus),
  tenantTimeIdx: index("command_dispatches_tenant_time_idx").on(t.tenantId, t.createdAt),
}));
```

Both tables under RLS (`0004_edge_agent_rls.sql`). The
`approval_requests.entityType` enum is migrated to add
`'command_dispatch'` in the same migration set.

### Decision 10 — Findings → cascade mapping

When the agent publishes a finding (e.g., FIM detects modification to
`/etc/ssh/sshd_config`), the `edge-gateway` normalizes and emits on
`egide.v1.compliance.findings` with the shape :

```json
{
  "tenant_id": "...",
  "agent_id": "...",
  "kind": "fim.modified",
  "detail": { "path": "/etc/ssh/sshd_config", "old_hash": "...", "new_hash": "..." },
  "severity": "high",
  "occurred_at": "2026-05-16T14:00:00Z",
  "candidate_anchors": ["iso27001-2022:A.8.32", "nis2:Art.21.2.f"]
}
```

A new `finding-handler` (sub-module of `apps/api`, NOT a new service)
subscribes to this subject and :

1. Writes an `audit_logs` row.
2. Cross-references `candidate_anchors` with the tenant's published
   pyramids; for each matching pyramid, the finding is recorded in a
   new `findings` table (also added in `0004_edge_agent.sql`) linked
   to the pyramid and to the relevant `intents` row.
3. Publishes `egide.v1.findings.matched` for the web SSE layer to
   notify the user.
4. If the matched intent's `actions_on_violation` contains
   `auto_remediate` AND the tenant has opted in (per-tenant flag),
   inserts an `approval_requests` row of `entityType =
   'command_dispatch'` with the suggested action.

This is the literal implementation of CLAUDE.md § non-negotiable
principle 1 : the cascade reaches the host, and the host reports
back against the cascade.

## Consequences

### Positive

- Egide ships the **only** sovereign GRC product where a directive can
  be traced from boardroom to host-level evidence with one tool chain.
- The persona (ADR 013) gets a binary they can install, a systemd unit
  they can read, and packages they can mirror — alignment is exact.
- Reuse of aegis matter shortens Phase 1 to 2-3 weeks (otherwise
  6-8 per ADR amendment to roadmap).
- The edge-gateway as a module keeps the operational surface bounded
  for the solo founder.
- The strict allow-list + approval workflow + Ed25519 signature chain
  makes "Egide as RCE primitive" a designed-against threat, not an
  accident.

### Negative

- A new operational surface (agent fleet, certs, revocations) that
  Egide must support 24/7 for paying customers. Mitigates by being
  Pro/Enterprise only at first; Community gets 1 agent only.
- Cosign + nfpm + matrix builds make the release pipeline meaningfully
  more complex. Mitigated by adding one job at a time to `release.yml`.
- Per-tenant intermediate CA management is a real operational task
  (rotation, revocation, secure storage). Documented in
  `docs/operations/edge-agent-ca.md` (to be written when CA lands).
- Polling-based collectors miss events between polls (typical 10-30s
  windows). Acceptable for GRC posture; documented residual risk.

### Risks accepted now, revisited later

- Linux-only at MVP — revisit when first customer with Windows fleet
  signs (M13+ realistic).
- No eBPF — revisit when a customer's threat profile demands it; not
  before a real demand exists.
- Egide-managed tenant signing keys at MVP — revisit at first
  Enterprise customer (M13+).
- Single OS user, single binary — no privilege-separated multi-process
  agent (`agent-collector` vs `agent-executor`) until a security
  review justifies the operational cost.

## Implementation plan (4 phases)

### Phase 0 — Docs and architectural lock (this PR)

1. ✅ `docs/threat-models/edge-agent.md` (this companion file)
2. ✅ ADR 019 (this file)
3. STATUS.md updated with the sprint plan.

### Phase 1 — Port lift-and-shift + ingest minimal (2-3 weeks)

1. Port `aegis-platform/edge/endpoint-agent/{cmd,internal/*}` →
   `edge/agent/`, renaming the Go module and dropping OCSF / Sigma
   references. Approximately 2 900 LOC moves.
2. Refactor the transport layer from API-key to mTLS (single file,
   small diff).
3. Implement `services/pipeline/internal/gateway/` ingesting
   `POST /v1/events/batch` (mTLS), reusing aegis intake / ratelimit
   / publisher (~1 200 LOC). Publish on `egide.v1.compliance.findings`.
4. Implement a minimal `finding-handler` in `apps/api` that writes
   `audit_logs` and surfaces matched findings on the existing SSE
   channel.
5. Migration `0004_edge_agent.sql` (`edge_agents`, `command_dispatches`,
   `findings`, RLS).
6. **No executor wiring yet** — Phase 1 ships a posture-only agent.

### Phase 2 — Linux packaging + onboarding tutorials (2-3 weeks)

1. `deploy/packaging/nfpm.yaml` + systemd unit + sysusers + post-install
   script.
2. `release.yml` matrix : `{linux/amd64, linux/arm64}` × `{deb, rpm,
   tar.gz}`, all cosign-signed + syft SBOM attached.
3. `docs/tutorials/install-edge-agent-debian.md` and
   `install-edge-agent-rhel.md` — these are **the** persona-aligned
   onboarding pages.
4. `egide-agent enrol --token=<one-shot>` CLI verb on the agent
   binary itself.
5. `egide agents list / revoke / inspect` verbs on the `apps/cli`
   binary.

### Phase 3 — Executor + approval workflow (4-6 weeks)

1. Port aegis `executor/` (588 LOC) into `edge/agent/internal/
   executor/` with Ed25519 verification preserved.
2. Implement the `command-dispatcher` in `apps/api` : signs payloads
   with the tenant key, writes `command_dispatches`, emits
   `egide.v1.edge_agent.commands.<agent_id>`.
3. Extend `approval_requests.entityType` to include `'command_dispatch'`
   (migration `0005_command_dispatch_entity.sql`).
4. Add CLI verb `egide commands request --action=… --agent=…
   --params='…'` driving the approval workflow.
5. Implement the three MVP actions : `kill_process`,
   `quarantine_file`, `apply_ansible_playbook`. Dry-run default.

### Phase 4 — Post-MVP hardening (post-M9, gated on first paying
customer demand)

1. Auto-update over mTLS with cosign verification + canary rollout.
2. eBPF-based event-driven collectors (Tracee or cilium/ebpf).
3. Tamper-protection beyond `chattr +i` (Linux LSM module under
   evaluation; security cost-benefit analysis required first).
4. Windows + macOS support.
5. Customer-held tenant signing key (Enterprise edition, requires HSM
   integration).

## Anti-scope (explicit non-decisions)

- **No Sigma rules, no kill-chain detection, no threat-intel
  enrichment**. These stay in `aegis-platform`. Egide does not become
  an anti-malware product.
- **No agent-side LLM call**. The agent does not call LLMs ever; LLM
  proposals for commands (if introduced post-M13) always flow through
  `approval_requests` for human sign-off — never directly to the
  agent.
- **No telemetry to Egide-hosted infrastructure**. Telemetry goes
  to the customer's own `edge-gateway` instance only. Air-gapped
  Enterprise deployments are first-class.
- **No bundled non-OSS dependencies**. nfpm is Apache 2.0; the
  embedded Ansible runtime (for `apply_ansible_playbook` action) is
  the OS-package version, not a vendored binary.

## References

- `docs/threat-models/edge-agent.md` — STRIDE model that this ADR
  drives.
- `aegis-platform/edge/endpoint-agent/` — source of the ~2 900 LOC
  port material.
- `aegis-platform/services/intake/` — source of the ~1 200 LOC
  edge-gateway port material.
- `packages/db/src/schema.ts:367-393` — existing `integrations` table
  enum that includes `proxmox`, `ansible_inventory`, `aws`, etc. (the
  agent does **not** reuse this; agents are their own table per
  Decision 9).
- `packages/db/src/schema.ts:462-496` — existing `approval_requests`
  table that this ADR extends.
- `apps/api/src/middleware/tenant.ts` — service-account auth pattern
  that the edge-gateway adopts unchanged.
- `docs/architecture.md:165-171` — the architectural placeholder this
  ADR fills.
- `docs/roadmap.md:122-135` (M7-M9) — the schedule this ADR commits to.
