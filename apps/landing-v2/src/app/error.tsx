"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Root-level error boundary. Catches anything escaping segment boundaries.
 * Kept minimal because /demo and other segments have their own error.tsx.
 */
export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Future: forward to a self-hosted error sink (Plausible custom event,
    // or NATS subject when this app speaks to apps/api). No third-party
    // tracker per ADR 017.
    console.error("[egide-landing-v2] root error", error);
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
          style={{ color: "var(--color-accent)", letterSpacing: "0.08em" }}
        >
          ▸ Erreur inattendue
        </div>
        <h1
          className="font-extrabold mb-3"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
        >
          Quelque chose s’est mal passé.
        </h1>
        <p style={{ color: "var(--color-text-2)", lineHeight: 1.6 }}>
          La page n’a pas pu se charger. Notre équipe a été notifiée. Vous
          pouvez réessayer ou revenir à la page d’accueil.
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
              background: "var(--color-accent)",
              color: "#FFFFFF",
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
            ← Retour à l’accueil
          </Link>
        </div>
      </div>
    </main>
  );
}
