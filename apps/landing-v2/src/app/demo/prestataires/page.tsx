import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Accès prestataires · Égide", robots: { index: false } };

const VENDORS = [
  { vendor: "Cabinet comptable Aubry", reason: "Clôture trimestrielle", expires: "18 avril 2025", session: "Inactif depuis 3 j", status: { c: "var(--color-success)", l: "Encadré" } },
  { vendor: "Maintenance Sage (éditeur)", reason: "Mise à jour 4.2", expires: "Connecté · session en cours", session: "Active · 14 min", status: { c: "var(--color-cyan)", l: "En cours" } },
  { vendor: "Hosting Atelier · OVH", reason: "Support N2 ticket #4821", expires: "Expire dans 2 h", session: "Active · 1 h 12", status: { c: "var(--color-warning)", l: "Expire bientôt" } },
  { vendor: "Audit ISO 27001 (Q2)", reason: "Lecture seule dossiers", expires: "30 juin 2025", session: "Inactif", status: { c: "var(--color-success)", l: "Encadré" } },
  { vendor: "Ex-prestataire web (2024)", reason: "—", expires: "Expiré 12 fév.", session: "—", status: { c: "var(--color-success)", l: "Révoqué" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Accès prestataires"
        subtitle="Vos partenaires externes accèdent à vos données de façon traçable et limitée dans le temps"
        primaryCta={{ label: "+ Inviter un prestataire", color: "cyan" }}
        secondaryCta="Voir les enregistrements"
        kpis={[
          { label: "Prestataires actifs", value: "4", color: "var(--color-cyan)" },
          { label: "Sessions ouvertes", value: "2", color: "var(--color-success)", hint: "Toutes enregistrées" },
          { label: "Accès expirés ce mois", value: "3", color: "var(--color-text-2)", hint: "Révocation auto" },
          { label: "Expirations à venir 7j", value: "1", color: "var(--color-warning)", hint: "OVH · 2 h" },
        ]}
        table={{
          title: "Accès prestataires en cours",
          searchable: true,
          searchPlaceholder: "Rechercher un prestataire…",
          columns: [
            { label: "Prestataire" },
            { label: "Motif" },
            { label: "Validité" },
            { label: "Activité" },
            { label: "État" },
          ],
          rows: VENDORS.map((v) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{v.vendor}</span>,
              v.reason,
              <span key="e" className="mono text-xs">{v.expires}</span>,
              <span key="s" className="mono text-xs" style={{ color: "var(--color-text-3)" }}>{v.session}</span>,
              <StatusPill key="st" color={v.status.c} label={v.status.l} />,
            ],
          })),
          footer: "Chaque session est enregistrée (vidéo) et conservée 1 an · conforme art. 32 RGPD",
        }}
      />
    </DashboardShell>
  );
}
