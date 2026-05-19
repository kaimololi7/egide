import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface KPI {
  label: string;
  value: string;
  color: string;
  hint?: string;
}

interface TableColumn {
  label: string;
  align?: "left" | "right";
}

interface TableRow {
  cells: (string | ReactNode)[];
  badge?: { color: string; label: string };
}

interface SectionList {
  items: { icon?: string; color: string; label: string; sub?: string; right?: string }[];
}

export interface MockPageProps {
  title: string;
  subtitle?: string;
  primaryCta?: { label: string; color?: "cyan" | "accent" | "success" };
  secondaryCta?: string;
  kpis?: KPI[];
  sections?: {
    title: string;
    badge?: { color: string; label: string };
    body: ReactNode;
  }[];
  table?: {
    title: string;
    columns: TableColumn[];
    rows: TableRow[];
    footer?: string;
    /** Display a search affordance in the table header. Mock only — no actual filtering. */
    searchable?: boolean;
    /** Placeholder for the mock search input, e.g. "Rechercher un collaborateur…". */
    searchPlaceholder?: string;
  };
  list?: SectionList & { title: string };
  empty?: { title: string; sub: string; cta?: string };
  extra?: ReactNode;
}

export function MockPage(p: Readonly<MockPageProps>) {
  const primaryBg =
    p.primaryCta?.color === "accent"
      ? "var(--color-accent)"
      : p.primaryCta?.color === "success"
        ? "var(--color-success)"
        : "var(--color-cyan)";
  const primaryFg = p.primaryCta?.color === "cyan" ? "#001218" : "#FFFFFF";

  return (
    <>
      {/* Header */}
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              color: "var(--color-text)",
              letterSpacing: "-0.01em",
              marginBottom: "0.25rem",
            }}
          >
            {p.title}
          </h1>
          {p.subtitle && (
            <p
              className="mono text-xs uppercase tracking-widest"
              style={{ color: "var(--color-text-3)" }}
            >
              {p.subtitle}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {p.secondaryCta && (
            <button
              type="button"
              className="px-3 py-2 mono text-xs font-semibold uppercase tracking-wider"
              style={{
                border: "1px solid var(--color-border-strong)",
                color: "var(--color-text)",
                background: "transparent",
                borderRadius: "var(--radius)",
                cursor: "pointer",
              }}
            >
              {p.secondaryCta}
            </button>
          )}
          {p.primaryCta && (
            <button
              type="button"
              className="px-3 py-2 mono text-xs font-semibold uppercase tracking-wider"
              style={{
                background: primaryBg,
                color: primaryFg,
                borderRadius: "var(--radius)",
                cursor: "pointer",
                border: "none",
              }}
            >
              {p.primaryCta.label}
            </button>
          )}
        </div>
      </div>

      {/* KPIs */}
      {p.kpis && p.kpis.length > 0 && (
        <div
          className="grid gap-3 mb-6"
          style={{ gridTemplateColumns: `repeat(${Math.min(p.kpis.length, 4)}, minmax(0, 1fr))` }}
        >
          {p.kpis.map((k) => (
            <div
              key={k.label}
              style={{
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius)",
                padding: "1rem 1.1rem",
                background: "var(--color-surface)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: k.color,
                }}
              />
              <div
                className="num"
                style={{
                  fontSize: "1.85rem",
                  fontWeight: 800,
                  color: k.color,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}
              >
                {k.value}
              </div>
              <div
                className="mono mt-2 text-xs uppercase font-medium"
                style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
              >
                {k.label}
              </div>
              {k.hint && (
                <div className="mono mt-1 text-xs" style={{ color: "var(--color-text-2)" }}>
                  {k.hint}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Sections */}
      {p.sections && p.sections.length > 0 && (
        <div
          className="grid gap-3 mb-6"
          style={{ gridTemplateColumns: `repeat(${p.sections.length === 1 ? 1 : 2}, minmax(0, 1fr))` }}
        >
          {p.sections.map((s) => (
            <Reveal key={s.title}>
              <div
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  padding: "1.25rem",
                  background: "var(--color-surface)",
                  height: "100%",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
                    {s.title}
                  </h3>
                  {s.badge && (
                    <span
                      className="mono text-xs font-bold"
                      style={{
                        color: s.badge.color,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        background: `color-mix(in srgb, ${s.badge.color} 12%, transparent)`,
                        padding: "2px 6px",
                        borderRadius: 999,
                        fontSize: "0.65rem",
                      }}
                    >
                      {s.badge.label}
                    </span>
                  )}
                </div>
                {s.body}
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {/* Extra slot */}
      {p.extra}

      {/* List */}
      {p.list && (
        <Reveal>
          <div
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius)",
              padding: "1.25rem",
              background: "var(--color-surface)",
              marginBottom: "1.5rem",
            }}
          >
            <h3 className="font-bold text-sm mb-3" style={{ color: "var(--color-text)" }}>
              {p.list.title}
            </h3>
            <ul className="space-y-2">
              {p.list.items.map((it) => (
                <li
                  key={it.label}
                  className="flex items-start gap-2.5 p-2.5"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--color-border)",
                    borderLeft: `2px solid ${it.color}`,
                  }}
                >
                  {it.icon && (
                    <span
                      className="mono text-xs font-bold"
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 999,
                        background: `color-mix(in srgb, ${it.color} 18%, transparent)`,
                        color: it.color,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {it.icon}
                    </span>
                  )}
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-text)" }}
                    >
                      {it.label}
                    </div>
                    {it.sub && (
                      <div
                        className="mono text-xs mt-0.5"
                        style={{ color: "var(--color-text-3)" }}
                      >
                        {it.sub}
                      </div>
                    )}
                  </div>
                  {it.right && (
                    <span
                      className="mono text-xs num"
                      style={{ color: "var(--color-text-2)", flexShrink: 0 }}
                    >
                      {it.right}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}

      {/* Table */}
      {p.table && (
        <Reveal>
          <div
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius)",
              background: "var(--color-surface)",
              overflow: "hidden",
            }}
          >
            <div
              className="flex items-center justify-between p-4 gap-3 flex-wrap"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <h3 className="font-bold text-sm" style={{ color: "var(--color-text)" }}>
                {p.table.title}
              </h3>
              <div className="flex items-center gap-2 flex-wrap">
                {p.table.searchable && (
                  <label
                    className="flex items-center gap-1.5 mono text-xs"
                    style={{
                      border: "1px solid var(--color-border-strong)",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--color-bg)",
                      padding: "4px 8px",
                      color: "var(--color-text-3)",
                      minWidth: 240,
                    }}
                  >
                    <span aria-hidden="true">⌕</span>
                    <input
                      type="search"
                      placeholder={
                        p.table.searchPlaceholder ?? "Rechercher…"
                      }
                      aria-label="Rechercher dans le tableau"
                      className="flex-1 bg-transparent outline-none border-0 mono text-xs"
                      style={{
                        color: "var(--color-text)",
                        minWidth: 0,
                      }}
                    />
                  </label>
                )}
                <button
                  type="button"
                  className="mono text-xs uppercase tracking-wider px-2.5 py-1 cursor-pointer hover:text-white transition-colors"
                  style={{
                    color: "var(--color-text-3)",
                    border: "1px solid var(--color-border-strong)",
                    borderRadius: "var(--radius-sm)",
                    background: "transparent",
                    letterSpacing: "0.06em",
                    fontSize: "0.65rem",
                  }}
                >
                  Exporter CSV
                </button>
              </div>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table
                className="w-full"
                style={{ borderCollapse: "collapse", fontSize: "0.825rem" }}
              >
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    {p.table.columns.map((c) => (
                      <th
                        key={c.label}
                        className="mono text-xs uppercase tracking-widest py-2.5 px-4"
                        style={{
                          color: "var(--color-text-3)",
                          fontWeight: 500,
                          letterSpacing: "0.08em",
                          textAlign: c.align ?? "left",
                        }}
                      >
                        {c.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.table.rows.map((r, i) => (
                    <tr
                      // biome-ignore lint/suspicious/noArrayIndexKey: mock data
                      key={i}
                      style={{ borderBottom: "1px solid var(--color-border)" }}
                      className="hover:bg-white/5 transition-colors"
                    >
                      {r.cells.map((cell, j) => (
                        <td
                          // biome-ignore lint/suspicious/noArrayIndexKey: mock data
                          key={j}
                          className="py-3 px-4"
                          style={{
                            color: "var(--color-text-2)",
                            textAlign: p.table?.columns[j]?.align ?? "left",
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {p.table.footer && (
              <div
                className="mono text-xs px-4 py-3"
                style={{
                  color: "var(--color-text-3)",
                  borderTop: "1px solid var(--color-border)",
                  letterSpacing: "0.04em",
                }}
              >
                {p.table.footer}
              </div>
            )}
          </div>
        </Reveal>
      )}

      {/* Empty state */}
      {p.empty && (
        <Reveal>
          <div
            className="text-center py-12 px-6"
            style={{
              border: "1px dashed var(--color-border-strong)",
              borderRadius: "var(--radius)",
              background: "var(--color-surface)",
            }}
          >
            <div
              className="text-base font-semibold mb-1"
              style={{ color: "var(--color-text)" }}
            >
              {p.empty.title}
            </div>
            <p
              className="text-sm mb-4 max-w-md mx-auto"
              style={{ color: "var(--color-text-2)" }}
            >
              {p.empty.sub}
            </p>
            {p.empty.cta && (
              <button
                type="button"
                className="px-3 py-2 mono text-xs font-semibold uppercase tracking-wider"
                style={{
                  background: "var(--color-cyan)",
                  color: "#001218",
                  borderRadius: "var(--radius)",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {p.empty.cta}
              </button>
            )}
          </div>
        </Reveal>
      )}
    </>
  );
}

/* ─── Tiny shared atoms ──────────────────────────── */

export function StatusPill({ color, label }: Readonly<{ color: string; label: string }>) {
  return (
    <span
      className="inline-flex items-center gap-1.5 mono text-xs font-bold"
      style={{
        padding: "3px 8px",
        borderRadius: 999,
        background: `color-mix(in srgb, ${color} 12%, transparent)`,
        border: `1px solid color-mix(in srgb, ${color} 35%, transparent)`,
        color,
        letterSpacing: "0.04em",
        fontSize: "0.65rem",
        textTransform: "uppercase",
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: 999,
          background: color,
          display: "inline-block",
        }}
      />
      {label}
    </span>
  );
}
