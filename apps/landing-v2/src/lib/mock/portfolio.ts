import type { PortfolioAlert, Tenant } from "@/types/tenant";

/**
 * Mock portfolio used by the /demo MSSP overview.
 *
 * Acme Industrie is intentionally the first row: it is the tenant the
 * rest of the demo drills into (Marc Bertin, 152 collaborators on paper
 * — 42 in the rest of the demo, which we should reconcile later).
 *
 * Keep this list small enough to fit one screen — the goal is to
 * communicate the MSSP value, not to ship a real CRM.
 */

export const TENANTS: readonly Tenant[] = [
  {
    name: "Acme Industrie",
    sector: "Industrie",
    size: 152,
    frameworks: ["ISO 27001", "NIS2"],
    score: 92,
    status: "ok",
    findings: 2,
    nextAudit: "12 sept. 2026",
  },
  {
    name: "Cabinet Lambert",
    sector: "Conseil",
    size: 28,
    frameworks: ["RGPD"],
    score: 88,
    status: "ok",
    findings: 1,
    nextAudit: "4 nov. 2026",
  },
  {
    name: "Clinique Saint-Léon",
    sector: "Santé · HDS",
    size: 94,
    frameworks: ["HDS", "ISO 27001"],
    score: 74,
    status: "warn",
    findings: 5,
    nextAudit: "30 juin 2026",
  },
  {
    name: "Logipress Nord",
    sector: "Logistique",
    size: 42,
    frameworks: ["NIS2 light"],
    score: 68,
    status: "warn",
    findings: 4,
    nextAudit: "14 fév. 2027",
  },
  {
    name: "NorTech Paris",
    sector: "Logiciels",
    size: 71,
    frameworks: ["ISO 27001", "SOC 2"],
    score: 95,
    status: "ok",
    findings: 1,
    nextAudit: "20 août 2026",
  },
  {
    name: "Marais Pharma",
    sector: "Distribution médicale",
    size: 38,
    frameworks: ["RGPD", "HDS"],
    score: 42,
    status: "critical",
    findings: 8,
    nextAudit: "10 juin 2026",
  },
] as const;

export const PORTFOLIO_ALERTS: readonly PortfolioAlert[] = [
  {
    severity: "critical",
    tenant: "Marais Pharma",
    message: "Sauvegarde non chiffrée détectée — risque RGPD",
    time: "il y a 5 min",
  },
  {
    severity: "critical",
    tenant: "Clinique Saint-Léon",
    message: "Double authentification manquante sur 3 comptes admin",
    time: "il y a 17 min",
  },
  {
    severity: "warning",
    tenant: "Logipress Nord",
    message: "Audit NIS2 dans 14 jours · dossier de preuves à 78 %",
    time: "il y a 1 h",
  },
  {
    severity: "info",
    tenant: "Acme Industrie",
    message: "Nouveau rapport signé et envoyé à votre assureur",
    time: "il y a 2 h",
  },
] as const;
