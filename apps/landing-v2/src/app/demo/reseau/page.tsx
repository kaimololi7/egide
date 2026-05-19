import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Réseau & filtrage · Égide", robots: { index: false } };

const THREATS = [
  { time: "16:38", what: "Domaine de phishing bloqué", target: "Compta · faux-pole-emploi.cf", category: "Phishing", action: { c: "var(--color-success)", l: "Bloqué" } },
  { time: "15:22", what: "Tentative C2 ransomware sortante", target: "Poste IT-04 → 185.220.···.· (TOR)", category: "C2", action: { c: "var(--color-success)", l: "Bloqué" } },
  { time: "14:11", what: "Téléchargement EXE non signé", target: "Marketing · download.crackz.ru", category: "Malware", action: { c: "var(--color-success)", l: "Stoppé" } },
  { time: "12:45", what: "Accès cryptominer détecté", target: "Imprimante atelier · pool.minexmr.com", category: "Cryptominage", action: { c: "var(--color-warning)", l: "À investiguer" } },
  { time: "10:30", what: "Scan de ports interne suspect", target: "10.0.4.17 → 10.0.4.0/24 (480 ports)", category: "Recon", action: { c: "var(--color-warning)", l: "Confiné" } },
  { time: "09:02", what: "Connexion VPN externe non whitelist", target: "Wi-Fi invité · proton-vpn", category: "Politique", action: { c: "var(--color-cyan)", l: "Toléré · alerte" } },
];

const CATEGORIES = [
  { name: "Phishing & arnaques", blocked: 247, color: "var(--color-critical)" },
  { name: "Malware & ransomware", blocked: 84, color: "var(--color-critical)" },
  { name: "Command & control (C2)", blocked: 31, color: "var(--color-critical)" },
  { name: "Cryptominage", blocked: 12, color: "var(--color-warning)" },
  { name: "Adultes & jeux d'argent", blocked: 156, color: "var(--color-warning)" },
  { name: "IA générative publique", blocked: 0, color: "var(--color-cyan)" },
  { name: "Réseaux sociaux (RH)", blocked: 0, color: "var(--color-text-2)" },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Réseau & filtrage web"
        subtitle="Pare-feu nouvelle génération · DNS sinkhole · détection d'intrusion · 100 % trafic analysé en France"
        primaryCta={{ label: "Ajuster la politique de filtrage", color: "cyan" }}
        secondaryCta="Voir le rapport de trafic"
        kpis={[
          { label: "Menaces bloquées · 30j", value: "530", color: "var(--color-success)", hint: "+18 % vs mois préc." },
          { label: "Domaines en liste noire", value: "3,2 M", color: "var(--color-cyan)", hint: "Mise à jour temps réel ANSSI" },
          { label: "Latence ajoutée", value: "< 4 ms", color: "var(--color-success)", hint: "Imperceptible utilisateur" },
          { label: "Trafic chiffré inspecté", value: "100 %", color: "var(--color-success)", hint: "TLS 1.3 · sans rupture cert" },
        ]}
        sections={[
          {
            title: "Pare-feu nouvelle génération (NGFW)",
            badge: { color: "var(--color-success)", label: "Actif" },
            body: (
              <div className="text-sm space-y-2.5" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Filtrage applicatif au niveau 7 · inspection profonde des paquets (DPI) · règles par utilisateur, groupe et horaire.</p>
                <ul className="space-y-1 ml-1">
                  <li>• 247 règles applicatives actives (modèle PME serveur d'Égide)</li>
                  <li>• 38 dérogations spécifiques à Acme Industrie</li>
                  <li>• Bypass automatique des sites bancaires & santé (vie privée)</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Détection d'intrusion (IDS / IPS)",
            badge: { color: "var(--color-cyan)", label: "Apprentissage" },
            body: (
              <div className="text-sm space-y-2.5" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Sondes Suricata + règles ET Open · corrélation Wazuh · alertes au SOC en moins de 30 s.</p>
                <ul className="space-y-1 ml-1">
                  <li>• 12 sondes (3 par site · trafic miroir)</li>
                  <li>• 47 000 signatures à jour (synchro horaire ANSSI / CIRCL)</li>
                  <li>• <strong style={{ color: "var(--color-text)" }}>Profilage comportemental</strong> · détecte les anomalies sans signature</li>
                </ul>
              </div>
            ),
          },
        ]}
        extra={
          <div
            className="mb-6"
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius)",
              padding: "1.25rem",
              background: "var(--color-surface)",
            }}
          >
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div>
                <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
                  Catégories de filtrage · 30 derniers jours
                </h3>
                <p className="mono text-xs mt-0.5" style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}>
                  Pré-réglé pour PME · personnalisable par groupe (RH peut autoriser réseaux sociaux p. ex.)
                </p>
              </div>
              <button
                type="button"
                className="mono text-xs uppercase tracking-wider px-3 py-1.5 cursor-pointer"
                style={{ background: "transparent", color: "var(--color-text)", border: "1px solid var(--color-border-strong)", borderRadius: "var(--radius-sm)", letterSpacing: "0.06em" }}
              >
                + Ajouter une exception
              </button>
            </div>
            <ul className="space-y-2">
              {CATEGORIES.map((c) => (
                <CategoryRow key={c.name} {...c} />
              ))}
            </ul>
          </div>
        }
        table={{
          title: "Trafic suspect · aujourd'hui",
          columns: [
            { label: "Heure" },
            { label: "Événement" },
            { label: "Cible / source" },
            { label: "Catégorie" },
            { label: "Action" },
          ],
          rows: THREATS.map((t) => ({
            cells: [
              <span key="ti" className="mono text-xs num" style={{ color: "var(--color-text-3)" }}>{t.time}</span>,
              <span key="w" style={{ color: "var(--color-text)", fontWeight: 600 }}>{t.what}</span>,
              <span key="tg" className="mono text-xs" style={{ color: "var(--color-text-2)" }}>{t.target}</span>,
              <span key="c" className="mono text-xs" style={{ color: "var(--color-cyan)", letterSpacing: "0.06em" }}>{t.category}</span>,
              <StatusPill key="a" color={t.action.c} label={t.action.l} />,
            ],
          })),
          footer: "Données chiffrées de bout en bout · traitées par Égide France · supprimées après 30 jours (RGPD).",
        }}
      />
    </DashboardShell>
  );
}

function CategoryRow({ name, blocked, color }: Readonly<{ name: string; blocked: number; color: string }>): ReactNode {
  const status = blocked > 0 ? "Bloqué" : "Autorisé";
  const statusColor = blocked > 0 ? color : "var(--color-text-3)";
  return (
    <li
      className="flex items-center justify-between gap-4 flex-wrap p-3"
      style={{
        border: "1px solid var(--color-border)",
        borderLeft: `3px solid ${color}`,
        borderRadius: "var(--radius-sm)",
        background: "var(--color-bg)",
      }}
    >
      <span className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{name}</span>
      <div className="flex items-center gap-3">
        <span className="mono text-xs" style={{ color: "var(--color-text-2)" }}>
          {blocked > 0 ? <><span className="num font-bold" style={{ color }}>{blocked}</span> tentatives bloquées</> : "Aucun blocage"}
        </span>
        <StatusPill color={statusColor} label={status} />
      </div>
    </li>
  );
}
