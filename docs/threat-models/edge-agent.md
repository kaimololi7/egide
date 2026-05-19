# Threat model — Edge agent (`edge/agent`)

- **Status**: Draft
- **Date**: 2026-05-16
- **Reviewer**: solo founder
- **Related ADRs**: 014 (OWASP Web mapping), 015 (architecture principles),
  016 (secure SDLC), 010 (approval workflow), 019 (this feature)
- **Component(s)**: `edge/agent` (Go binary on customer hosts), the
  `edge-gateway` module in `services/pipeline`, the future
  `command-dispatcher` writer in `apps/api`, and the operational tables
  `edge_agents`, `command_dispatches` (to be added — see ADR 019).

## 1. Assets

| Asset | Sensitivity | Where it lives |
|---|---|---|
| Edge agent **binary integrity** on customer host | critical | `/usr/bin/egide-agent` (root-owned, immutable) |
| Edge agent **client certificate + private key** | critical | `/etc/egide/agent.key` (0400, `egide-agent` user) |
| **Tenant signing public key** (used to verify commands) | high | `/etc/egide/tenant.pub` (0444) |
| **Telemetry batch** in flight (posture, FIM hashes, processes, network) | high | mTLS in-transit; `BufferDir` on disk when offline |
| **Telemetry batch at rest** in `egide.v1.compliance.findings` stream | high | NATS JetStream, encrypted volume, 30 d replay |
| **Command dispatch payload** (kill_process / quarantine_file / apply_ansible) | critical | `command_dispatches` table + signed JSON on wire |
| **Approval audit trail** linking commands to humans | critical | `approval_requests` + `audit_logs` (PG) |
| **Customer host** itself (the agent runs as a privileged-ish service) | critical | the host — agent is a footprint inside the trust boundary |
| **Quarantine vault** on host (`/var/lib/egide/quarantine/`) | high | local disk, 0700, `egide-agent` only |

The agent is unusual in Egide's surface because it lives **inside the
customer trust boundary** — a successful tampering of the agent or a
forged signed command is a remote-code-execution primitive against the
customer's production fleet. This drives the severity of every threat
below.

## 2. Trust boundaries / data flow

```
            ┌─────────────────────────────────────────────────────────────┐
            │  Customer host (Linux, systemd)                             │
            │  ┌──────────────────────────────────────────────────────┐   │
            │  │ egide-agent (Go, distroless static, non-root)        │   │
            │  │ - posture · FIM · process · network collectors       │   │
            │  │ - response executor (verifies Ed25519 commands)      │   │
            │  │ - local SQLite or flat-file buffer for offline mode  │   │
            │  └──────────────────────────────────────────────────────┘   │
            │           │ mTLS                                            │
            │           │ client cert pinned to tenant CA                 │
            └───────────┼─────────────────────────────────────────────────┘
                        │
                        ▼  (POST /v1/events/batch, GET /v1/commands)
            ┌─────────────────────────────────────────────────────────────┐
            │ edge-gateway (module of services/pipeline, Go)              │
            │ - mTLS terminator (Egide root CA, tenant intermediate)      │
            │ - rate-limit per agent + per tenant                         │
            │ - replays detection (nonce window)                          │
            │ - normalizes events → "control event"                       │
            │ - publishes egide.v1.compliance.findings                    │
            │ - serves signed commands from `command_dispatches`          │
            └─────────────────────────────────────────────────────────────┘
                        │                              │
                        ▼                              ▼
            NATS (FINDINGS stream, 30 d)     PG `command_dispatches`
                        │                              │ writes by:
                        ▼                              ▼
            finding-handler (apps/api)       command-dispatcher (apps/api)
            - match finding ↔ intent         - serviceProcedure on
            - audit_logs row                   approval_requests resolution
            - SSE notify web                 - Ed25519-sign payload at issue
                                             - one-shot retrieval token
```

Untrusted zones :

- Inbound from agent at the edge-gateway boundary (client may be a
  malicious replica of a genuine cert).
- Outbound from edge-gateway to NATS (internal, but we assume trust
  boundary at the network layer).
- The **command path** is the most sensitive: a signed command issued
  by the server is treated as authoritative on the host. The signing
  key compromise = total agent fleet compromise for that tenant.

Trust boundaries crossed :

1. **Host root vs `egide-agent` user** — agent runs as a system user
   with `AmbientCapabilities` only for the capabilities it strictly
   needs (none for collectors; `CAP_KILL` only enabled on demand for
   `kill_process` and gated by the executor).
2. **Local agent → server** : mTLS, mutual cert pinning.
3. **Server → host** : signed commands; agent rejects unsigned or
   stale commands.

## 3. STRIDE threats

### Spoofing

- **Threat**: A malicious host presents a stolen or copied agent
  certificate to the edge-gateway and starts impersonating a real
  asset (poisoning posture data).
  - Mitigation: One-shot enrolment token consumed at first connect;
    after enrolment the client cert is bound to a **hardware-rooted
    fingerprint** (machine-id + first network MAC + persistent UUID
    in `/var/lib/egide/agent.id`). Mismatched fingerprint → re-enrol
    required.
  - Mitigation: edge-gateway records the cert fingerprint on first
    successful POST; subsequent connects with the same Common Name
    but different cert fingerprint are blocked.
  - Residual: physical extraction of the keystore from a decommissioned
    host. Mitigated operationally by enforcing revocation on offboarding.

- **Threat**: Server-side impersonation — attacker stands up a fake
  edge-gateway and intercepts agent batches.
  - Mitigation: agent pins the Egide root CA at install time
    (`/etc/egide/server-ca.pem`, 0444); refuses any chain not anchored
    there. CN/SAN of the gateway is also pinned per tenant.
  - Mitigation: TLS minimum version 1.3, cipher suite allow-list.

- **Threat**: Forged signed command (attacker tries to inject a
  `quarantine_file` or `shell_exec`).
  - Mitigation: Ed25519 verification against the per-tenant public
    key shipped at enrolment. Tenant private key never leaves the
    `apps/api command-dispatcher` HSM/KMS slot.
  - Mitigation: command payload carries `(tenant_id, agent_id, nonce,
    issued_at, expires_at, action, params, signature)`; agent rejects
    if any field is missing, if `expires_at < now`, or if `nonce` was
    seen before (in-memory ring buffer with persistence).

### Tampering

- **Threat**: Binary tampering on disk (attacker swaps `/usr/bin/egide-agent`).
  - Mitigation: post-install script sets the binary immutable
    (`chattr +i`), file owned by root, mode `0755`. Package install
    is reproducible from the syft SBOM published with each release.
  - Mitigation: at startup, the agent computes its own SHA-256 and
    sends it in the first heartbeat; the server alerts on drift from
    the released hash for the declared version.
  - Residual: persistent rootkit below file system layer (out of scope
    — that is an EDR-vs-rootkit fight we explicitly do not enter; cf.
    ADR 019 § Anti-scope).

- **Threat**: Tampering with the local buffer (offline mode batches).
  - Mitigation: each batch is MAC-tagged with HMAC-SHA-256 using a
    key derived from the agent's private key; tampered batches are
    discarded at the gateway with an audit entry.

- **Threat**: Tampering with the tenant public key (`/etc/egide/tenant.pub`).
  - Mitigation: file is `chattr +i`, owned by root, mode `0444`.
    Agent SHAs the public key at startup; mismatch with the value
    recorded at enrolment → agent refuses to accept any command.

### Repudiation

- **Threat**: Tenant claims they never approved a destructive action
  (`apply_ansible_playbook`, `kill_process`).
  - Mitigation: every command dispatch is rooted in an
    `approval_requests` row signed by a human user (`approver_role ∈
    {admin, process_owner}`). The `command_dispatches` row references
    `approval_id`. The agent's ACK row references `command_id`. Closed
    loop, all timestamped, immutable via `prevHash` chain
    (`evidence_blobs`).
  - Mitigation: dry-run is the default; `--apply` is required at the
    CLI side AND at the dispatcher side (defense in depth).

- **Threat**: Agent claims a command never arrived.
  - Mitigation: server records dispatch time + retrieval time
    (one-shot retrieval token), and the agent ACK time. Three-way
    timestamps make denial of receipt non-credible.

### Information disclosure

- **Threat**: Telemetry leaks PII (process command lines containing
  user names, FIM showing user home paths, network connections
  revealing internal IPs).
  - Mitigation: per-tenant **collection allow-list / deny-list**
    declared at enrolment (e.g., FIM only `/etc/...`, never `/home/*`).
  - Mitigation: scrub rules applied agent-side before transport
    (e.g., redact `/home/<user>/...` to `/home/<uid>/...`).
  - Mitigation: encryption in transit (TLS 1.3); encryption at rest
    in NATS storage volumes (Helm chart sets `nats.persistence.enabled`
    with encrypted PVCs).

- **Threat**: Cross-tenant leakage at the gateway.
  - Mitigation: client cert carries `tenant_id` in OU; gateway
    rejects any payload whose body claims a different tenant. NATS
    subjects are tenant-prefixed (`egide.v1.t.<tenant_id>.findings`)
    for stream-level isolation in Pro+ editions.

- **Threat**: Local on-host log inspection by an unprivileged user
  reveals sensitive findings (`journalctl -u egide-agent`).
  - Mitigation: systemd unit sets `LogLevelMax=info` and the agent's
    structured logger never logs full payloads — only event counts
    and IDs.

### Denial of service

- **Threat**: Compromised agent floods the edge-gateway with bogus
  events.
  - Mitigation: per-agent rate limit at the gateway (e.g., 100 events/s
    burst, 10 events/s sustained); per-tenant aggregate cap.
  - Mitigation: token-bucket on the agent side too — the agent
    backs off when the server returns 429.

- **Threat**: Server unavailable; agent buffer fills up the host disk.
  - Mitigation: `BufferDir` hard-capped (default 100 MB) with FIFO
    eviction; full-buffer event written as a high-severity finding
    once connectivity resumes.

- **Threat**: Command flooding — many `apply_ansible` dispatched in
  quick succession to exhaust resources on the host.
  - Mitigation: server-side dispatcher rate-limits per agent
    (default: 1 destructive command per minute, configurable per
    tenant + always reviewable via the approval workflow).

### Elevation of privilege

- **Threat**: `shell_exec` action is the obvious foot-gun. Anything
  that escapes the agent's seccomp profile / capabilities is a host
  takeover.
  - Mitigation: `shell_exec` **NOT in MVP**. Excluded from `ADR 019`
    § Anti-scope. Only added later via a new ADR amendment with a
    threat-model update.
  - MVP actions = `quarantine_file`, `kill_process`,
    `apply_ansible_playbook` (the last one is sand-boxed by Ansible's
    own privilege model + the playbook itself comes from the Egide
    compiler, signed cosign).

- **Threat**: `kill_process` targets `pid=1` or critical system
  processes.
  - Mitigation: agent refuses `pid <= 1` and refuses any pid not
    matching a tenant-defined "killable" allow-list (default empty —
    must be explicitly populated through the approval workflow).

- **Threat**: `quarantine_file` deletes or moves system-critical
  files (`/etc/shadow`, `/bin/sh`).
  - Mitigation: hard-coded deny-list at the agent level
    (`/bin/*`, `/sbin/*`, `/etc/passwd`, `/etc/shadow`, `/lib/*`,
    `/lib64/*`, `/usr/lib/*`, `/etc/ssl/*`). Bypass requires source-code
    change + signed release + new threat-model entry.
  - Mitigation: quarantine vault is on the same filesystem (no cross-fs
    moves that could break atomic rename) and the file is `chmod 0000`
    before move (so it can't be silently re-executed).

- **Threat**: Agent self-update fetches a backdoored binary.
  - Mitigation: auto-update **NOT in MVP** (cf. ADR 019 § Phase 4).
    M9+ when added: only over the same mTLS channel, only if the new
    binary's cosign signature verifies against the Egide release key
    pinned at install time, and only via a staged rollout (10 % canary
    → 100 %).

## 4. LLM-specific

Not applicable directly: the edge agent does **not** call any LLM. It
collects telemetry and executes signed commands; the LLM-touching part
of the pipeline lives in `agents/orchestrator` and is already covered
by `docs/threat-models/llm-router.md`.

The **indirect** LLM exposure: a future M13+ feature could allow an LLM
to propose a `command_dispatch` recommendation (e.g., "kill process X").
At that point :

- LLM06 (excessive agency) is the dominant risk → the proposed command
  is **never auto-applied**; it always lands in `approval_requests`
  pending human sign-off. This is a hard architectural rule, not a
  policy choice.
- LLM01 (prompt injection) → the LLM never reads the telemetry stream
  directly; it sees only structured findings already validated by the
  finding-handler.

## 5. Mitigations summary

| # | Mitigation | Where implemented | Verified by |
|---|---|---|---|
| 1 | mTLS pinning, TLS 1.3, cipher allow-list | `edge/agent/internal/transport/http.go` + `services/pipeline/internal/gateway/tls.go` | integration test against mis-pinned CA |
| 2 | One-shot enrolment token + cert fingerprint binding | `edge/agent/internal/transport/register.go` + `services/pipeline/internal/gateway/enrol.go` | enrolment fixture + replay test |
| 3 | Ed25519 command signing, nonce window, expiry | `edge/agent/internal/executor/verify.go` + `apps/api/src/contexts/governance/commands.ts` | aegis `executor_test.go` ported as-is (190 LOC of signing tests) |
| 4 | Binary integrity (chattr +i, self-SHA at start) | nfpm post-install script + `cmd/main.go` startup hook | install integration test on Debian VM |
| 5 | Action allow-list, kill/quarantine deny-lists | `edge/agent/internal/executor/actions.go` | unit tests per action |
| 6 | Approval workflow gating destructive actions | `apps/api/src/contexts/governance/router.ts` + `approval_requests` table | E2E test: dispatch without approval → 403 |
| 7 | Per-agent + per-tenant rate limiting | edge-gateway middleware (reuse aegis `services/intake/internal/middleware/ratelimit.go`) | load test, replayed in CI |
| 8 | PII scrub before transport (FIM path templating) | `edge/agent/internal/collector/fim.go` + per-tenant config | unit fixtures with `/home/<user>/*` paths |
| 9 | Audit-log entry for every command dispatch + ACK | `audit_logs` (tenant-scoped, RLS-enforced) | E2E pipeline test |
| 10 | Dry-run default for `apply_ansible_playbook` | `executor/actions.go` + dispatcher payload schema | unit test + CLI integration |
| 11 | Buffer-cap on offline mode | `edge/agent/internal/transport/buffer.go` | unit test with disk-fill simulation |
| 12 | Cosign-signed Helm + cosign-signed agent binary | `release.yml` GitHub Actions | cosign verify in install tutorial |

## 6. Accepted residual risks

- **Persistent kernel-level rootkit on customer host**. Out of scope :
  Egide is a GRC / posture / configurable-enforcement product, not an
  anti-rootkit. Documented in customer-facing security overview.
  Revisit if a customer formally requests this capability (likely M18+).
- **Compromise of the tenant signing key by privileged Egide staff**.
  Mitigated operationally (key stored in KMS slot, audit on every use,
  separation of duties between release engineer and ops) but not
  cryptographically eliminated until the M13 Enterprise edition with
  customer-held signing keys lands. Revisit at first paying Enterprise
  customer.
- **Side-channel inference from telemetry timing**. We do not pad event
  intervals; an attacker correlating event volumes could infer some host
  activity patterns. Not material for the GRC threat model. Revisit if
  a defense-grade customer requests it (no near-term plan).

## 7. Open questions

1. **Edge-gateway location** : module of `services/pipeline` (MVP, faster
   to ship) or standalone binary `services/edge-gateway/` (cleaner blast
   radius isolation)? → **Decided in ADR 019 § Decision 3** as
   "module of `services/pipeline` until the first paying customer asks
   for separate scaling; then split."
2. **CA model** : single Egide root CA with per-tenant intermediates, or
   per-tenant root CA? → ADR 019 § Decision 5 picks per-tenant
   intermediates (single Egide root for trust ergonomics, per-tenant
   intermediate for blast-radius containment).
3. **Tenant key custody for command signing** : Egide-managed (MVP /
   Community / Pro) vs customer-held HSM (Enterprise). → ADR 019 § Phase
   3 picks Egide-managed for MVP, customer-held deferred to M13+.
4. **Approval-less "audit-only" mode** for clients who only want
   posture/telemetry and refuse the executor entirely. → Recommend YES.
   The executor is opt-in per agent via the `EGIDE_CMD_PUBKEY` env
   (matches aegis's existing behavior at
   `aegis-platform/edge/endpoint-agent/internal/config/config.go:34-35`).
   Documented as the **Community-edition default** in ADR 019.
