import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { DownloadGrid, PlatformIcon } from "@/components/dashboard/DownloadGrid";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Mon parc · Égide", robots: { index: false } };

const DEVICES = [
  { name: "MacBook Pro · Marc B.", type: "Mac", os: "macOS 15.4", patched: true, agent: "À jour", lastSeen: "il y a 2 min", status: { c: "var(--color-success)", l: "Protégé" } },
  { name: "ThinkPad T14 · Sophie L.", type: "PC", os: "Windows 11", patched: true, agent: "À jour", lastSeen: "il y a 3 min", status: { c: "var(--color-success)", l: "Protégé" } },
  { name: "iPhone 15 · Marc B.", type: "Mobile", os: "iOS 18.2", patched: true, agent: "MDM actif", lastSeen: "il y a 1 min", status: { c: "var(--color-success)", l: "Protégé" } },
  { name: "Dell Latitude · Compta-01", type: "PC", os: "Windows 11", patched: false, agent: "Mise à jour requise", lastSeen: "il y a 7 h", status: { c: "var(--color-warning)", l: "À surveiller" } },
  { name: "Imprimante atelier", type: "IoT", os: "Firmware 2.1", patched: false, agent: "Hors périmètre", lastSeen: "il y a 1 j", status: { c: "var(--color-warning)", l: "Non géré" } },
  { name: "+ 42 autres appareils", type: "Mixte", os: "—", patched: true, agent: "À jour", lastSeen: "il y a 5 min", status: { c: "var(--color-success)", l: "Protégés" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Mon parc"
        subtitle="47 appareils · 42 postes · 5 mobiles · 1 IoT"
        primaryCta={{ label: "+ Enrôler un appareil", color: "cyan" }}
        secondaryCta="Lancer un scan"
        kpis={[
          { label: "Appareils protégés", value: "45/47", color: "var(--color-success)", hint: "2 mises à jour en attente" },
          { label: "Mises à jour en retard", value: "2", color: "var(--color-warning)", hint: "Auto-installées cette nuit" },
          { label: "Antivirus actif", value: "47/47", color: "var(--color-cyan)", hint: "100 %" },
          { label: "Chiffrement disque", value: "45/47", color: "var(--color-success)", hint: "2 mobiles iOS natifs" },
        ]}
        table={{
          title: "Inventaire des appareils",
          searchable: true,
          searchPlaceholder: "Rechercher un appareil ou un OS…",
          columns: [
            { label: "Appareil" },
            { label: "Type" },
            { label: "Système" },
            { label: "Agent Égide" },
            { label: "Dernière activité" },
            { label: "État" },
          ],
          rows: DEVICES.map((d) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{d.name}</span>,
              <span key="t" className="mono text-xs" style={{ color: "var(--color-cyan)", letterSpacing: "0.06em" }}>{d.type}</span>,
              d.os,
              <span key="a" style={{ color: d.patched ? "var(--color-text-2)" : "var(--color-warning)" }}>{d.agent}</span>,
              <span key="l" className="mono text-xs" style={{ color: "var(--color-text-3)" }}>{d.lastSeen}</span>,
              <StatusPill key="s" color={d.status.c} label={d.status.l} />,
            ],
          })),
        }}
        extra={
          <DownloadGrid
            title="Déployer l'agent Égide sur un nouvel appareil"
            subtitle="INSTALLATION EN 90 SECONDES · AUCUNE COMPÉTENCE TECHNIQUE REQUISE"
            items={[
              { platform: "macOS", meta: "Universal · 12+", filename: "Egide-Agent.pkg", size: "34 MB", icon: PlatformIcon.apple, recommended: true, badge: "1 clic" },
              { platform: "Windows", meta: "10 / 11 · 64-bit", filename: "Egide-Agent.msi", size: "38 MB", icon: PlatformIcon.windows, recommended: true, badge: "1 clic" },
              { platform: "Linux", meta: "Debian · Ubuntu · RHEL", filename: "curl install.egide.fr | sh", icon: PlatformIcon.linux },
              { platform: "iOS · MDM", meta: "Profil de configuration", filename: "Scanner le QR code", icon: PlatformIcon.ios },
              { platform: "Android · MDM", meta: "Android Enterprise", filename: "Scanner le QR code", icon: PlatformIcon.android },
              { platform: "Lien magique", meta: "Envoi par email au collaborateur", filename: "Expire 24 h · auto-enrôlement", icon: PlatformIcon.qr, recommended: true, badge: "À distance" },
              { platform: "Déploiement de masse", meta: "Intune · Jamf · GPO", filename: "Tokens & scripts disponibles", icon: PlatformIcon.cli },
              { platform: "Imprimantes & IoT", meta: "Détection réseau passive", filename: "Pas d'agent · supervision Egide Sentinel", icon: PlatformIcon.browser },
            ]}
            footer="Agent < 1 % CPU au repos · télémétrie chiffrée · données françaises hébergées chez OVHcloud Gravelines (SecNumCloud en cours)"
          />
        }
      />
    </DashboardShell>
  );
}
