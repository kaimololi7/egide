import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

/**
 * Fonts: downloaded at build time by next/font/google and served from
 * our own domain via /_next/static/media/*. Zero runtime CDN — conforms
 * to ADR 017 (no external CDN, self-hosted fonts).
 *
 * For air-gapped Enterprise builds (no internet), swap to
 * next/font/local with .woff2 files committed under app/fonts/.
 */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

/**
 * Root layout — Egide-OS landing v2.
 * Direction D · Cyber Enterprise · dual-mode (dark + light).
 *
 * The inline themeScript runs synchronously in <head> to set
 * `data-theme` on <html> before paint. Eliminates the dark-flash on
 * light-mode reloads.
 */

export const metadata: Metadata = {
  metadataBase: new URL("https://egide.eu"),
  title: {
    default: "Égide · La cyber complète de votre PME, sans équipe IT",
    template: "%s · Égide",
  },
  description:
    "Égide réunit 95 % de la cybersécurité d'une PME dans un seul produit : protection des postes, mots de passe, sauvegardes, anti-phishing, conformité RGPD/NIS2. Déployé en 48 h, sans expert interne.",
  applicationName: "Égide",
  keywords: [
    "cybersécurité PME",
    "protection informatique TPE PME",
    "conformité RGPD",
    "NIS2 PME",
    "antivirus entreprise",
    "sauvegarde sécurisée",
    "anti-phishing",
    "mots de passe entreprise",
    "audit sécurité",
    "souverain France",
  ],
  authors: [{ name: "Égide" }],
  creator: "Égide",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://egide.eu",
    siteName: "Égide",
    title: "Égide · La cyber complète de votre PME, sans équipe IT",
    description:
      "Un seul abonnement, 95 % de votre sécurité informatique couverte. Installé en 48 h. Équipe FR.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('egide-theme');
    var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    var theme = stored || (prefersLight ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  // Signals to CSS that JS is alive — Reveal & similar enhancements activate.
  // Without this flag, .reveal stays visible (progressive enhancement).
  document.documentElement.classList.add('js-ready');
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        {/* Static-export security headers (server-level headers should also be set at CDN) */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: themeScript is a hard-coded string set at build time — no user input flows in. Required to set data-theme before first paint so we avoid the dark-flash on light-mode reload. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
