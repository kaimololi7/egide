import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Sauvegardes · Égide", robots: { index: false } };

const BACKUPS = [
  { name: "Serveur fichiers principal", type: "Documents partagés", size: "847 Go", lastRun: "Cette nuit · 02:14", retention: "90 jours", status: { c: "var(--color-success)", l: "Réussie" } },
  { name: "Google Workspace · 42 boîtes", type: "Email & Drive", size: "1,2 To", lastRun: "Cette nuit · 03:01", retention: "1 an", status: { c: "var(--color-success)", l: "Réussie" } },
  { name: "Base comptable · Sage", type: "Base de données", size: "12 Go", lastRun: "Aujourd'hui · 12:00", retention: "10 ans (légal)", status: { c: "var(--color-success)", l: "Réussie" } },
  { name: "NAS atelier", type: "Plans & photos", size: "230 Go", lastRun: "Cette nuit · 02:45", retention: "90 jours", status: { c: "var(--color-success)", l: "Réussie" } },
  { name: "Postes utilisateurs", type: "Profils utilisateurs", size: "180 Go", lastRun: "Hier · 22:00", retention: "30 jours", status: { c: "var(--color-warning)", l: "1 poste exclu" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Sauvegardes"
        subtitle="100 % de vos données critiques sont sauvegardées · stockage France"
        primaryCta={{ label: "Lancer une restauration test", color: "cyan" }}
        secondaryCta="Tester un restore"
        kpis={[
          { label: "Sauvegardes réussies · 7j", value: "98 %", color: "var(--color-success)", hint: "1 incident bénin réglé" },
          { label: "Volume total protégé", value: "2,5 To", color: "var(--color-cyan)", hint: "+8 % ce mois" },
          { label: "Dernier test de restauration", value: "il y a 12 j", color: "var(--color-success)", hint: "RTO mesuré : 2 h 14" },
          { label: "Stockage", value: "FR", color: "var(--color-text)", hint: "Roubaix + Paris (3 copies)" },
        ]}
        sections={[
          {
            title: "Promesse Égide",
            badge: { color: "var(--color-success)", label: "Tenue" },
            body: (
              <ul className="space-y-2.5 text-sm" style={{ color: "var(--color-text-2)", lineHeight: 1.5 }}>
                <li>• <strong style={{ color: "var(--color-text)" }}>3 copies</strong> de chaque donnée critique, dont une hors-site.</li>
                <li>• Chiffrement <strong style={{ color: "var(--color-text)" }}>AES-256</strong> en transit et au repos.</li>
                <li>• Hébergement <strong style={{ color: "var(--color-text)" }}>100 % France</strong> (Roubaix + Paris).</li>
                <li>• Test mensuel de restauration <strong style={{ color: "var(--color-text)" }}>automatisé</strong>.</li>
                <li>• Conforme à l'exigence <strong style={{ color: "var(--color-text)" }}>3-2-1-1-0</strong> ANSSI.</li>
              </ul>
            ),
          },
          {
            title: "Si un fichier disparaît demain…",
            badge: { color: "var(--color-cyan)", label: "RPO 24h" },
            body: (
              <div className="text-sm space-y-3" style={{ color: "var(--color-text-2)", lineHeight: 1.5 }}>
                <p>Vous nous envoyez un email, on restaure en <strong style={{ color: "var(--color-text)" }}>moins de 4 h ouvrées</strong>.</p>
                <p>En cas de ransomware sur un poste, on isole et on restaure le poste depuis la dernière copie saine — vous récupérez votre activité en demi-journée.</p>
                <p className="mono text-xs" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>SOS expert · 7j/7 · 13h-22h FR</p>
              </div>
            ),
          },
        ]}
        table={{
          title: "Sauvegardes actives",
          columns: [
            { label: "Source" },
            { label: "Type" },
            { label: "Taille" },
            { label: "Dernière exécution" },
            { label: "Conservation" },
            { label: "État" },
          ],
          rows: BACKUPS.map((b) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{b.name}</span>,
              b.type,
              <span key="s" className="num">{b.size}</span>,
              <span key="l" className="mono text-xs" style={{ color: "var(--color-text-3)" }}>{b.lastRun}</span>,
              <span key="r" className="mono text-xs">{b.retention}</span>,
              <StatusPill key="st" color={b.status.c} label={b.status.l} />,
            ],
          })),
        }}
      />
    </DashboardShell>
  );
}
