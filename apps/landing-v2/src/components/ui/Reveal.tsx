/**
 * Reveal — semantic wrapper kept for backward compatibility.
 *
 * Originally an IntersectionObserver-driven fade-in. Removed because:
 *   - It silently hid content from no-JS crawlers (SEO killer).
 *   - The IO callback was not firing reliably across build modes.
 *   - ADR 017 forbids decorative animations beyond the 200ms budget.
 *
 * The component now renders a plain <div>. The `reveal` and
 * `reveal-delay-N` classes are still emitted so existing markup keeps
 * working and styling hooks remain available if needed later.
 */

interface RevealProps {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3 | 4;
  className?: string;
  style?: React.CSSProperties;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  style,
}: RevealProps) {
  const cls = `reveal ${delay > 0 ? `reveal-delay-${delay}` : ""} ${className}`
    .trim()
    .replace(/\s+/g, " ");
  return (
    <div className={cls} style={style}>
      {children}
    </div>
  );
}
