/**
 * Online Lobby content: contact & communities, framed as a multiplayer
 * lobby. Room info + status chips + join controls + a player list of the
 * real communities/orgs pulled from career.ts. Copy tone: lobby metaphor
 * as chrome ("Join via LinkedIn"), facts in plain English.
 */

import { citation } from "./citation";
import { resume } from "./resume";

export interface LobbyRoom {
  name: string;
  region: string;
}

export interface StatusChip {
  label: string;
}

/**
 * "citation" is the owner's company site, not a personal profile: it is NOT
 * among the channels src/lib/identity.ts lists as the Person's sameAs
 * profiles (github, linkedin, x), and it reaches the JSON-LD as worksFor.
 */
export type JoinChannel =
  | "email"
  | "calendly"
  | "citation"
  | "resume"
  | "github"
  | "linkedin"
  | "x";

export interface JoinControl {
  channel: JoinChannel;
  label: string;
  /**
   * Destination. The email control carries NO href here on purpose: its
   * mailto is assembled client-side from `emailAddress` (see EmailPlate), so
   * the joined address never lands in server-rendered HTML.
   */
  href?: string;
}

/** Email kept as two halves so the joined address is not a literal anywhere. */
export interface EmailAddress {
  user: string;
  domain: string;
}

export const emailAddress: EmailAddress = {
  user: "suryapugaz1629",
  domain: "gmail.com",
};

/**
 * The joined mailto, built at call time. Server code (the café terminal's
 * contact digest) and runtime allowlists use this; nothing pre-renders it
 * into markup.
 */
export function emailMailto(): string {
  return `mailto:${emailAddress.user}@${emailAddress.domain}`;
}

/** Every join control that has a static destination, with its href. */
export function joinControlHrefs(): readonly string[] {
  return joinControls.flatMap((c) => (c.href ? [c.href] : []));
}

export interface PlayerCard {
  id: string;
  name: string;
  /** One-line plain-English description of the org/community */
  description: string;
  /**
   * Whether Surya is part of this community today ("active") or was
   * ("former"). No card is active since the 16VC stint wrapped (Oct 2026);
   * "active" stays in the union for the next one. A former card renders a
   * FORMER chip and reads in the past tense. Communities that only hosted a
   * hackathon/competition don't belong in this list at all.
   */
  membership: "active" | "former";
  /**
   * Org mark under /public/logos, set into the card's enamel badge. Decorative
   * beside the visible org name. Omit it and the badge carries a glyph.
   */
  logo?: `/logos/${string}`;
  link?: string;
  /** Cross-ref into Career Mode, rendered as /career/<slug> */
  careerEventSlug?: string;
}

export const lobbyRoom: LobbyRoom = {
  name: "Surya's Paddock",
  region: "Bay Area / Remote",
};

export const statusChips: readonly StatusChip[] = [
  { label: "Open to founder intros" },
  { label: "Open to Citation customers & partners" },
  { label: "Open to hackathon teammates" },
];

export const joinControls: readonly JoinControl[] = [
  {
    channel: "email",
    label: "Email",
  },
  {
    // The channel id is historical: the booking page moved from Calendly to
    // the owner's personal Cal.com profile in 2026-12. Citation inquiries go
    // through the `citation` control, not this one.
    channel: "calendly",
    label: "a call",
    href: "https://cal.com/surya-pugazhenthi/intro-call-with-surya",
  },
  {
    channel: "citation",
    label: citation.name,
    href: citation.href,
  },
  {
    channel: "resume",
    label: "Résumé",
    href: resume.href,
  },
  {
    channel: "github",
    label: "GitHub",
    href: "https://github.com/Nxver-GitHub",
  },
  {
    channel: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/surya-pugazhenthi",
  },
  {
    channel: "x",
    label: "X",
    href: "https://x.com/surpugaz",
  },
] as const;

export const playerList: readonly PlayerCard[] = [
  {
    id: "16vc",
    name: "16VC",
    logo: "/logos/16vc.png",
    description:
      "Venture firm where Surya previously sourced pre-seed and seed opportunities across the SF Bay Area (Jun – Oct 2026).",
    membership: "former",
    careerEventSlug: "16vc",
  },
  {
    id: "lvlup-ventures",
    name: "LvlUp Ventures",
    logo: "/logos/lvlup.png",
    description:
      "Shopline-backed seed fund where Surya previously scouted pre-seed and seed founders at demo days.",
    membership: "former",
    careerEventSlug: "lvlup-ventures",
  },
  {
    id: "venture-starters",
    name: "Venture Starters",
    logo: "/logos/venture-starters.png",
    description:
      "Educational internship where Surya previously ran live startup pitching sessions and investor Q&A.",
    membership: "former",
    careerEventSlug: "venture-starters",
  },
  {
    id: "ucsc",
    name: "UC Santa Cruz",
    logo: "/logos/ucsc.png",
    description:
      "Where Surya earned his B.S. in Computer Science after transferring from community college.",
    membership: "former",
    careerEventSlug: "slugai-calendarize",
  },
  {
    id: "slugai",
    name: "SlugAI",
    logo: "/logos/slugai.png",
    description:
      "UCSC's AI innovation club, where Surya previously shipped Calendarize as a product developer.",
    membership: "former",
    careerEventSlug: "slugai-calendarize",
  },
  {
    id: "dvc",
    name: "Diablo Valley College",
    logo: "/logos/dvc.png",
    description:
      "Where Surya earned an A.S. in Computer Science and founded the Product Development Club.",
    membership: "former",
    careerEventSlug: "product-dev-club",
  },
] as const;
