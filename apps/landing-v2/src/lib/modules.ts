/**
 * Égide · catalogue des protections incluses.
 *
 * Vocabulaire métier (PME, dirigeants non-tech). Aucun nom de techno
 * exposé : on parle de bénéfice concret, pas de stack.
 *
 * 5 piliers qui couvrent vraiment 95 % d'une cyber PME :
 *   1. Protection des postes & du réseau
 *   2. Contrôle des accès & mots de passe
 *   3. Sauvegarde & continuité d'activité
 *   4. Sensibilisation & accompagnement humain
 *   5. Conformité, PSSI & gestion des risques
 */

export type Pillar = 1 | 2 | 3 | 4 | 5;
export type ModuleType = "core" | "premium";

export interface CyberCapability {
  id: string;
  name: string;
  pillar: Pillar;
  type: ModuleType;
  description: string;
  tags?: ("INCLUS" | "NOUVEAU" | "OPTION")[];
}

export const PILLARS: Record<Pillar, { name: string; subtitle: string; color: string; accent: string }> = {
  1: {
    name: "Protection des postes",
    subtitle: "Antivirus, anti-rançongiciel, anti-phishing, supervision 24/7",
    color: "#DA2F2F",
    accent: "var(--color-p1)",
  },
  2: {
    name: "Accès & mots de passe",
    subtitle: "Double authentification, coffre partagé, départs gérés en 1 clic",
    color: "#00BFD8",
    accent: "var(--color-p2)",
  },
  3: {
    name: "Sauvegarde & continuité",
    subtitle: "Sauvegardes chiffrées hors-site, restauration testée chaque mois",
    color: "#8B5A8B",
    accent: "var(--color-p3)",
  },
  4: {
    name: "Sensibilisation des équipes",
    subtitle: "Formation continue, fausses campagnes de phishing, alertes pédagogiques",
    color: "#FF9933",
    accent: "var(--color-p4)",
  },
  5: {
    name: "Conformité, PSSI & risques",
    subtitle: "Politique de sécurité rédigée, analyse de risques, dossier RGPD/NIS2/assurance",
    color: "#22C55E",
    accent: "var(--color-p5)",
  },
};

export const MODULES: CyberCapability[] = [
  // ─── 1 · Protection des postes ────────────────────────
  { id: "01", name: "Antivirus nouvelle génération", pillar: 1, type: "core", description: "Bloque virus, rançongiciels et logiciels espions sur tous vos ordinateurs, en temps réel.", tags: ["INCLUS"] },
  { id: "02", name: "Supervision 24/7", pillar: 1, type: "core", description: "Notre équipe à Paris surveille vos alertes et intervient avant que vous ne soyez impacté.", tags: ["INCLUS"] },
  { id: "03", name: "Anti-phishing intelligent", pillar: 1, type: "core", description: "Filtre les e-mails frauduleux avant qu'ils n'atteignent vos collaborateurs.", tags: ["INCLUS"] },
  { id: "04", name: "Sécurisation des mobiles", pillar: 1, type: "core", description: "Vos téléphones et tablettes pro protégés et effaçables à distance en cas de perte.", tags: ["INCLUS"] },
  { id: "05", name: "Filtrage web", pillar: 1, type: "core", description: "Bloque les sites dangereux et inappropriés sur le réseau de l'entreprise.", tags: ["INCLUS"] },
  { id: "06", name: "Détection d'intrusion réseau", pillar: 1, type: "core", description: "Repère les tentatives d'attaque sur votre box, votre Wi-Fi et votre VPN." },

  // ─── 2 · Accès & mots de passe ────────────────────────
  { id: "07", name: "Coffre-fort de mots de passe", pillar: 2, type: "core", description: "Vos équipes partagent les accès en sécurité, sans post-it ni fichier Excel.", tags: ["INCLUS"] },
  { id: "08", name: "Double authentification", pillar: 2, type: "core", description: "Une preuve d'identité en plus du mot de passe sur tous vos services pro.", tags: ["INCLUS"] },
  { id: "09", name: "Authentification unique (SSO)", pillar: 2, type: "core", description: "Un seul identifiant pour tous vos outils métier. Moins d'oublis, moins de risques.", tags: ["INCLUS"] },
  { id: "10", name: "Gestion des arrivées et départs", pillar: 2, type: "core", description: "Tous les accès créés ou révoqués en 1 clic, le jour même.", tags: ["INCLUS"] },
  { id: "11", name: "Comptes administrateurs sécurisés", pillar: 2, type: "core", description: "Accès privilégiés tracés et limités dans le temps, validés au cas par cas." },
  { id: "12", name: "VPN d'entreprise", pillar: 2, type: "core", description: "Connexion chiffrée pour le télétravail et les déplacements." },

  // ─── 3 · Sauvegarde & continuité ──────────────────────
  { id: "13", name: "Sauvegarde des postes", pillar: 3, type: "core", description: "Tous les ordinateurs sauvegardés automatiquement, chiffrés, à l'abri des rançongiciels.", tags: ["INCLUS"] },
  { id: "14", name: "Sauvegarde des serveurs & NAS", pillar: 3, type: "core", description: "Vos fichiers métier protégés, hébergés hors de vos locaux.", tags: ["INCLUS"] },
  { id: "15", name: "Sauvegarde Microsoft 365 & Google", pillar: 3, type: "core", description: "Vos e-mails, Drive et SharePoint sauvegardés indépendamment de l'éditeur.", tags: ["INCLUS"] },
  { id: "16", name: "Test de restauration mensuel", pillar: 3, type: "core", description: "On vérifie chaque mois qu'une restauration fonctionne vraiment. Pas seulement sur le papier.", tags: ["INCLUS"] },
  { id: "17", name: "Plan de reprise d'activité (PRA)", pillar: 3, type: "core", description: "Document à jour : qui fait quoi, dans quel ordre, en cas d'incident majeur.", tags: ["INCLUS"] },
  { id: "18", name: "Chiffrement des disques", pillar: 3, type: "core", description: "Un ordinateur perdu ou volé n'expose pas vos données." },

  // ─── 4 · Sensibilisation & humain ─────────────────────
  { id: "19", name: "Sensibilisation continue", pillar: 4, type: "core", description: "Vidéos courtes et quiz mensuels envoyés à vos collaborateurs. Sans interrompre leur travail.", tags: ["INCLUS"] },
  { id: "20", name: "Campagnes de faux phishing", pillar: 4, type: "core", description: "On envoie de faux e-mails piégés à vos équipes. Ceux qui cliquent reçoivent une mini-formation immédiate.", tags: ["INCLUS"] },
  { id: "21", name: "Onboarding sécurité des nouveaux", pillar: 4, type: "core", description: "Chaque arrivant reçoit son parcours cyber le premier jour. Automatique.", tags: ["INCLUS"] },
  { id: "22", name: "Charte informatique", pillar: 4, type: "core", description: "Document signé par chaque salarié, à jour des dernières évolutions légales.", tags: ["INCLUS"] },
  { id: "23", name: "Alerte arnaque au président", pillar: 4, type: "premium", description: "Détection des e-mails imitant le dirigeant pour soutirer un virement.", tags: ["OPTION"] },

  // ─── 5 · Conformité, PSSI & risques ───────────────────
  { id: "24", name: "Rédaction de votre PSSI", pillar: 5, type: "core", description: "Politique de sécurité du système d'information écrite à votre nom, adaptée à votre métier. Mise à jour annuellement.", tags: ["INCLUS"] },
  { id: "25", name: "Analyse des risques (méthode ANSSI)", pillar: 5, type: "core", description: "Cartographie des menaces qui pèsent sur votre activité, classées par impact. Méthode EBIOS RM officielle.", tags: ["INCLUS"] },
  { id: "26", name: "Mise en conformité RGPD", pillar: 5, type: "core", description: "Registre des traitements, mentions légales, contrats sous-traitants, demandes d'accès gérées.", tags: ["INCLUS"] },
  { id: "27", name: "Préparation NIS2", pillar: 5, type: "core", description: "Si vous êtes concerné, vous êtes prêt avant l'échéance, avec preuves à l'appui.", tags: ["INCLUS"] },
  { id: "28", name: "Dossier cyber-assurance", pillar: 5, type: "core", description: "Tous les justificatifs demandés par Hiscox, AXA, Allianz pré-remplis. Vous gagnez en prime et en couverture.", tags: ["INCLUS"] },
  { id: "29", name: "Rapport mensuel pour la direction", pillar: 5, type: "core", description: "Une page claire : protections actives, incidents traités, points à valider. Lisible en 2 minutes.", tags: ["INCLUS"] },
  { id: "30", name: "Inventaire complet du parc IT", pillar: 5, type: "core", description: "Vous savez à tout moment ce que vous possédez et ce qui tourne sur le réseau.", tags: ["INCLUS"] },
  { id: "31", name: "Revue d'accès trimestrielle", pillar: 5, type: "core", description: "On vérifie qui a accès à quoi, on nettoie les comptes oubliés et les droits excessifs.", tags: ["INCLUS"] },
  { id: "32", name: "Audit annuel par expert certifié", pillar: 5, type: "premium", description: "Visite annuelle d'un consultant cybersécurité, rapport pour le COMEX.", tags: ["OPTION"] },
  { id: "33", name: "Accompagnement ISO 27001 / HDS", pillar: 5, type: "premium", description: "Si vous visez la certification, on prépare tout le dossier avec vous.", tags: ["OPTION"] },
];

export const MODULES_BY_PILLAR = {
  1: MODULES.filter((m) => m.pillar === 1),
  2: MODULES.filter((m) => m.pillar === 2),
  3: MODULES.filter((m) => m.pillar === 3),
  4: MODULES.filter((m) => m.pillar === 4),
  5: MODULES.filter((m) => m.pillar === 5),
} as const;
