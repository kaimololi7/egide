import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Facturation · Égide", robots: { index: false } };

const INVOICES = [
  { num: "EGD-2025-0412", period: "Avril 2025", amount: "1 890 €", method: "SEPA · Crédit Agricole", status: { c: "var(--color-cyan)", l: "À venir 5 mai" } },
  { num: "EGD-2025-0312", period: "Mars 2025", amount: "1 890 €", method: "SEPA", status: { c: "var(--color-success)", l: "Payée" } },
  { num: "EGD-2025-0212", period: "Février 2025", amount: "1 890 €", method: "SEPA", status: { c: "var(--color-success)", l: "Payée" } },
  { num: "EGD-2025-0112", period: "Janvier 2025", amount: "1 890 €", method: "SEPA", status: { c: "var(--color-success)", l: "Payée" } },
  { num: "EGD-2024-1212", period: "Décembre 2024", amount: "1 890 €", method: "SEPA", status: { c: "var(--color-success)", l: "Payée" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Facturation"
        subtitle="Forfait Sérénité 50 · 42 collaborateurs · engagement annuel"
        primaryCta={{ label: "Télécharger toutes les factures", color: "cyan" }}
        secondaryCta="Modifier le moyen de paiement"
        kpis={[
          { label: "Forfait actuel", value: "Sérénité 50", color: "var(--color-cyan)", hint: "Jusqu'à 50 collaborateurs" },
          { label: "Coût mensuel", value: "1 890 €", color: "var(--color-text)", hint: "45 € / collab · HT" },
          { label: "Engagement", value: "12 mois", color: "var(--color-success)", hint: "Renouvellement 1 nov." },
          { label: "Prochain prélèvement", value: "5 mai", color: "var(--color-cyan)", hint: "SEPA · Crédit Agricole" },
        ]}
        sections={[
          {
            title: "Ce qui est inclus",
            badge: { color: "var(--color-success)", label: "Tout-en-un" },
            body: (
              <ul className="space-y-1.5 text-sm" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <li>✓ Surveillance 24/7 par SOC France</li>
                <li>✓ Antivirus + EDR sur tous les postes</li>
                <li>✓ Sauvegardes 3-2-1 + tests mensuels</li>
                <li>✓ Coffre-fort numérique illimité</li>
                <li>✓ Audit ANSSI semestriel</li>
                <li>✓ Sensibilisation équipe (4 campagnes / an)</li>
                <li>✓ SOS expert · 13h/7j</li>
                <li>✓ Garantie cyber-assurance (AXA, plafond 500 k€)</li>
              </ul>
            ),
          },
          {
            title: "Évolution",
            badge: { color: "var(--color-cyan)", label: "Conseil" },
            body: (
              <div className="text-sm space-y-2.5" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Vous êtes actuellement à <strong style={{ color: "var(--color-text)" }}>42 / 50 collaborateurs</strong>. Si vous franchissez le seuil, basculement automatique au forfait <strong style={{ color: "var(--color-text)" }}>Sérénité 100</strong> (3 600 €/mois).</p>
                <button type="button" className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer" style={{ background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border-strong)", borderRadius: "var(--radius-sm)", letterSpacing: "0.06em" }}>Comparer les forfaits</button>
              </div>
            ),
          },
        ]}
        table={{
          title: "Historique des factures",
          columns: [
            { label: "Numéro" },
            { label: "Période" },
            { label: "Montant HT" },
            { label: "Moyen" },
            { label: "État" },
          ],
          rows: INVOICES.map((i) => ({
            cells: [
              <span key="n" className="mono text-xs" style={{ color: "var(--color-text)", fontWeight: 600 }}>{i.num}</span>,
              i.period,
              <span key="a" className="num font-semibold" style={{ color: "var(--color-text)" }}>{i.amount}</span>,
              <span key="m" className="text-xs">{i.method}</span>,
              <StatusPill key="s" color={i.status.c} label={i.status.l} />,
            ],
          })),
        }}
      />
    </DashboardShell>
  );
}
