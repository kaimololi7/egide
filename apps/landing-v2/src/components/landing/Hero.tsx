import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/lib/contact";

export function Hero() {
  return (
    <section className="bg-gradient-hero relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div
        className="relative mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32"
        style={{ maxWidth: 1280 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Text column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div
                className="inline-flex items-center gap-2.5 mb-6 px-3 py-1.5"
                style={{
                  border: "1px solid var(--color-border-strong)",
                  borderRadius: "999px",
                  background: "var(--color-surface)",
                }}
              >
                <span
                  className="pulse-dot"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: "var(--color-success)",
                    display: "inline-block",
                    boxShadow: "0 0 6px var(--color-success)",
                  }}
                />
                <span
                  className="mono text-xs uppercase tracking-widest"
                  style={{ color: "var(--color-text-2)" }}
                >
                  Plateforme française · conforme RGPD &amp; NIS2 · PME 10–250
                </span>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <h1
                className="font-extrabold mb-6"
                style={{
                  fontSize: "clamp(2.75rem, 6vw, 4.75rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                  color: "var(--color-text)",
                }}
              >
                La cybersécurité complète de votre{" "}
                <span style={{ color: "var(--color-accent)" }}>PME.</span>
                <br />
                <span style={{ color: "var(--color-text-2)", fontWeight: 700 }}>
                  Sans équipe IT interne.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p
                className="text-lg md:text-xl mb-4 max-w-2xl"
                style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
              >
                <strong style={{ color: "var(--color-text)", fontWeight: 700 }}>
                  5 couches de protection · 33 services managés · une seule équipe.
                </strong>
                {" "}Postes, accès, sauvegardes, anti-phishing, conformité RGPD &amp; NIS2 — dans un seul abonnement.
              </p>
              <ul
                className="mb-10 max-w-2xl space-y-2"
                style={{ color: "var(--color-text-2)", listStyle: "none", padding: 0 }}
              >
                {[
                  { v: "2\u202f300 postes", t: "déj\u00e0 prot\u00e9g\u00e9s dans 80 PME fran\u00e7aises" },
                  { v: "0 incident majeur", t: "en 18 mois d\u2019op\u00e9ration continue" },
                  { v: "97 % de renouvellement", t: "contrat reconduit chaque ann\u00e9e" },
                ].map((s) => (
                  <li key={s.v} className="flex items-start gap-2.5 text-sm md:text-base">
                    <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true" style={{ marginTop: 4, flexShrink: 0 }}>
                      <path
                        d="M2.5 6.2 L5 8.5 L9.5 3.5"
                        fill="none"
                        stroke="var(--color-success)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>
                      <span className="num font-semibold" style={{ color: "var(--color-text)" }}>
                        {s.v}
                      </span>{" "}
                      <span style={{ color: "var(--color-text-3)" }}>· {s.t}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={3}>
              {/* Single primary CTA (red full) + one ghost secondary, per UX heuristics on focal action. */}
              <div className="flex flex-wrap gap-3 mb-3">
                <Button href={CONTACT.bookingUrl} variant="primary" size="lg">
                  Réserver un audit gratuit →
                </Button>
                <Button href="/demo/" variant="ghost" size="lg">
                  Voir la démo en 2 min
                </Button>
              </div>
              <div
                className="mono text-xs mb-10 flex items-center gap-2"
                style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path
                    d="M2.5 6.2 L5 8.5 L9.5 3.5"
                    fill="none"
                    stroke="var(--color-success)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Aucun engagement · audit offert · rapport sous 48 h
              </div>
            </Reveal>

            <Reveal delay={4}>
              {/* Compliance badges row — enterprise trust signal */}
              <div className="flex flex-wrap gap-2 max-w-xl">
                {[
                  { code: "RGPD", label: "Aligné" },
                  { code: "NIS2", label: "Ready" },
                  { code: "HDS", label: "Compatible" },
                  { code: "FR", label: "Hébergé France" },
                  { code: "SOC", label: "FR · 13/7" },
                ].map((b) => (
                  <div
                    key={b.code}
                    className="inline-flex items-center gap-2"
                    style={{
                      padding: "6px 10px",
                      border: "1px solid var(--color-border-strong)",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--color-surface)",
                    }}
                  >
                    <span
                      className="mono text-xs font-bold"
                      style={{
                        color: "var(--color-cyan)",
                        letterSpacing: "0.06em",
                        fontSize: "0.7rem",
                      }}
                    >
                      {b.code}
                    </span>
                    <span
                      className="mono text-xs uppercase"
                      style={{
                        color: "var(--color-text-3)",
                        letterSpacing: "0.06em",
                        fontSize: "0.65rem",
                      }}
                    >
                      {b.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Visual column — mini-dashboard preview */}
          <div className="lg:col-span-5">
            <Reveal delay={2}>
              <div
                className="relative"
                style={{
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--color-border-strong)",
                  background: "var(--color-bg)",
                  boxShadow: "var(--shadow-elevated)",
                }}
              >
                <div
                  className="p-5 md:p-6"
                  style={{
                    background: "var(--color-bg)",
                    borderRadius: "calc(var(--radius-lg) - 1px)",
                  }}
                >
                  {/* Top */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="mono text-xs uppercase tracking-widest"
                      style={{ color: "var(--color-cyan)" }}
                    >
                      Tableau de bord
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="mono text-xs font-bold uppercase"
                        style={{
                          color: "var(--color-cyan)",
                          letterSpacing: "0.06em",
                          fontSize: "0.6rem",
                          padding: "2px 6px",
                          border: "1px solid color-mix(in srgb, var(--color-cyan) 45%, var(--color-border))",
                          borderRadius: 999,
                          background: "color-mix(in srgb, var(--color-cyan) 8%, transparent)",
                        }}
                      >
                        SOC FR
                      </span>
                      <span
                        className="pulse-dot"
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 999,
                          background: "var(--color-success)",
                          boxShadow: "0 0 4px var(--color-success)",
                        }}
                      />
                      <span
                        className="mono text-xs uppercase tracking-widest"
                        style={{ color: "var(--color-success)" }}
                      >
                        Live
                      </span>
                    </div>
                  </div>

                  {/* KPI row */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      { v: "42", l: "postes protégés", c: "var(--color-cyan)", hero: false },
                      { v: "100%", l: "sauvegardés", c: "var(--color-success)", hero: true },
                      { v: "0", l: "incidents 30j", c: "var(--color-text)", hero: false },
                    ].map((k) => (
                      <div
                        key={k.l}
                        style={{
                          padding: "0.75rem",
                          border: k.hero
                            ? "1px solid color-mix(in srgb, var(--color-success) 50%, var(--color-border))"
                            : "1px solid var(--color-border)",
                          borderRadius: "var(--radius)",
                          background: k.hero
                            ? "color-mix(in srgb, var(--color-success) 8%, var(--color-surface))"
                            : "var(--color-surface)",
                          boxShadow: k.hero
                            ? "0 0 0 1px color-mix(in srgb, var(--color-success) 18%, transparent)"
                            : "none",
                        }}
                      >
                        <div
                          className="font-extrabold num"
                          style={{
                            color: k.c,
                            lineHeight: 1,
                            fontSize: k.hero ? "1.85rem" : "1.5rem",
                            letterSpacing: "-0.02em",
                          }}
                        >
                          {k.v}
                        </div>
                        <div
                          className="mono text-xs uppercase mt-1"
                          style={{
                            color: k.hero ? "var(--color-success)" : "var(--color-text-3)",
                            letterSpacing: "0.06em",
                            fontWeight: k.hero ? 600 : 400,
                          }}
                        >
                          {k.l}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Posture chart */}
                  <div
                    style={{
                      padding: "0.85rem 1rem",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius)",
                      background: "var(--color-surface)",
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "var(--color-text)" }}
                      >
                        Niveau de protection · 30j
                      </span>
                      <span className="mono text-xs" style={{ color: "var(--color-cyan)" }}>
                        +4 pts
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 400 80"
                      width="100%"
                      preserveAspectRatio="none"
                      style={{ height: 60 }}
                      aria-hidden="true"
                      focusable="false"
                    >
                      <defs>
                        <linearGradient id="hero-chart-fill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="var(--color-cyan)" stopOpacity="0.30" />
                          <stop offset="1" stopColor="var(--color-cyan)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <polygon
                        points="0,50 50,45 100,40 150,52 200,38 250,30 300,32 350,22 400,18 400,80 0,80"
                        fill="url(#hero-chart-fill)"
                      />
                      <polyline
                        points="0,50 50,45 100,40 150,52 200,38 250,30 300,32 350,22 400,18"
                        fill="none"
                        stroke="var(--color-cyan)"
                        strokeWidth="1.8"
                      />
                      <circle cx="150" cy="52" r="2.5" fill="var(--color-warning)" />
                      <circle cx="250" cy="30" r="3" fill="var(--color-critical)" />
                    </svg>
                  </div>

                  {/* Active alert */}
                  {/* Active alerts header */}
                  <div className="flex items-center justify-between mt-4 mb-2">
                    <span
                      className="mono text-xs font-bold uppercase tracking-widest"
                      style={{ color: "var(--color-text-3)" }}
                    >
                      Action recommandée
                    </span>
                    <span
                      className="mono text-xs font-bold"
                      style={{
                        color: "var(--color-warning)",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        background: "color-mix(in srgb, var(--color-warning) 12%, transparent)",
                        padding: "2px 6px",
                        borderRadius: 999,
                      }}
                    >
                      1 à traiter
                    </span>
                  </div>
                  <div
                    className="flex items-start gap-2 p-3"
                    style={{
                      border: "1px solid var(--color-border)",
                      borderLeft: "2px solid var(--color-warning)",
                      borderRadius: "var(--radius)",
                      background: "var(--color-surface)",
                    }}
                  >
                    <span
                      className="pulse-dot mt-1"
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 999,
                        background: "var(--color-warning)",
                        boxShadow: "0 0 8px var(--color-warning)",
                        flexShrink: 0,
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <div
                        className="text-xs font-bold mb-0.5"
                        style={{ color: "var(--color-text)" }}
                      >
                        Mot de passe trop faible · compta
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: "var(--color-text-2)", lineHeight: 1.4 }}
                      >
                        Nouveau mot de passe envoyé à l'utilisateur.
                      </div>
                      <div
                        className="mono text-xs mt-1"
                        style={{ color: "var(--color-text-3)" }}
                      >
                        Il y a 5 min · géré automatiquement
                      </div>
                    </div>
                  </div>

                  {/* Pillars footer */}
                  <div
                    className="mt-5 pt-4"
                    style={{ borderTop: "1px solid var(--color-border)" }}
                  >
                    <div
                      className="mono text-xs font-bold uppercase tracking-widest mb-2"
                      style={{ color: "var(--color-text-3)" }}
                    >
                      Couverture · 4 domaines
                    </div>
                    <div className="flex items-center gap-3 justify-between">
                      {[
                        { l: "01", c: "var(--color-p1)", n: "Postes" },
                        { l: "02", c: "var(--color-p2)", n: "Accès" },
                        { l: "03", c: "var(--color-p3)", n: "Données" },
                        { l: "04", c: "var(--color-p4)", n: "Conformité" },
                      ].map((p) => (
                        <div key={p.l} className="flex flex-col items-center flex-1">
                          <span
                            style={{
                              width: 8,
                              height: 8,
                              borderRadius: 999,
                              background: p.c,
                              marginBottom: 4,
                            }}
                          />
                          <span
                            className="mono text-xs font-bold"
                            style={{ color: p.c, letterSpacing: "0.04em" }}
                          >
                            {p.l}
                          </span>
                          <span
                            className="mono text-xs mt-0.5"
                            style={{
                              color: "var(--color-text-3)",
                              fontSize: "0.625rem",
                              letterSpacing: "0.04em",
                              textTransform: "uppercase",
                            }}
                          >
                            {p.n}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
