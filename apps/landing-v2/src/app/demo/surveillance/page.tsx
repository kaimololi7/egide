import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Surveillance 24/7 · Égide", robots: { index: false } };

const EVENTS = [
  { time: "16:42", what: "Tentative phishing bloquée", who: "Compta · pièce jointe douteuse", severity: { c: "var(--color-success)", l: "Bloquée" } },
  { time: "15:18", what: "Connexion inhabituelle (Maroc)", who: "Marc B. · validée par MFA", severity: { c: "var(--color-success)", l: "Validée" } },
  { time: "14:00", what: "Mise à jour sécurité installée", who: "5 postes Windows", severity: { c: "var(--color-success)", l: "Auto" } },
  { time: "11:45", what: "Mot de passe faible détecté", who: "Service compta · proposé en 1 clic", severity: { c: "var(--color-warning)", l: "À valider" } },
  { time: "10:30", what: "Email de phishing en masse stoppé", who: "12 emails interceptés (faux Pôle Emploi)", severity: { c: "var(--color-success)", l: "Bloquée" } },
  { time: "09:00", what: "Sauvegarde de nuit terminée", who: "847 Go · 100 % intègre", severity: { c: "var(--color-success)", l: "OK" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Surveillance 24/7"
        subtitle="Votre SOC France · 13h / 7j · Paris + astreinte nuit ANSSI"
        primaryCta={{ label: "Appeler l'expert d'astreinte", color: "accent" }}
        secondaryCta="Voir le détail technique"
        kpis={[
          { label: "Menaces bloquées · 30j", value: "184", color: "var(--color-success)", hint: "+12 % vs mois préc." },
          { label: "Délai moyen de détection", value: "47 s", color: "var(--color-cyan)", hint: "Objectif < 5 min" },
          { label: "Délai moyen de réponse", value: "4 min", color: "var(--color-success)", hint: "Objectif < 15 min" },
          { label: "Faux positifs", value: "2", color: "var(--color-text-2)", hint: "Sur 184 alertes · 1 %" },
        ]}
        sections={[
          {
            title: "Qui surveille en ce moment ?",
            badge: { color: "var(--color-success)", label: "En ligne" },
            body: (
              <div className="text-sm space-y-3" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <div className="flex items-center gap-3">
                  <div style={{ width: 40, height: 40, borderRadius: 999, background: "color-mix(in srgb, var(--color-cyan) 25%, transparent)", color: "var(--color-cyan)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>JM</div>
                  <div>
                    <div className="font-semibold" style={{ color: "var(--color-text)" }}>Julien Moreau</div>
                    <div className="mono text-xs" style={{ color: "var(--color-text-3)" }}>Analyste SOC · Paris · prise de poste 14:00</div>
                  </div>
                </div>
                <p>Vos données et alertes sont traitées par une équipe <strong style={{ color: "var(--color-text)" }}>basée en France</strong>, habilitée Confidentiel Défense.</p>
              </div>
            ),
          },
          {
            title: "Promesse de service",
            badge: { color: "var(--color-cyan)", label: "SLA" },
            body: (
              <ul className="space-y-2 text-sm" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <li>• Détection d'une menace critique en <strong style={{ color: "var(--color-text)" }}>moins de 5 min</strong>.</li>
                <li>• Premier appel humain en <strong style={{ color: "var(--color-text)" }}>moins de 15 min</strong>.</li>
                <li>• Confinement et plan d'action en <strong style={{ color: "var(--color-text)" }}>moins d'1 h</strong>.</li>
                <li>• Compte rendu écrit dans la <strong style={{ color: "var(--color-text)" }}>journée</strong>.</li>
              </ul>
            ),
          },
        ]}
        table={{
          title: "Activité de surveillance · aujourd'hui",
          columns: [
            { label: "Heure" },
            { label: "Événement" },
            { label: "Contexte" },
            { label: "Issue" },
          ],
          rows: EVENTS.map((e) => ({
            cells: [
              <span key="t" className="mono text-xs num" style={{ color: "var(--color-text-3)" }}>{e.time}</span>,
              <span key="w" style={{ color: "var(--color-text)", fontWeight: 600 }}>{e.what}</span>,
              <span key="c" className="text-xs">{e.who}</span>,
              <StatusPill key="s" color={e.severity.c} label={e.severity.l} />,
            ],
          })),
        }}
        extra={<IncidentWorkflow />}
      />
    </DashboardShell>
  );
}

/* ---- Incident response workflow ---- */
const PHASES: { label: string; sla: string; done: boolean; current?: boolean; detail: string }[] = [
  { label: "Détection", sla: "T+0 min", done: true, detail: "Sauvegarde non chiffrée détectée sur NAS Marais Pharma (Wazuh rule 5402)" },
  { label: "Triage SOC", sla: "T+3 min", done: true, detail: "Julien Moreau (analyste niveau 2) prend en charge · ticket INC-2487" },
  { label: "Confinement", sla: "T+12 min", done: true, current: true, detail: "Accès NAS isolé du réseau · clé KMS révoquée · client averti par appel" },
  { label: "Remédiation", sla: "T+1 h", done: false, detail: "Restauration depuis snapshot J-1 chiffré · vérification d'intégrité" },
  { label: "Compte rendu & leçons", sla: "T+24 h", done: false, detail: "Rapport signé électroniquement envoyé dirigeant + assureur" },
];

function IncidentWorkflow(): ReactNode {
  return (
    <div
      className="mb-6"
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius)",
        padding: "1.25rem",
        background: "var(--color-surface)",
      }}
    >
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div>
          <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
            Incident en cours · INC-2487 · Marais Pharma
          </h3>
          <p className="mono text-xs mt-0.5" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>
            Sauvegarde non chiffrée · ouvert il y a 12 min · SLA contention 1 h · 47 min restantes
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer"
            style={{ background: "var(--color-accent)", color: "#FFFFFF", borderRadius: "var(--radius-sm)", border: "none", letterSpacing: "0.06em", fontWeight: 700 }}
          >
            Escalader
          </button>
          <button
            type="button"
            className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer"
            style={{ background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border-strong)", borderRadius: "var(--radius-sm)", letterSpacing: "0.06em" }}
          >
            Voir le runbook
          </button>
        </div>
      </div>

      <ol className="space-y-3 mt-4" style={{ position: "relative" }}>
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: 11, top: 10, bottom: 10, width: 1, background: "var(--color-border)" }}
        />
        {PHASES.map((p) => {
          let color = "var(--color-text-3)";
          if (p.done && !p.current) color = "var(--color-success)";
          if (p.current) color = "var(--color-cyan)";
          const icon = p.current ? "▸" : p.done ? "✓" : "·";
          return (
            <li key={p.label} className="flex items-start gap-3 relative">
              <span
                className="mono text-xs font-bold"
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  background: `color-mix(in srgb, ${color} 18%, var(--color-bg))`,
                  border: `1px solid color-mix(in srgb, ${color} 50%, transparent)`,
                  color,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  position: "relative",
                  zIndex: 1,
                  fontSize: "0.7rem",
                }}
              >
                {icon}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-3 flex-wrap">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{p.label}</span>
                    {p.current && (
                      <span
                        className="mono text-xs uppercase font-bold"
                        style={{
                          color: "var(--color-cyan)",
                          background: "color-mix(in srgb, var(--color-cyan) 12%, transparent)",
                          padding: "1px 6px",
                          borderRadius: 999,
                          fontSize: "0.6rem",
                          letterSpacing: "0.06em",
                        }}
                      >
                        En cours
                      </span>
                    )}
                  </div>
                  <span className="mono text-xs" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>SLA {p.sla}</span>
                </div>
                <p className="text-xs mt-1" style={{ color: "var(--color-text-2)", lineHeight: 1.45 }}>{p.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
