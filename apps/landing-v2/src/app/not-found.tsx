import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--color-bg-deep)",
        color: "var(--color-text)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: 560, textAlign: "center" }}>
        <div
          className="mono font-extrabold mb-2"
          style={{
            fontSize: "clamp(4rem, 10vw, 7rem)",
            color: "var(--color-accent)",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          404
        </div>
        <h1
          className="font-extrabold mb-3"
          style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "-0.02em" }}
        >
          Cette page n’existe pas.
        </h1>
        <p
          className="mb-6"
          style={{ color: "var(--color-text-2)", lineHeight: 1.6 }}
        >
          Le lien a peut-être changé, ou la page n’a jamais existé. Aucune
          donnée client n’a été exposée.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="px-4 py-2 mono text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
            style={{
              background: "var(--color-accent)",
              color: "#FFFFFF",
              borderRadius: "var(--radius)",
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            ← Retour à l’accueil
          </Link>
          <Link
            href="/demo"
            className="px-4 py-2 mono text-xs font-semibold uppercase tracking-wider transition-colors hover:text-white"
            style={{
              border: "1px solid var(--color-border-strong)",
              color: "var(--color-text-2)",
              borderRadius: "var(--radius)",
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            Voir la démo
          </Link>
        </div>
      </div>
    </main>
  );
}
