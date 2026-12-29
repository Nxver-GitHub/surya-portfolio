/**
 * Citation — the company the owner founded in Summer 2026. It is LIVE and
 * taking customers (revealed on the site 2026-12-28; until then this file was
 * a pre-launch teaser record).
 *
 * This module is the SINGLE SOURCE for everything the site is allowed to say
 * about Citation. It feeds these places, and they must never drift:
 *   1. the café terminal's system prompt (the HIS COMPANY block in
 *      src/lib/terminal-prompt.ts), which is also where the model is told that
 *      NOTHING beyond these fields is public;
 *   2. the linkify allowlist (src/components/cafe/terminal/linkify.ts), so the
 *      URL is clickable in the terminal;
 *   3. the terminal's "what is Surya working on?" response
 *      (terminal/citation.ts);
 *   4. the PS2-advert takeover cinematic (terminal/teaser/);
 *   5. the headline role, the Person JSON-LD worksFor, and the career event
 *      (src/lib/identity.ts, content/career.ts), which take the name and URL.
 *
 * DISCLOSURE BOUNDARY — read before adding a field. The record holds only
 * what is publicly stated: the name and URL, the poster's positioning lines,
 * the owner's own public one-line description and founding account (a solo,
 * bootstrapped founder), and how the product works as citation.so's public
 * homepage describes it. Do NOT add the tech stack, customer names or
 * counts, revenue or traction, prices, the roadmap, or anything about team
 * or funding beyond that one founding line — the model is instructed to refuse anything not in this
 * file, and widening this file silently widens what the terminal will tell
 * strangers.
 *
 * POSTER ASSET — public/terminal/citation/poster.webp is the Oct 2026
 * rebrand of the earlier Proximize teaser. It carries no real platform marks
 * (trademark safety: this repo and site are public, and the project's rule is
 * colours and patterns only, never real brand marks). The platform slot holds
 * the site's own "SP / PORTFOLIO SYSTEM" enamel badge, the same lockup as the
 * boot intro's studio mark, so the ad reads as "coming to the Surya
 * Pugazhenthi Portfolio System". Regenerate with
 * scripts/build-citation-poster.py.
 *
 * Its "Coming soon." caption is baked into the source artwork, which is not
 * committed, so the script cannot change it. Until an "Out now." source is
 * supplied and the script rerun, `poster.alt` keeps describing the image as
 * it actually is.
 */

/** Aspect ratio of the teaser poster, as a CSS `aspect-ratio` value. */
export const POSTER_ASPECT = "1085 / 1450";

/** The complete public record of Citation. See the disclosure note above. */
export const citation = {
  /** Product/company name as it appears on the poster. */
  name: "Citation",
  /** The strapline under the wordmark. */
  tagline: "improving geo for the physical world",
  /** The headline positioning, from the top of the poster. */
  positioning:
    "the next evolution of digital presence for the physical world",
  /** What it is, in one plain sentence — the owner's own public description. */
  summary: "Citation helps local businesses get discovered through AI agents.",
  /** How it started and who runs it — the owner's own public account
   * (Theory Ventures blog, Dec 2026). This is the whole of what is public
   * about team and funding. */
  founding:
    "It started in summer 2026 as a side project that turned into a business. Surya runs it solo and bootstrapped.",
  /** How it works, restated from citation.so's public homepage. One fact per
   * line so each can be quoted on its own. */
  howItWorks: [
    "It grades whether AI engines recommend a U.S. local business, from stored real answers, against its local rivals.",
    "12 questions, asked of three AI engines (ChatGPT, Gemini and Claude): the 36 stored answers become one grade, showing whether each engine names the business and which rivals it names instead.",
    "The first grade is free, takes about two minutes and needs no sign-up.",
    "A paid plan re-measures every week, emails when the grade drops or a rival passes, and watches for AI getting a business's hours, address or phone number wrong.",
    "A done-for-you service makes the fixes.",
  ],
  /** Launch state. Kept as prose because it is shown verbatim to visitors. */
  status: "out now",
  /** The only Citation URL the site may link. Allowlisted by linkify.ts. */
  href: "https://citation.so",
  /** The teaser poster, shown as a terminal media card and as the cinematic's
   * final held frame. */
  poster: {
    src: "/terminal/citation/poster.webp",
    alt: "Citation's original pre-launch teaser poster — a car under a silver cover beneath the Citation wordmark, captioned 'coming soon'",
  },
  /**
   * Individual elements cut out of the poster for the takeover cinematic's
   * beats. Both carry luminance-keyed alpha so they composite seamlessly on
   * the cinematic's black — see scripts/build-citation-frames.py. They are
   * decorative within the sequence (the whole takeover is announced as one
   * sentence to assistive tech), so their alt text is empty by design.
   */
  frames: {
    car: {
      src: "/terminal/citation/car.webp",
      width: 1070,
      height: 316,
    },
    lockup: {
      src: "/terminal/citation/lockup.webp",
      width: 666,
      height: 184,
    },
  },
} as const;
