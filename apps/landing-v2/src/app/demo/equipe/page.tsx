import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Équipe · Égide", robots: { index: false } };

const MEMBERS = [
  { name: "Marc Bertin", email: "marc@acme.fr", role: "Propriétaire", lastSeen: "il y a 2 min", status: { c: "var(--color-success)", l: "Actif" } },
  { name: "Sophie Lefèvre", email: "sophie@acme.fr", role: "Admin (Finance)", lastSeen: "il y a 14 min", status: { c: "var(--color-success)", l: "Actif" } },
  { name: "Aïcha Benali", email: "aicha@acme.fr", role: "Admin (RH)", lastSeen: "il y a 1 h", status: { c: "var(--color-success)", l: "Actif" } },
  { name: "Julien Moreau", email: "julien@egide.fr", role: "Égide · Analyste SOC", lastSeen: "En ligne", status: { c: "var(--color-cyan)", l: "Délégué" } },
  { name: "Camille Aubry", email: "c.aubry@cabinet.fr", role: "Comptable externe (lecture)", lastSeen: "il y a 3 j", status: { c: "var(--color-text-2)", l: "Externe" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Équipe"
        subtitle="Qui peut voir et faire quoi dans votre console Égide"
        primaryCta={{ label: "+ Inviter un admin", color: "cyan" }}
        secondaryCta="Voir l'historique d'actions"
        kpis={[
          { label: "Administrateurs", value: "3", color: "var(--color-cyan)", hint: "+ 1 propriétaire" },
          { label: "Lecteurs externes", value: "1", color: "var(--color-text-2)", hint: "Cabinet comptable" },
          { label: "Délégation Égide", value: "Active", color: "var(--color-success)", hint: "SOC France · 13h/7j" },
          { label: "Dernière connexion suspecte", value: "Aucune", color: "var(--color-success)", hint: "30 derniers jours" },
        ]}
        table={{
          title: "Membres ayant accès à la console",
          columns: [
            { label: "Nom" },
            { label: "Email" },
            { label: "Rôle" },
            { label: "Dernière activité" },
            { label: "Statut" },
          ],
          rows: MEMBERS.map((m) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{m.name}</span>,
              <span key="e" className="mono text-xs" style={{ color: "var(--color-text-3)" }}>{m.email}</span>,
              m.role,
              <span key="l" className="mono text-xs">{m.lastSeen}</span>,
              <StatusPill key="s" color={m.status.c} label={m.status.l} />,
            ],
          })),
        }}
      />
    </DashboardShell>
  );
}
