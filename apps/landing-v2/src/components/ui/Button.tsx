import Link from "next/link";
import type React from "react";

type Variant = "primary" | "cyan" | "ghost" | "white";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  variant?: Variant;
  size?: Size;
  className?: string;
}

const SIZES: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm",
};

export function Button({
  children,
  href,
  external = false,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  const sizeCls = SIZES[size];

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          background: "var(--color-accent)",
          color: "#FFFFFF",
          border: "1px solid var(--color-accent)",
        }
      : variant === "cyan"
      ? {
          background: "transparent",
          color: "var(--color-cyan)",
          border: "1px solid var(--color-cyan)",
        }
      : variant === "white"
      ? {
          background: "white",
          color: "#0A1628",
          border: "1px solid white",
        }
      : {
          background: "transparent",
          color: "var(--color-text)",
          border: "1px solid var(--color-border-strong)",
        };

  const cls = `btn-primary inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-wider transition-all duration-200 ease-out hover:opacity-90 ${sizeCls} ${className}`.trim();

  const inner = (
    <span
      className={cls}
      style={{
        borderRadius: "var(--radius)",
        letterSpacing: "0.05em",
        ...variantStyle,
      }}
    >
      {children}
    </span>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer">
          {inner}
        </a>
      );
    }
    return <Link href={href}>{inner}</Link>;
  }

  return inner;
}
