import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

/**
 * Espace dirigeant — vue ultra-épurée pour le PDG / dirigeant non-tech.
 *
 * Mentionnée explicitement dans le panneau démo de DashboardShell :
 *   « Vos équipes voient une version simplifiée ("Espace dirigeant")
 *     sans le jargon technique. »
 *
 * Ce qu'on garde : Shield Score, 3 chiffres rassurants, timeline du jour,
 * SOS expert, accusé de réception du rapport mensuel.
 *
 * Ce qu'on retire : sidebar 18 entrées, KPI techniques, terminologie SOC.
 */

export const metadata: Metadata = {
  title: "Espace dirigeant · Égide",
  robots: { index: false },
};

const TIMELINE = [
  {
    time: "09:00",
    icon: "✓",
    color: "var(--color-success)",
    label: "Sauvegarde complète réussie",
    detail: "47 appareils · stockée en France",
  },
  {
    time: "10:30",
    icon: "×",
    color: "var(--color-cyan)",
    label: "12 tentatives de phishing bloquées",
    detail: "Avant que vos équipes ne les voient",
  },
  {
    time: "14:00",
    icon: "↑",
    color: "var(--color-cyan)",
    label: "Mise à jour de sécurité sur 42 postes",
    detail: "Sans interruption pour vos équipes",
  },
  {
    time: "16:20",
    icon: "✓",
    color: "var(--color-success)",
    label: "Sensibilisation envoyée aux 4 nouveaux arrivants",
    detail: "Phishing + bonnes pratiques",
  },
] as const;

export default function Page() {
  const score = 87;
  const size = 168;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - score / 100);
  const ringColor =
    score >= 85
      ? "var(--color-success)"
      : score >= 65
        ? "var(--color-warning)"
        : "var(--color-critical)";

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--color-bg-deep)",
        color: "var(--color-text)",
      }}
    >
      {/* Slim top bar — no sidebar, no jargon */}
      <header
        style={{
          height: 64,
          background: "var(--color-bg)",
          borderBottom: "1px solid var(--color-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 1.5rem",
        }}
      >
        <Link href="/" aria-label="Retour au site Égide">
          <Logo wordmark size="sm" />
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/demo"
            className="mono text-xs uppercase tracking-wider transition-colors hover:text-white"
            style={{
              color: "var(--color-text-3)",
              letterSpacing: "0.06em",
              textDecoration: "none",
            }}
          >
            Vue technique →
          </Link>

          {/* SOS — the dirigeant only really needs this */}
          <a
            href="tel:+33800000000"
            className="flex items-center gap-2 px-4 py-2 mono text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
            style={{
              border: "1px solid color-mix(in srgb, var(--color-critical) 60%, transparent)",
              borderRadius: "var(--radius)",
              color: "var(--color-critical)",
              background: "color-mix(in srgb, var(--color-critical) 10%, transparent)",
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            <span aria-hidden="true">☎</span>
            <span>SOS expert · 24/7</span>
          </a>
        </div>
      </header>

      <div
        className="mx-auto"
        style={{
          maxWidth: 980,
          padding: "3rem 1.5rem 5rem",
        }}
      >
        {/* Greeting */}
        <div className="mb-8 text-center">
          <h1
            className="font-extrabold mb-2"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Bonjour Marc. <span style={{ color: "var(--color-text-2)" }}>Tout va bien.</span>
          </h1>
          <p
            className="mono text-xs uppercase tracking-widest"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
          >
            42 collaborateurs protégés · dernière vérification il y a 2 secondes
          </p>
        </div>

        {/* The Shield Score hero — biggest element on the page */}
        <section
          aria-label="Votre niveau de protection global"
          className="flex flex-col md:flex-row items-center gap-8 mb-10"
          style={{
            border: "1px solid var(--color-border)",
            borderTop: `3px solid ${ringColor}`,
            borderRadius: "var(--radius-lg)",
            padding: "2rem 2.25rem",
            background: "var(--color-surface)",
          }}
        >
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
            focusable="false"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="var(--color-border)"
              strokeWidth={stroke}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={ringColor}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="var(--font-sans)"
              fontWeight="800"
              fontSize="44"
              fill="var(--color-text)"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {score}
            </text>
            <text
              x="50%"
              y="74%"
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize="11"
              letterSpacing="1.2"
              fill="var(--color-text-3)"
            >
              /100
            </text>
          </svg>

          <div className="flex-1 min-w-0">
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: ringColor, letterSpacing: "0.08em" }}
            >
              ▸ Niveau de protection
            </div>
            <p
              className="font-bold mb-2"
              style={{
                fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)",
                letterSpacing: "-0.01em",
                lineHeight: 1.25,
              }}
            >
              Votre entreprise est sous protection active.
            </p>
            <p style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
              Aucun incident majeur ce mois-ci. Vous gagnez{" "}
              <span style={{ color: "var(--color-success)", fontWeight: 600 }}>+3,2 points</span>{" "}
              de posture depuis avril.
            </p>
            <div
              className="mono text-xs mt-3 inline-flex items-center gap-1.5"
              style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  background: "var(--color-success)",
                  display: "inline-block",
                }}
              />
              Supervision 13/7 · Paris
            </div>
          </div>
        </section>

        {/* 3 KPIs in plain language */}
        <section
          aria-label="Chiffres du mois"
          className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10"
        >
          {[
            {
              v: "184",
              l: "Menaces bloquées ce mois",
              hint: "+12 % vs. mois précédent",
              c: "var(--color-success)",
            },
            {
              v: "98 %",
              l: "De vos sauvegardes vérifiées",
              hint: "Test mensuel passé le 1ᵉʳ mai",
              c: "var(--color-cyan)",
            },
            {
              v: "38/42",
              l: "Collaborateurs formés ce mois",
              hint: "4 relances envoyées automatiquement",
              c: "var(--color-text)",
            },
          ].map((k) => (
            <article
              key={k.l}
              style={{
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius)",
                padding: "1.25rem 1.35rem",
                background: "var(--color-surface)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: k.c,
                }}
              />
              <div
                className="num font-extrabold"
                style={{
                  fontSize: "2.25rem",
                  color: k.c,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}
              >
                {k.v}
              </div>
              <div
                className="text-sm font-semibold mt-3"
                style={{ color: "var(--color-text)", lineHeight: 1.35 }}
              >
                {k.l}
              </div>
              <div
                className="mono text-xs mt-1"
                style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
              >
                {k.hint}
              </div>
            </article>
          ))}
        </section>

        {/* Timeline of the day */}
        <section
          aria-label="Ce qu'Égide a fait pour vous aujourd'hui"
          style={{
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius)",
            padding: "1.5rem 1.75rem",
            background: "var(--color-surface)",
          }}
          className="mb-10"
        >
          <div className="flex items-baseline justify-between mb-4 flex-wrap gap-2">
            <h2
              className="font-bold"
              style={{
                fontSize: "1.125rem",
                color: "var(--color-text)",
                letterSpacing: "-0.01em",
              }}
            >
              Ce qu’Égide a fait pour vous aujourd’hui
            </h2>
            <span
              className="mono text-xs uppercase tracking-widest"
              style={{
                color: "var(--color-success)",
                letterSpacing: "0.06em",
                background: "color-mix(in srgb, var(--color-success) 12%, transparent)",
                padding: "3px 8px",
                borderRadius: 999,
              }}
            >
              Tout va bien
            </span>
          </div>

          <ol className="space-y-3" style={{ position: "relative" }}>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: 11,
                top: 8,
                bottom: 8,
                width: 1,
                background: "var(--color-border)",
              }}
            />
            {TIMELINE.map((it) => (
              <li key={it.time} className="flex items-start gap-3 relative">
                <span
                  className="mono text-xs font-bold"
                  aria-hidden="true"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 999,
                    background: `color-mix(in srgb, ${it.color} 16%, var(--color-bg))`,
                    border: `1px solid color-mix(in srgb, ${it.color} 45%, transparent)`,
                    color: it.color,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    position: "relative",
                    zIndex: 1,
                    fontSize: "0.7rem",
                  }}
                >
                  {it.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span
                      className="mono text-xs num"
                      style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}
                    >
                      {it.time}
                    </span>
                    <span className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                      {it.label}
                    </span>
                  </div>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--color-text-2)", lineHeight: 1.45 }}
                  >
                    {it.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Monthly report — one click, COMEX-ready */}
        <section
          aria-label="Rapport mensuel pour le COMEX"
          className="flex flex-col md:flex-row items-start md:items-center gap-4 justify-between"
          style={{
            border: "1px solid var(--color-border)",
            borderLeft: "3px solid var(--color-accent)",
            borderRadius: "var(--radius)",
            padding: "1.25rem 1.5rem",
            background: "var(--color-surface)",
          }}
        >
          <div className="flex-1 min-w-0">
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "var(--color-accent)", letterSpacing: "0.08em" }}
            >
              ▸ Rapport COMEX · mai 2026
            </div>
            <p
              className="text-sm font-semibold"
              style={{ color: "var(--color-text)", lineHeight: 1.4 }}
            >
              1 page, lisible en 2 minutes. Protections actives, incidents traités,
              points à valider.
            </p>
          </div>
          <button
            type="button"
            className="px-4 py-2.5 mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap"
            style={{
              background: "var(--color-accent)",
              color: "#FFFFFF",
              borderRadius: "var(--radius)",
              border: "none",
              letterSpacing: "0.06em",
            }}
          >
            Télécharger le PDF
          </button>
        </section>

        {/* Footer hint */}
        <p
          className="mono text-xs text-center mt-10"
          style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
        >
          Données fictives — démo Égide. Vos équipes techniques voient une{" "}
          <Link
            href="/demo"
            style={{
              color: "var(--color-cyan)",
              textDecoration: "underline",
              textUnderlineOffset: 3,
            }}
          >
            vue détaillée
          </Link>{" "}
          (33 services, 17 écrans).
        </p>
      </div>
    </main>
  );
}
