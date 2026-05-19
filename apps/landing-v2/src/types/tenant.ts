/**
 * Tenant domain model — single source of truth for the /demo mock data.
 *
 * Glossary (avoid the "Site" / "Tenant" / "Client" confusion that the
 * topbar suggests today):
 *   - Tenant   → a PME client served by Égide MSSP. One Egide console
 *                operator can see many tenants in portfolio mode.
 *   - Person   → a collaborator of a tenant (employee, leader, partner).
 *   - Device   → a managed endpoint (laptop, phone, server, IoT).
 *   - Alert    → an event raised against a tenant, surfaced in the
 *                MSSP portfolio view AND in the tenant's own dashboard.
 *
 * Status taxonomy ("ok / warn / critical") is shared across every entity
 * so semaphores stay consistent across pages.
 */

export type TenantStatus = "ok" | "warn" | "critical";
export type AlertSeverity = "critical" | "warning" | "info";

export interface Tenant {
  /** Public-facing name (shown in tables, breadcrumbs). */
  name: string;
  /** Industry / sector label, French (e.g. "Industrie", "Santé · HDS"). */
  sector: string;
  /** Number of protected employees. */
  size: number;
  /** Active compliance frameworks (e.g. ["ISO 27001", "NIS2"]). */
  frameworks: string[];
  /** Egide posture score (0-100, higher is better). */
  score: number;
  /** Aggregate health for the semaphore badge. */
  status: TenantStatus;
  /** Open findings count (audit gaps, weak credentials, etc.). */
  findings: number;
  /** ISO-free human-readable date of the next audit. */
  nextAudit: string;
}

export interface PortfolioAlert {
  severity: AlertSeverity;
  /** Tenant name the alert is bound to (acts as FK in the mock). */
  tenant: string;
  /** Short description shown in the bell drawer. */
  message: string;
  /** Relative time label, e.g. "il y a 5 min". */
  time: string;
}

export interface Person {
  name: string;
  role: string;
  email: string;
  status: { c: string; l: string };
  /** "✓" if MFA enabled, "—" if not. Kept as glyph for mock compactness. */
  mfa: string;
  /** Number of managed devices. */
  devices: number;
}
