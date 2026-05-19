import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Mon profil · Égide", robots: { index: false } };

const SESSIONS = [
  { device: "MacBook Pro · Safari", where: "Paris · IP 86.232.···", since: "Aujourd'hui · 08:42", status: { c: "var(--color-success)", l: "Session active" } },
  { device: "iPhone 15 · App Égide", where: "Paris · 4G Orange", since: "Hier · 19:15", status: { c: "var(--color-success)", l: "Active" } },
  { device: "iPad · Safari", where: "Paris · Wi-Fi pro", since: "12 mai · 14:00", status: { c: "var(--color-text-3)", l: "Expirée" } },
  { device: "Windows · Edge", where: "Paris · domicile", since: "5 mai · 21:30", status: { c: "var(--color-text-3)", l: "Expirée" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Mon profil"
        subtitle="Marc Bertin · Dirigeant · Acme Industrie · compte créé le 14 jan. 2025"
        primaryCta={{ label: "Enregistrer les changements", color: "cyan" }}
        secondaryCta="Annuler"
        kpis={[
          { label: "Double authentification", value: "Active", color: "var(--color-success)", hint: "App + clé physique" },
          { label: "Score sécurité du compte", value: "94/100", color: "var(--color-success)", hint: "Top 5 % utilisateurs" },
          { label: "Dernière connexion", value: "2 s", color: "var(--color-cyan)", hint: "Paris · MacBook" },
          { label: "Sessions actives", value: "2", color: "var(--color-text)", hint: "Sur 4 appareils enrôlés" },
        ]}
        sections={[
          {
            title: "Identité & contact",
            badge: { color: "var(--color-cyan)", label: "Modifiable" },
            body: (
              <div className="text-sm space-y-3" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <ProfileField label="Nom complet" value="Marc Bertin" />
                <ProfileField label="Email professionnel" value="marc.bertin@acme-industrie.fr" />
                <ProfileField label="Téléphone (alertes SOC)" value="+33 6 ··· ·· 12" />
                <ProfileField label="Rôle" value="Owner · accès total" />
                <ProfileField label="Langue" value="Français (FR)" />
                <ProfileField label="Fuseau horaire" value="Europe / Paris · UTC+2" />
              </div>
            ),
          },
          {
            title: "Double authentification (MFA)",
            badge: { color: "var(--color-success)", label: "Niveau renforcé" },
            body: (
              <div className="text-sm space-y-3" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <ul className="space-y-2">
                  <li className="flex items-center justify-between p-2" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)" }}>
                    <div>
                      <div className="font-semibold" style={{ color: "var(--color-text)" }}>Application authenticator</div>
                      <div className="mono text-xs" style={{ color: "var(--color-text-3)" }}>Égide Authenticator · activée le 14 jan. 2025</div>
                    </div>
                    <StatusPill color="var(--color-success)" label="Actif" />
                  </li>
                  <li className="flex items-center justify-between p-2" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)" }}>
                    <div>
                      <div className="font-semibold" style={{ color: "var(--color-text)" }}>Clé physique YubiKey</div>
                      <div className="mono text-xs" style={{ color: "var(--color-text-3)" }}>FIDO2 · enregistrée le 3 mars 2025</div>
                    </div>
                    <StatusPill color="var(--color-success)" label="Actif" />
                  </li>
                  <li className="flex items-center justify-between p-2" style={{ border: "1px dashed var(--color-border-strong)", borderRadius: "var(--radius-sm)" }}>
                    <div>
                      <div className="font-semibold" style={{ color: "var(--color-text-2)" }}>+ Ajouter une méthode (SMS, e-mail, clé secours)</div>
                      <div className="mono text-xs" style={{ color: "var(--color-text-3)" }}>Recommandé : 1 méthode de secours</div>
                    </div>
                  </li>
                </ul>
              </div>
            ),
          },
          {
            title: "Notifications",
            badge: { color: "var(--color-cyan)", label: "Personnalisable" },
            body: (
              <ul className="space-y-2 text-sm" style={{ color: "var(--color-text-2)" }}>
                <ToggleRow label="Alerte critique (SMS + email + push)" enabled />
                <ToggleRow label="Action à valider (email quotidien 8h)" enabled />
                <ToggleRow label="Rapport hebdomadaire (lundi 9h)" enabled />
                <ToggleRow label="Bulletin sécurité mensuel" enabled />
                <ToggleRow label="Nouveautés produit (mensuel)" enabled={false} />
              </ul>
            ),
          },
          {
            title: "Confidentialité & données",
            badge: { color: "var(--color-text-2)", label: "RGPD" },
            body: (
              <div className="text-sm space-y-2.5" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Vos données personnelles sont hébergées en France (OVHcloud Gravelines · SecNumCloud en cours).</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <button type="button" className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer" style={{ background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border-strong)", borderRadius: "var(--radius-sm)", letterSpacing: "0.06em" }}>Télécharger mes données</button>
                  <button type="button" className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer" style={{ background: "transparent", color: "var(--color-critical)", border: "1px solid color-mix(in srgb, var(--color-critical) 50%, transparent)", borderRadius: "var(--radius-sm)", letterSpacing: "0.06em" }}>Supprimer mon compte</button>
                </div>
              </div>
            ),
          },
        ]}
        table={{
          title: "Sessions et appareils connectés",
          columns: [
            { label: "Appareil & navigateur" },
            { label: "Lieu" },
            { label: "Depuis" },
            { label: "État" },
          ],
          rows: SESSIONS.map((s) => ({
            cells: [
              <span key="d" style={{ color: "var(--color-text)", fontWeight: 600 }}>{s.device}</span>,
              <span key="w" className="text-xs">{s.where}</span>,
              <span key="s" className="mono text-xs" style={{ color: "var(--color-text-3)" }}>{s.since}</span>,
              <StatusPill key="st" color={s.status.c} label={s.status.l} />,
            ],
          })),
          footer: "Toute connexion inhabituelle déclenche une alerte SMS et un appel SOC dans les 15 min.",
        }}
      />
    </DashboardShell>
  );
}

function ProfileField({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="flex items-center justify-between gap-3 p-2" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)" }}>
      <span className="mono text-xs uppercase" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>{label}</span>
      <span style={{ color: "var(--color-text)", fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function ToggleRow({ label, enabled }: Readonly<{ label: string; enabled: boolean }>) {
  const color = enabled ? "var(--color-success)" : "var(--color-text-3)";
  return (
    <li className="flex items-center justify-between p-2" style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-sm)" }}>
      <span style={{ color: "var(--color-text)" }}>{label}</span>
      <span
        className="mono text-xs font-bold uppercase"
        style={{
          color,
          letterSpacing: "0.06em",
          background: `color-mix(in srgb, ${color} 12%, transparent)`,
          padding: "2px 8px",
          borderRadius: 999,
          fontSize: "0.65rem",
        }}
      >
        {enabled ? "Activé" : "Désactivé"}
      </span>
    </li>
  );
}
