import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export interface DownloadItem {
  platform: string;
  meta: string;
  filename?: string;
  size?: string;
  icon: ReactNode;
  recommended?: boolean;
  badge?: string;
}

interface DownloadGridProps {
  title: string;
  subtitle?: string;
  items: DownloadItem[];
  footer?: ReactNode;
}

export function DownloadGrid({
  title,
  subtitle,
  items,
  footer,
}: Readonly<DownloadGridProps>) {
  return (
    <Reveal>
      <div
        style={{
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius)",
          background: "var(--color-surface)",
          padding: "1.25rem",
          marginBottom: "1.5rem",
        }}
      >
        <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
          <div>
            <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
              {title}
            </h3>
            {subtitle && (
              <p
                className="mono text-xs mt-0.5"
                style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${Math.min(items.length, 5)}, minmax(0, 1fr))`,
          }}
        >
          {items.map((it) => (
            <button
              key={it.platform}
              type="button"
              className="text-left transition-all hover:-translate-y-0.5"
              style={{
                border: it.recommended
                  ? "1px solid color-mix(in srgb, var(--color-cyan) 50%, transparent)"
                  : "1px solid var(--color-border)",
                background: it.recommended
                  ? "color-mix(in srgb, var(--color-cyan) 6%, var(--color-surface))"
                  : "var(--color-bg-deep)",
                borderRadius: "var(--radius-sm)",
                padding: "1rem 0.85rem",
                position: "relative",
                cursor: "pointer",
                color: "var(--color-text)",
              }}
            >
              {it.badge && (
                <span
                  className="mono text-xs font-bold uppercase"
                  style={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    background: "var(--color-cyan)",
                    color: "#001218",
                    padding: "1px 6px",
                    borderRadius: 4,
                    fontSize: "0.55rem",
                    letterSpacing: "0.08em",
                  }}
                >
                  {it.badge}
                </span>
              )}

              <div
                style={{
                  width: 32,
                  height: 32,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "0.5rem",
                  color: it.recommended ? "var(--color-cyan)" : "var(--color-text-2)",
                }}
              >
                {it.icon}
              </div>

              <div className="text-sm font-semibold mb-0.5">{it.platform}</div>
              <div
                className="mono text-xs"
                style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
              >
                {it.meta}
              </div>
              {(it.filename || it.size) && (
                <div
                  className="mono text-xs mt-2 pt-2"
                  style={{
                    color: "var(--color-text-3)",
                    borderTop: "1px solid var(--color-border)",
                    fontSize: "0.65rem",
                  }}
                >
                  {it.filename && <span>{it.filename}</span>}
                  {it.filename && it.size && " · "}
                  {it.size && <span className="num">{it.size}</span>}
                </div>
              )}
            </button>
          ))}
        </div>

        {footer && (
          <div
            className="mono text-xs mt-4 pt-3"
            style={{
              color: "var(--color-text-3)",
              borderTop: "1px solid var(--color-border)",
              letterSpacing: "0.04em",
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </Reveal>
  );
}

/* ─── Small SVG glyphs for platforms ──────────────────────────── */

export const PlatformIcon = {
  apple: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.5c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-2-3.7-2-1.6-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.1 2.5-1.8 3-.5 7.5 1.3 9.9.8 1.2 1.9 2.5 3.2 2.4 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.4.9-1.2 1.3-2.4 1.3-2.5-.1 0-2.7-1.1-2.7-4.1zM14 4.5c.7-.8 1.1-2 1-3.1-1 .1-2.1.7-2.8 1.4-.6.7-1.2 1.9-1.1 3 1.1.1 2.2-.5 2.9-1.3z" />
    </svg>
  ),
  windows: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 5.5 11 4v8H3zM12 4l9-1.3V12h-9zM3 13h8v7L3 18.5zM12 13h9v8.3L12 20z" />
    </svg>
  ),
  linux: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2c-2.5 0-4 2-4 4.5 0 1 .3 2 .9 2.7-1.7 1.8-3.4 4.5-3.4 7.3 0 .8.3 1.5.8 2.1-.2.5-.3 1-.3 1.4 0 1.2 1 2 2.6 2 1.2 0 2.3-.5 3-1.2.6.2 1.3.3 2 .3.6 0 1.3-.1 2-.3.7.7 1.8 1.2 3 1.2 1.6 0 2.6-.8 2.6-2 0-.5-.1-.9-.3-1.4.5-.6.8-1.3.8-2.1 0-2.8-1.7-5.5-3.4-7.3.6-.7.9-1.7.9-2.7C16 4 14.5 2 12 2zm-1 5c.6 0 1 .6 1 1.2 0 .7-.4 1.3-1 1.3s-1-.6-1-1.3c0-.6.4-1.2 1-1.2zm2 0c.6 0 1 .6 1 1.2 0 .7-.4 1.3-1 1.3s-1-.6-1-1.3c0-.6.4-1.2 1-1.2z" />
    </svg>
  ),
  ios: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M10 19h4M12 5h.01" strokeLinecap="round" />
    </svg>
  ),
  android: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.5 11.5h-11v6c0 .6.4 1 1 1h1.5v3c0 .3.2.5.5.5h1c.3 0 .5-.2.5-.5v-3h2v3c0 .3.2.5.5.5h1c.3 0 .5-.2.5-.5v-3H16.5c.6 0 1-.4 1-1zM5 11c-.6 0-1 .4-1 1v5c0 .6.4 1 1 1s1-.4 1-1v-5c0-.6-.4-1-1-1zm14 0c-.6 0-1 .4-1 1v5c0 .6.4 1 1 1s1-.4 1-1v-5c0-.6-.4-1-1-1zM15.4 5.6l.9-1.5c.1-.2 0-.4-.1-.4-.2-.1-.4 0-.4.1l-.9 1.6c-.8-.4-1.8-.6-2.9-.6s-2.1.2-2.9.6L8.2 3.8c-.1-.1-.3-.2-.4-.1-.2.1-.2.3-.1.4l.9 1.5c-1.7 1-2.9 2.7-2.9 4.6h12.6c0-1.9-1.1-3.6-2.9-4.6zM9.5 8.5c-.3 0-.5-.2-.5-.5s.2-.5.5-.5.5.2.5.5-.2.5-.5.5zm5 0c-.3 0-.5-.2-.5-.5s.2-.5.5-.5.5.2.5.5-.2.5-.5.5z" />
    </svg>
  ),
  browser: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  ),
  cli: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </svg>
  ),
  qr: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <path d="M14 14h3v3h-3zM20 14v3M14 20h7M17 17h4" />
    </svg>
  ),
};
