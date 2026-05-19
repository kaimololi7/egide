"use client";

import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/contact";

/**
 * Floating CTA visible on mobile only.
 * Hidden until the user has scrolled past the Hero (~600px) so the
 * primary in-Hero CTA owns the first impression. Re-hides when the
 * user reaches the footer's #contact zone (avoids overlap with the
 * final banner CTA).
 *
 * Respects prefers-reduced-motion via a static opacity swap.
 */
export function StickyMobileCTA() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let raf = 0;
    const handle = () => {
      raf = 0;
      const y = window.scrollY;
      const doc = document.documentElement;
      const nearBottom = y + window.innerHeight > doc.scrollHeight - 600;
      setShown(y > 600 && !nearBottom);
    };
    const onScroll = () => {
      if (raf === 0) raf = window.requestAnimationFrame(handle);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    handle();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden={!shown}
      className="md:hidden"
      style={{
        position: "fixed",
        left: 12,
        right: 12,
        bottom: 12,
        zIndex: 60,
        pointerEvents: shown ? "auto" : "none",
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 180ms var(--ease-out), transform 180ms var(--ease-out)",
      }}
    >
      <a
        href={CONTACT.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2"
        style={{
          padding: "14px 18px",
          background: "var(--color-accent)",
          color: "#FFFFFF",
          borderRadius: "var(--radius-lg)",
          fontWeight: 700,
          fontSize: "0.95rem",
          letterSpacing: "-0.005em",
          boxShadow: "var(--shadow-elevated)",
          textTransform: "none",
        }}
      >
        <span>Réserver l'audit gratuit</span>
        <span aria-hidden="true" className="mono">
          →
        </span>
      </a>
      <div
        className="mono text-xs text-center mt-1.5"
        style={{
          color: "var(--color-text-3)",
          letterSpacing: "0.04em",
          background: "var(--color-overlay)",
          padding: "2px 6px",
          borderRadius: 999,
          display: "inline-block",
          margin: "6px auto 0",
          left: "50%",
          position: "relative",
          transform: "translateX(-50%)",
        }}
      >
        30 min · sans engagement
      </div>
    </div>
  );
}
