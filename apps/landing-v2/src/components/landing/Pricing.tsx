import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Pricing PME · forfait unique par poste/mois + add-ons clairs.
 * Pas de tableau comparatif anxiogène : 1 offre principale, 3 options nommées.
 */

const CORE_FEATURES = [
  "Les 33 protections des 5 couches (postes, accès, sauvegarde, sensibilisation, conformité)",
  "Supervision humaine 24/7 depuis Paris",
  "Audit gratuit + déploiement en 48h",
  "Numéro d'urgence dédié, réponse < 1h",
  "Rapport COMEX mensuel d'1 page",
  "Sans engagement de durée",
];

const ADDONS = [
  {
    name: "Sensibilisation+",
    price: "1,50 €",
    unit: "/poste/mois",
    color: "var(--color-p4)",
    body:
      "Campagnes de faux phishing mensuelles, modules e-learning interactifs, classement gamifié des équipes.",
    bullets: ["12 scénarios/an", "Mini-cours après chaque clic", "Reporting RH dédié"],
  },
  {
    name: "Conformité PSSI & risques",
    price: "490 €",
    unit: "/mois",
    color: "var(--color-p5)",
    body:
      "Politique de sécurité rédigée pour vous, analyse de risques EBIOS RM, dossier RGPD/NIS2 à jour, accompagnement assurance cyber.",
    bullets: ["PSSI sur mesure", "Cartographie des risques", "Dossier assureur clé en main"],
  },
  {
    name: "Accompagnement ISO 27001 / HDS",
    price: "Sur devis",
    color: "var(--color-cyan)",
    body:
      "Préparation complète à la certification : pré-audit, rédaction des procédures, accompagnement de l'auditeur, suivi du plan d'action.",
    bullets: ["Pré-audit blanc", "Procédures rédigées", "Suivi jusqu'au certificat"],
  },
] as const;

export function Pricing() {
  return (
    <section id="pricing" style={{ background: "var(--color-bg-deep)" }}>
      <div className="mx-auto px-6 py-20" style={{ maxWidth: 1200 }}>
        {/* ─── Header ───────────────────────────────────── */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-cyan)" }}
            >
              ▸ Tarif transparent
            </div>
            <h2
              className="font-extrabold mb-4"
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              Un seul forfait.{" "}
              <span style={{ color: "var(--color-accent)" }}>Tout compris.</span>{" "}
              <span style={{ color: "var(--color-text-2)" }}>Sans engagement.</span>
            </h2>
            <p style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
              Pas de niveaux Bronze/Silver/Gold. Pas de surprise sur la facture.
              Vous payez au poste protégé, tout le reste est compris.
            </p>
          </div>
        </Reveal>

        {/* ─── Main offer card ──────────────────────────── */}
        <Reveal>
          <article
            className="mx-auto"
            style={{
              maxWidth: 760,
              border: "2px solid var(--color-accent)",
              borderRadius: "var(--radius-lg)",
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 6%, transparent), var(--color-surface))",
              padding: "2rem 2rem 1.75rem",
              position: "relative",
              boxShadow: "var(--shadow-elevated)",
            }}
          >
            <div
              className="mono text-xs font-bold uppercase tracking-widest"
              style={{
                position: "absolute",
                top: -11,
                left: "2rem",
                padding: "3px 10px",
                background: "var(--color-accent)",
                color: "#FFFFFF",
                borderRadius: "var(--radius-sm)",
                letterSpacing: "0.08em",
              }}
            >
              ★ Offre principale
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Price block */}
              <div>
                <div
                  className="mono text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color: "var(--color-accent)", letterSpacing: "0.08em" }}
                >
                  Égide Essentiel
                </div>
                <div className="flex items-baseline gap-1.5 mb-1">
                  <span
                    style={{
                      fontSize: "3rem",
                      fontWeight: 800,
                      color: "var(--color-text)",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    19 €
                  </span>
                  <span
                    className="mono text-sm"
                    style={{ color: "var(--color-text-3)" }}
                  >
                    HT / poste / mois
                  </span>
                </div>
                <div
                  className="text-xs mb-4"
                  style={{ color: "var(--color-text-3)" }}
                >
                  Soit ~798 € HT/mois pour une PME de 42 postes ·{" "}
                  <span style={{ color: "var(--color-text)" }}>tout inclus</span>
                </div>

                <Link
                  href="#contact"
                  className="block text-center py-3 text-sm font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
                  style={{
                    background: "var(--color-accent)",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "var(--radius)",
                    letterSpacing: "0.06em",
                  }}
                >
                  Réserver l'audit gratuit →
                </Link>
                <div
                  className="mono text-xs text-center mt-2"
                  style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
                >
                  30 min · aucun engagement · rapport sous 48h
                </div>
              </div>

              {/* Quick presets — “combien je paie vraiment ?” */}
              <div
                className="mt-5 pt-4"
                style={{ borderTop: "1px dashed var(--color-border)" }}
              >
                <div
                  className="mono text-xs font-bold uppercase tracking-widest mb-2.5"
                  style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
                >
                  Exemples concrets
                </div>
                <ul className="space-y-1.5">
                  {[
                    { label: "Cabinet · 15 postes", postes: 15 },
                    { label: "PME · 42 postes", postes: 42 },
                    { label: "Site industriel · 90 postes", postes: 90 },
                  ].map((p) => (
                    <li
                      key={p.label}
                      className="flex items-baseline justify-between gap-3 text-xs"
                      style={{ color: "var(--color-text-2)" }}
                    >
                      <span>{p.label}</span>
                      <span className="text-right whitespace-nowrap">
                        <span className="num font-semibold" style={{ color: "var(--color-text)" }}>
                          {(p.postes * 19).toLocaleString("fr-FR")} €
                        </span>
                        <span style={{ color: "var(--color-text-3)" }}> HT/mois</span>
                        <span
                          className="mono"
                          style={{ color: "var(--color-text-3)", opacity: 0.7, fontSize: "0.65rem", marginLeft: 6 }}
                        >
                          ≈19 €/poste
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Features list */}
            <ul className="space-y-2.5">
              {CORE_FEATURES.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm"
                  style={{ color: "var(--color-text)", lineHeight: 1.4 }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 999,
                      background:
                        "color-mix(in srgb, var(--color-accent) 18%, transparent)",
                      border: "1px solid var(--color-accent)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
                      <path
                        d="M2.5 6.2 L5 8.5 L9.5 3.5"
                        fill="none"
                        stroke="var(--color-accent)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        {/* ─── Add-ons ───────────────────────────────────── */}
        <Reveal>
          <div className="mt-12">
            <div className="text-center mb-6">
              <div
                className="mono text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "var(--color-text-3)" }}
              >
                ▸ Options à la carte
              </div>
              <p
                className="text-sm"
                style={{ color: "var(--color-text-2)" }}
              >
                Activables à tout moment, désactivables au mois.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ADDONS.map((a) => (
                <article
                  key={a.name}
                  style={{
                    border: "1px solid var(--color-border)",
                    borderTop: `3px solid ${a.color}`,
                    borderRadius: "var(--radius)",
                    padding: "1.25rem",
                    background: "var(--color-surface)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <h3
                    className="font-bold text-sm mb-1"
                    style={{ color: "var(--color-text)" }}
                  >
                    {a.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: 800,
                        color: a.color,
                        lineHeight: 1,
                      }}
                    >
                      {a.price}
                    </span>
                    {"unit" in a && a.unit && (
                      <span
                        className="mono text-xs"
                        style={{ color: "var(--color-text-3)" }}
                      >
                        {a.unit}
                      </span>
                    )}
                  </div>
                  <p
                    className="text-xs mb-3"
                    style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
                  >
                    {a.body}
                  </p>
                  <ul className="space-y-1.5 mt-auto">
                    {a.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-xs"
                        style={{ color: "var(--color-text-2)" }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: 4,
                            height: 4,
                            borderRadius: 999,
                            background: a.color,
                            flexShrink: 0,
                          }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Pause / cancel reassurance */}
            <div
              className="mono text-xs text-center mt-6"
              style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
            >
              Vous pouvez activer, mettre en pause ou arrêter n'importe quelle option à tout moment, sans frais.
            </div>
          </div>
        </Reveal>

        {/* ─── Cost comparator ──────────────────────────── */}
        <Reveal>
          <Comparator />
        </Reveal>

        {/* ─── Reassurance footer ────────────────────────── */}
        <Reveal>
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs mono"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
          >
            <span>✓ Sans engagement de durée</span>
            <span>✓ Données hébergées en France</span>
            <span>✓ Facturation mensuelle</span>
            <span>✓ Résiliation en 1 e-mail</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Cost comparator: what it would cost to buy each piece separately ───
 * Estimates anchored on FR mid-market public pricing (per device/month HT).
 * Numbers are rounded down to stay conservative and credible. Update when
 * the public catalog of the listed vendors changes.
 * ──────────────────────────────────────────────────────────────────────── */
const COMPARATOR_ROWS: ReadonlyArray<{
  service: string;
  vendor: string;
  range: string;
  est: number;
}> = [
  { service: "Antivirus + EDR nouvelle génération", vendor: "SentinelOne, CrowdStrike, ESET", range: "8 – 14 €", est: 11 },
  { service: "Anti-phishing + filtrage email", vendor: "Vade, Mailinblack, Proofpoint", range: "3 – 6 €", est: 4 },
  { service: "Coffre-fort mots de passe + SSO", vendor: "1Password Business, Bitwarden + SSO", range: "5 – 9 €", est: 7 },
  { service: "Sauvegarde poste + serveur", vendor: "Acronis, Veeam, Datto", range: "4 – 8 €", est: 6 },
  { service: "SOC managé 24/7 français", vendor: "Cyna, I-Tracing, Almond", range: "20 – 35 €", est: 25 },
  { service: "Sensibilisation + faux phishing", vendor: "KnowBe4, Conscio, Mailinblack", range: "2 – 5 €", est: 3 },
  { service: "Accompagnement conformité PSSI / RGPD", vendor: "Cabinet conseil cyber", range: "8 – 18 €", est: 12 },
];

function Comparator() {
  const total = COMPARATOR_ROWS.reduce((acc, r) => acc + r.est, 0);
  const egideEffective = 19;
  const savings = total - egideEffective;
  const savingsPct = Math.round((savings / total) * 100);

  return (
    <div
      className="mt-12"
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        padding: "1.75rem 1.75rem 1.5rem",
        background: "var(--color-surface)",
      }}
    >
      <div className="flex items-baseline justify-between mb-4 flex-wrap gap-2">
        <div>
          <div
            className="mono text-xs font-bold uppercase tracking-widest mb-1"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
          >
            ▸ Comparateur
          </div>
          <h3
            className="font-bold"
            style={{
              fontSize: "1.15rem",
              color: "var(--color-text)",
              letterSpacing: "-0.01em",
            }}
          >
            Sinon, vous achèteriez ces 7 produits séparément.
          </h3>
        </div>
        <span
          className="mono text-xs font-bold uppercase tracking-widest"
          style={{
            color: "var(--color-success)",
            background:
              "color-mix(in srgb, var(--color-success) 12%, transparent)",
            padding: "4px 10px",
            borderRadius: 999,
            letterSpacing: "0.08em",
          }}
        >
          − {savingsPct}&nbsp;% vs. achat séparé
        </span>
      </div>

      <div className="overflow-x-auto">
        <table
          className="w-full"
          style={{
            borderCollapse: "collapse",
            fontSize: "0.85rem",
          }}
        >
          <thead>
            <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
              <th
                className="mono text-xs uppercase tracking-widest text-left py-2 pr-4"
                style={{
                  color: "var(--color-text-3)",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                }}
              >
                Brique
              </th>
              <th
                className="mono text-xs uppercase tracking-widest text-left py-2 px-4 hidden md:table-cell"
                style={{
                  color: "var(--color-text-3)",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                }}
              >
                Acteurs FR / EU
              </th>
              <th
                className="mono text-xs uppercase tracking-widest text-right py-2 pl-4"
                style={{
                  color: "var(--color-text-3)",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                }}
              >
                €&nbsp;HT&nbsp;/&nbsp;poste&nbsp;/&nbsp;mois
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARATOR_ROWS.map((r) => (
              <tr
                key={r.service}
                style={{ borderBottom: "1px solid var(--color-border)" }}
              >
                <td
                  className="py-2.5 pr-4"
                  style={{ color: "var(--color-text)", fontWeight: 500 }}
                >
                  {r.service}
                </td>
                <td
                  className="py-2.5 px-4 hidden md:table-cell mono text-xs"
                  style={{ color: "var(--color-text-3)" }}
                >
                  {r.vendor}
                </td>
                <td
                  className="py-2.5 pl-4 mono num text-right whitespace-nowrap"
                  style={{ color: "var(--color-text-2)" }}
                >
                  {r.range}
                </td>
              </tr>
            ))}
            <tr style={{ borderBottom: "1px solid var(--color-border-strong)" }}>
              <td
                className="py-3 pr-4 font-bold"
                style={{ color: "var(--color-text)" }}
              >
                Total estimé
              </td>
              <td
                className="py-3 px-4 hidden md:table-cell mono text-xs"
                style={{ color: "var(--color-text-3)" }}
              >
                + temps de gestion de 7 contrats
              </td>
              <td
                className="py-3 pl-4 mono num text-right font-bold whitespace-nowrap"
                style={{ color: "var(--color-text)" }}
              >
                ~&nbsp;{total}&nbsp;€
              </td>
            </tr>
            <tr>
              <td
                className="py-3 pr-4 font-extrabold"
                style={{ color: "var(--color-accent)" }}
              >
                Égide Essentiel · tout compris
              </td>
              <td
                className="py-3 px-4 hidden md:table-cell mono text-xs"
                style={{ color: "var(--color-text-3)" }}
              >
                1 contrat, 1 numéro, 1 facture
              </td>
              <td
                className="py-3 pl-4 mono num text-right font-extrabold whitespace-nowrap"
                style={{ color: "var(--color-accent)" }}
              >
                {egideEffective}&nbsp;€
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p
        className="mono text-xs mt-4"
        style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
      >
        Estimations basées sur le tarif public médian FR/EU au 1ᵉʳ mai 2026. Le
        coût d'intégration, de supervision et d'audit interne n'est pas compté
        — il est inclus chez Égide.
      </p>
    </div>
  );
}
