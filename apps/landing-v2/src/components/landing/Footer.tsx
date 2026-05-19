import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { CONTACT } from "@/lib/contact";

/**
 * Footer PME · contact direct, mentions légales FR, hébergement souverain.
 * Plus aucune mention OSS / GitHub / MSP.
 */

export function Footer() {
  return (
    <footer
      id="contact"
      style={{ background: "var(--color-bg-deep)", borderTop: "1px solid var(--color-border)" }}
    >
      {/* ─── Final CTA banner ─────────────────────────── */}
      <div
        style={{
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 10%, transparent), color-mix(in srgb, var(--color-cyan) 4%, transparent))",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="mx-auto px-6 py-14 text-center" style={{ maxWidth: 1100 }}>
          <h2
            className="font-extrabold mb-3"
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              color: "var(--color-text)",
              lineHeight: 1.15,
              letterSpacing: "-0.01em",
            }}
          >
            Prêt à protéger votre PME{" "}
            <span style={{ color: "var(--color-accent)" }}>en 48 heures&nbsp;?</span>
          </h2>
          <p
            className="mb-6 max-w-2xl mx-auto"
            style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
          >
            30 minutes en visio. Sans engagement. Vous repartez avec un
            diagnostic écrit, même si vous ne signez pas.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={CONTACT.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
              style={{
                background: "var(--color-accent)",
                color: "#FFFFFF",
                borderRadius: "var(--radius)",
                letterSpacing: "0.06em",
              }}
            >
              Réserver mon audit gratuit →
            </a>
            <a
              href={`mailto:${CONTACT.contactEmail}?subject=Audit%20cyber%20gratuit`}
              className="inline-flex items-center px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors"
              style={{
                border: "1px solid var(--color-cyan)",
                color: "var(--color-cyan)",
                borderRadius: "var(--radius)",
                letterSpacing: "0.06em",
              }}
            >
              {CONTACT.contactEmail}
            </a>
          </div>
          <div
            className="mono text-xs mt-5"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
          >
            {CONTACT.hours}
          </div>
        </div>
      </div>

      {/* ─── Body ──────────────────────────────────────── */}
      <div className="mx-auto px-6 py-12" style={{ maxWidth: 1280 }}>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          {/* Brand block */}
          <div className="col-span-2">
            <Logo wordmark size="sm" />
            <p
              className="text-xs mt-3 mb-4"
              style={{ color: "var(--color-text-2)", lineHeight: 1.6, maxWidth: 340 }}
            >
              La cyber complète de votre PME, sans équipe IT. 5 couches de
              protection, supervision humaine 24/7, hébergement souverain en
              France.
            </p>
            <div
              className="mono text-xs"
              style={{ color: "var(--color-text-3)", letterSpacing: "0.05em" }}
            >
              Société française · {CONTACT.city}
              {CONTACT.siren ? ` · SIREN ${CONTACT.siren}` : ""}
            </div>
          </div>

          <FooterColumn
            title="Produit"
            links={[
              ["L'écosystème", "#pillars"],
              ["Comment ça marche", "#how"],
              ["Tarif", "#pricing"],
              ["Démo interactive", "/demo/"],
            ]}
          />
          <FooterColumn
            title="Entreprise"
            links={[
              ["Nous contacter", `mailto:${CONTACT.contactEmail}`],
              ["Réserver un audit", CONTACT.bookingUrl],
              ["Devenir partenaire", `mailto:${CONTACT.partnersEmail}`],
              ["Carrières", `mailto:${CONTACT.jobsEmail}`],
            ]}
          />
          <FooterColumn
            title="Légal"
            links={[
              ["Mentions légales", "/legal/mentions"],
              ["CGV", "/legal/cgv"],
              ["Politique de confidentialité", "/legal/privacy"],
              ["Charte de sécurité", "/legal/security"],
            ]}
          />
        </div>

        <div
          className="pt-6 mt-6 flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <div
            className="mono"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.06em" }}
          >
            © 2026 Égide · Paris, France
          </div>
          <div
            className="mono flex flex-wrap gap-x-4 gap-y-1"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.04em" }}
          >
            <span>🇫🇷 Hébergement souverain</span>
            <span>·</span>
            <span>Conforme RGPD &amp; NIS2</span>
            <span>·</span>
            <span>Données chiffrées de bout en bout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface FooterColumnProps {
  readonly title: string;
  readonly links: readonly (readonly [string, string])[];
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h3
        className="mono text-xs font-bold uppercase tracking-widest mb-3"
        style={{ color: "var(--color-cyan)", letterSpacing: "0.08em" }}
      >
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link
              href={href}
              className="text-xs transition-colors"
              style={{ color: "var(--color-text-2)" }}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
