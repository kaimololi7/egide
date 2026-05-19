import { Reveal } from "@/components/ui/Reveal";

/** Top 3 most reassuring badges — kept visible. The rest live in the pricing footer. */
const BADGES = [
  "Conforme RGPD",
  "Aligné NIS2",
  "Hébergé en France",
];

const MORE_COUNT = 3; // Assurance cyber compat. / sans engagement / résiliation 1 e-mail

export function TrustBar() {
  return (
    <section
      style={{
        borderTop: "1px solid var(--color-border)",
        borderBottom: "1px solid var(--color-border)",
        background: "var(--color-bg-deep)",
      }}
    >
      <div className="mx-auto px-6 py-6" style={{ maxWidth: 1280 }}>
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <span
              className="mono text-xs uppercase tracking-widest"
              style={{ color: "var(--color-text-3)" }}
            >
              ▸ Pensé pour les PME françaises de 10 à 250 salariés
            </span>
            <span style={{ color: "var(--color-border-strong)" }}>·</span>
            {BADGES.map((b) => (
              <span
                key={b}
                className="mono text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5"
                style={{
                  color: "var(--color-text-2)",
                  border: "1px solid var(--color-border-strong)",
                  padding: "3px 10px",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--color-surface)",
                }}
              >
                <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
                  <path
                    d="M2.5 6.2 L5 8.5 L9.5 3.5"
                    fill="none"
                    stroke="var(--color-success)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {b}
              </span>
            ))}
            <a
              href="#pricing"
              className="mono text-xs uppercase tracking-wider hover:underline"
              style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}
            >
              + {MORE_COUNT} autres garanties →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
