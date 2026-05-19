"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Error boundary scoped to /demo/*. Keeps the Egide chrome out so the
 * fallback works even if DashboardShell itself is the source of the error.
 */
export default function DemoError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[egide-landing-v2] /demo error", error);
  }, [error]);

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
          className="mono text-xs font-bold uppercase tracking-widest mb-3"
          style={{ color: "var(--color-warning)", letterSpacing: "0.08em" }}
        >
          ▸ Démo · erreur
        </div>
        <h1
          className="font-extrabold mb-3"
          style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}
        >
          La démo n’a pas pu s’afficher.
        </h1>
        <p style={{ color: "var(--color-text-2)", lineHeight: 1.6 }}>
          Aucune donnée réelle n’est en jeu — la démo est entièrement
          fictive. Vous pouvez réessayer ou revenir au site.
        </p>
        {error.digest && (
          <p
            className="mono text-xs mt-4"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
          >
            Référence interne : {error.digest}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={reset}
            className="px-4 py-2 mono text-xs font-semibold uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-90"
            style={{
              background: "var(--color-cyan)",
              color: "#001218",
              borderRadius: "var(--radius)",
              border: "none",
              letterSpacing: "0.06em",
            }}
          >
            Réessayer
          </button>
          <Link
            href="/"
            className="px-4 py-2 mono text-xs font-semibold uppercase tracking-wider transition-colors hover:text-white"
            style={{
              border: "1px solid var(--color-border-strong)",
              color: "var(--color-text-2)",
              borderRadius: "var(--radius)",
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            ← Retour au site
          </Link>
        </div>
      </div>
    </main>
  );
}
