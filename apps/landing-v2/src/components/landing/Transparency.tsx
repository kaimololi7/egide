import { Reveal } from "@/components/ui/Reveal";

/**
 * "Les 5 % qu'on ne fait pas" · transparence honnête.
 * Renforce la crédibilité : on ne survend pas, on explique ce qui reste
 * à la charge du client. Crucial pour gagner la confiance d'un dirigeant.
 */

const NOT_INCLUDED = [
  {
    title: "Vos décisions business",
    body:
      "Choisir vos outils métier, valider un investissement, embaucher : c'est à vous. On vous éclaire, vous décidez.",
  },
  {
    title: "Le développement logiciel",
    body:
      "On ne code pas vos applications. Si vous éditez du logiciel, on sécurise votre CI/CD mais on n'est pas vos développeurs.",
  },
  {
    title: "La sécurité physique",
    body:
      "Caméras, badges, alarmes du local : ce n'est pas notre métier. On vous oriente vers des partenaires de confiance.",
  },
  {
    title: "Les audits de certification",
    body:
      "On prépare vos dossiers ISO 27001, HDS, SOC 2 et on vous accompagne, mais l'auditeur certificateur est indépendant (et c'est normal).",
  },
];

export function Transparency() {
  return (
    <section style={{ background: "var(--color-bg)" }}>
      <div className="mx-auto px-6 py-20" style={{ maxWidth: 1100 }}>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* ── Left: pitch ── */}
            <div className="lg:col-span-5">
              <div
                className="mono text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: "var(--color-text-3)" }}
              >
                ▸ Transparence
              </div>
              <h2
                className="font-extrabold mb-4"
                style={{
                  fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  color: "var(--color-text)",
                }}
              >
                Les{" "}
                <span style={{ color: "var(--color-accent)" }}>5 %</span>{" "}
                qu'on ne fait pas.
              </h2>
              <p
                className="text-base mb-4"
                style={{ color: "var(--color-text-2)", lineHeight: 1.6 }}
              >
                Vendre « 100 % de cyber » est malhonnête. Voici exactement ce qui reste
                à votre charge ou à un partenaire — pour que vous sachiez à quoi vous
                attendre.
              </p>
              <p
                className="text-sm"
                style={{ color: "var(--color-text-3)", lineHeight: 1.55 }}
              >
                Sur tout le reste, vous avez un seul interlocuteur, un seul forfait,
                un seul numéro à appeler.
              </p>
            </div>

            {/* ── Right: list ── */}
            <div className="lg:col-span-7">
              <div
                className="mono text-xs font-bold uppercase tracking-widest mb-3"
                style={{
                  color: "var(--color-text-3)",
                  letterSpacing: "0.08em",
                  paddingLeft: "0.25rem",
                }}
              >
                ▸ Ce qui n’est PAS inclus
              </div>
              <ul className="space-y-3">
                {NOT_INCLUDED.map((item) => (
                  <li
                    key={item.title}
                    style={{
                      padding: "1rem 1.25rem",
                      background: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius)",
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        style={{
                          width: 24,
                          height: 24,
                          flexShrink: 0,
                          borderRadius: "var(--radius-sm)",
                          background: "var(--color-bg-deep)",
                          border: "1px solid var(--color-border-strong)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--color-text-3)",
                          fontWeight: 700,
                          marginTop: 1,
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                          <line
                            x1="2.5"
                            y1="2.5"
                            x2="9.5"
                            y2="9.5"
                            stroke="var(--color-text-3)"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                          <line
                            x1="9.5"
                            y1="2.5"
                            x2="2.5"
                            y2="9.5"
                            stroke="var(--color-text-3)"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                      <div>
                        <div
                          className="font-bold text-sm mb-0.5"
                          style={{ color: "var(--color-text)" }}
                        >
                          {item.title}
                        </div>
                        <p
                          className="text-xs"
                          style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
                        >
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
