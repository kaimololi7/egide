import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Documents & audit · Égide", robots: { index: false } };

const DOCS = [
  { name: "Politique de sécurité (PSSI)", type: "Référentiel", updated: "12 mars 2025", owner: "Égide · Marc B.", status: { c: "var(--color-success)", l: "Signée" } },
  { name: "Charte informatique", type: "Charte", updated: "À signer · échéance vendredi", owner: "RH · Aïcha B.", status: { c: "var(--color-warning)", l: "3 signatures manquantes" } },
  { name: "Registre des traitements RGPD", type: "RGPD", updated: "8 mars 2025", owner: "DPO externe", status: { c: "var(--color-success)", l: "À jour" } },
  { name: "Plan de continuité d'activité (PCA)", type: "Continuité", updated: "15 janv. 2025", owner: "Égide", status: { c: "var(--color-success)", l: "Testé" } },
  { name: "Analyse de risques (EBIOS RM)", type: "Risques", updated: "Atelier 1 prévu 6 mai", owner: "Égide", status: { c: "var(--color-cyan)", l: "En cours" } },
  { name: "Rapport d'audit ANSSI · Q1", type: "Audit", updated: "1 avril 2025", owner: "Égide", status: { c: "var(--color-success)", l: "Conforme 87 %" } },
  { name: "Convention prestataire IT", type: "Contrat", updated: "20 fév. 2025", owner: "Juridique", status: { c: "var(--color-success)", l: "Signée" } },
];

const HISTORY = [
  { icon: "✓", color: "var(--color-success)", label: "Audit ANSSI Q1 livré", sub: "Conformité 87 % · Top 10 % portefeuille Égide", right: "1 avril" },
  { icon: "✓", color: "var(--color-success)", label: "PSSI v3.2 signée par le dirigeant", sub: "Marc Bertin · signature électronique qualifiée", right: "12 mars" },
  { icon: "▸", color: "var(--color-cyan)", label: "Test de restauration mensuel réussi", sub: "RTO mesuré 2 h 14 · objectif 4 h tenu", right: "5 mars" },
  { icon: "!", color: "var(--color-warning)", label: "Charte informatique mise à jour", sub: "À faire re-signer aux 42 collaborateurs", right: "28 fév." },
  { icon: "✓", color: "var(--color-success)", label: "Registre RGPD actualisé", sub: "12 nouveaux traitements documentés", right: "8 mars" },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Documents & audit"
        subtitle="Tout ce qu'il vous faut pour prouver votre conformité · 3 actions à valider"
        primaryCta={{ label: "Télécharger le dossier complet (PDF)", color: "cyan" }}
        secondaryCta="Partager avec un auditeur"
        kpis={[
          { label: "Documents à jour", value: "12/13", color: "var(--color-success)", hint: "Charte en attente" },
          { label: "Score conformité ANSSI", value: "87 %", color: "var(--color-success)", hint: "Top 10 % portefeuille" },
          { label: "Prochain audit RGPD", value: "30 juin", color: "var(--color-cyan)", hint: "Préparé par Égide" },
          { label: "Actions à valider", value: "3", color: "var(--color-warning)", hint: "Vendredi au plus tard" },
        ]}
        table={{
          title: "Vos documents de gouvernance",
          columns: [
            { label: "Document" },
            { label: "Catégorie" },
            { label: "Dernière mise à jour" },
            { label: "Propriétaire" },
            { label: "État" },
          ],
          rows: DOCS.map((d) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{d.name}</span>,
              <span key="t" className="mono text-xs" style={{ color: "var(--color-cyan)", letterSpacing: "0.06em" }}>{d.type}</span>,
              <span key="u" className="mono text-xs">{d.updated}</span>,
              d.owner,
              <StatusPill key="s" color={d.status.c} label={d.status.l} />,
            ],
          })),
        }}
        list={{
          title: "Historique de conformité · 30 derniers jours",
          items: HISTORY,
        }}
        extra={<ComplianceChecklist />}
      />
    </DashboardShell>
  );
}

/* ---- Compliance checklist by framework ---- */
type Item = { label: string; done: boolean; owner?: string };
type Framework = { name: string; pct: number; color: string; nextMilestone: string; items: Item[] };

const FRAMEWORKS: Framework[] = [
  {
    name: "RGPD · article 32",
    pct: 96,
    color: "var(--color-success)",
    nextMilestone: "Revue trimestrielle · 30 juin 2026",
    items: [
      { label: "Registre des traitements à jour", done: true, owner: "DPO" },
      { label: "Mesures techniques · chiffrement, MFA, sauvegarde", done: true, owner: "Égide" },
      { label: "Notification CNIL < 72 h · runbook validé", done: true, owner: "Égide" },
      { label: "Analyse d'impact (AIPD) clients sensibles", done: false, owner: "DPO" },
    ],
  },
  {
    name: "NIS2 · entité essentielle",
    pct: 78,
    color: "var(--color-cyan)",
    nextMilestone: "Audit préparatoire · 14 jours",
    items: [
      { label: "Gouvernance cyber · rôles & comité définis", done: true, owner: "Direction" },
      { label: "Plan de gestion d'incident · test annuel", done: true, owner: "Égide" },
      { label: "Chaîne fournisseurs · questionnaires recueillis", done: true, owner: "Achats" },
      { label: "Sensibilisation dirigeants · module annuel signé", done: false, owner: "Marc B." },
      { label: "Notification ANSSI < 24 h · runbook", done: false, owner: "Égide" },
    ],
  },
  {
    name: "ISO 27001 · SMSI",
    pct: 52,
    color: "var(--color-warning)",
    nextMilestone: "Pré-audit blanc · 12 sept. 2026",
    items: [
      { label: "Politique de sécurité (PSSI) signée", done: true, owner: "Marc B." },
      { label: "Inventaire des actifs classé", done: true, owner: "Égide" },
      { label: "Analyse de risques EBIOS RM · 5 ateliers", done: false, owner: "Égide" },
      { label: "Déclaration d'applicabilité (SoA)", done: false, owner: "Égide" },
      { label: "Indicateurs & revue de direction", done: false, owner: "Direction" },
    ],
  },
  {
    name: "Cyber-assurance · AXA",
    pct: 100,
    color: "var(--color-success)",
    nextMilestone: "Renouvellement · 1 jan. 2027",
    items: [
      { label: "MFA sur 100 % comptes admin", done: true },
      { label: "Sauvegardes chiffrées · test mensuel passé", done: true },
      { label: "EDR déployé sur 100 % postes", done: true },
      { label: "Sensibilisation annuelle attestée", done: true },
    ],
  },
];

function ComplianceChecklist(): ReactNode {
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
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
            Checklist conformité par référentiel
          </h3>
          <p className="mono text-xs mt-0.5" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>
            Égide pilote les actions · vous validez les jalons
          </p>
        </div>
        <button
          type="button"
          className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer"
          style={{ background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border-strong)", borderRadius: "var(--radius-sm)", letterSpacing: "0.06em" }}
        >
          Exporter la checklist (PDF)
        </button>
      </div>

      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {FRAMEWORKS.map((f) => (
          <div
            key={f.name}
            style={{
              border: "1px solid var(--color-border)",
              borderLeft: `3px solid ${f.color}`,
              borderRadius: "var(--radius-sm)",
              padding: "0.85rem 1rem",
              background: "var(--color-bg)",
            }}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-bold" style={{ color: "var(--color-text)" }}>{f.name}</span>
              <span className="mono num text-sm font-bold" style={{ color: f.color }}>{f.pct} %</span>
            </div>
            <div
              aria-hidden="true"
              style={{ width: "100%", height: 4, background: "var(--color-border)", borderRadius: 999, overflow: "hidden", marginBottom: 10 }}
            >
              <div style={{ width: `${f.pct}%`, height: "100%", background: f.color, transition: "width 300ms" }} />
            </div>
            <div className="mono text-xs mb-2.5" style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}>
              {f.nextMilestone}
            </div>
            <ul className="space-y-1.5">
              {f.items.map((it) => (
                <li key={it.label} className="flex items-start gap-2 text-xs">
                  <span
                    aria-hidden="true"
                    className="mono font-bold"
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      background: it.done ? "color-mix(in srgb, var(--color-success) 18%, transparent)" : "transparent",
                      border: it.done ? "1px solid var(--color-success)" : "1px solid var(--color-border-strong)",
                      color: it.done ? "var(--color-success)" : "transparent",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.6rem",
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    ✓
                  </span>
                  <span style={{ color: it.done ? "var(--color-text-2)" : "var(--color-text)", lineHeight: 1.4, textDecoration: it.done ? "line-through" : "none" }}>
                    {it.label}
                    {it.owner && (
                      <span className="mono" style={{ color: "var(--color-text-3)", marginLeft: 6, fontSize: "0.65rem" }}>· {it.owner}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
