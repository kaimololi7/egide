import { Reveal } from "@/components/ui/Reveal";
import { CONTACT } from "@/lib/contact";

/**
 * FAQ — 8 questions typiques d'un dirigeant TPE/PME non-tech.
 * Native <details>/<summary> : zéro JS, accessible, SEO-friendly.
 * Couvre les objections silencieuses qui empêchent le passage à l'audit.
 */

const FAQ_ITEMS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "Quelle différence avec mon prestataire informatique actuel ?",
    a: "Votre prestataire répare ce qui casse. Nous, on empêche que ça casse. Antivirus, sauvegarde testée, supervision 24/7, conformité, sensibilisation : tout ce que votre prestataire ne fait pas ou facture séparément. On travaille avec lui, pas contre lui — la plupart de nos clients gardent leur prestataire pour l'IT et nous prennent pour la cyber.",
  },
  {
    q: "Est-ce que vous voyez nos fichiers et nos e-mails ?",
    a: "Non. On voit des alertes techniques (un mot de passe trop faible, un fichier chiffré par un rançongiciel, une tentative de phishing), jamais le contenu de vos documents ni de vos mails. Toutes les données sont chiffrées sur des serveurs français.",
  },
  {
    q: "J'ai déjà un antivirus, c'est suffisant ?",
    a: "Non — et c'est exactement pourquoi nous existons. Un antivirus, c'est 15 % du périmètre. Il manque : la sauvegarde testée, les sauvegardes M365, l'anti-phishing actif, le coffre-fort de mots de passe, la sensibilisation, la conformité, et surtout quelqu'un qui surveille 24/7. On reprend votre antivirus actuel ou on bascule sur le nôtre — au choix, gratuitement.",
  },
  {
    q: "Mon entreprise est petite (5–10 personnes). C'est pas pour moi ?",
    a: "Si, c'est même pour vous en premier. Les TPE sont les cibles prioritaires des cyber-attaques en 2026 (moins protégées, paiement de rançon plus rapide). Le forfait commence à 1 poste — vous payez ce que vous utilisez, ni plus ni moins.",
  },
  {
    q: "Combien de temps pour résilier si ça ne me plaît pas ?",
    a: "Aucun engagement de durée. Vous résiliez en un e-mail, le mois suivant vous n'êtes plus facturé. On vous rend toutes vos données (mots de passe, sauvegardes, documents) dans un format ouvert. Pas de pénalité, pas de friction.",
  },
  {
    q: "Si vous fermez demain, qu'est-ce que je deviens ?",
    a: "Vos sauvegardes restent chez vous (NAS ou cloud à votre nom). Vos mots de passe restent dans votre coffre exportable au format standard. Vos documents de conformité (PSSI, EBIOS, RGPD) sont à vous. Aucun verrou technique — c'est une promesse contractuelle.",
  },
  {
    q: "Vous remboursez si je suis attaqué malgré vous ?",
    a: "On n'est pas une assurance — c'est un autre métier. En revanche, on prépare votre dossier cyber-assurance (Hiscox, AXA, Allianz, Generali). Résultat typique : prime divisée par 2 et couverture × 3. Et en cas d'attaque, on gère la remédiation, vous gardez votre métier.",
  },
  {
    q: "Concrètement, qu'est-ce qui se passe à l'audit gratuit ?",
    a: "30 minutes en visio. On regarde ensemble vos postes, vos sauvegardes, vos accès, vos pratiques. Sous 48 h vous recevez un rapport écrit de 15 pages avec un plan d'action priorisé. Vous repartez avec ça — même si vous ne signez pas chez nous.",
  },
] as const;

export function FAQ() {
  return (
    <section id="faq" style={{ background: "var(--color-bg)", borderTop: "1px solid var(--color-border)" }}>
      <div className="mx-auto px-6 py-20" style={{ maxWidth: 900 }}>
        <Reveal>
          <div className="text-center mb-10">
            <div
              className="mono text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-cyan)" }}
            >
              ▸ Vos questions
            </div>
            <h2
              className="font-extrabold mb-3"
              style={{
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              Les 8 questions qu'on nous pose{" "}
              <span style={{ color: "var(--color-accent)" }}>avant chaque audit.</span>
            </h2>
            <p style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}>
              Réponses directes, sans langue de bois.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <ul className="space-y-2">
            {FAQ_ITEMS.map((item, idx) => (
              <li key={item.q}>
                <details
                  style={{
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius)",
                    background: "var(--color-surface)",
                    overflow: "hidden",
                  }}
                >
                  <summary
                    className="cursor-pointer text-sm md:text-base font-semibold flex items-start gap-3"
                    style={{
                      padding: "1rem 1.25rem",
                      color: "var(--color-text)",
                      listStyle: "none",
                      lineHeight: 1.4,
                    }}
                  >
                    <span
                      className="mono text-xs flex-shrink-0"
                      style={{
                        color: "var(--color-text-3)",
                        letterSpacing: "0.06em",
                        marginTop: 2,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="mono text-base flex-shrink-0"
                      style={{ color: "var(--color-cyan)", marginTop: -2 }}
                    >
                      +
                    </span>
                  </summary>
                  <div
                    className="text-sm"
                    style={{
                      padding: "0 1.25rem 1.1rem 3rem",
                      color: "var(--color-text-2)",
                      lineHeight: 1.6,
                      borderTop: "1px dashed var(--color-border)",
                      paddingTop: "0.9rem",
                    }}
                  >
                    {item.a}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <div
            className="mt-10 text-center"
            style={{
              padding: "1.25rem 1.5rem",
              border: "1px dashed var(--color-border-strong)",
              borderRadius: "var(--radius-lg)",
              background: "var(--color-bg-deep)",
            }}
          >
            <div
              className="text-sm mb-3"
              style={{ color: "var(--color-text-2)", lineHeight: 1.55 }}
            >
              Une question pas listée ?
            </div>
            <a
              href={`mailto:${CONTACT.contactEmail}?subject=Question%20avant%20audit`}
              className="mono text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2"
              style={{ color: "var(--color-cyan)", letterSpacing: "0.08em" }}
            >
              ▸ Écrivez-nous à {CONTACT.contactEmail}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
