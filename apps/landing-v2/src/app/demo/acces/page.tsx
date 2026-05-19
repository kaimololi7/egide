import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Gestion des accès · Égide", robots: { index: false } };

const ACCESS = [
  { person: "Marc Bertin", role: "Dirigeant", apps: "Tous (12)", mfa: "Clé physique", lastReview: "12 mars", risk: { c: "var(--color-success)", l: "Faible" } },
  { person: "Sophie Lefèvre", role: "DAF", apps: "Sage, Banque, Drive", mfa: "App mobile", lastReview: "12 mars", risk: { c: "var(--color-success)", l: "Faible" } },
  { person: "Jean Dupont", role: "Compta", apps: "Sage, Drive", mfa: "App mobile", lastReview: "Départ vendredi", risk: { c: "var(--color-critical)", l: "À désactiver" } },
  { person: "Service compta", role: "Groupe (3 pers.)", apps: "Sage, banque", mfa: "Mixte", lastReview: "12 mars", risk: { c: "var(--color-warning)", l: "2 MDP faibles" } },
  { person: "Stagiaires (4)", role: "Marketing", apps: "Drive (lecture)", mfa: "App mobile", lastReview: "1 avril", risk: { c: "var(--color-success)", l: "Faible" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Gestion des accès"
        subtitle="Qui accède à quoi, depuis quand, avec quelle protection"
        primaryCta={{ label: "+ Donner un accès", color: "cyan" }}
        secondaryCta="Revue trimestrielle"
        kpis={[
          { label: "Comptes actifs", value: "42", color: "var(--color-cyan)" },
          { label: "Double authentification", value: "98 %", color: "var(--color-success)", hint: "41 / 42 collaborateurs" },
          { label: "Mots de passe faibles", value: "2", color: "var(--color-warning)", hint: "Service compta" },
          { label: "Comptes à désactiver", value: "1", color: "var(--color-critical)", hint: "Vendredi · Jean Dupont" },
        ]}
        sections={[
          {
            title: "Conseil Égide cette semaine",
            badge: { color: "var(--color-cyan)", label: "Recommandé" },
            body: (
              <div className="text-sm space-y-2" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Votre service comptabilité utilise encore <strong style={{ color: "var(--color-text)" }}>2 mots de passe trop simples</strong>. Notre coffre-fort peut générer et stocker des mots de passe forts automatiquement.</p>
                <button type="button" className="mono text-xs uppercase tracking-wider px-3 py-1.5 mt-1 cursor-pointer" style={{ background: "var(--color-cyan)", color: "#001218", borderRadius: "var(--radius-sm)", border: "none", letterSpacing: "0.06em" }}>Activer le coffre pour ce service</button>
              </div>
            ),
          },
          {
            title: "Revue d'accès programmée",
            badge: { color: "var(--color-success)", label: "30 juin" },
            body: (
              <div className="text-sm space-y-2" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Tous les trimestres, Égide vous propose une <strong style={{ color: "var(--color-text)" }}>revue automatique</strong> des comptes et accès : départs, changements de poste, applications inutilisées.</p>
                <p className="mono text-xs" style={{ color: "var(--color-text-3)" }}>Dernière revue : 12 mars · 7 ajustements proposés, 7 acceptés.</p>
              </div>
            ),
          },
        ]}
        table={{
          title: "Cartographie des accès",
          searchable: true,
          searchPlaceholder: "Rechercher une personne ou un groupe…",
          columns: [
            { label: "Personne / Groupe" },
            { label: "Rôle" },
            { label: "Applications" },
            { label: "MFA" },
            { label: "Dernière revue" },
            { label: "Risque" },
          ],
          rows: ACCESS.map((a) => ({
            cells: [
              <span key="p" style={{ color: "var(--color-text)", fontWeight: 600 }}>{a.person}</span>,
              a.role,
              <span key="ap" className="text-xs">{a.apps}</span>,
              <span key="m" className="mono text-xs">{a.mfa}</span>,
              <span key="r" className="mono text-xs" style={{ color: "var(--color-text-3)" }}>{a.lastReview}</span>,
              <StatusPill key="s" color={a.risk.c} label={a.risk.l} />,
            ],
          })),
        }}
      />
    </DashboardShell>
  );
}
