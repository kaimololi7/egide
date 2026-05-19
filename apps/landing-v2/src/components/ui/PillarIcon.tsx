/**
 * Custom SVG icons for the 5 pillars — no emoji.
 * Each icon = one clear metaphor for the audience (non-tech SMB owners).
 *
 *   1. Shield      → Protection des postes
 *   2. Key         → Accès & mots de passe
 *   3. Drive/Disk  → Sauvegarde & continuité
 *   4. People      → Sensibilisation des équipes
 *   5. Document    → Conformité, PSSI & risques
 */

import type { Pillar } from "@/lib/modules";

interface PillarIconProps {
  readonly pillar: Pillar;
  readonly size?: number;
  readonly className?: string;
}

const COLORS: Record<Pillar, string> = {
  1: "#DA2F2F",
  2: "#00BFD8",
  3: "#8B5A8B",
  4: "#FF9933",
  5: "#22C55E",
};

export function PillarIcon({ pillar, size = 24, className = "" }: PillarIconProps) {
  const color = COLORS[pillar];

  switch (pillar) {
    case 1:
      // Shield with check — protection
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M12 2 L20 5 L20 12 C20 16.4 16.6 20.4 12 22 C7.4 20.4 4 16.4 4 12 L4 5 Z" fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8.5 12 L11 14.5 L15.5 9.5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 2:
      // Key — access & passwords
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <circle cx="8" cy="12" r="4.5" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M12.5 12 L21 12 L21 15 M17 12 L17 15" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="8" cy="12" r="1.2" fill={color} />
        </svg>
      );
    case 3:
      // Drive / cloud arrow — backup
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M6 16 C3.8 16 2 14.2 2 12 C2 10 3.5 8.3 5.5 8 C6 5.7 8 4 10.5 4 C13.2 4 15.5 6 16 8.5 C18.5 8.7 20.5 10.6 20.5 13 C20.5 15.2 18.7 17 16.5 17 L8 17" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 13 L12 21 M9 18 L12 21 L15 18" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 4:
      // People — awareness & training
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <circle cx="9" cy="8" r="3" fill="none" stroke={color} strokeWidth="1.5" />
          <path d="M3 20 C3 16.7 5.7 14 9 14 C12.3 14 15 16.7 15 20" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="17" cy="9.5" r="2.3" fill="none" stroke={color} strokeWidth="1.3" />
          <path d="M15.5 14.2 C18.5 14.2 21 16.4 21 19.5" fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 5:
      // Document with checklist — compliance, PSSI, risk analysis
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path d="M5 3 L15 3 L20 8 L20 21 L5 21 Z" fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M15 3 L15 8 L20 8" fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8 12 L9.5 13.5 L12 11" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 16.5 L9.5 18 L12 15.5" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="13.5" y1="12.5" x2="17" y2="12.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
          <line x1="13.5" y1="17" x2="17" y2="17" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
}
