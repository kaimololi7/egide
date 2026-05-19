import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

interface Metric {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  delta: string;
  hint?: string;
  color: string;
  hero?: boolean;
}

const METRICS: Metric[] = [
  {
    value: 95,
    suffix: " %",
    label: "de votre cyber couverte",
    delta: "en un seul abonnement",
    hint: "Postes, accès, sauvegardes, sensibilisation, conformité : les 5 couches qui couvrent l’écrasante majorité des attaques contre les PME.",
    color: "var(--color-cyan)",
  },
  {
    value: 26,
    suffix: " h",
    label: "pour être protégé",
    delta: "déploiement clé en main",
    hint: "Médiane clients 2025. Audit J0, déploiement J+2. Vos équipes ne voient quasiment rien.",
    color: "var(--color-success)",
    hero: true,
  },
  {
    value: 13,
    suffix: "/7",
    label: "supervision française",
    delta: "équipe à Paris",
    hint: "Numéro d’urgence dédié, réponse humaine sous 1 h.",
    color: "var(--color-text)",
  },
  {
    value: 0,
    label: "expert IT requis chez vous",
    delta: "on gère tout pour vous",
    hint: "Patches, alertes, sauvegardes, formation : c’est nous.",
    color: "var(--color-accent)",
  },
];

export function LiveMetrics() {
  return (
    <section style={{ background: "var(--color-bg)", borderBottom: "1px solid var(--color-border)" }}>
      <div className="mx-auto px-6 py-16" style={{ maxWidth: 1280 }}>
        <Reveal>
          <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
            <h2
              className="mono text-xs font-bold uppercase tracking-widest flex items-center gap-3"
              style={{ color: "var(--color-accent)" }}
            >
              <span
                style={{ width: 24, height: 2, background: "var(--color-accent)", display: "inline-block" }}
              />
              ▸ Égide OS en chiffres
            </h2>
            <span
              className="mono text-xs"
              style={{ color: "var(--color-text-3)", letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              Les promesses tenues sur chaque PME cliente
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {METRICS.map((m, idx) => (
            <Reveal key={m.label} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
              <div
                style={{
                  border: m.hero
                    ? "1px solid color-mix(in srgb, var(--color-success) 45%, var(--color-border))"
                    : "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  padding: "1.5rem 1.25rem",
                  background: m.hero
                    ? "color-mix(in srgb, var(--color-success) 6%, var(--color-surface))"
                    : "var(--color-surface)",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: m.hero ? "var(--shadow-elevated)" : "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: m.hero ? 3 : 2,
                    background: m.color,
                  }}
                />
                {m.hero && (
                  <span
                    className="mono text-xs font-bold uppercase"
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      padding: "2px 6px",
                      borderRadius: 999,
                      background:
                        "color-mix(in srgb, var(--color-success) 18%, transparent)",
                      color: "var(--color-success)",
                      letterSpacing: "0.06em",
                      fontSize: "0.6rem",
                    }}
                  >
                    Promesse
                  </span>
                )}
                <div
                  className="num"
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 800,
                    color: m.color,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  <Counter value={m.value} prefix={m.prefix ?? ""} suffix={m.suffix ?? ""} />
                </div>
                <div
                  className="mono mt-3 text-xs uppercase font-medium"
                  style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
                >
                  {m.label}
                </div>
                <div className="mono mt-1 text-xs" style={{ color: "var(--color-text-2)" }}>
                  {m.delta}
                </div>
                {m.hint && (
                  <div
                    className="text-xs mt-3 pt-3"
                    style={{
                      color: "var(--color-text-3)",
                      lineHeight: 1.5,
                      borderTop: "1px solid var(--color-border)",
                    }}
                  >
                    {m.hint}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
