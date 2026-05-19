import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Rapports & assurance · Égide", robots: { index: false } };

const REPORTS = [
  { name: "Attestation cyber-assurance · AXA", period: "Q2 2026", generated: "1 avril 2026", recipient: "Mme Lefèvre · courtier", status: { c: "var(--color-success)", l: "Envoyée" } },
  { name: "Rapport posture mensuel · Direction", period: "Avril 2026", generated: "1 mai 2026", recipient: "Marc B., Sophie L.", status: { c: "var(--color-success)", l: "Lu" } },
  { name: "Rapport audit ANSSI · Q1", period: "Q1 2026", generated: "5 avril 2026", recipient: "Conseil d'administration", status: { c: "var(--color-success)", l: "Archivé" } },
  { name: "Bilan sensibilisation équipe", period: "Mars 2026", generated: "31 mars 2026", recipient: "RH · Aïcha B.", status: { c: "var(--color-success)", l: "Diffusé" } },
  { name: "Attestation RGPD · prospect XYZ", period: "À la demande", generated: "12 mars 2026", recipient: "Commercial · appel d'offres", status: { c: "var(--color-cyan)", l: "Personnalisée" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Rapports & assurance"
        subtitle="Vos preuves de sécurité, prêtes à transmettre à un assureur, un auditeur ou un client exigeant"
        primaryCta={{ label: "Générer une attestation à la demande", color: "cyan" }}
        secondaryCta="Programmer un rapport"
        kpis={[
          { label: "Score posture (Égide)", value: "87/100", color: "var(--color-success)", hint: "Top 10 % portefeuille" },
          { label: "Couverture cyber", value: "500 k€", color: "var(--color-cyan)", hint: "AXA · police active" },
          { label: "Économie sur prime annuelle", value: "− 28 %", color: "var(--color-success)", hint: "vs. moyenne secteur" },
          { label: "Rapports diffusés (12m)", value: "47", color: "var(--color-text)", hint: "4 / mois en moyenne" },
        ]}
        sections={[
          {
            title: "Attestation cyber-assurance · prête",
            badge: { color: "var(--color-success)", label: "Conforme AXA / Generali / Hiscox" },
            body: (
              <div className="text-sm space-y-3" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Égide génère <strong style={{ color: "var(--color-text)" }}>en temps réel</strong> les preuves attendues par votre assureur : MFA, sauvegardes, EDR, sensibilisation, plan de réponse.</p>
                <p>Format : PDF signé électroniquement + JSON certifié horodatage qualifié.</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <button type="button" className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer" style={{ background: "var(--color-cyan)", color: "#001218", borderRadius: "var(--radius-sm)", border: "none", letterSpacing: "0.06em" }}>Télécharger le PDF</button>
                  <button type="button" className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer" style={{ background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border-strong)", borderRadius: "var(--radius-sm)", letterSpacing: "0.06em" }}>Envoyer à mon courtier</button>
                </div>
                <p className="mono text-xs pt-1" style={{ color: "var(--color-text-3)" }}>Dernière émission : 1 avril 2026 · révoquée et réémise à chaque changement de posture</p>
              </div>
            ),
          },
          {
            title: "Rapport pour appel d'offres",
            badge: { color: "var(--color-cyan)", label: "Personnalisable" },
            body: (
              <div className="text-sm space-y-3" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Vous répondez à un appel d'offres qui exige des preuves cyber ? Égide génère un <strong style={{ color: "var(--color-text)" }}>dossier sur mesure</strong> en moins de 2 minutes.</p>
                <ul className="space-y-1.5 ml-3">
                  <li>• Référentiel ISO 27001 (mapping automatique)</li>
                  <li>• Référentiel NIS2 / DORA</li>
                  <li>• Référentiel RGPD article 32</li>
                  <li>• Référentiel ANSSI · cyber PME</li>
                </ul>
                <button type="button" className="mono text-xs uppercase tracking-wider px-3 py-1.5 mt-1 cursor-pointer" style={{ background: "var(--color-cyan)", color: "#001218", borderRadius: "var(--radius-sm)", border: "none", letterSpacing: "0.06em" }}>Démarrer un dossier client</button>
              </div>
            ),
          },
        ]}
        table={{
          title: "Historique des rapports émis",
          columns: [
            { label: "Rapport" },
            { label: "Période" },
            { label: "Émis le" },
            { label: "Destinataire" },
            { label: "État" },
          ],
          rows: REPORTS.map((r) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{r.name}</span>,
              <span key="p" className="mono text-xs" style={{ color: "var(--color-cyan)", letterSpacing: "0.06em" }}>{r.period}</span>,
              <span key="g" className="mono text-xs">{r.generated}</span>,
              r.recipient,
              <StatusPill key="s" color={r.status.c} label={r.status.l} />,
            ],
          })),
          footer: "Tous les rapports sont signés électroniquement (eIDAS qualifié) et conservés 10 ans",
        }}
        extra={<ReportScheduling />}
      />
    </DashboardShell>
  );
}

/* ---- Recurring report schedules ---- */
const SCHEDULES = [
  { name: "Rapport posture mensuel · Direction", cadence: "1er de chaque mois · 08:00", recipients: "Marc B., Sophie L.", nextRun: "1 juin 2026", active: true },
  { name: "Attestation cyber-assurance", cadence: "À chaque changement de posture", recipients: "Courtier AXA · Mme Lefèvre", nextRun: "Déclenché par événement", active: true },
  { name: "Bilan sensibilisation équipe", cadence: "Dernier vendredi du mois · 17:00", recipients: "RH · Aïcha B.", nextRun: "31 mai 2026", active: true },
  { name: "Rapport audit ANSSI trimestriel", cadence: "1er jour du trimestre · 09:00", recipients: "Conseil d'administration", nextRun: "1 juil. 2026", active: true },
  { name: "Bulletin sécurité menace · secteur", cadence: "Chaque lundi · 07:30", recipients: "Toute l'équipe (42 personnes)", nextRun: "19 mai 2026", active: false },
];

function ReportScheduling(): ReactNode {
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
            Rapports automatiques · cron interne
          </h3>
          <p className="mono text-xs mt-0.5" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>
            Générés par Égide, signés eIDAS, livrés par e-mail · pas un seul fichier à produire à la main
          </p>
        </div>
        <button
          type="button"
          className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer"
          style={{ background: "var(--color-cyan)", color: "#001218", borderRadius: "var(--radius-sm)", border: "none", letterSpacing: "0.06em", fontWeight: 700 }}
        >
          + Programmer un rapport
        </button>
      </div>

      <ul className="space-y-2">
        {SCHEDULES.map((s) => (
          <li
            key={s.name}
            className="flex items-center justify-between gap-4 flex-wrap p-3"
            style={{
              border: "1px solid var(--color-border)",
              borderLeft: `3px solid ${s.active ? "var(--color-success)" : "var(--color-text-3)"}`,
              borderRadius: "var(--radius-sm)",
              background: "var(--color-bg)",
            }}
          >
            <div className="flex-1 min-w-0" style={{ minWidth: 220 }}>
              <div className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{s.name}</div>
              <div className="mono text-xs mt-1" style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}>
                <span style={{ color: "var(--color-cyan)" }}>⏰ {s.cadence}</span>
                <span style={{ margin: "0 6px", color: "var(--color-text-3)" }}>·</span>
                <span>✉ {s.recipients}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="mono text-xs" style={{ color: "var(--color-text-2)", letterSpacing: "0.04em" }}>
                Prochain : <span style={{ color: "var(--color-text)", fontWeight: 600 }}>{s.nextRun}</span>
              </div>
              <StatusPill color={s.active ? "var(--color-success)" : "var(--color-text-3)"} label={s.active ? "Actif" : "En pause"} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
