/**
 * Egide-OS wordmark — inline SVG, transparent background, theme-aware.
 *
 * Colors resolved from CSS custom properties:
 *   - "ÉGIDE" → var(--color-text)        (white in dark / near-black in light)
 *   - accent  → var(--color-accent)      (cyber red, both modes)
 *   - "OS"    → var(--color-cyan)
 *
 * Heights:
 *   sm → 22px (nav)
 *   md → 36px (footer)
 *   lg → 64px (hero badge)
 *
 * `wordmark` prop kept for API back-compat (no-op).
 */

interface LogoProps {
  size?: "sm" | "md" | "lg";
  wordmark?: boolean;
  className?: string;
}

const HEIGHTS = { sm: 22, md: 36, lg: 64 } as const;

export function Logo({ size = "sm", className = "" }: LogoProps) {
  const h = HEIGHTS[size];
  // SVG viewBox is 290 × 64 → ratio ≈ 4.53
  const w = Math.round(h * 4.53);

  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{ height: h, width: w }}
      aria-label="Egide-OS"
      role="img"
    >
      <svg
        viewBox="0 0 290 64"
        width={w}
        height={h}
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block" }}
        aria-hidden="true"
      >
        {/* Accent tick above É */}
        <rect
          x="22"
          y="2"
          width="14"
          height="5"
          rx="1"
          transform="rotate(-18 29 4)"
          fill="var(--color-accent)"
        />
        {/* "ÉGIDE" wordmark */}
        <text
          x="0"
          y="50"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="900"
          fontSize="46"
          letterSpacing="-1.5"
          fill="var(--color-text)"
        >
          ÉGIDE
        </text>
        {/* Vertical separator */}
        <rect x="186" y="18" width="4" height="34" fill="var(--color-accent)" />
        {/* "OS" */}
        <text
          x="200"
          y="50"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="900"
          fontSize="46"
          letterSpacing="-1.5"
          fill="var(--color-cyan)"
        >
          OS
        </text>
      </svg>
    </span>
  );
}
