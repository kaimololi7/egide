import type { SVGProps } from "react";

type IconName =
  | "home"
  | "users"
  | "laptop"
  | "vault"
  | "archive"
  | "shield"
  | "key"
  | "handshake"
  | "globe"
  | "fileCheck"
  | "badge"
  | "settings"
  | "creditCard"
  | "plug"
  | "bell"
  | "user"
  | "phishing"
  | "search"
  | "clock"
  | "check"
  | "help";

const PATHS: Record<IconName, string> = {
  // 24x24 stroke icons — single path each, drawn at strokeWidth 1.6
  home: "M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  users:
    "M16 11a3 3 0 1 0-3-3M8 11a3 3 0 1 0-3-3M3 19c0-2.5 2-4.5 4.5-4.5h1C11 14.5 13 16.5 13 19M14 19c0-2.5 2-4.5 4.5-4.5h1c1.4 0 2.6.6 3.5 1.5",
  laptop:
    "M4 6h16v10H4zM2 18h20l-1 2H3z",
  vault:
    "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM12 9v6M9 12h6",
  archive:
    "M3 4h18v4H3zM5 8v12h14V8M9 12h6",
  shield:
    "M12 3 4 6v6c0 4.5 3.4 8.4 8 9 4.6-.6 8-4.5 8-9V6z M9 12l2 2 4-4",
  key:
    "M14 7a4 4 0 1 0-4 4l-6 6v3h3v-2h2v-2h2v-2l3-3a4 4 0 0 0 0-4z M16 7h.01",
  handshake:
    "M3 11l4-4 3 3 2-2 5 5-4 4-3-3-2 2zM14 8l3-3M7 14l-2 2",
  globe:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18",
  fileCheck:
    "M6 3h8l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM9 14l2 2 4-4",
  badge:
    "M12 3 4 6v6c0 4.5 3.4 8.4 8 9 4.6-.6 8-4.5 8-9V6z M9 13l2 2 4-5",
  settings:
    "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19 12c0-.5 0-1-.1-1.5l2-1.5-2-3.5-2.4 1a7 7 0 0 0-2.5-1.5L13.5 2h-3l-.5 3a7 7 0 0 0-2.5 1.5l-2.4-1-2 3.5 2 1.5c0 .5-.1 1-.1 1.5s.1 1 .1 1.5l-2 1.5 2 3.5 2.4-1c.8.6 1.6 1.1 2.5 1.5l.5 3h3l.5-3c.9-.4 1.7-.9 2.5-1.5l2.4 1 2-3.5-2-1.5c.1-.5.1-1 .1-1.5z",
  creditCard:
    "M3 6h18v12H3zM3 10h18M7 15h3",
  plug:
    "M9 3v6M15 3v6M6 9h12v3a6 6 0 0 1-12 0zM12 18v3",
  bell:
    "M6 8a6 6 0 0 1 12 0v5l1.5 3h-15L6 13zM10 19a2 2 0 0 0 4 0",
  user:
    "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-7 8-7s8 3 8 7",
  phishing:
    "M3 7h12l-2 3 2 3H3zM6 7v10M9 17h6M19 4l2 2-3 3M21 8l-3-3",
  search:
    "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
  clock:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  check:
    "M5 12l5 5L20 7",
  help:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 9a3 3 0 1 1 5 2c-1 1-2 1-2 3M12 17h.01",
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 16, ...rest }: Readonly<IconProps>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

export type { IconName };
