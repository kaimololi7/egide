"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/**
 * DemoBanner — informs visitors that the dashboard is a demo with fake data,
 * and dismissible so it doesn't eat 150px of sidebar real estate forever.
 *
 * State machine:
 *   - first visit: full banner visible (default)
 *   - user clicks "Compris": collapses to a compact pill in the sidebar
 *   - localStorage `egide-demo-banner-dismissed` persists the choice
 */
const STORAGE_KEY = "egide-demo-banner-dismissed";

export function DemoBanner() {
  const [dismissed, setDismissed] = useState<boolean | null>(null); // null = unknown (SSR/initial)

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(STORAGE_KEY) === "1");
    } catch {
      setDismissed(false);
    }
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // localStorage unavailable (private mode) — keep in-memory only.
    }
  };

  const restore = () => {
    setDismissed(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // noop
    }
  };

  // Pre-hydration: render the full banner to match SSR. Avoids flash.
  if (dismissed === null || dismissed === false) {
    return (
      <div style={{ marginTop: "auto", paddingTop: "2rem" }}>
        <div
          style={{
            padding: "0.75rem 1rem",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius)",
            background: "var(--color-surface)",
            position: "relative",
          }}
        >
          <button
            type="button"
            onClick={dismiss}
            aria-label="Masquer le bandeau démo"
            className="mono text-xs cursor-pointer hover:text-white transition-colors"
            style={{
              position: "absolute",
              top: 6,
              right: 8,
              background: "transparent",
              border: "none",
              color: "var(--color-text-3)",
              padding: 0,
              lineHeight: 1,
              fontSize: "1rem",
            }}
          >
            ×
          </button>
          <div
            className="mono text-xs font-bold uppercase tracking-widest mb-1.5"
            style={{ color: "var(--color-cyan)" }}
          >
            ▸ Démo interactive
          </div>
          <p
            className="text-xs"
            style={{ color: "var(--color-text-2)", lineHeight: 1.4 }}
          >
            Données fictives. Vos équipes voient une version simplifiée
            («&nbsp;
            <Link
              href="/demo/dirigeant"
              style={{
                color: "var(--color-cyan)",
                textDecoration: "underline",
                textUnderlineOffset: 2,
              }}
            >
              Espace dirigeant
            </Link>
            &nbsp;») sans le jargon technique.
          </p>
          <div className="flex items-center justify-between gap-2 mt-3">
            <Link
              href="/"
              className="mono text-xs font-semibold uppercase tracking-wider hover:opacity-90"
              style={{ color: "var(--color-accent)" }}
            >
              ← Retour au site
            </Link>
            <button
              type="button"
              onClick={dismiss}
              className="mono text-xs uppercase tracking-wider cursor-pointer transition-colors hover:text-white"
              style={{
                color: "var(--color-text-3)",
                border: "1px solid var(--color-border-strong)",
                borderRadius: "var(--radius-sm)",
                background: "transparent",
                padding: "3px 8px",
                fontSize: "0.65rem",
                letterSpacing: "0.06em",
              }}
            >
              Compris
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dismissed: compact pill that still keeps "fake data" status visible and lets the user restore the banner.
  return (
    <div style={{ marginTop: "auto", paddingTop: "1.5rem" }}>
      <button
        type="button"
        onClick={restore}
        aria-label="Rouvrir le bandeau démo"
        className="mono text-xs uppercase tracking-wider w-full flex items-center justify-between cursor-pointer transition-colors hover:text-white"
        style={{
          color: "var(--color-text-3)",
          border: "1px dashed var(--color-border-strong)",
          borderRadius: "var(--radius-sm)",
          background: "transparent",
          padding: "6px 10px",
          fontSize: "0.65rem",
          letterSpacing: "0.08em",
        }}
      >
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: "var(--color-cyan)",
              display: "inline-block",
            }}
          />
          <span>Mode démo</span>
        </span>
        <span aria-hidden="true">▸</span>
      </button>
    </div>
  );
}
