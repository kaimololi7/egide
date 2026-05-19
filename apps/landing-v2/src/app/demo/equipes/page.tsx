import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = {
  title: "Mes équipes · Égide",
  robots: { index: false },
};

const PEOPLE = [
  { name: "Marc Bertin", role: "Dirigeant", email: "marc@acme.fr", status: { c: "var(--color-success)", l: "Sécurisé" }, mfa: "✓", devices: 3 },
  { name: "Sophie Lefèvre", role: "DAF", email: "sophie@acme.fr", status: { c: "var(--color-success)", l: "Sécurisé" }, mfa: "✓", devices: 2 },
  { name: "Jean Dupont", role: "Compta · départ vendredi", email: "jean@acme.fr", status: { c: "var(--color-critical)", l: "Action requise" }, mfa: "✓", devices: 2 },
  { name: "Aïcha Benali", role: "RH", email: "aicha@acme.fr", status: { c: "var(--color-success)", l: "Sécurisé" }, mfa: "✓", devices: 2 },
  { name: "Nicolas Martin", role: "Commercial", email: "nicolas@acme.fr", status: { c: "var(--color-warning)", l: "MDP faible" }, mfa: "✓", devices: 3 },
  { name: "Léa Rousseau", role: "Marketing", email: "lea@acme.fr", status: { c: "var(--color-success)", l: "Sécurisé" }, mfa: "✓", devices: 2 },
  { name: "Thomas Petit", role: "Atelier", email: "thomas@acme.fr", status: { c: "var(--color-warning)", l: "MFA en attente" }, mfa: "—", devices: 1 },
  { name: "+ 35 autres", role: "Tous secteurs", email: "—", status: { c: "var(--color-success)", l: "Sécurisé" }, mfa: "✓", devices: 89 },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Mes équipes"
        subtitle="42 collaborateurs · 4 départements · 2 actions à valider"
        primaryCta={{ label: "+ Inviter un collaborateur", color: "cyan" }}
        secondaryCta="Importer CSV"
        kpis={[
          { label: "Collaborateurs", value: "42", color: "var(--color-cyan)", hint: "+1 ce mois" },
          { label: "Avec double authentification", value: "41/42", color: "var(--color-success)", hint: "98 % couverts" },
          { label: "Mots de passe faibles", value: "2", color: "var(--color-warning)", hint: "Service compta" },
          { label: "Comptes à fermer", value: "1", color: "var(--color-critical)", hint: "Jean Dupont · vendredi" },
        ]}
        table={{
          title: "Annuaire des collaborateurs",
          searchable: true,
          searchPlaceholder: "Rechercher un collaborateur ou un rôle…",
          columns: [
            { label: "Nom" },
            { label: "Rôle" },
            { label: "Email" },
            { label: "MFA", align: "left" },
            { label: "Appareils", align: "right" },
            { label: "État" },
          ],
          rows: PEOPLE.map((p) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{p.name}</span>,
              p.role,
              <span key="e" className="mono text-xs" style={{ color: "var(--color-text-3)" }}>{p.email}</span>,
              <span key="m" className="mono text-xs num" style={{ color: p.mfa === "✓" ? "var(--color-success)" : "var(--color-warning)" }}>{p.mfa}</span>,
              <span key="d" className="num">{p.devices}</span>,
              <StatusPill key="s" color={p.status.c} label={p.status.l} />,
            ],
          })),
          footer: "Synchronisé avec votre Google Workspace · dernière mise à jour il y a 4 min",
        }}
      />
    </DashboardShell>
  );
}
