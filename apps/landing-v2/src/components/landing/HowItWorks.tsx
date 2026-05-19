import { Reveal } from "@/components/ui/Reveal";

/**
 * "Comment ça marche" · 3 étapes simples pour rassurer un dirigeant non-tech.
 * Aucune mention de stack, aucune jargon. Promesse de simplicité.
 */

const STEP_PHASE = ["Audit", "Déploiement", "Supervision"] as const;
const STEP_DURATION = ["30 min visio", "2 jours", "continu"] as const;

const STEPS = [
  {
    n: "01",
    day: "J0",
    title: "Audit gratuit en 30 minutes",
    body:
      "Un échange en visio. On regarde vos postes, vos accès, vos sauvegardes actuelles. Vous repartez avec un rapport clair, même si vous ne signez pas.",
    bullets: [
      "Aucun engagement",
      "Compte rendu écrit sous 48h",
      "Recommandations priorisées",
    ],
    deliver: [
      "Rapport d'audit PDF (15 pages)",
      "Plan d'action priorité 1/2/3",
      "Devis ferme sans engagement",
    ],
  },
  {
    n: "02",
    day: "J+2",
    title: "Déploiement en 48 heures",
    body:
      "Notre équipe installe et configure les 33 services à distance. Vos salariés ne voient presque rien — leur PC redémarre une fois, c'est tout.",
    bullets: [
      "Migration depuis votre antivirus actuel",
      "Formation express de 15 min par équipe",
      "Aucune perte de productivité",
    ],
    deliver: [
      "Accès à votre dashboard",
      "Coffre-fort de mots de passe opérationnel",
      "Première sauvegarde validée",
    ],
  },
  {
    n: "03",
    day: "J+30",
    title: "Supervision continue 24/7",
    body:
      "On surveille, on répond aux alertes, on patche, on teste vos sauvegardes, on forme vos équipes. Vous recevez un rapport mensuel d'1 page pour la direction.",
    bullets: [
      "Numéro d'urgence dédié",
      "Rapport COMEX automatique",
      "Bilan trimestriel en visio",
    ],
    deliver: [
      "Rapport COMEX mensuel",
      "Tests de phishing trimestriels",
      "Bilan trimestriel en visio",
    ],
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how" style={{ background: "var(--color-bg-deep)" }}>
      <div className="mx-auto px-6 py-20" style={{ maxWidth: 1280 }}>
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-cyan)" }}
            >
              ▸ Comment ça marche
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
              De zéro à protégé en{" "}
              <span style={{ color: "var(--color-accent)" }}>48 heures</span>.
            </h2>
            <p style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
              Pas de projet de 6 mois. Pas de cahier des charges. On s'occupe de tout,
              vous reprenez votre métier.
            </p>
          </div>
        </Reveal>

        {/* ─── Timeline strip ─────────────────────── */}
        <Reveal>
          <div
            className="relative mx-auto mb-10 hidden md:flex items-center justify-between"
            style={{ maxWidth: 760 }}
            aria-hidden="true"
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "6%",
                right: "6%",
                height: 2,
                background:
                  "linear-gradient(to right, var(--color-accent), var(--color-cyan), var(--color-success))",
                opacity: 0.35,
                transform: "translateY(-50%)",
                zIndex: 0,
              }}
            />
            {STEPS.map((s, i) => {
              let tone = "var(--color-success)";
              if (i === 0) tone = "var(--color-accent)";
              else if (i === 1) tone = "var(--color-cyan)";
              const phase = STEP_PHASE[i] ?? "";
              return (
                <div
                  key={s.day}
                  className="relative flex flex-col items-center"
                  style={{ zIndex: 1 }}
                >
                  <span
                    className="mono num font-bold"
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 999,
                      background: "var(--color-bg-deep)",
                      border: `2px solid ${tone}`,
                      color: tone,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1rem",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {s.day}
                  </span>
                  <span
                    className="mono text-xs uppercase tracking-widest mt-2"
                    style={{ color: "var(--color-text-3)" }}
                  >
                    {phase}
                  </span>
                  <span
                    className="mono text-xs mt-0.5"
                    style={{ color: "var(--color-text-3)", opacity: 0.7, fontSize: "0.65rem" }}
                  >
                    {STEP_DURATION[i]}
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((s, idx) => (
            <Reveal key={s.n} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
              <article
                className="card-hover"
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem",
                  height: "100%",
                  position: "relative",
                }}
              >
                <div
                  className="mono num font-extrabold mb-4"
                  style={{
                    fontSize: "2.5rem",
                    color: "var(--color-accent)",
                    opacity: 0.25,
                    lineHeight: 1,
                  }}
                >
                  {s.n}
                </div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: "var(--color-text)", lineHeight: 1.2 }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-sm mb-4"
                  style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
                >
                  {s.body}
                </p>
                <ul className="space-y-1.5 mb-4">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-xs"
                      style={{ color: "var(--color-text-2)" }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                        <path
                          d="M2.5 6.2 L5 8.5 L9.5 3.5"
                          fill="none"
                          stroke="var(--color-accent)"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Deliverables block */}
                <div
                  className="mt-4 pt-3"
                  style={{ borderTop: "1px dashed var(--color-border)" }}
                >
                  <div
                    className="mono text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
                  >
                    Vous repartez avec
                  </div>
                  <ul className="space-y-1">
                    {s.deliver.map((d) => (
                      <li
                        key={d}
                        className="text-xs"
                        style={{ color: "var(--color-text-2)", lineHeight: 1.5 }}
                      >
                        → {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
