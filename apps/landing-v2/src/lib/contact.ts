/**
 * Centralized contact + legal info.
 *
 * Single source of truth used by Header, Hero, Footer, FAQ, StickyCTA.
 * TODO[contact]: replace the placeholder values below with real ones
 * before public launch. Search for the [PLACEHOLDER] token below.
 */

export const CONTACT = {
  // Primary booking URL — preferred conversion path.
  // Wire to real Cal.com / Calendly slug when account is created.
  bookingUrl: "https://cal.com/egide/audit-gratuit", // [PLACEHOLDER]

  // Mail
  contactEmail: "contact@egide.fr",
  partnersEmail: "partners@egide.fr",
  jobsEmail: "jobs@egide.fr",

  // Phone — Paris line
  // [PLACEHOLDER] — keep masked until real number is provisioned
  phoneE164: "+33000000000",
  phoneDisplay: "À renseigner",
  phoneVisible: false,

  // Legal — Paris SIREN
  // [PLACEHOLDER] — replace once SIREN is registered
  siren: null as string | null,
  city: "Paris",
  country: "France",
  hours: "Lundi–vendredi · 9h–19h · réponse sous 2 h",
} as const;
