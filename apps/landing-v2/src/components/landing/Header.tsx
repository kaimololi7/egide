"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Protections", href: "#pillars", id: "pillars" },
  { label: "Méthode", href: "#how", id: "how" },
  { label: "Tarif", href: "#pricing", id: "pricing" },
  { label: "Questions", href: "#faq", id: "faq" },
  { label: "Démo", href: "/demo/", id: "demo" },
];

export function Header() {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id).filter((id) => id !== "demo");
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    for (const s of sections) observer.observe(s);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{
        background: "var(--color-overlay)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div
        className="mx-auto flex items-center justify-between px-6 py-3.5"
        style={{ maxWidth: 1280 }}
      >
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <Logo size="sm" />
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-3 py-1.5 transition-colors"
                style={{
                  color: isActive ? "var(--color-text)" : "var(--color-text-2)",
                  borderRadius: "var(--radius)",
                  fontWeight: isActive ? 600 : 500,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-surface)";
                  e.currentTarget.style.color = "var(--color-text)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = isActive
                    ? "var(--color-text)"
                    : "var(--color-text-2)";
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "0.75rem",
                      right: "0.75rem",
                      bottom: 2,
                      height: 2,
                      background: "var(--color-accent)",
                      borderRadius: 2,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button href="/demo/" variant="cyan" size="sm">
              Voir la démo →
            </Button>
          </div>
          <Button href="#contact" variant="primary" size="sm">
            Prendre rendez-vous
          </Button>
        </div>
      </div>
    </header>
  );
}
