"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";

/**
 * Topbar — pulled out of DashboardShell so it can be tested and themed
 * independently. Inline styles replaced by Tailwind v4 utilities with
 * arbitrary values referencing the CSS variables exposed in globals.css.
 *
 * The two non-trivial pieces of state (notifOpen + unread count) come
 * from the parent shell to keep the bell in sync with the drawer.
 */

interface TopbarProps {
  notifOpen: boolean;
  unread: number;
  onToggleNotif: () => void;
}

export function Topbar({ notifOpen, unread, onToggleNotif }: TopbarProps) {
  return (
    <header
      className="
        sticky top-0 z-50 flex items-center justify-between
        h-14 px-5
        bg-[var(--color-bg)]
        border-b border-[var(--color-border)]
      "
    >
      {/* Left: logo + breadcrumb */}
      <div className="flex items-center gap-6">
        <Link href="/" aria-label="Retour au site Égide">
          <Logo wordmark size="sm" />
        </Link>
        <div className="hidden md:flex items-center gap-2 mono text-xs uppercase tracking-wider text-[var(--color-text-3)]">
          <span aria-hidden="true">›</span>
          <span className="text-[var(--color-cyan)]">Tableau de bord</span>
        </div>
      </div>

      {/* Right: portfolio selector, live, search, SOS, bell, avatar */}
      <div className="flex items-center gap-3">
        <PortfolioSelector />
        <LiveIndicator />
        <SearchButton />
        <SosButton />
        <NotificationBell open={notifOpen} unread={unread} onToggle={onToggleNotif} />
        <AvatarLink />
      </div>
    </header>
  );
}

/* ─── Sub-components ─────────────────────────────────────────────── */

function PortfolioSelector() {
  // Static for the demo; eventually a real <Combobox> bound to the active tenant.
  return (
    <button
      type="button"
      className="
        hidden md:flex items-center gap-2 px-3 py-1.5 mono text-xs
        bg-[var(--color-surface)]
        border border-[var(--color-border-strong)]
        rounded-[var(--radius)]
        text-[var(--color-text-2)]
        cursor-pointer
      "
      aria-label="Sélectionner le portefeuille de clients"
    >
      <span className="uppercase text-[var(--color-text-3)]">Portefeuille&nbsp;:</span>
      <span className="text-[var(--color-text)]">Tous les clients</span>
      <span aria-hidden="true">▾</span>
    </button>
  );
}

function LiveIndicator() {
  return (
    <div className="flex items-center gap-2 mono text-xs font-semibold uppercase tracking-widest text-[var(--color-success)]">
      <span
        aria-hidden="true"
        className="pulse-dot inline-block size-[7px] rounded-full bg-[var(--color-success)]"
        style={{ boxShadow: "0 0 6px var(--color-success)" }}
      />
      <span>Live</span>
    </div>
  );
}

function SearchButton() {
  return (
    <button
      type="button"
      className="
        hidden md:flex items-center gap-2 px-3 py-1.5 mono text-xs cursor-pointer
        border border-[var(--color-border)]
        rounded-[var(--radius)]
        text-[var(--color-text-3)]
        bg-transparent
      "
      aria-label="Rechercher (Cmd+K)"
    >
      <span aria-hidden="true">⌕ Rechercher</span>
      <span
        aria-hidden="true"
        className="
          mono px-1 text-[0.65rem]
          border border-[var(--color-border-strong)]
          rounded-[2px]
          text-[var(--color-text-3)]
        "
      >
        ⌘K
      </span>
    </button>
  );
}

function SosButton() {
  return (
    <a
      href="tel:+33800000000"
      title="Joindre un expert immédiatement"
      className="
        flex items-center gap-2 px-3 py-1.5 mono text-xs font-bold uppercase tracking-wider
        rounded-[var(--radius)] cursor-pointer transition-opacity hover:opacity-90
        text-[var(--color-critical)]
        border border-[color-mix(in_srgb,var(--color-critical)_60%,transparent)]
        bg-[color-mix(in_srgb,var(--color-critical)_10%,transparent)]
        no-underline
      "
    >
      <span aria-hidden="true">☎</span>
      <span className="hidden md:inline">SOS expert</span>
    </a>
  );
}

function NotificationBell({
  open,
  unread,
  onToggle,
}: {
  open: boolean;
  unread: number;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Notifications (${unread} non lues)`}
      aria-expanded={open}
      aria-haspopup="dialog"
      className={`
        relative flex items-center justify-center size-8
        border border-[var(--color-border-strong)]
        rounded-[var(--radius)]
        text-[var(--color-text)]
        cursor-pointer transition-colors hover:opacity-90
        ${open ? "bg-[var(--color-surface)]" : "bg-transparent"}
      `}
    >
      <Icon name="bell" size={16} />
      {unread > 0 && (
        <span
          aria-hidden="true"
          className="
            mono absolute -top-1 -right-1
            min-w-4 h-4 px-1 rounded-full
            inline-flex items-center justify-center
            bg-[var(--color-critical)] text-white
            text-[0.6rem] font-extrabold
            border-[1.5px] border-[var(--color-bg)]
          "
        >
          {unread}
        </span>
      )}
    </button>
  );
}

function AvatarLink() {
  return (
    <Link
      href="/demo/profil"
      aria-label="Mon profil"
      className="
        flex items-center justify-center size-8
        rounded-[var(--radius)]
        text-white text-[0.75rem] font-bold no-underline
      "
      style={{
        background:
          "linear-gradient(135deg, var(--color-accent), var(--color-accent-deep))",
      }}
    >
      MK
    </Link>
  );
}
