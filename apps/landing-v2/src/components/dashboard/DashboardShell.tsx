"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Topbar } from "@/components/dashboard/Topbar";
import { DemoBanner } from "@/components/dashboard/DemoBanner";
import { PORTFOLIO_ALERTS, TENANTS } from "@/lib/mock/portfolio";
import type { PortfolioAlert, TenantStatus } from "@/types/tenant";

interface NavItem {
  label: string;
  href: string;
  icon: IconName;
  badge?: number;
}

const HOME_NAV: NavItem[] = [
  { label: "Vue d’ensemble", href: "/demo", icon: "home" },
];

const COMPANY_NAV: NavItem[] = [
  { label: "Mes équipes", href: "/demo/equipes", icon: "users", badge: 42 },
  { label: "Mon parc", href: "/demo/parc", icon: "laptop", badge: 47 },
  { label: "Coffre-fort numérique", href: "/demo/coffre", icon: "vault" },
  { label: "Sauvegardes", href: "/demo/sauvegardes", icon: "archive" },
];

const PROTECTION_NAV: NavItem[] = [
  { label: "Surveillance 24/7", href: "/demo/surveillance", icon: "shield", badge: 2 },
  { label: "Réseau & filtrage", href: "/demo/reseau", icon: "globe" },
  { label: "Gestion des accès", href: "/demo/acces", icon: "key" },
  { label: "Accès prestataires", href: "/demo/prestataires", icon: "handshake" },
  { label: "Connexions sécurisées", href: "/demo/connexions", icon: "globe" },
  { label: "Sensibilisation", href: "/demo/phishing", icon: "phishing" },
];

const COMPLIANCE_NAV: NavItem[] = [
  { label: "Documents & audit", href: "/demo/documents", icon: "fileCheck", badge: 3 },
  { label: "Rapports & assurance", href: "/demo/rapports", icon: "badge" },
];

const SETTINGS_NAV: NavItem[] = [
  { label: "Mon profil", href: "/demo/profil", icon: "user" },
  { label: "Équipe console", href: "/demo/equipe", icon: "settings" },
  { label: "Facturation", href: "/demo/facturation", icon: "creditCard" },
  { label: "Intégrations", href: "/demo/integrations", icon: "plug" },
];

const ALERT_COLOR: Record<PortfolioAlert["severity"], string> = {
  critical: "var(--color-critical)",
  warning: "var(--color-warning)",
  info: "var(--color-cyan)",
};

const ALERT_LABEL: Record<PortfolioAlert["severity"], string> = {
  critical: "Critique",
  warning: "À traiter",
  info: "Info",
};

export function DashboardShell({ children }: { children?: ReactNode }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = PORTFOLIO_ALERTS.filter((a) => a.severity !== "info").length;
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg-deep)" }}>
      <Topbar
        notifOpen={notifOpen}
        unread={unread}
        onToggleNotif={() => setNotifOpen((v) => !v)}
      />

      {notifOpen && <NotificationsDrawer onClose={() => setNotifOpen(false)} />}

      {/* Layout */}
      <div className="grid" style={{ gridTemplateColumns: "240px 1fr", minHeight: "calc(100vh - 56px)" }}>
        {/* Sidebar */}
        <aside
          style={{
            background: "var(--color-bg)",
            borderRight: "1px solid var(--color-border)",
            padding: "1.25rem 0.75rem",
          }}
        >
          <nav aria-label="Navigation principale de la démo">
            <NavGroup items={HOME_NAV} />
            <NavGroup title="Mon entreprise" items={COMPANY_NAV} />
            <NavGroup title="Ma protection" items={PROTECTION_NAV} />
            <NavGroup title="Conformité & rapports" items={COMPLIANCE_NAV} />
            <NavGroup title="Paramètres" items={SETTINGS_NAV} />
          </nav>

          <DemoBanner />
        </aside>

        {/* Main */}
        <main style={{ padding: "1.75rem 2rem 4rem" }}>
          {children ?? <OverviewContent />}
        </main>
      </div>
    </div>
  );
}

/* ====================================================================
   Overview page — default content shown at /demo
   ==================================================================== */
function OverviewContent() {
  return (
    <>
          {/* Page header */}
          <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
            <div>
              <h1
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  color: "var(--color-text)",
                  letterSpacing: "-0.01em",
                  marginBottom: "0.25rem",
                }}
              >
                Bonjour Marc — dormez tranquille, Égide veille.
              </h1>
              <p className="mono text-xs uppercase tracking-widest" style={{ color: "var(--color-text-3)" }}>
                42 collaborateurs protégés · 47 appareils · dernière vérification il y a 2 s
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="px-3 py-2 mono text-xs font-semibold uppercase tracking-wider"
                style={{
                  border: "1px solid var(--color-border-strong)",
                  color: "var(--color-text)",
                  background: "transparent",
                  borderRadius: "var(--radius)",
                  cursor: "pointer",
                }}
              >
                Télécharger PDF
              </button>
              <button
                type="button"
                className="px-3 py-2 mono text-xs font-semibold uppercase tracking-wider"
                style={{
                  background: "var(--color-cyan)",
                  color: "#001218",
                  borderRadius: "var(--radius)",
                  cursor: "pointer",
                  border: "none",
                }}
              >
                + Ajouter un site
              </button>
            </div>
          </div>

          {/* Top: Shield Score (hero) + 3 mini KPIs stacked right */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-6">
            <div className="lg:col-span-1">
              <ShieldScoreCard score={87} />
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <KPICard label="Postes protégés" value={47} color="var(--color-cyan)" delta="+2 ce mois" />
              <KPICard label="Menaces bloquées · 30j" value={184} color="var(--color-success)" delta="+12 % vs mois préc." />
              <KPICard label="À traiter" value={3} color="var(--color-warning)" delta="2 critiques · 1 à valider" deltaDown />
            </div>
          </div>

          {/* Two-column main content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-6">
            {/* Activity chart */}
            <Reveal className="lg:col-span-2">
              <div
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  padding: "1.25rem",
                  background: "var(--color-surface)",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
                      Ce qu’Égide a fait pour vous aujourd’hui
                    </h3>
                    <p className="mono text-xs mt-0.5" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>
                      Timeline de sérénité · 24 dernières heures
                    </p>
                  </div>
                  <span
                    className="mono text-xs"
                    style={{
                      color: "var(--color-success)",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      background: "color-mix(in srgb, var(--color-success) 10%, transparent)",
                      padding: "2px 6px",
                      borderRadius: 999,
                    }}
                  >
                    Tout va bien
                  </span>
                </div>
                <SerenityTimeline />
              </div>
            </Reveal>

            {/* Actions immediates */}
            <Reveal>
              <div
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  padding: "1.25rem",
                  background: "var(--color-surface)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
                    Actions à valider
                  </h3>
                  <span
                    className="mono text-xs font-bold"
                    style={{
                      color: "var(--color-warning)",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      background: "color-mix(in srgb, var(--color-warning) 12%, transparent)",
                      padding: "2px 6px",
                      borderRadius: 999,
                    }}
                  >
                    3 en attente
                  </span>
                </div>
                <ul className="space-y-2.5 flex-1">
                  {[
                    { icon: "✓", label: "Signer la charte informatique", sub: "Envoyée à vos 42 collaborateurs", color: "var(--color-warning)" },
                    { icon: "×", label: "Désactiver l’accès de Jean Dupont (départ vendredi)", sub: "RH · à confirmer en 1 clic", color: "var(--color-critical)" },
                    { icon: "▸", label: "Renouveler 2 mots de passe faibles · service compta", sub: "Égide propose les nouveaux", color: "var(--color-warning)" },
                  ].map((a) => (
                    <li
                      key={a.label}
                      className="flex items-start gap-2.5 p-2.5 transition-colors cursor-pointer hover:bg-white/5"
                      style={{
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid var(--color-border)",
                        borderLeft: `2px solid ${a.color}`,
                      }}
                    >
                      <span
                        className="mono text-xs font-bold"
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 999,
                          background: `color-mix(in srgb, ${a.color} 18%, transparent)`,
                          color: a.color,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      >
                        {a.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold" style={{ color: "var(--color-text)", lineHeight: 1.35 }}>
                          {a.label}
                        </div>
                        <div className="mono text-xs mt-0.5" style={{ color: "var(--color-text-3)" }}>
                          {a.sub}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div
                  className="mono text-xs mt-4 pt-3 flex items-center gap-1.5"
                  style={{
                    color: "var(--color-text-3)",
                    borderTop: "1px solid var(--color-border)",
                    letterSpacing: "0.04em",
                  }}
                >
                  <span
                    className="pulse-dot"
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: 999,
                      background: "var(--color-success)",
                      display: "inline-block",
                    }}
                  />
                  Mis à jour il y a 12 s
                </div>
              </div>
            </Reveal>
          </div>

          {/* Tenants table */}
          <Reveal>
            <div
              style={{
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius)",
                background: "var(--color-surface)",
                overflow: "hidden",
              }}
            >
              <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--color-border)" }}>
                <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
                  Vos clients · vue portefeuille MSSP
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="mono text-xs uppercase tracking-wider px-2.5 py-1 cursor-pointer transition-colors hover:text-white"
                    style={{
                      color: "var(--color-text-3)",
                      border: "1px solid var(--color-border-strong)",
                      borderRadius: "var(--radius-sm)",
                      background: "transparent",
                      letterSpacing: "0.06em",
                      fontSize: "0.65rem",
                    }}
                  >
                    Exporter CSV
                  </button>
                  <span
                    className="mono text-xs"
                    style={{
                      color: "var(--color-cyan)",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {TENANTS.length} sites
                  </span>
                </div>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table className="w-full" style={{ borderCollapse: "collapse", fontSize: "0.825rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                      <th className="mono text-xs uppercase tracking-widest text-left py-2.5 px-4" style={{ color: "var(--color-text-3)", fontWeight: 500, letterSpacing: "0.08em" }}>
                        Client
                      </th>
                      <th className="mono text-xs uppercase tracking-widest text-left py-2.5 px-4" style={{ color: "var(--color-text-3)", fontWeight: 500, letterSpacing: "0.08em" }}>
                        Secteur
                      </th>
                      <th className="mono text-xs uppercase tracking-widest text-left py-2.5 px-4" style={{ color: "var(--color-text-3)", fontWeight: 500, letterSpacing: "0.08em" }}>
                        Conformités
                      </th>
                      <th
                        className="mono text-xs uppercase tracking-widest text-left py-2.5 px-4 cursor-pointer select-none hover:text-white transition-colors"
                        style={{ color: "var(--color-cyan)", fontWeight: 600, letterSpacing: "0.08em" }}
                        title="Tri décroissant"
                      >
                        Score ↓
                      </th>
                      <th
                        className="mono text-xs uppercase tracking-widest text-left py-2.5 px-4 cursor-pointer select-none transition-colors"
                        style={{ color: "var(--color-text-3)", fontWeight: 500, letterSpacing: "0.08em" }}
                      >
                        À traiter ⇅
                      </th>
                      <th
                        className="mono text-xs uppercase tracking-widest text-left py-2.5 px-4 cursor-pointer select-none transition-colors"
                        style={{ color: "var(--color-text-3)", fontWeight: 500, letterSpacing: "0.08em" }}
                      >
                        Prochain audit ⇅
                      </th>
                      <th className="mono text-xs uppercase tracking-widest text-left py-2.5 px-4" style={{ color: "var(--color-text-3)", fontWeight: 500, letterSpacing: "0.08em" }}>
                        État
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {TENANTS.map((t, idx) => {
                      const selected = idx === 0;
                      return (
                        <tr
                          key={t.name}
                          style={{
                            borderBottom: "1px solid var(--color-border)",
                            background: selected
                              ? "color-mix(in srgb, var(--color-cyan) 6%, transparent)"
                              : "transparent",
                            borderLeft: selected
                              ? "2px solid var(--color-cyan)"
                              : "2px solid transparent",
                            cursor: "pointer",
                          }}
                          className="hover:bg-white/2 transition-colors"
                        >
                          <td className="py-3 px-4">
                            <div className="font-semibold" style={{ color: "var(--color-text)" }}>{t.name}</div>
                            <div className="mono text-xs num" style={{ color: "var(--color-text-3)" }}>
                              {t.size} collaborateurs
                            </div>
                          </td>
                          <td className="py-3 px-4" style={{ color: "var(--color-text-2)" }}>{t.sector}</td>
                          <td className="py-3 px-4">
                            <div className="flex flex-wrap gap-1">
                              {t.frameworks.map((f) => (
                                <span
                                  key={f}
                                  className="mono text-xs"
                                  style={{
                                    padding: "1px 6px",
                                    border: "1px solid var(--color-cyan-dim)",
                                    color: "var(--color-cyan)",
                                    background: "rgba(0,191,216,0.05)",
                                    borderRadius: 2,
                                    letterSpacing: "0.04em",
                                    fontSize: "0.65rem",
                                    textTransform: "uppercase",
                                  }}
                                >
                                  {f}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <ScoreCell score={t.score} />
                          </td>
                          <td
                            className="py-3 px-4 mono num"
                            style={{ color: t.findings > 5 ? "var(--color-warning)" : "var(--color-text-2)" }}
                          >
                            {t.findings}
                          </td>
                          <td className="py-3 px-4 mono text-xs" style={{ color: nextAuditColor(t.status) }}>
                            {t.nextAudit}
                            {t.status === "ok" ? "" : " ⚠"}
                          </td>
                          <td className="py-3 px-4">
                            <StatusBadge status={t.status} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* PME reassurance widgets — clickable shortcuts to detail pages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
            <ShortcutCard
              href="/demo/rapports"
              accent="var(--color-success)"
              icon="✓"
              title="Cyber-assurance"
              body={<>Critères AXA, Generali et Hiscox satisfaits.</>}
              cta="Télécharger le certificat →"
            />

            <ShortcutCard
              href="/demo/equipes"
              accent="var(--color-cyan)"
              icon="●"
              title="Sensibilisation équipe"
              body={
                <>
                  <span className="num font-semibold" style={{ color: "var(--color-text)" }}>38/42</span>{" "}
                  collaborateurs ont terminé le module anti-phishing du mois.
                </>
              }
              cta="Relancer les 4 retardataires →"
            />

            <ShortcutCard
              href="/demo/documents"
              accent="var(--color-warning)"
              icon="☰"
              title="Prochain audit"
              body={
                <>
                  Audit RGPD annuel prévu le{" "}
                  <span className="num font-semibold" style={{ color: "var(--color-text)" }}>30 juin 2026</span>.
                  Dossier de preuves déjà prêt à 78 %.
                </>
              }
              cta="Ouvrir le dossier →"
            />
          </div>
        </>
  );
}

/* ─── Sub-components ──────────────────────────── */

function ShortcutCard({
  href,
  accent,
  icon,
  title,
  body,
  cta,
}: Readonly<{
  href: string;
  accent: string;
  icon: string;
  title: string;
  body: ReactNode;
  cta: string;
}>) {
  return (
    <Link
      href={href}
      className="group block transition-all"
      style={{
        border: "1px solid var(--color-border)",
        borderTop: `2px solid ${accent}`,
        borderRadius: "var(--radius)",
        padding: "1.1rem 1.25rem",
        background: "var(--color-surface)",
        textDecoration: "none",
        position: "relative",
      }}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <span
          aria-hidden="true"
          style={{
            width: 22,
            height: 22,
            borderRadius: 999,
            background: `color-mix(in srgb, ${accent} 18%, transparent)`,
            color: accent,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.8rem",
            fontWeight: 700,
          }}
        >
          {icon}
        </span>
        <span className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
          {title}
        </span>
      </div>
      <p className="text-xs" style={{ color: "var(--color-text-2)", lineHeight: 1.5 }}>
        {body}
      </p>
      <span
        className="mono text-xs uppercase tracking-wider mt-3 inline-block group-hover:translate-x-0.5 transition-transform"
        style={{ color: accent, letterSpacing: "0.06em" }}
      >
        {cta}
      </span>
    </Link>
  );
}

function NavGroup({
  title,
  items,
}: Readonly<{
  title?: string;
  items: NavItem[];
}>) {
  const pathname = usePathname();
  return (
    <div className="mb-5">
      {title && (
        <div
          className="mono text-xs font-bold uppercase tracking-widest mb-2 px-3"
          style={{ color: "var(--color-text-3)", fontSize: "0.65rem", letterSpacing: "0.1em" }}
        >
          {title}
        </div>
      )}
      <ul className="space-y-0.5">
        {items.map((it) => {
          const isActive = pathname === it.href;
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                aria-current={isActive ? "page" : undefined}
                className="w-full flex items-center justify-between px-3 py-2 text-sm transition-colors"
                style={{
                  borderRadius: "var(--radius-sm)",
                  background: isActive ? "rgba(218,47,47,0.10)" : "transparent",
                  borderLeft: isActive ? "2px solid var(--color-accent)" : "2px solid transparent",
                  paddingLeft: isActive ? "calc(0.75rem - 2px)" : "0.75rem",
                  color: isActive ? "var(--color-accent)" : "var(--color-text-2)",
                  textAlign: "left",
                  textDecoration: "none",
                }}
              >
                <span className="flex items-center gap-2.5 min-w-0" style={{ fontWeight: isActive ? 600 : 500 }}>
                  <Icon
                    name={it.icon}
                    size={16}
                    style={{
                      color: isActive ? "var(--color-accent)" : "var(--color-text-3)",
                      flexShrink: 0,
                    }}
                  />
                  <span className="truncate">{it.label}</span>
                </span>
                {it.badge !== undefined && (
                  <span
                    className="mono text-xs"
                    style={{
                      padding: "1px 6px",
                      border: "1px solid var(--color-border-strong)",
                      color: "var(--color-text-3)",
                      borderRadius: 2,
                      fontSize: "0.65rem",
                    }}
                  >
                    {it.badge}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function KPICard({
  label,
  value,
  suffix,
  color,
  delta,
  deltaDown = false,
}: {
  label: string;
  value: number;
  suffix?: string;
  color: string;
  delta: string;
  deltaDown?: boolean;
}) {
  return (
    <div
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius)",
        padding: "1rem 1.1rem",
        background: "var(--color-surface)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: color,
        }}
      />
      <div
        style={{
          fontSize: "1.85rem",
          fontWeight: 800,
          color,
          lineHeight: 1,
          letterSpacing: "-0.02em",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        <Counter value={value} suffix={suffix ?? ""} />
      </div>
      <div
        className="mono mt-2 text-xs uppercase font-medium"
        style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
      >
        {label}
      </div>
      <div
        className="mono mt-1 text-xs"
        style={{ color: deltaDown ? "var(--color-warning)" : "var(--color-success)" }}
      >
        {deltaDown ? "↓ " : "↑ "}{delta}
      </div>
    </div>
  );
}

function ActivityChart() {
  // Static SVG sparkline + alert markers — animated reveal via fade.
  return (
    <svg viewBox="0 0 600 140" width="100%" preserveAspectRatio="none" style={{ height: 160 }} role="img" aria-label="Niveau de protection sur 24 heures"><title>Niveau de protection sur 24 heures</title>
      <defs>
        <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="rgba(0,191,216,0.20)" />
          <stop offset="1" stopColor="rgba(0,191,216,0.0)" />
        </linearGradient>
      </defs>

      {/* grid lines */}
      <line x1="0" y1="35" x2="600" y2="35" stroke="#1F3553" strokeDasharray="2,3" />
      <line x1="0" y1="70" x2="600" y2="70" stroke="#1F3553" strokeDasharray="2,3" />
      <line x1="0" y1="105" x2="600" y2="105" stroke="#1F3553" strokeDasharray="2,3" />

      {/* area + line */}
      <polygon
        points="0,90 50,82 100,75 150,88 200,72 250,58 300,52 350,60 400,55 450,45 500,42 550,38 600,30 600,130 0,130"
        fill="url(#chartFill)"
      />
      <polyline
        points="0,90 50,82 100,75 150,88 200,72 250,58 300,52 350,60 400,55 450,45 500,42 550,38 600,30"
        fill="none"
        stroke="#00BFD8"
        strokeWidth="1.8"
      />

      {/* alert markers */}
      <circle cx="200" cy="20" r="4" fill="#FFA000" />
      <circle cx="380" cy="20" r="5" fill="#DC0000" />
      <circle cx="540" cy="20" r="4" fill="#FFA000" />

      {/* x-axis labels */}
      <text x="0" y="135" fill="#6B7E96" fontFamily="IBM Plex Mono" fontSize="9">00:00</text>
      <text x="290" y="135" fill="#6B7E96" fontFamily="IBM Plex Mono" fontSize="9">12:00</text>
      <text x="565" y="135" fill="#6B7E96" fontFamily="IBM Plex Mono" fontSize="9">23:59</text>
    </svg>
  );
}

function nextAuditColor(status: "ok" | "warn" | "critical"): string {
  if (status === "critical") return "var(--color-critical)";
  if (status === "warn") return "var(--color-warning)";
  return "var(--color-text-2)";
}

function ScoreCell({ score }: { score: number }) {
  const color =
    score >= 85
      ? "var(--color-success)"
      : score >= 65
      ? "var(--color-warning)"
      : "var(--color-critical)";

  return (
    <div className="flex items-center gap-2">
      <span className="mono font-bold" style={{ color, fontSize: "0.9rem" }}>
        {score}
      </span>
      <div
        className="hidden md:block"
        style={{
          width: 60,
          height: 4,
          background: "var(--color-border)",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${score}%`,
            height: "100%",
            background: color,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: "ok" | "warn" | "critical" }) {
  const map = {
    ok: { color: "var(--color-success)", label: "Protégé", pulse: false },
    warn: { color: "var(--color-warning)", label: "À surveiller", pulse: false },
    critical: { color: "var(--color-critical)", label: "Action requise", pulse: true },
  } as const;
  const cfg = map[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 mono text-xs font-bold"
      style={{
        padding: "3px 8px",
        borderRadius: 999,
        background: `color-mix(in srgb, ${cfg.color} 12%, transparent)`,
        border: `1px solid color-mix(in srgb, ${cfg.color} 35%, transparent)`,
        color: cfg.color,
        letterSpacing: "0.04em",
        fontSize: "0.65rem",
        textTransform: "uppercase",
      }}
    >
      <span
        className={cfg.pulse ? "pulse-dot" : ""}
        style={{
          width: 6,
          height: 6,
          borderRadius: 999,
          background: cfg.color,
          display: "inline-block",
          boxShadow: cfg.pulse ? `0 0 6px ${cfg.color}` : "none",
        }}
      />
      {cfg.label}
    </span>
  );
}

/* ShieldScoreCard — the "North Star" gauge for the PME exec */
function ShieldScoreCard({ score }: { score: number }) {
  const size = 132;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - score / 100);
  const ringColor =
    score >= 85
      ? "var(--color-success)"
      : score >= 65
      ? "var(--color-warning)"
      : "var(--color-critical)";

  return (
    <div
      style={{
        border: "1px solid var(--color-border)",
        borderTop: `2px solid ${ringColor}`,
        borderRadius: "var(--radius)",
        padding: "1.25rem",
        background: "var(--color-surface)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className="mono text-xs font-bold uppercase tracking-widest"
          style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
        >
          ▸ Niveau de protection
        </span>
        <span
          className="mono text-xs"
          style={{
            color: "var(--color-success)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            background: "color-mix(in srgb, var(--color-success) 10%, transparent)",
            padding: "2px 6px",
            borderRadius: 999,
            fontSize: "0.6rem",
          }}
        >
          Top 10 % portfolio
        </span>
      </div>
      <div className="flex items-center gap-4 mt-1">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={ringColor}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="34"
            fill="var(--color-text)"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {score}
          </text>
          <text
            x="50%"
            y="72%"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1"
            fill="var(--color-text-3)"
          >
            /100
          </text>
        </svg>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold" style={{ color: "var(--color-text)", lineHeight: 1.35 }}>
            Votre entreprise est sous protection active.
          </p>
          <p className="text-xs mt-1" style={{ color: "var(--color-text-2)", lineHeight: 1.45 }}>
            Aucun incident majeur. +3,2 pts ce mois-ci.
          </p>
          <div
            className="mono text-xs mt-2 inline-flex items-center gap-1.5"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}
          >
            <span
              className="pulse-dot"
              style={{
                width: 5,
                height: 5,
                borderRadius: 999,
                background: "var(--color-success)",
                display: "inline-block",
              }}
            />
            Surveillance 13/7 · Paris
          </div>
        </div>
      </div>
    </div>
  );
}

/* SerenityTimeline — plain-language activity feed for the PME exec */
function SerenityTimeline() {
  const items = [
    { time: "09:00", icon: "✓", color: "var(--color-success)", label: "Sauvegarde complète réussie", detail: "47 appareils · chiffrée · stockée en France" },
    { time: "10:30", icon: "✘", color: "var(--color-cyan)", label: "12 tentatives de phishing bloquées", detail: "Avant que vos équipes ne les voient dans leur boîte mail" },
    { time: "11:45", icon: "⋯", color: "var(--color-warning)", label: "Mot de passe faible détecté · service compta", detail: "Nouveau mot de passe proposé à l’utilisateur" },
    { time: "14:00", icon: "↑", color: "var(--color-cyan)", label: "Mise à jour de sécurité sur 42 postes", detail: "Déployée en arrière-plan, sans interruption" },
    { time: "16:20", icon: "✓", color: "var(--color-success)", label: "Module sensibilisation envoyé aux 4 nouveaux arrivants", detail: "Phishing + bonnes pratiques mots de passe" },
  ];
  return (
    <ol className="space-y-3 mt-1" style={{ position: "relative" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 11,
          top: 8,
          bottom: 8,
          width: 1,
          background: "var(--color-border)",
        }}
      />
      {items.map((it) => (
        <li key={it.time} className="flex items-start gap-3 relative">
          <span
            className="mono text-xs font-bold"
            style={{
              width: 22,
              height: 22,
              borderRadius: 999,
              background: `color-mix(in srgb, ${it.color} 16%, var(--color-bg))`,
              border: `1px solid color-mix(in srgb, ${it.color} 45%, transparent)`,
              color: it.color,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              position: "relative",
              zIndex: 1,
              fontSize: "0.7rem",
            }}
          >
            {it.icon}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <span
                className="mono text-xs num"
                style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}
              >
                {it.time}
              </span>
              <span className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                {it.label}
              </span>
            </div>
            <p className="text-xs mt-0.5" style={{ color: "var(--color-text-2)", lineHeight: 1.4 }}>
              {it.detail}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ====================================================================
   NotificationsDrawer — bell drawer with grouped alerts
   ==================================================================== */
function NotificationsDrawer({ onClose }: Readonly<{ onClose: () => void }>) {
  const grouped = {
    critical: PORTFOLIO_ALERTS.filter((a) => a.severity === "critical"),
    warning: PORTFOLIO_ALERTS.filter((a) => a.severity === "warning"),
    info: PORTFOLIO_ALERTS.filter((a) => a.severity === "info"),
  };
  return (
    <>
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Fermer"
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "color-mix(in srgb, var(--color-bg-deep) 60%, transparent)",
          zIndex: 60,
          border: "none",
          cursor: "default",
        }}
      />
      {/* Panel */}
      <aside
        aria-label="Centre de notifications"
        style={{
          position: "fixed",
          top: 56,
          right: 0,
          width: "min(420px, 100vw)",
          height: "calc(100vh - 56px)",
          background: "var(--color-bg)",
          borderLeft: "1px solid var(--color-border-strong)",
          boxShadow: "-12px 0 30px color-mix(in srgb, var(--color-bg-deep) 60%, transparent)",
          zIndex: 70,
          display: "flex",
          flexDirection: "column",
          animation: "slideInRight 180ms ease-out",
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ padding: "1rem 1.25rem", borderBottom: "1px solid var(--color-border)" }}
        >
          <div>
            <h2 className="text-sm font-bold" style={{ color: "var(--color-text)" }}>
              Notifications
            </h2>
            <p className="mono text-xs mt-0.5" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>
              {PORTFOLIO_ALERTS.length} événements · temps réel
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="mono text-xs uppercase tracking-wider px-2.5 py-1 cursor-pointer hover:text-white"
              style={{
                color: "var(--color-text-3)",
                border: "1px solid var(--color-border-strong)",
                borderRadius: "var(--radius-sm)",
                background: "transparent",
                fontSize: "0.65rem",
                letterSpacing: "0.06em",
              }}
            >
              Tout marquer lu
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="cursor-pointer"
              style={{
                width: 28,
                height: 28,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                background: "transparent",
                color: "var(--color-text-2)",
                fontSize: "0.9rem",
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "0.75rem 1rem 1.5rem" }}>
          {(["critical", "warning", "info"] as const).map((sev) =>
            grouped[sev].length === 0 ? null : (
              <section key={sev} style={{ marginBottom: "1.25rem" }}>
                <div
                  className="mono text-xs uppercase mb-2 flex items-center gap-2"
                  style={{
                    color: ALERT_COLOR[sev],
                    letterSpacing: "0.08em",
                    fontWeight: 700,
                    fontSize: "0.65rem",
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 999,
                      background: ALERT_COLOR[sev],
                      display: "inline-block",
                    }}
                  />
                  {ALERT_LABEL[sev]} · {grouped[sev].length}
                </div>
                <ul className="space-y-2">
                  {grouped[sev].map((a) => (
                    <li
                      key={a.tenant + a.message}
                      className="cursor-pointer hover:bg-white/5 transition-colors"
                      style={{
                        padding: "0.75rem 0.85rem",
                        border: "1px solid var(--color-border)",
                        borderLeft: `3px solid ${ALERT_COLOR[sev]}`,
                        borderRadius: "var(--radius-sm)",
                        background: "var(--color-surface)",
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className="mono text-xs uppercase font-bold"
                          style={{ color: "var(--color-cyan)", letterSpacing: "0.06em", fontSize: "0.65rem" }}
                        >
                          {a.tenant}
                        </span>
                        <span className="mono text-xs" style={{ color: "var(--color-text-3)" }}>
                          {a.time}
                        </span>
                      </div>
                      <p className="text-xs" style={{ color: "var(--color-text)", lineHeight: 1.4 }}>
                        {a.message}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          className="mono text-xs uppercase tracking-wider px-2 py-1 cursor-pointer"
                          style={{
                            background: ALERT_COLOR[sev],
                            color: sev === "info" ? "#001218" : "#FFFFFF",
                            border: "none",
                            borderRadius: "var(--radius-sm)",
                            fontSize: "0.6rem",
                            letterSpacing: "0.06em",
                            fontWeight: 700,
                          }}
                        >
                          Traiter
                        </button>
                        <button
                          type="button"
                          className="mono text-xs uppercase tracking-wider px-2 py-1 cursor-pointer"
                          style={{
                            background: "transparent",
                            color: "var(--color-text-2)",
                            border: "1px solid var(--color-border-strong)",
                            borderRadius: "var(--radius-sm)",
                            fontSize: "0.6rem",
                            letterSpacing: "0.06em",
                          }}
                        >
                          Plus tard
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ),
          )}
        </div>

        <div
          className="flex items-center justify-between"
          style={{ padding: "0.85rem 1.25rem", borderTop: "1px solid var(--color-border)" }}
        >
          <Link
            href="/demo/surveillance"
            onClick={onClose}
            className="mono text-xs uppercase tracking-wider hover:text-white"
            style={{ color: "var(--color-cyan)", letterSpacing: "0.06em", fontSize: "0.7rem" }}
          >
            Voir toute l'activité SOC →
          </Link>
          <Link
            href="/demo/profil"
            onClick={onClose}
            className="mono text-xs uppercase tracking-wider"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.06em", fontSize: "0.7rem" }}
          >
            Préférences
          </Link>
        </div>
      </aside>
    </>
  );
}
