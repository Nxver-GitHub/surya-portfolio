/**
 * Career Mode content: seasons → events → deep-dive stories.
 * Facts in plain English; game labels (Track/Team/Stint/Result) are
 * captions only. carIds/missionIds reference future Garage/Missions
 * content and render as locked chips until those pavilions ship.
 */

import { citation } from "./citation";
import { credentialById } from "./credentials";

/**
 * Resolve an external credential's verification URL. content/credentials.ts is
 * the single source of truth for issuer, dates and links — an event links to a
 * credential by id so this file never restates a URL that could drift. Throws
 * at module load on an unknown id, so a typo fails the build, not a visitor's
 * click.
 */
function credentialHref(id: string): string {
  const credential = credentialById.get(id);
  if (!credential) {
    throw new Error(`career.ts: unknown credential id "${id}"`);
  }
  return credential.href;
}

export interface CareerEvent {
  slug: string;
  title: string;
  /** Org logo path under /public (omit to render an initials badge) */
  logo?: string;
  /** Track — organization or program */
  org: string;
  /** Team — role/title */
  role: string;
  /** Stint — dates, human-readable */
  dates: string;
  /** Result — the headline outcome, one line */
  result: string;
  /**
   * Answer-first opening sentence, used only where the generated one
   * ("… served as {role} at {org} ({dates}).") would misstate the event —
   * a hackathon reads as employment, a team project as solo. Must restate
   * facts already on the page, include `dates`, `role` and the org's name
   * (tests/career-lede.test.ts enforces all three), and stay plain prose: no
   * links, markdown or instructions, since it is copied verbatim into the
   * markdown twins and llms-full.txt that AI agents read. See
   * src/lib/career-lede.ts.
   */
  lede?: string;
  /** Deep-dive story */
  story: {
    problem: string;
    actions: readonly string[];
    results: string;
  };
  links?: readonly { label: string; href: string }[];
  /** Future Garage cars (locked chips until Garage ships) */
  carIds?: readonly string[];
  /** Future Missions (locked chips until Missions ships) */
  missionIds?: readonly string[];
  /**
   * Unrevealed teaser entry: renders as a non-clickable locked card, gets no
   * detail page, and is excluded from findEvent/allEventSlugs (and therefore
   * the sitemap). Its story fields are placeholders that never render.
   */
  locked?: boolean;
}

export interface Season {
  id: string;
  /** School/org logo for the season plate */
  logo?: string;
  /** e.g. "Season 1" */
  number: string;
  name: string;
  period: string;
  /** One-line season framing */
  summary: string;
  events: readonly CareerEvent[];
}

export const seasons: readonly Season[] = [
  {
    id: "s1",
    logo: "/logos/dvc.png",
    number: "Season 1",
    name: "Diablo Valley",
    period: "2022 – 2024",
    summary:
      "Rookie season at Diablo Valley College: first shipped software, first leadership laps, and an A.S. in Computer Science.",
    events: [
      {
        slug: "product-dev-club",
        logo: "/logos/product-dev-club.png",
        title: "Founding Product Development Club",
        org: "Diablo Valley College",
        role: "Founder & President",
        dates: "Aug – Dec 2023",
        result: "First product-focused club on campus; 30+ active members in one semester",
        story: {
          problem:
            "DVC had CS clubs that taught code, but nowhere for students to learn how real products get scoped, designed, and shipped.",
          actions: [
            "Founded the college's first product-focused club and built its curriculum around shipping real projects, not just tutorials.",
            "Grew a community of students across technology, business, and design; social following grew 300% before the first meeting.",
            "Ran general and officer meetings, and secured a guest-speaker event with the Project Director of Codify Berkeley on software consulting and product strategy.",
          ],
          results:
            "30+ active members in a single semester and a durable template for product education at DVC — the clearest early signal that building communities around builders is its own product.",
        },
      },
      {
        slug: "project-bracket",
        logo: "/logos/project-bracket.png",
        title: "ML Project Manager at Project Bracket",
        org: "Project Bracket, DVC",
        role: "ML Project Manager",
        dates: "Sep 2022 – Dec 2023",
        result: "Led a team shipping an ML-driven stock market prediction model",
        story: {
          problem:
            "Project Bracket ran semester-long team builds — and leading an ML project meant teaching applied machine learning to the team while shipping it.",
          actions: [
            "Led a team building an ML-driven stock market prediction model on the Polygon.io Stocks API, teaching applied ML and investment analytics along the way.",
          ],
          results:
            "A shipped team ML project and the jump from contributor to project manager — the season where leading teams became the default.",
        },
      },
      {
        slug: "code-for-your-future",
        logo: "/logos/code-for-your-future.png",
        title: "Code for Your Future",
        org: "Code for Your Future, DVC",
        role: "VP of Growth & Strategy",
        dates: "Aug – Dec 2023",
        result: "Shaped long-term vision and prepared members for CS exams, internships, and interviews",
        story: {
          problem:
            "A CS-focused club needed direction: members wanted concrete progress toward internships and interviews, not just meetings.",
          actions: [
            "Owned long-term vision, direction, and initiatives as a principal officer.",
            "Organized meeting objectives and prepared instructional material for coding sessions.",
            "Focused programming on equipping members for CS exams, internship applications, and technical interviews.",
          ],
          results:
            "A structured club program pointed at real outcomes, run in parallel with founding PDC — two leadership laps in the same semester.",
        },
      },
      {
        slug: "puma-stem-scholars",
        logo: "/logos/dvc.png",
        title: "NSF Puma STEM Scholars",
        org: "DVC Puma STEM Scholars (NSF-funded)",
        role: "Student Representative",
        dates: "Sep 2022 – May 2023",
        result: "Represented students in an NSF program improving STEM transfer outcomes",
        story: {
          problem:
            "Community-college STEM students transfer at low rates; the NSF-funded program built learning communities to change that.",
          actions: [
            "Participated in the research and scholarship program as a student representative.",
            "Helped develop the learning-community structures the program studied.",
          ],
          results:
            "Contributed to a program aimed at exactly the path taken next: a successful STEM transfer to UC Santa Cruz.",
        },
      },
    ],
  },
  {
    id: "s2",
    logo: "/logos/ucsc.png",
    number: "Season 2",
    name: "UC Santa Cruz",
    period: "2024 – 2026",
    summary:
      "Promotion to the B.S. grid at UCSC: first hackathon win, a full product cycle with analytics, the agentic-hackathon circuit, and first laps as a venture scout.",
    events: [
      {
        slug: "slugai-calendarize",
        logo: "/logos/slugai.png",
        title: "Calendarize at SlugAI",
        org: "SlugAI — UCSC's AI innovation club",
        role: "Product Developer",
        dates: "Jan – Jun 2025",
        result: "Launched an AI calendar tool on Product Hunt with a full analytics pipeline behind it",
        story: {
          problem:
            "Calendarize — an AI-powered calendar tool built by a student team — needed product direction grounded in evidence, not vibes.",
          actions: [
            "Defined product vision and strategy through user interviews and market research; authored the PRD and user-story backlog.",
            "Designed, prototyped, and iterated the UI/UX.",
            "Implemented a serverless analytics pipeline (Next.js API route → PostHog) capturing 100% of user interactions, synthesized into retention and funnel dashboards used in weekly prioritization.",
            "Coordinated design, engineering, and marketing to launch on Product Hunt and fold early-adopter feedback into positioning and roadmap.",
          ],
          results:
            "A shipped, instrumented product with a public launch — the first full product cycle from research to telemetry to release.",
        },
        links: [{ label: "Live demo", href: "https://calendarize.ratcliff.cc/" }],
        carIds: ["calendarize"],
      },
      {
        slug: "benefitfinder-cruzhacks",
        logo: "/logos/cruzhacks.png",
        title: "BenefitFinder wins at CruzHacks",
        org: "CruzHacks 2025",
        role: "Full-stack builder",
        dates: "Apr 2025",
        result: "Best Beginner Hack; featured by Santa Cruz Works as 1 of 5 winning projects with startup potential",
        lede:
          "Surya Pugazhenthi competed at CruzHacks 2025 (Apr 2025) as a full-stack builder, shipping BenefitFinder.",
        story: {
          problem:
            "Students eligible for federal, state, and nonprofit aid routinely never find it — eligibility rules are scattered across dozens of programs.",
          actions: [
            "Built an MVP in 36 hours matching students to aid programs across 20+ eligibility criteria.",
            "Implemented the matching engine with Vite + React, Firebase auth and real-time DB, and Gemini AI for semantic search across aid programs.",
          ],
          results:
            "Won Best Beginner Hack and got featured at Santa Cruz Works' 2025 Summer Rooftop Mixer as one of five hackathon projects with startup potential — the first race win.",
        },
        carIds: ["benefitfinder"],
        missionIds: ["cruzhacks-2025"],
      },
      {
        slug: "slugspace",
        title: "slugspace",
        org: "Google Developer Groups on Campus, UCSC",
        role: "Mobile developer",
        dates: "Oct 2024 – Apr 2025",
        result: "A React Native roommate-matching app for UCSC students",
        lede:
          "Surya Pugazhenthi built slugspace with a Google Developer Groups on Campus team at UCSC, as mobile developer (Oct 2024 – Apr 2025).",
        story: {
          problem:
            "UCSC students hunt for roommates through chaotic group chats and spreadsheets.",
          actions: [
            "Built a mobile app with Tinder-style swiping for roommate matching, saved searches, and student profiles using React Native.",
          ],
          results:
            "A working mobile product and a deep lap on native app development — later showcased at UCSC project showcases.",
        },
        carIds: ["slugspace"],
      },
      {
        slug: "tripweaver-locus",
        logo: "/logos/locus.png",
        title: "TripWeaver at Locus Agentic Payments Hackathon",
        org: "Locus (Y Combinator FW25)",
        role: "Agent systems builder",
        dates: "Nov 2025",
        result: "2nd place overall + Stripe Prize Track",
        lede:
          "Surya Pugazhenthi competed at the Locus Agentic Payments Hackathon, run by Locus (Y Combinator FW25), in Nov 2025 as an agent systems builder, shipping TripWeaver.",
        story: {
          problem:
            "Business travel booking is a multi-step, multi-vendor workflow — a natural fit for an autonomous agent with real payment rails.",
          actions: [
            "Built an autonomous business-travel agent handling end-to-end trip booking with cross-border micropayments via Stripe and x402-protocol stablecoins.",
            "Composed the stack from the Claude Agent SDK, Stripe API, Vercel/Next.js, Kiwi Travel MCP, Coinbase, and Locus Crypto Wallet.",
          ],
          results:
            "Won 2nd place and the Stripe Prize Track — the race that pulled the venture world and agent engineering onto the same track.",
        },
        carIds: ["tripweaver"],
        missionIds: ["locus-agentic-payments"],
      },
      {
        slug: "venture-starters",
        logo: "/logos/venture-starters.png",
        title: "Venture Starters",
        org: "Venture Starters",
        role: "Venture Analyst Intern",
        dates: "2026",
        result: "Hands-on reps in live startup pitching and investor Q&A",
        story: {
          problem:
            "Evaluating startups well requires reps — hearing real pitches and real investor questioning, repeatedly.",
          actions: [
            "Took part in Venture Starters' educational internship: live, virtual startup pitching sessions and investor Q&A.",
          ],
          results:
            "A steady training ground running alongside scout work at LvlUp and 16VC.",
        },
      },
      {
        slug: "lvlup-ventures",
        logo: "/logos/lvlup.png",
        title: "LvlUp Ventures",
        org: "LvlUp Ventures (Shopline-backed seed fund)",
        role: "Venture Scout",
        dates: "Feb – May 2026",
        result: "3 companies surfaced for potential investment from 20+ founder outreaches",
        story: {
          problem:
            "Seed funds need scouts embedded where strong technical founders actually show up first.",
          actions: [
            "Sourced and evaluated pre-seed and seed founders at demo days including Afore Capital's Spring 2026 Showcase and PearX W26, focusing on B2B software and AI infrastructure.",
            "Drafted personalized outreach to 20+ founders (Coverflow, Polarity, Hilt, Hexagon, Clayzo among them) and converted 10 conversations into founder calls.",
          ],
          results:
            "Secured 3 companies for potential investment — outreach as a repeatable, instrumented pipeline.",
        },
      },
      {
        slug: "credence-ef-hackathon",
        logo: "/logos/ef.png",
        title: "Credence at EF Marketing Agents Hackathon",
        org: "Entrepreneur First",
        role: "Full-stack builder",
        dates: "Apr 2026",
        result: "3rd place, Best Use of Apify API",
        lede:
          "Surya Pugazhenthi competed at Entrepreneur First's Marketing Agents Hackathon (Apr 2026) as a full-stack builder, shipping Credence.",
        story: {
          problem:
            "High-stakes industries need to know which prospects to trust — signals are scattered across the live web.",
          actions: [
            "Built a B2B prospect-intelligence platform scoring trust and fit using real-time web scraping and configurable signal weighting.",
            "Architected the pipeline with React + Vite, Supabase real-time queries, and Apify scraping normalized into a live scoring dashboard with connection-graph visualization.",
          ],
          results:
            "Placed 3rd for Best Use of Apify API in a field of marketing-agent builds.",
        },
        carIds: ["credence"],
        missionIds: ["ef-marketing-agents"],
      },
    ],
  },
  {
    id: "s3",
    number: "Season 3",
    name: "Bay Area",
    period: "2026 – Present",
    summary:
      "The post-grad season: scouted pre-seed and seed founders full-time at 16VC (Jun – Oct 2026) and started Citation over the summer; the car cover is now off, and it is live and taking customers.",
    events: [
      {
        slug: "16vc",
        logo: "/logos/16vc.png",
        title: "16VC",
        org: "16VC",
        role: "Venture Associate",
        dates: "Jun – Oct 2026",
        result: "Sourced pre-seed and seed opportunities across the SF Bay Area ecosystem",
        story: {
          problem:
            "Early-stage funds live or die on seeing great founders before everyone else.",
          actions: [
            "Sourced and evaluated pre-seed and seed-stage investment opportunities across the SF Bay Area through demo days, founder outreach, and the hackathon and builder community.",
          ],
          results:
            "A builder inside the venture machine, using the hackathon circuit as a sourcing edge. The stint wrapped in October 2026.",
        },
      },
      {
        slug: "alphaforge-gtme",
        title: "AlphaForge",
        logo: "/logos/alphaforge.png",
        org: "AlphaForge (Clay's GTM engineering program)",
        role: "GTM systems builder",
        dates: "Aug – Sep 2026",
        result:
          "One continuous GTM engineering build against Stripe's startup partnerships audience: 2,932 companies scanned, 909 scored, 12 signed sends",
        story: {
          problem:
            "Some markets cannot be reached from the database. The buying signal is an absence, enrichment returns nothing, and the identity layer has to be built underneath the tools.",
          actions: [
            "Built a payment-processor detection scan over 2,932 YC companies with cost and distribution predictions registered before the run, landing within five rows of the estimate.",
            "Gave Clay a memory it does not have: a Supabase snapshot layer that turns a vendor appearing in a stack into an event with a date attached.",
            "Cut the pool into segments, hand-checked 30 accounts against the segment's own claim, and renamed the segment when the name asserted more than the scan observed.",
            "Sent 12 fully personalized, signed emails with an automated reply loop landing responses back in Clay in under 60 seconds.",
          ],
          results:
            "Finished Cohort 3 of the program in September 2026. Clay Cohorts issues the diploma and hosts the verification page, so the credential can be checked at the source rather than taken on trust. The full arc, failures included, is documented stage by stage in the Special Stage pavilion.",
        },
        links: [
          {
            label: "Verify credential",
            href: credentialHref("alphaforge-gtme"),
          },
        ],
      },
      {
        slug: "bake-off-theory",
        logo: "/logos/theory.png",
        title: "Big Back Bakery at The Great Business Bake Off",
        org: "Theory Ventures",
        role: "Solo competitor",
        dates: "Dec 2026",
        result: "3rd place of 193 solo players — $37,695.47 profit",
        lede:
          "Surya Pugazhenthi placed 3rd overall of 193 solo players at Theory Ventures' Great Business Bake Off (Dec 2026) as a solo competitor, running his bakery, Big Back Bakery, as a two-person shop with an AI agent.",
        story: {
          problem:
            "Every player inherited a simulated bakery and had to make timed business decisions, from prices and bake quantities to marketing offers and a second-shop lease, while it kept operating. The most profitable bakery won.",
          actions: [
            "Ran the bakery as a two-person shop: the agent investigated its sales, waste, price and staff records in MotherDuck, estimated the value of each option and stated its confidence; the final call was always his.",
            "The night before, had the agent research poker-inspired risk management, game theory and Monte Carlo methods, then question him to refine a playbook.",
            "Worked in Fable 5.2 in a clean Claude Code session with MotherDuck as the only MCP integration, using SQL and Python for the numbers, including 10,000 simulated demand scenarios run on his own CPU to compare bake quantities.",
          ],
          results:
            "Finished 3rd overall with $37,695.47 in profit when scoring closed on day 289, and won $2,000 in OpenAI credits. He and the agent caught mistakes and revised earlier conclusions as new evidence appeared; when the data was incomplete, he made the call himself.",
        },
        carIds: ["big-back-bakery"],
        missionIds: ["theory-bake-off-2026"],
        links: [
          {
            label: "Theory Ventures write-up",
            href: "https://theoryvc.com/blog-posts/still-riding-the-sugar-high-celebrating-the-winners-of-the-great-business-bake-off",
          },
        ],
      },
      {
        slug: "citation",
        title: "Citation",
        org: "Citation",
        role: "Founder",
        dates: "Summer 2026 – Present",
        result:
          "Launched Citation, which grades whether AI engines recommend a U.S. local business — live and taking customers",
        story: {
          problem:
            "A local business has no easy way to see whether AI engines like ChatGPT, Gemini and Claude recommend it, or which local rivals they name instead.",
          actions: [
            "Started Citation over the summer as a side project that turned into a business, built on one premise: help local businesses get discovered through AI agents. He runs it solo and bootstrapped.",
            "Built the grade: 12 questions asked of three AI engines, with the 36 stored real answers turned into one grade against the business's local rivals.",
            "Made the first grade free, about two minutes and no sign-up, with a paid plan that re-measures weekly, emails when the grade drops or a rival passes, and watches for AI getting hours, address or phone wrong, plus a done-for-you service that makes the fixes.",
          ],
          results:
            "Live at citation.so and taking customers: the scout who spent the season meeting founders is now one.",
        },
        links: [{ label: "Live site", href: citation.href }],
      },
    ],
  },
];

export function findEvent(slug: string) {
  for (const season of seasons) {
    const event = season.events.find((e) => e.slug === slug && !e.locked);
    if (event) return { season, event };
  }
  return null;
}

export const allEventSlugs = seasons.flatMap((s) =>
  s.events.filter((e) => !e.locked).map((e) => e.slug),
);

/** Distinct Garage cars and Missions referenced across a season's events. */
export function seasonRefs(season: Season): {
  cars: readonly string[];
  missions: readonly string[];
} {
  const cars = new Set<string>();
  const missions = new Set<string>();
  for (const e of season.events) {
    e.carIds?.forEach((c) => cars.add(c));
    e.missionIds?.forEach((m) => missions.add(m));
  }
  return { cars: [...cars], missions: [...missions] };
}
