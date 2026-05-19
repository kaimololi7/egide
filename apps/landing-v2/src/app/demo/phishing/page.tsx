import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { MockPage, StatusPill } from "@/components/dashboard/MockPage";

export const metadata: Metadata = { title: "Sensibilisation & phishing · Égide", robots: { index: false } };

const CAMPAIGNS = [
  { name: "Faux Pôle Emploi · pièce jointe vérolée", audience: "Tous · 42 destinataires", sent: "12 mai 2026", clicks: "3 / 42 · 7 %", reported: "18 signalements", status: { c: "var(--color-success)", l: "Terminée" } },
  { name: "Faux DG · demande virement urgent", audience: "Compta + Direction · 6 destinataires", sent: "5 mai 2026", clicks: "1 / 6 · 17 %", reported: "5 signalements", status: { c: "var(--color-warning)", l: "1 clic à débriefer" } },
  { name: "Faux Microsoft · expiration mot de passe", audience: "Tous · 42 destinataires", sent: "20 avril 2026", clicks: "5 / 42 · 12 %", reported: "12 signalements", status: { c: "var(--color-success)", l: "Terminée" } },
  { name: "Faux livreur Chronopost · suivi colis", audience: "Tous · 42 destinataires", sent: "5 avril 2026", clicks: "8 / 42 · 19 %", reported: "9 signalements", status: { c: "var(--color-warning)", l: "Formation lancée" } },
  { name: "Faux LinkedIn · nouvelle relation", audience: "Commerce + Dir · 11 destinataires", sent: "Programmée 25 mai 2026", clicks: "—", reported: "—", status: { c: "var(--color-cyan)", l: "À venir" } },
];

const LEARNERS = [
  { icon: "✓", color: "var(--color-success)", label: "Marc B. · Module phishing avancé terminé", sub: "Score 98 % · certifié 12 mois", right: "12 mai" },
  { icon: "✓", color: "var(--color-success)", label: "Sophie L. · Mots de passe & MFA terminé", sub: "Score 92 % · certifié 12 mois", right: "10 mai" },
  { icon: "▸", color: "var(--color-cyan)", label: "Aïcha B. · Module en cours · RGPD au quotidien", sub: "3 / 5 chapitres · estimé 18 min restantes", right: "Aujourd'hui" },
  { icon: "!", color: "var(--color-warning)", label: "3 collaborateurs n'ont pas démarré leur module mensuel", sub: "Relance automatique programmée pour vendredi", right: "Échéance 24 mai" },
  { icon: "✓", color: "var(--color-success)", label: "Onboarding 4 nouveaux arrivants · module accueil envoyé", sub: "Phishing + bonnes pratiques + charte informatique", right: "16 avril" },
];

export default function Page() {
  return (
    <DashboardShell>
      <MockPage
        title="Sensibilisation & faux phishing"
        subtitle="Vos équipes sont la première ligne de défense · campagnes de test et e-learning continu"
        primaryCta={{ label: "+ Lancer une nouvelle campagne", color: "cyan" }}
        secondaryCta="Voir le catalogue de modules"
        kpis={[
          { label: "Score sensibilisation équipe", value: "82/100", color: "var(--color-success)", hint: "+9 pts vs T-3 mois" },
          { label: "Taux de clic moyen (12m)", value: "11 %", color: "var(--color-success)", hint: "Cible < 15 % atteinte" },
          { label: "Taux de signalement", value: "76 %", color: "var(--color-cyan)", hint: "Collaborateurs réactifs" },
          { label: "Collaborateurs certifiés", value: "39/42", color: "var(--color-warning)", hint: "3 relances en cours" },
        ]}
        sections={[
          {
            title: "Le bouton « Signaler ce mail » fonctionne",
            badge: { color: "var(--color-success)", label: "Add-in Outlook + Gmail" },
            body: (
              <div className="text-sm space-y-3" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <p>Chaque collaborateur a un bouton <strong style={{ color: "var(--color-text)" }}>« Signaler ce mail »</strong> dans Outlook et Gmail. Un clic = email envoyé à votre SOC pour analyse, et auto-tag dans la corbeille.</p>
                <p>Les mails signalés alimentent automatiquement vos filtres anti-phishing : <strong style={{ color: "var(--color-text)" }}>chaque signalement protège les 41 autres</strong>.</p>
                <div className="mono text-xs pt-1" style={{ color: "var(--color-text-3)" }}>34 signalements ce mois · 12 ont déclenché une règle SOC</div>
              </div>
            ),
          },
          {
            title: "Catalogue e-learning · 18 modules",
            badge: { color: "var(--color-cyan)", label: "5 min/mois" },
            body: (
              <ul className="space-y-1.5 text-sm" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
                <li>• <strong style={{ color: "var(--color-text)" }}>Phishing</strong> · reconnaître, signaler, ne pas cliquer</li>
                <li>• <strong style={{ color: "var(--color-text)" }}>Arnaque au président</strong> · virements détournés</li>
                <li>• <strong style={{ color: "var(--color-text)" }}>Mots de passe & MFA</strong> · coffre Égide en pratique</li>
                <li>• <strong style={{ color: "var(--color-text)" }}>RGPD au quotidien</strong> · données clients, droits</li>
                <li>• <strong style={{ color: "var(--color-text)" }}>Télétravail & nomadisme</strong> · Wi-Fi public, vol PC</li>
                <li>• <strong style={{ color: "var(--color-text)" }}>Mobile & messageries</strong> · WhatsApp pro, signal</li>
                <li>• <strong style={{ color: "var(--color-text)" }}>IA générative</strong> · ce qu'on ne met pas dans ChatGPT</li>
                <li className="mono text-xs pt-1" style={{ color: "var(--color-text-3)" }}>+ 11 autres modules · français · sous-titrés · WCAG AA</li>
              </ul>
            ),
          },
        ]}
        table={{
          title: "Campagnes de faux phishing · 6 derniers mois",
          columns: [
            { label: "Scénario" },
            { label: "Audience" },
            { label: "Envoyé le" },
            { label: "Taux de clic" },
            { label: "Signalements" },
            { label: "État" },
          ],
          rows: CAMPAIGNS.map((c) => ({
            cells: [
              <span key="n" style={{ color: "var(--color-text)", fontWeight: 600 }}>{c.name}</span>,
              <span key="a" className="text-xs">{c.audience}</span>,
              <span key="s" className="mono text-xs" style={{ color: "var(--color-text-3)" }}>{c.sent}</span>,
              <span key="c" className="mono text-xs num" style={{ color: c.clicks.includes("17") || c.clicks.includes("19") ? "var(--color-warning)" : "var(--color-text-2)" }}>{c.clicks}</span>,
              <span key="r" className="mono text-xs num" style={{ color: "var(--color-success)" }}>{c.reported}</span>,
              <StatusPill key="st" color={c.status.c} label={c.status.l} />,
            ],
          })),
          footer: "Les scénarios sont 100 % réalistes (sources : observatoire ANSSI · cybermalveillance.gouv.fr). Aucun collaborateur n'est jamais nommé publiquement.",
        }}
        list={{
          title: "Activité formation · cette semaine",
          items: LEARNERS,
        }}
      />
    </DashboardShell>
  );
}
