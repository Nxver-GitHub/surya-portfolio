/**
 * identity — the one place the site states who Surya is, in plain English.
 *
 * Every machine-readable surface reads from here: the root <title>/meta
 * description, the home OG card, the Driver Card, the Person JSON-LD, llms.txt
 * and the markdown alternates. So when a role changes, this file and the dated
 * career content are the only edits.
 *
 * The headline names the owner's own company: "Founder, Citation". This
 * supersedes the earlier rule (2026-10) that the headline stay a durable,
 * employer-free "Product Builder"; the owner lifted it on 2026-12-28 when
 * Citation launched. Citation's name and URL come from content/citation.ts,
 * the record that bounds what the site may say about it.
 */
import { citation } from "../../content/citation";
import { joinControls } from "../../content/lobby";
import { SITE_URL } from "./site";

export const PERSON_NAME = "Surya Pugazhenthi";

/** The owner's company — the Person JSON-LD `worksFor`. */
export const PERSON_ORG = {
  name: citation.name,
  url: citation.href,
} as const;

/** Bare job title, for schema.org `jobTitle` (the company goes in worksFor). */
export const PERSON_JOB_TITLE = "Founder";

/** Headline role line, shown on the Driver Card and in the page title. */
export const PERSON_ROLE = `${PERSON_JOB_TITLE}, ${PERSON_ORG.name}`;

/**
 * Names the owner actually goes by, so partial and informal queries resolve to
 * this person. Owner-approved list (2026-10-03): no misspellings, no handles
 * the owner doesn't use as a name.
 */
export const PERSON_ALTERNATE_NAMES = [
  "Surya Pugaz",
  "suryapugaz",
  "Surya P.",
  "Surya P",
] as const;

export const PERSON_EDUCATION = {
  school: "University of California, Santa Cruz",
  shortSchool: "UC Santa Cruz",
  department: "Baskin School of Engineering",
  degree: "B.S. Computer Science",
  year: 2026,
} as const;

export const PERSON_PRIOR_SCHOOL = {
  school: "Diablo Valley College",
  degree: "A.S. Computer Science",
} as const;

/** Topics the work on this site evidences (License Center tiers, Garage). */
export const PERSON_TOPICS = [
  "AI agents",
  "Full-stack web development",
  "Product management",
  "GTM engineering",
  "Venture capital",
] as const;

/** Plain-English answer to "who is Surya Pugazhenthi?". */
export const PERSON_SUMMARY =
  `${PERSON_NAME} is the founder of ${PERSON_ORG.name}, which helps local businesses get discovered through AI agents. A ${PERSON_EDUCATION.shortSchool} computer science graduate (${PERSON_EDUCATION.year}), he builds AI agents and web products, competes in hackathons, and has worked in early-stage venture capital in the Bay Area.`;

/** Role plus school: the home OG card's tagline and the second half of the title. */
export const PERSON_HEADLINE = `${PERSON_ROLE} · ${PERSON_EDUCATION.shortSchool} Computer Science`;

export const SITE_TITLE = `${PERSON_NAME} — ${PERSON_HEADLINE}`;

export const SITE_DESCRIPTION =
  `${PERSON_NAME} is the founder of ${PERSON_ORG.name} and a ${PERSON_EDUCATION.shortSchool} computer science graduate (${PERSON_EDUCATION.year}). Projects, hackathon results, career history, skills and contact.`;

/** Short credential line for the home Driver Profile card. */
export const PERSON_SCHOOL_LINE = `${PERSON_EDUCATION.shortSchool} · ${PERSON_EDUCATION.degree}`;

/** Public profiles that are this person — from content/lobby.ts, never retyped. */
export const PERSON_PROFILES: readonly string[] = joinControls
  .filter((c) => c.channel === "github" || c.channel === "linkedin" || c.channel === "x")
  .flatMap((c) => (c.href ? [c.href] : []));

export const PERSON_PORTRAIT = `${SITE_URL}/terminal/portrait.jpg`;
