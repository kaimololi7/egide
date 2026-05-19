import { MODULES_BY_PILLAR, PILLARS, type Pillar } from "@/lib/modules";
import { PillarIcon } from "@/components/ui/PillarIcon";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Ecosystem · vue d'ensemble + détail par pilier.
 *
 * Sous-vues :
 *   A. Radial schema  → SVG : votre PME au centre, 5 couches autour
 *   B. Pillar deck    → 5 grandes cartes empilées, modules + exemple concret
 *
 * Remplace l'ancien PillarsGrid + l'ancien ModulesCatalog.
 */

const PILLAR_IDS = [1, 2, 3, 4, 5] as const;

/** Short, high-impact business benefit headline per pillar (non-tech). */
const PILLAR_HEADLINE: Record<Pillar, string> = {
  1: "Vos postes ne sortent plus jamais seuls sur Internet.",
  2: "Plus jamais de mot de passe oublié, ni d'accès qui traîne après un départ.",
  3: "Si tout casse demain, vous redémarrez en quelques heures.",
  4: "Vos salariés deviennent votre première ligne de défense.",
  5: "Tous vos documents prêts pour l'assureur, l'auditeur et l'ANSSI.",
};

/** Concrete real-world example for each pillar (non-tech wording). */
const PILLAR_EXAMPLE: Record<Pillar, { title: string; story: string }> = {
  1: {
    title: "Mardi 14h · Marie reçoit une pièce jointe piégée",
    story:
      "L'antivirus la bloque en 200 ms. Notre équipe est alertée, vérifie qu'aucun autre poste n'est touché, et envoie à Marie un mini-rappel pédagogique.",
  },
  2: {
    title: "Jeudi 9h · Paul quitte l'entreprise",
    story:
      "En 1 clic, ses accès à 23 outils (e-mail, CRM, comptabilité, Drive, VPN…) sont révoqués simultanément. Aucun risque d'oubli, aucun délai.",
  },
  3: {
    title: "Vendredi soir · Un disque dur lâche",
    story:
      "Le fichier client en cours est restauré en 12 minutes depuis la sauvegarde de 18h. Le test mensuel de la veille avait déjà validé que ça marchait.",
  },
  4: {
    title: "Mercredi · Fausse facture EDF envoyée à 14 salariés",
    story:
      "C'est une de nos campagnes de test. Les 2 qui cliquent suivent immédiatement un mini-cours de 90 secondes. Vos vraies attaques baissent de 70 % en 3 mois.",
  },
  5: {
    title: "Lundi 10h · Votre assureur demande votre PSSI",
    story:
      "Vous téléchargez en 1 clic votre Politique de Sécurité, votre analyse de risques ANSSI et votre conformité RGPD. La prime cyber baisse de 30 %.",
  },
};

export function Ecosystem() {
  const total = PILLAR_IDS.reduce((acc, id) => acc + MODULES_BY_PILLAR[id].length, 0);

  return (
    <section id="pillars" style={{ background: "var(--color-bg)" }}>
      <div className="mx-auto px-6 py-20" style={{ maxWidth: 1280 }}>
        {/* ─── Header ────────────────────────────────────── */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-cyan)" }}
            >
              ▸ L'écosystème Égide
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
              5 couches de protection.{" "}
              <span style={{ color: "var(--color-accent)" }}>33 services concrets.</span>{" "}
              <span style={{ color: "var(--color-text-2)" }}>Une seule équipe.</span>
            </h2>
            <p className="text-base md:text-lg" style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
              Votre entreprise est au centre. Autour, 5 couches qui se complètent — de la
              machine de Marie à votre dossier d'assurance cyber. On gère tout, vous
              gardez la main.
            </p>
          </div>
        </Reveal>

        {/* ─── A · Radial diagram ────────────────────────── */}
        <Reveal>
          <RadialDiagram total={total} />
        </Reveal>

        {/* ─── A.bis · 3 bullets must-know under diagram ── */}
        <Reveal delay={1}>
          <ul
            className="mx-auto mt-6 grid grid-cols-1 md:grid-cols-3 gap-3"
            style={{ maxWidth: 960 }}
          >
            {[
              {
                k: "95\u202f%",
                v: "de votre surface attaquable couverte",
                c: "var(--color-cyan)",
              },
              {
                k: "33",
                v: "services intégrés : antivirus, accès, sauvegardes, sensibilisation, conformité",
                c: "var(--color-accent)",
              },
              {
                k: "24/7",
                v: "supervision FR, rapport COMEX mensuel d'1 page",
                c: "var(--color-success)",
              },
            ].map((b) => (
              <li
                key={b.v}
                className="flex items-baseline gap-3 px-4 py-3"
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  background: "var(--color-surface)",
                }}
              >
                <span
                  className="num font-extrabold"
                  style={{ color: b.c, fontSize: "1.35rem", lineHeight: 1, flexShrink: 0 }}
                >
                  {b.k}
                </span>
                <span
                  className="text-sm"
                  style={{ color: "var(--color-text-2)", lineHeight: 1.4 }}
                >
                  {b.v}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* ─── B · Pillar deck ───────────────────────────── */}
        <div className="mt-12 space-y-4" id="modules">
          {PILLAR_IDS.map((pid, idx) => (
            <Reveal key={pid} delay={((idx % 4) + 1) as 1 | 2 | 3 | 4}>
              <PillarCard pid={pid} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Radial diagram ────────────────────────────────── */

function RadialDiagram({ total }: { readonly total: number }) {
  // 5 pillars positioned around a pentagon (top-clockwise).
  const cx = 300;
  const cy = 240;
  const r = 175;

  const positions = PILLAR_IDS.map((pid, i) => {
    // Start at -90° (top) and go clockwise. 360/5 = 72°.
    const angle = (-90 + i * 72) * (Math.PI / 180);
    return {
      pid,
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  });

  return (
    <div
      className="relative mx-auto"
      style={{
        maxWidth: 720,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        background:
          "radial-gradient(ellipse 60% 60% at 50% 50%, color-mix(in srgb, var(--color-accent) 6%, transparent), transparent 70%), var(--color-surface)",
        padding: "1.5rem",
      }}
    >
      <svg viewBox="0 0 600 480" width="100%" style={{ display: "block" }} aria-hidden="true">
        {/* Concentric guide rings (very subtle) */}
        {[60, 110, 160].map((rr) => (
          <circle
            key={rr}
            cx={cx}
            cy={cy}
            r={rr}
            fill="none"
            stroke="var(--color-border)"
            strokeDasharray="2,4"
            opacity="0.5"
          />
        ))}

        {/* Connector lines from hub to each pillar */}
        {positions.map((p) => (
          <line
            key={p.pid}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="var(--color-border-strong)"
            strokeWidth="1"
            strokeDasharray="3,3"
          />
        ))}

        {/* Pillar nodes */}
        {positions.map((p) => {
          const pillar = PILLARS[p.pid];
          const count = MODULES_BY_PILLAR[p.pid].length;
          return (
            <g key={p.pid}>
              {/* Halo */}
              <circle cx={p.x} cy={p.y} r="46" fill={`${pillar.color}14`} stroke={pillar.color} strokeWidth="1.5" />
              {/* Pillar number badge */}
              <circle cx={p.x} cy={p.y - 22} r="11" fill={pillar.color} />
              <text
                x={p.x}
                y={p.y - 18}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="11"
                fontWeight="700"
                fill="#FFFFFF"
              >
                {String(p.pid).padStart(2, "0")}
              </text>
              {/* Pillar name */}
              <text
                x={p.x}
                y={p.y + 4}
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="13"
                fontWeight="700"
                fill="var(--color-text)"
              >
                {pillar.name.split(" & ")[0]}
              </text>
              {/* Module count */}
              <text
                x={p.x}
                y={p.y + 22}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10"
                fill="var(--color-text-3)"
                letterSpacing="0.06em"
              >
                {count} SERVICES
              </text>
            </g>
          );
        })}

        {/* Central hub — your company */}
        <circle cx={cx} cy={cy} r="58" fill="var(--color-bg)" stroke="var(--color-accent)" strokeWidth="2" />
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          fontWeight="700"
          fill="var(--color-text-3)"
          letterSpacing="0.12em"
        >
          VOTRE PME
        </text>
        <text
          x={cx}
          y={cy + 12}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="22"
          fontWeight="800"
          fill="var(--color-accent)"
        >
          95%
        </text>
        <text
          x={cx}
          y={cy + 28}
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          fill="var(--color-text-3)"
          letterSpacing="0.08em"
        >
          COUVERTS
        </text>
      </svg>

      {/* Legend below diagram */}
      <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
        <span
          className="mono text-xs uppercase tracking-widest"
          style={{ color: "var(--color-text-3)" }}
        >
          ▸ {total} services actifs sur votre PME — supervisés 24/7 depuis Paris
        </span>
      </div>
    </div>
  );
}

/* ─── Pillar detailed card ──────────────────────────── */

function PillarCard({ pid }: { readonly pid: Pillar }) {
  const pillar = PILLARS[pid];
  const modules = MODULES_BY_PILLAR[pid];
  const coreCount = modules.filter((m) => m.type === "core").length;
  const optionCount = modules.filter((m) => m.type === "premium").length;
  const example = PILLAR_EXAMPLE[pid];

  return (
    <article
      id={`pillar-${pid}`}
      style={{
        border: "1px solid var(--color-border)",
        borderLeft: `4px solid ${pillar.color}`,
        borderRadius: "var(--radius)",
        background: "var(--color-surface)",
        overflow: "hidden",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* ─── Left: header & meta ─────────────────────── */}
        <div
          className="lg:col-span-4 p-6"
          style={{
            background: `linear-gradient(135deg, ${pillar.color}10, transparent 70%)`,
            borderRight: "1px solid var(--color-border)",
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div
              style={{
                width: 48,
                height: 48,
                background: `${pillar.color}18`,
                border: `1px solid ${pillar.color}55`,
                borderRadius: "var(--radius)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <PillarIcon pillar={pid} size={26} />
            </div>
            <div>
              <div
                className="mono text-xs font-bold uppercase tracking-widest"
                style={{ color: pillar.color, letterSpacing: "0.08em" }}
              >
                Couche {String(pid).padStart(2, "0")}
              </div>
              <h3
                className="font-bold text-xl"
                style={{ color: "var(--color-text)", lineHeight: 1.15 }}
              >
                {pillar.name}
              </h3>
            </div>
          </div>

          <p
            className="text-sm mb-4"
            style={{ color: "var(--color-text-2)", lineHeight: 1.5 }}
          >
            {pillar.subtitle}
          </p>

          {/* Business benefit headline */}
          <p
            className="font-bold mb-5"
            style={{
              color: "var(--color-text)",
              fontSize: "1.05rem",
              lineHeight: 1.35,
              letterSpacing: "-0.01em",
            }}
          >
            {PILLAR_HEADLINE[pid]}
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            <span
              className="mono text-xs font-semibold uppercase tracking-wider"
              style={{
                padding: "2px 8px",
                color: pillar.color,
                background: `${pillar.color}15`,
                border: `1px solid ${pillar.color}55`,
                borderRadius: "var(--radius-sm)",
              }}
            >
              {coreCount} inclus
            </span>
            {optionCount > 0 && (
              <span
                className="mono text-xs font-semibold uppercase tracking-wider"
                style={{
                  padding: "2px 8px",
                  color: "var(--color-text-3)",
                  border: "1px solid var(--color-border-strong)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                + {optionCount} option{optionCount > 1 ? "s" : ""}
              </span>
            )}
          </div>

          {/* Concrete example */}
          <div
            style={{
              padding: "0.85rem 1rem",
              border: "1px solid var(--color-border)",
              borderLeft: `2px solid ${pillar.color}`,
              borderRadius: "var(--radius)",
              background: "var(--color-bg-deep)",
            }}
          >
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-1.5"
              style={{ color: pillar.color, letterSpacing: "0.06em" }}
            >
              ▸ Exemple concret
            </div>
            <div
              className="text-xs font-semibold mb-1"
              style={{ color: "var(--color-text)" }}
            >
              {example.title}
            </div>
            <p
              className="text-xs"
              style={{ color: "var(--color-text-2)", lineHeight: 1.5 }}
            >
              {example.story}
            </p>
          </div>
        </div>

        {/* ─── Right: full module list ─────────────────── */}
        <div className="lg:col-span-8 p-6">
          <div
            className="mono text-xs font-bold uppercase tracking-widest mb-3"
            style={{ color: "var(--color-text-3)", letterSpacing: "0.08em" }}
          >
            Les 3 services phares de cette couche
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mb-5">
            {modules.slice(0, 3).map((m) => (
              <li key={m.id} className="flex items-start gap-2.5">
                <span
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    background:
                      m.type === "core" ? `${pillar.color}25` : "transparent",
                    border: `1px solid ${m.type === "core" ? pillar.color : "var(--color-border-strong)"}`,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  {m.type === "core" ? (
                    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
                      <path
                        d="M2.5 6.2 L5 8.5 L9.5 3.5"
                        fill="none"
                        stroke={pillar.color}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <span
                      style={{
                        fontSize: "0.6rem",
                        color: "var(--color-text-3)",
                        lineHeight: 1,
                      }}
                    >
                      +
                    </span>
                  )}
                </span>
                <div className="flex-1 min-w-0">
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--color-text)", lineHeight: 1.3 }}
                  >
                    {m.name}
                    {m.type === "premium" && (
                      <span
                        className="mono text-xs font-bold ml-2"
                        style={{
                          color: "var(--color-text-3)",
                          letterSpacing: "0.06em",
                        }}
                      >
                        OPTION
                      </span>
                    )}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--color-text-2)", lineHeight: 1.45 }}
                  >
                    {m.description}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {modules.length > 3 && (
            <details
              style={{
                borderTop: "1px dashed var(--color-border)",
                paddingTop: "0.85rem",
              }}
            >
              <summary
                className="mono text-xs uppercase tracking-widest cursor-pointer hover:text-white transition-colors"
                style={{
                  color: pillar.color,
                  letterSpacing: "0.06em",
                  listStyle: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                <span aria-hidden="true">▸</span> Voir les {modules.length - 3} autres modules de cette couche
              </summary>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 mt-3">
                {modules.slice(3).map((m) => (
                  <li
                    key={m.id}
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "var(--color-text-2)" }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: 999,
                        background: pillar.color,
                        opacity: 0.7,
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ color: "var(--color-text)" }}>{m.name}</span>
                    {m.type === "premium" && (
                      <span
                        className="mono text-xs"
                        style={{ color: "var(--color-text-3)", fontSize: "0.6rem", letterSpacing: "0.06em" }}
                      >
                        · OPTION
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </article>
  );
}
