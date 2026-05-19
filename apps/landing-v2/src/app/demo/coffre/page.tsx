import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { DownloadGrid, PlatformIcon } from "@/components/dashboard/DownloadGrid";
import { MockPage } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Coffre-fort numérique · Égide", robots: { index: false } };

const VAULT = [
  { folder: "Direction", items: 23, shared: "Marc, Sophie", health: "Excellent", color: "var(--color-success)" },
  { folder: "Comptabilité", items: 47, shared: "3 personnes", health: "2 MDP faibles à régénérer", color: "var(--color-warning)" },
  { folder: "RH", items: 18, shared: "Aïcha B.", health: "Excellent", color: "var(--color-success)" },
  { folder: "Commercial", items: 31, shared: "5 personnes", health: "Bon", color: "var(--color-success)" },
  { folder: "Atelier / IoT", items: 12, shared: "Thomas P.", health: "Excellent", color: "var(--color-success)" },
  { folder: "Banques & assurances", items: 9, shared: "Marc, Sophie", health: "Excellent · MFA obligatoire", color: "var(--color-success)" },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Coffre-fort numérique"
        subtitle="Tous les mots de passe et identifiants de votre entreprise, chiffrés et accessibles aux bonnes personnes"
        primaryCta={{ label: "+ Ajouter un secret", color: "cyan" }}
        secondaryCta="Régénérer les mots de passe faibles"
        kpis={[
          { label: "Identifiants stockés", value: "140", color: "var(--color-cyan)" },
          { label: "Force moyenne", value: "Excellente", color: "var(--color-success)", hint: "Score 94 / 100" },
          { label: "À régénérer", value: "2", color: "var(--color-warning)", hint: "Service compta" },
          { label: "Partages actifs", value: "38", color: "var(--color-text)", hint: "Tous chiffrés bout en bout" },
        ]}
        sections={[
          {
            title: "Pourquoi un coffre ?",
            badge: { color: "var(--color-cyan)", label: "Réflexe" },
            body: (
              <ul className="space-y-2 text-sm" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <li>• Vos collaborateurs ne mémorisent plus aucun mot de passe.</li>
                <li>• Quand quelqu'un part, on révoque <strong style={{ color: "var(--color-text)" }}>en 1 clic</strong>.</li>
                <li>• Chiffrement <strong style={{ color: "var(--color-text)" }}>zero-knowledge</strong> : même nous ne pouvons pas lire.</li>
                <li>• Synchronisé sur tous les appareils enrôlés.</li>
              </ul>
            ),
          },
          {
            title: "Bonne pratique du moment",
            badge: { color: "var(--color-success)", label: "Action 1 clic" },
            body: (
              <div className="text-sm space-y-3" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>2 mots de passe du service compta sont vieux de 18 mois. Égide peut les <strong style={{ color: "var(--color-text)" }}>renouveler automatiquement</strong> et prévenir les utilisateurs.</p>
                <button type="button" className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer" style={{ background: "var(--color-cyan)", color: "#001218", borderRadius: "var(--radius-sm)", border: "none", letterSpacing: "0.06em" }}>Renouveler en 1 clic</button>
              </div>
            ),
          },
        ]}
        table={{
          title: "Vos dossiers",
          searchable: true,
          searchPlaceholder: "Rechercher un dossier…",
          columns: [
            { label: "Dossier" },
            { label: "Secrets" },
            { label: "Partagé avec" },
            { label: "Santé" },
          ],
          rows: VAULT.map((v) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>📁 {v.folder}</span>,
              <span key="i" className="num">{v.items}</span>,
              v.shared,
              <span key="h" className="text-xs font-medium" style={{ color: v.color }}>{v.health}</span>,
            ],
          })),
        }}
        extra={
          <DownloadGrid
            title="Installez le coffre-fort sur vos appareils"
            subtitle="UNE APP, TOUS VOS SECRETS · CHIFFRÉ ZERO-KNOWLEDGE"
            items={[
              { platform: "macOS", meta: "Universal · 12+", filename: "Egide-Vault.dmg", size: "48 MB", icon: PlatformIcon.apple, recommended: true, badge: "Recommandé" },
              { platform: "Windows", meta: "10 / 11 · 64-bit", filename: "Egide-Vault.msi", size: "52 MB", icon: PlatformIcon.windows },
              { platform: "Linux", meta: ".deb · .rpm · AppImage", filename: "Egide-Vault.AppImage", size: "55 MB", icon: PlatformIcon.linux },
              { platform: "iOS", meta: "iPhone & iPad · 16+", filename: "App Store", icon: PlatformIcon.ios },
              { platform: "Android", meta: "8.0+", filename: "Play Store", icon: PlatformIcon.android },
              { platform: "Extension navigateur", meta: "Chrome · Firefox · Safari · Edge", filename: "Auto-remplissage formulaires", icon: PlatformIcon.browser },
              { platform: "Ligne de commande", meta: "Pour vos serveurs & CI/CD", filename: "brew install egide-cli", icon: PlatformIcon.cli },
              { platform: "Invitation collaborateur", meta: "Lien magique · expire 48h", filename: "Aucun mot de passe à créer", icon: PlatformIcon.qr },
            ]}
            footer="Toutes les apps sont signées et notarisées · Audit annuel par Quarkslab · Code open source vérifiable sur github.com/egide-vault"
          />
        }
      />
    </DashboardShell>
  );
}
