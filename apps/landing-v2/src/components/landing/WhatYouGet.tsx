import { Reveal } from "@/components/ui/Reveal";

/**
 * « Ce que vous obtenez concrètement »
 *
 * Section structurante qui distingue les 3 surfaces livrées :
 *
 *   1. LE DASHBOARD       — pour vous, dirigeant   · site web
 *   2. LES LOGICIELS       — pour vos salariés     · apps natives + extension navigateur + app mobile
 *   3. LE PORTAIL COLLAB.  — pour vos salariés     · site web + app native (roadmap)
 *
 * Avec un bandeau transversal : "Nous, on supervise tout depuis Paris."
 *
 * L'objectif est de répondre à la question silencieuse du dirigeant
 * non-tech : « concrètement, qu'est-ce que je vais voir, qu'est-ce
 * que mes salariés vont voir, qu'est-ce qu'ils vont devoir installer ? »
 */

type Platform = "linux" | "windows" | "macos" | "ios" | "android" | "web" | "browser";

const PLATFORM_LABEL: Record<Platform, string> = {
  linux: "Linux",
  windows: "Windows",
  macos: "macOS",
  ios: "iOS",
  android: "Android",
  web: "Web",
  browser: "Extension nav.",
};

const PLATFORM_COLOR: Record<Platform, string> = {
  linux: "var(--color-warning)",
  windows: "var(--color-cyan)",
  macos: "var(--color-text-2)",
  ios: "var(--color-text-2)",
  android: "var(--color-success)",
  web: "var(--color-cyan)",
  browser: "var(--color-p4)",
};

interface SoftwareItem {
  name: string;
  what: string;
  who: string;
  platforms: ReadonlyArray<Platform>;
  status: "live" | "soon";
}

const SOFTWARE: ReadonlyArray<SoftwareItem> = [
  {
    name: "Application de protection",
    what: "Antivirus, supervision et signalement temps réel des menaces sur le poste.",
    who: "Installée sur chaque ordinateur de l'entreprise.",
    platforms: ["windows", "macos", "linux"],
    status: "live",
  },
  {
    name: "Coffre-fort de mots de passe",
    what: "Stockage chiffré, partage d'accès en équipe, génération de mots de passe forts.",
    who: "Utilisée par chaque salarié sur son poste et son téléphone.",
    platforms: ["windows", "macos", "linux", "ios", "android", "browser"],
    status: "live",
  },
  {
    name: "Connexion sécurisée (VPN)",
    what: "Tunnel chiffré pour le télétravail, déplacements, Wi-Fi public.",
    who: "Activée automatiquement sur les postes nomades.",
    platforms: ["windows", "macos", "linux", "ios", "android"],
    status: "live",
  },
  {
    name: "Bouton « signaler ce mail »",
    what: "Le collaborateur signale en 1 clic un e-mail suspect. Notre équipe l'analyse en moins de 5 min.",
    who: "Extension intégrée à Outlook et Gmail.",
    platforms: ["browser"],
    status: "live",
  },
  {
    name: "Double authentification",
    what: "Confirmation à 2 facteurs sur les services sensibles (banque, comptabilité, Drive).",
    who: "App mobile sur chaque téléphone pro.",
    platforms: ["ios", "android"],
    status: "live",
  },
  {
    name: "Sécurisation des mobiles",
    what: "Effacement à distance en cas de perte/vol, mise à jour forcée, séparation pro/perso.",
    who: "Profil de gestion poussé silencieusement.",
    platforms: ["ios", "android"],
    status: "live",
  },
];

function PlatformBadge({ p }: { readonly p: Platform }) {
  return (
    <span
      className="mono text-xs font-bold inline-flex items-center"
      style={{
        padding: "1px 6px",
        fontSize: "0.6rem",
        letterSpacing: "0.06em",
        color: PLATFORM_COLOR[p],
        border: `1px solid color-mix(in srgb, ${PLATFORM_COLOR[p]} 35%, var(--color-border))`,
        borderRadius: "var(--radius-sm)",
        background: `color-mix(in srgb, ${PLATFORM_COLOR[p]} 8%, transparent)`,
        textTransform: "uppercase",
      }}
    >
      {PLATFORM_LABEL[p]}
    </span>
  );
}

export function WhatYouGet() {
  return (
    <section
      id="surfaces"
      style={{ background: "var(--color-bg-deep)", borderTop: "1px solid var(--color-border)" }}
    >
      <div className="mx-auto px-6 py-20" style={{ maxWidth: 1280 }}>
        {/* ─── Header ─────────────────────────────────────── */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-cyan)" }}
            >
              ▸ Ce que vous obtenez concrètement
            </div>
            <h2
              className="font-extrabold mb-4"
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              Trois surfaces.{" "}
              <span style={{ color: "var(--color-accent)" }}>Une seule équipe</span>{" "}
              <span style={{ color: "var(--color-text-2)" }}>derrière.</span>
            </h2>
            <p style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
              Vous, vous voyez un tableau de bord. Vos salariés, des outils du
              quotidien. Nous, on opère tout depuis Paris — 13 h/7 j (bientôt
              24/7).
            </p>
          </div>
        </Reveal>

        {/* ─── 3 columns ────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
          {/* ── 1. Dashboard dirigeant ───────────────── */}
          <Reveal delay={1}>
            <article
              className="h-full flex flex-col"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderTop: "3px solid var(--color-accent)",
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem 1.5rem 1.25rem",
              }}
            >
              <div
                className="mono text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "var(--color-accent)", letterSpacing: "0.08em" }}
              >
                01 · Pour vous, dirigeant
              </div>
              <h3
                className="font-bold text-xl mb-2"
                style={{ color: "var(--color-text)", lineHeight: 1.2 }}
              >
                Le tableau de bord
              </h3>
              <p
                className="text-sm mb-4"
                style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
              >
                Un site web sécurisé. Vous voyez en temps réel ce qui est
                protégé, ce qui demande votre validation, vos rapports
                mensuels. Aucune installation, accessible depuis n'importe
                quel navigateur.
              </p>

              <ul className="space-y-1.5 mb-4 text-xs" style={{ color: "var(--color-text-2)" }}>
                {[
                  "Statut de vos 5 couches de protection",
                  "Alertes critiques (vous décidez, on agit)",
                  "Rapport COMEX mensuel d'1 page",
                  "Dossier cyber-assurance en 1 clic",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style={{ marginTop: 3, flexShrink: 0 }}>
                      <path
                        d="M2.5 6.2 L5 8.5 L9.5 3.5"
                        fill="none"
                        stroke="var(--color-accent)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-3" style={{ borderTop: "1px dashed var(--color-border)" }}>
                <div className="flex items-center gap-2 flex-wrap mb-3">
                  <PlatformBadge p="web" />
                  <span
                    className="mono text-xs"
                    style={{
                      color: "var(--color-success)",
                      letterSpacing: "0.06em",
                      fontSize: "0.65rem",
                      textTransform: "uppercase",
                    }}
                  >
                    ● disponible
                  </span>
                </div>
                <a
                  href="/demo/"
                  className="mono text-xs font-bold uppercase tracking-widest"
                  style={{ color: "var(--color-cyan)", letterSpacing: "0.08em" }}
                >
                  ▸ Voir la démo interactive
                </a>
              </div>
            </article>
          </Reveal>

          {/* ── 2. Logiciels installés ──────────────── */}
          <Reveal delay={2}>
            <article
              className="h-full flex flex-col"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderTop: "3px solid var(--color-cyan)",
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem 1.5rem 1.25rem",
              }}
            >
              <div
                className="mono text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "var(--color-cyan)", letterSpacing: "0.08em" }}
              >
                02 · Pour vos équipes
              </div>
              <h3
                className="font-bold text-xl mb-2"
                style={{ color: "var(--color-text)", lineHeight: 1.2 }}
              >
                Les logiciels du quotidien
              </h3>
              <p
                className="text-sm mb-4"
                style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
              >
                6 applications natives installées une seule fois, mises à jour
                automatiquement. Vos salariés ne voient quasiment rien — elles
                tournent en tâche de fond, sauf 2 où l'usage quotidien
                compte (le coffre-fort et le bouton « signaler »).
              </p>

              <ul
                className="space-y-2 mb-4"
                style={{ color: "var(--color-text-2)" }}
              >
                {SOFTWARE.map((s) => (
                  <li
                    key={s.name}
                    className="flex flex-col gap-1"
                    style={{
                      padding: "0.5rem 0",
                      borderTop: "1px dashed var(--color-border)",
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "var(--color-text)" }}
                      >
                        {s.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 flex-wrap">
                      {s.platforms.map((p) => (
                        <PlatformBadge key={p} p={p} />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>

              <div
                className="mt-auto pt-3 mono text-xs"
                style={{
                  color: "var(--color-success)",
                  borderTop: "1px dashed var(--color-border)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  fontSize: "0.65rem",
                }}
              >
                ● toutes disponibles aujourd'hui
              </div>
            </article>
          </Reveal>

          {/* ── 3. Portail collaborateur ─────────────── */}
          <Reveal delay={3}>
            <article
              className="h-full flex flex-col relative"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderTop: "3px solid var(--color-p4)",
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem 1.5rem 1.25rem",
              }}
            >
              <span
                className="mono text-xs font-bold uppercase tracking-widest"
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  padding: "2px 6px",
                  background: "color-mix(in srgb, var(--color-p4) 18%, transparent)",
                  color: "var(--color-p4)",
                  borderRadius: 999,
                  letterSpacing: "0.06em",
                  fontSize: "0.6rem",
                }}
              >
                Bientôt
              </span>

              <div
                className="mono text-xs font-bold uppercase tracking-widest mb-2"
                style={{ color: "var(--color-p4)", letterSpacing: "0.08em" }}
              >
                03 · Pour chaque collaborateur
              </div>
              <h3
                className="font-bold text-xl mb-2"
                style={{ color: "var(--color-text)", lineHeight: 1.2 }}
              >
                Le portail collaborateur
              </h3>
              <p
                className="text-sm mb-4"
                style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
              >
                Un espace personnel pour chaque salarié. Il voit son statut
                cyber, suit ses formations, signale un incident en 1 clic, et
                consulte la charte signée. Accessible depuis son poste ou son
                téléphone.
              </p>

              <ul className="space-y-1.5 mb-4 text-xs" style={{ color: "var(--color-text-2)" }}>
                {[
                  "Statut perso : « mon poste va bien »",
                  "Suivi des modules e-learning",
                  "Bouton SOS « j'ai un doute »",
                  "Charte informatique signée",
                  "Notifications discrètes",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style={{ marginTop: 3, flexShrink: 0 }}>
                      <path
                        d="M2.5 6.2 L5 8.5 L9.5 3.5"
                        fill="none"
                        stroke="var(--color-p4)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-3" style={{ borderTop: "1px dashed var(--color-border)" }}>
                <div className="flex items-center gap-1.5 flex-wrap mb-2">
                  <PlatformBadge p="web" />
                  <PlatformBadge p="windows" />
                  <PlatformBadge p="macos" />
                  <PlatformBadge p="linux" />
                  <PlatformBadge p="ios" />
                  <PlatformBadge p="android" />
                </div>
                <div
                  className="mono text-xs"
                  style={{
                    color: "var(--color-p4)",
                    letterSpacing: "0.06em",
                    fontSize: "0.65rem",
                    textTransform: "uppercase",
                  }}
                >
                  ○ disponible 2ᵉ semestre 2026
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* ─── Transversal banner ───────────────────────── */}
        <Reveal>
          <div
            className="grid grid-cols-1 md:grid-cols-12 items-center gap-6"
            style={{
              border: "1px solid var(--color-border)",
              borderLeft: "3px solid var(--color-success)",
              borderRadius: "var(--radius-lg)",
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--color-success) 6%, transparent), transparent 60%), var(--color-surface)",
              padding: "1.25rem 1.5rem",
            }}
          >
            <div className="md:col-span-3">
              <div
                className="mono text-xs font-bold uppercase tracking-widest mb-1"
                style={{ color: "var(--color-success)", letterSpacing: "0.08em" }}
              >
                ▸ Et nous, dans tout ça ?
              </div>
              <div
                className="font-bold"
                style={{ color: "var(--color-text)", fontSize: "1.05rem", lineHeight: 1.25 }}
              >
                On opère tout. <br />
                Vous, vous n'installez rien.
              </div>
            </div>

            <ul
              className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-2 text-xs"
              style={{ color: "var(--color-text-2)" }}
            >
              {[
                "Déploiement à distance · sans interrompre vos équipes",
                "Mises à jour automatiques · vous ne gérez rien",
                "Surveillance humaine 13 h/7 j depuis Paris",
                "Hotline d'urgence · réponse humaine < 1 h",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style={{ marginTop: 3, flexShrink: 0 }}>
                    <path
                      d="M2.5 6.2 L5 8.5 L9.5 3.5"
                      fill="none"
                      stroke="var(--color-success)"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
