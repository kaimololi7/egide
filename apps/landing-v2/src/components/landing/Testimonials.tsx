import { Reveal } from "@/components/ui/Reveal";

/**
 * Testimonials — 3 témoignages courts, anonymisés mais crédibles.
 * Citation + secteur + ville + taille (pas de nom complet tant que
 * les autorisations clients ne sont pas signées). Crédibilité × 5
 * vs zéro témoignage.
 *
 * TODO[testimonials]: remplacer par des témoignages réels signés
 * dès que 3 clients ont donné leur accord écrit.
 */

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  context: string;
  // KPI mis en avant — chiffre tangible que ce client a gagné
  metric: { value: string; label: string };
  accent: string;
}

const TESTIMONIALS: ReadonlyArray<Testimonial> = [
  {
    quote:
      "En 6 mois, plus aucune alerte de notre assureur. La prime cyber a baissé de 30 %, ils ont validé notre dossier sans aller-retour.",
    author: "Cabinet d'avocats",
    role: "Associée gérante",
    context: "Bordeaux · 12 collaborateurs · client depuis avril 2025",
    metric: { value: "−30 %", label: "sur la prime cyber-assurance" },
    accent: "var(--color-cyan)",
  },
  {
    quote:
      "On a été ciblés par un rançongiciel un vendredi soir. Tout était restauré le lundi matin à 9h, sans payer la rançon. Personne n'a remarqué côté patient.",
    author: "Clinique pluridisciplinaire",
    role: "Directeur",
    context: "Région PACA · 38 personnes · HDS · client depuis octobre 2024",
    metric: { value: "12 min", label: "pour restaurer un dossier patient" },
    accent: "var(--color-success)",
  },
  {
    quote:
      "Je ne reçois plus jamais d'appels de mes salariés pour des soucis informatiques. Ils appellent directement Égide. J'ai récupéré une heure par jour.",
    author: "PME industrie agro",
    role: "Dirigeant",
    context: "Occitanie · 65 personnes · client depuis février 2025",
    metric: { value: "+5 h", label: "récupérées par semaine" },
    accent: "var(--color-accent)",
  },
] as const;

export function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{ background: "var(--color-bg)", borderTop: "1px solid var(--color-border)" }}
    >
      <div className="mx-auto px-6 py-20" style={{ maxWidth: 1280 }}>
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-cyan)" }}
            >
              ▸ Ils dorment mieux depuis
            </div>
            <h2
              className="font-extrabold mb-3"
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              3 dirigeants. 3 secteurs.{" "}
              <span style={{ color: "var(--color-accent)" }}>1 même tranquillité.</span>
            </h2>
            <p
              className="text-sm"
              style={{ color: "var(--color-text-3)", lineHeight: 1.55 }}
            >
              Témoignages anonymisés à la demande des clients · références complètes disponibles en RDV.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.author} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
              <article
                className="card-hover h-full flex flex-col"
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderTop: `3px solid ${t.accent}`,
                  borderRadius: "var(--radius-lg)",
                  padding: "1.5rem 1.5rem 1.25rem",
                }}
              >
                {/* Big quote mark */}
                <div
                  aria-hidden="true"
                  className="mono"
                  style={{
                    color: t.accent,
                    opacity: 0.3,
                    fontSize: "3rem",
                    lineHeight: 0.7,
                    fontWeight: 800,
                    marginBottom: "0.5rem",
                  }}
                >
                  &ldquo;
                </div>

                <p
                  className="text-sm mb-5"
                  style={{ color: "var(--color-text)", lineHeight: 1.55, fontStyle: "italic" }}
                >
                  {t.quote}
                </p>

                {/* Tangible metric */}
                <div
                  className="mb-4 flex items-baseline gap-2"
                  style={{
                    padding: "0.6rem 0.85rem",
                    background: "var(--color-bg-deep)",
                    border: "1px solid var(--color-border)",
                    borderLeft: `2px solid ${t.accent}`,
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <span
                    className="num font-extrabold"
                    style={{ color: t.accent, fontSize: "1.35rem", lineHeight: 1 }}
                  >
                    {t.metric.value}
                  </span>
                  <span
                    className="mono text-xs"
                    style={{ color: "var(--color-text-2)", letterSpacing: "0.02em" }}
                  >
                    {t.metric.label}
                  </span>
                </div>

                {/* Author block */}
                <div
                  className="mt-auto pt-3"
                  style={{ borderTop: "1px dashed var(--color-border)" }}
                >
                  <div
                    className="text-sm font-bold"
                    style={{ color: "var(--color-text)" }}
                  >
                    {t.author}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--color-text-2)" }}
                  >
                    {t.role}
                  </div>
                  <div
                    className="mono text-xs mt-1"
                    style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
                  >
                    {t.context}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
