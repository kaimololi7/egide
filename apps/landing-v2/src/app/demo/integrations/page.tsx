import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { DownloadGrid, PlatformIcon } from "@/components/dashboard/DownloadGrid";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Intégrations · Égide", robots: { index: false } };

const INTEGRATIONS = [
  { name: "Google Workspace", cat: "Identité & email", connected: "12 mars 2025", health: { c: "var(--color-success)", l: "Connecté" } },
  { name: "Microsoft 365", cat: "Identité & email", connected: "—", health: { c: "var(--color-text-2)", l: "Non utilisé" } },
  { name: "Sage 100c", cat: "Comptabilité", connected: "12 mars 2025", health: { c: "var(--color-success)", l: "Connecté" } },
  { name: "HubSpot CRM", cat: "Commercial", connected: "18 mars 2025", health: { c: "var(--color-success)", l: "Connecté" } },
  { name: "Slack", cat: "Communication", connected: "20 mars 2025", health: { c: "var(--color-success)", l: "Alertes actives" } },
  { name: "Crédit Agricole Pro", cat: "Banque", connected: "5 fév. 2025", health: { c: "var(--color-success)", l: "Lecture seule" } },
  { name: "AXA Cyber-assurance", cat: "Assurance", connected: "1 janv. 2025", health: { c: "var(--color-cyan)", l: "Couverture 500 k€" } },
  { name: "QualiOPI · cabinet d'audit", cat: "Conformité", connected: "—", health: { c: "var(--color-text-2)", l: "À configurer" } },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Intégrations"
        subtitle="Vos outils métier connectés à Égide · 6 actives · 2 disponibles"
        primaryCta={{ label: "+ Connecter un nouvel outil", color: "cyan" }}
        secondaryCta="API & webhooks"
        kpis={[
          { label: "Outils connectés", value: "6", color: "var(--color-cyan)" },
          { label: "Synchronisations OK · 24h", value: "1 247", color: "var(--color-success)", hint: "Aucun échec" },
          { label: "Recommandées à activer", value: "2", color: "var(--color-warning)", hint: "Microsoft 365, audit" },
          { label: "Dépendances tierces", value: "0", color: "var(--color-success)", hint: "Aucune fuite SaaS" },
        ]}
        sections={[
          {
            title: "Notifications où vous voulez",
            badge: { color: "var(--color-cyan)", label: "Configuré" },
            body: (
              <ul className="space-y-2 text-sm" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <li>📱 SMS au dirigeant pour les alertes critiques</li>
                <li>💬 Slack #securite pour les alertes moyennes</li>
                <li>📧 Email hebdomadaire à toute la direction (lundi 8h)</li>
                <li>📞 Appel humain en cas d'incident majeur</li>
              </ul>
            ),
          },
          {
            title: "API ouverte",
            badge: { color: "var(--color-text-2)", label: "Avancé" },
            body: (
              <div className="text-sm space-y-2.5" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Votre prestataire IT peut interroger Égide via notre API REST pour intégrer vos métriques sécurité dans ses propres outils.</p>
                <p className="mono text-xs" style={{ color: "var(--color-text-3)" }}>3 clés API actives · révocation 1 clic · journalisation complète</p>
              </div>
            ),
          },
        ]}
        table={{
          title: "Intégrations disponibles",
          searchable: true,
          searchPlaceholder: "Rechercher une intégration…",
          columns: [
            { label: "Outil" },
            { label: "Catégorie" },
            { label: "Connecté le" },
            { label: "État" },
          ],
          rows: INTEGRATIONS.map((i) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{i.name}</span>,
              <span key="c" className="mono text-xs" style={{ color: "var(--color-cyan)", letterSpacing: "0.06em" }}>{i.cat}</span>,
              <span key="d" className="mono text-xs">{i.connected}</span>,
              <StatusPill key="s" color={i.health.c} label={i.health.l} />,
            ],
          })),
        }}
        extra={
          <DownloadGrid
            title="Connecter une authentification unique (SSO)"
            subtitle="VOS COLLABORATEURS SE CONNECTENT AVEC LE COMPTE DÉJÀ UTILISÉ DANS L'ENTREPRISE"
            items={[
              { platform: "Google Workspace", meta: "OAuth 2.0 · SCIM", filename: "Connecté · 12 mars 2025", icon: PlatformIcon.browser, recommended: true, badge: "Actif" },
              { platform: "Microsoft Entra ID", meta: "SAML 2.0 · OIDC · SCIM", filename: "Configurer en 5 min", icon: PlatformIcon.windows },
              { platform: "Okta", meta: "SAML 2.0 · OIDC", filename: "App publique sur Okta", icon: PlatformIcon.cli },
              { platform: "OneLogin", meta: "SAML 2.0", filename: "Métadonnées XML", icon: PlatformIcon.cli },
              { platform: "JumpCloud", meta: "SAML 2.0 · SCIM", filename: "Connecteur natif", icon: PlatformIcon.cli },
              { platform: "Auth0", meta: "OIDC · enterprise", filename: "Custom callback URL", icon: PlatformIcon.cli },
              { platform: "Keycloak · LemonLDAP", meta: "On-premise · souverain", filename: "SAML 2.0 · OIDC", icon: PlatformIcon.linux },
              { platform: "FranceConnect Pro", meta: "Identité numérique d'État", filename: "Bêta · sur demande", icon: PlatformIcon.qr, badge: "Bientôt" },
            ]}
            footer="Provisioning automatique via SCIM · désactivation immédiate quand un collaborateur quitte · audit complet des connexions dans Surveillance 24/7"
          />
        }
      />
    </DashboardShell>
  );
}
