import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Connexions sécurisées · Égide", robots: { index: false } };

const TUNNELS = [
  { who: "Marc B. · iPhone", from: "Lisbonne (déplacement)", to: "Drive entreprise", duration: "2 h 14", status: { c: "var(--color-success)", l: "Chiffrée" } },
  { who: "Sophie L. · MacBook", from: "Domicile · Paris", to: "Sage + Banque", duration: "Active · 45 min", status: { c: "var(--color-success)", l: "Chiffrée" } },
  { who: "Atelier · NAS", from: "Site Paris", to: "Sauvegarde Roubaix", duration: "24/7 permanente", status: { c: "var(--color-success)", l: "Chiffrée" } },
  { who: "Stagiaire marketing", from: "Café Wi-Fi public", to: "Drive (lecture seule)", duration: "12 min", status: { c: "var(--color-success)", l: "Chiffrée" } },
  { who: "Nicolas M. · Android", from: "TGV Paris-Lyon", to: "CRM HubSpot", duration: "Active · 18 min", status: { c: "var(--color-success)", l: "Chiffrée" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Connexions sécurisées"
        subtitle="Vos équipes travaillent partout · les liens vers vos données restent chiffrés"
        primaryCta={{ label: "+ Ajouter une application", color: "cyan" }}
        secondaryCta="Voir la carte"
        kpis={[
          { label: "Tunnels actifs", value: "12", color: "var(--color-cyan)", hint: "Aucune fuite détectée" },
          { label: "Wi-Fi publics utilisés (30j)", value: "47", color: "var(--color-success)", hint: "Tous protégés" },
          { label: "Applications connectées", value: "23", color: "var(--color-text)", hint: "12 SaaS · 11 internes" },
          { label: "Pays d'origine", value: "8", color: "var(--color-text-2)", hint: "Tous validés par MFA" },
        ]}
        sections={[
          {
            title: "Concrètement, qu'est-ce que ça fait ?",
            badge: { color: "var(--color-cyan)", label: "En clair" },
            body: (
              <div className="text-sm space-y-2.5" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Quand votre commercial ouvre son CRM <strong style={{ color: "var(--color-text)" }}>depuis le TGV</strong>, Égide crée automatiquement un tunnel chiffré entre son téléphone et votre serveur.</p>
                <p>Personne ne peut <strong style={{ color: "var(--color-text)" }}>écouter</strong> ni intercepter les données — même sur un Wi-Fi public.</p>
                <p className="mono text-xs" style={{ color: "var(--color-text-3)" }}>Aucune action côté collaborateur · 100 % transparent.</p>
              </div>
            ),
          },
          {
            title: "Conformité",
            badge: { color: "var(--color-success)", label: "ANSSI" },
            body: (
              <ul className="space-y-2 text-sm" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <li>• Chiffrement <strong style={{ color: "var(--color-text)" }}>WireGuard</strong> + ANSSI RGS***.</li>
                <li>• Authentification continue (Zero Trust).</li>
                <li>• Journal des connexions conservé 1 an.</li>
                <li>• Compatible RGPD art. 32 (sécurité du traitement).</li>
              </ul>
            ),
          },
        ]}
        table={{
          title: "Connexions en cours et récentes",
          columns: [
            { label: "Utilisateur" },
            { label: "Depuis" },
            { label: "Vers" },
            { label: "Durée" },
            { label: "État" },
          ],
          rows: TUNNELS.map((t) => ({
            cells: [
              <span key="w" style={{ color: "var(--color-text)", fontWeight: 600 }}>{t.who}</span>,
              t.from,
              t.to,
              <span key="d" className="mono text-xs">{t.duration}</span>,
              <StatusPill key="s" color={t.status.c} label={t.status.l} />,
            ],
          })),
        }}
      />
    </DashboardShell>
  );
}
