"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counter — numeric value with optional roll-up animation.
 *
 * Behaviour (progressive enhancement):
 *   - SSR / no-JS:                 shows the final `value` immediately.
 *   - prefers-reduced-motion:      shows the final `value` immediately.
 *   - JS + motion ok + on screen:  rolls from 0 → value once.
 *
 * Rationale: the previous version started at 0 even at SSR. Users saw
 * "0 menaces bloquées" before the real value rolled up, which contradicts
 * the marketing promise and looks like the dashboard is broken.
 */

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function Counter({
  value,
  suffix = "",
  prefix = "",
  duration = 1400,
  className = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  // Start at the final value so SSR and no-JS users see the correct number.
  const [current, setCurrent] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;
    if (!ref.current) return;

    const el = ref.current;
    // Restart from 0 once the element is in view, then roll up to value.
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        setCurrent(0);
        const start = performance.now();
        const tick = (now: number) => {
          const elapsed = now - start;
          const t = Math.min(1, elapsed / duration);
          const eased = 1 - (1 - t) ** 3; // ease-out cubic
          setCurrent(Math.round(value * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {current.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}
