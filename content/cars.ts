import type { LiveryId } from "./liveries";

/**
 * Garage content: projects as cars.
 * - hero: has (or will have this sprint) a 3D model
 * - silhouette: browsable specs, greyed thumbnail, "3D model in production"
 * - locked: stealth project — no specs, "coming soon" only
 */
export type CarStatus = "hero" | "silhouette" | "locked";

export type CarClass =
  | "GT1 Hackathon Special"
  | "Production Class"
  | "Concept Car"
  | "Classic";

export interface Car {
  id: string;
  /** Project name — the "make/model" */
  name: string;
  /** Inspired-by chassis, e.g. "F1 GTR Longtail–inspired" (undefined while unrevealed) */
  chassis?: string;
  carClass?: CarClass;
  status: CarStatus;
  livery: LiveryId;
  /** One-line description */
  tagline?: string;
  /** Performance — impact metrics */
  performance?: readonly string[];
  /** Drivetrain — tech stack */
  drivetrain?: readonly string[];
  /** Lap record — headline result / live status */
  lapRecord?: string;
  /** Year/period raced */
  raced?: string;
  links?: readonly { label: string; href: string }[];
  /** Career event slug for "View Replay" */
  careerEventSlug?: string;
  /** Mission id if born at a competition */
  missionId?: string;
  team?: readonly { name: string; role: string }[];
  media?: {
    video?: { src: string; poster?: string; note?: string };
    deck?: { src: string; label: string };
    photos?: readonly { src: string; caption: string }[];
  };
  /** glTF model path once the Blender model lands */
  modelPath?: string;
  /** Attribution for third-party 3D models (CC-BY etc.) — rendered under the 3D scene */
  modelCredit?: {
    title: string;
    author: string;
    /** e.g. "Sketchfab" */
    source: string;
    url: string;
    /** e.g. "CC BY 4.0" */
    license: string;
    licenseUrl?: string;
  };
}

export const cars: readonly Car[] = [
  {
    id: "nodegent",
    name: "Nodegent",
    chassis: "Porsche 911 Carrera 4S (993)",
    carClass: "Production Class",
    status: "hero",
    livery: "rothmans",
    tagline:
      "AI-powered student dashboard for UCSC — your campus in one desktop.",
    performance: [
      "Replaces 4–6 daily tools (Canvas, MyUCSC, Google Calendar, campus sites) with one dashboard",
      "Saves the 30–60 min/day students burn on context-switching",
      "Full audit log + instant revoke on every AI action",
      "Built across 8 one-week scrum sprints as a 4-person team",
    ],
    drivetrain: [
      "Next.js",
      "Convex",
      "Clerk",
      "Canvas API",
      "Google Calendar API",
      "Groq LLM (server-side)",
      "Playwright",
    ],
    lapRecord: "Live at nodegent.app — CSE 115A, Spring 2026",
    raced: "Spring 2026",
    links: [
      { label: "Live demo", href: "https://nodegent.app" },
      { label: "View code", href: "https://github.com/Nxver-GitHub/Nodegent" },
    ],
    team: [
      { name: "Surya Pugazhenthi", role: "Product Owner & Lead Developer" },
      { name: "Rafe Abdulali", role: "Developer" },
      { name: "Josh Parra", role: "Developer" },
      { name: "Niserg Desai", role: "Developer" },
    ],
    media: {
      video: {
        src: "/projects/nodegent/demo-2.5x.mp4",
        poster: "/projects/nodegent/demo-poster.jpg",
        note: "Demo shown at 2.5× speed",
      },
      deck: {
        src: "/projects/nodegent/nodegent-final-presentation.pptx",
        label: "Final presentation deck",
      },
    },
    modelPath: "/models/nodegent.glb",
    modelCredit: {
      title: "1996 Porsche 993 Carrera 4S",
      author: "s0h1o9b",
      source: "Sketchfab",
      url: "https://sketchfab.com/3d-models/1996-porsche-993-carrera-4s-5d90416b06854a369e566d3fa286c692",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: "tripweaver",
    name: "TripWeaver",
    chassis: "McLaren F1 LM",
    carClass: "GT1 Hackathon Special",
    status: "hero",
    livery: "marlboro",
    tagline:
      "Autonomous business-travel agent with real payment rails.",
    performance: [
      "End-to-end trip booking handled by an autonomous agent",
      "Cross-border micropayments via Stripe + x402-protocol stablecoins",
      "2nd place overall + Stripe Prize Track at a YC-company hackathon",
    ],
    drivetrain: [
      "Claude Agent SDK",
      "Stripe API",
      "Next.js / Vercel",
      "Kiwi Travel MCP",
      "Coinbase",
      "Locus Crypto Wallet",
    ],
    lapRecord: "2nd overall + Stripe Prize — Locus Agentic Payments, Nov 2025",
    raced: "Nov 2025",
    careerEventSlug: "tripweaver-locus",
    missionId: "locus-agentic-payments",
    modelPath: "/models/tripweaver.glb",
    modelCredit: {
      title: "McLaren F1LM – Low Poly",
      author: "Ajay Gawde",
      source: "Sketchfab",
      url: "https://sketchfab.com/3d-models/mclaren-f1lm-low-poly-ed54b4bab2cc4d31a13a2fce89d8e9e2",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: "credence",
    name: "Credence",
    chassis: "Mercedes-Benz CLK GTR",
    carClass: "GT1 Hackathon Special",
    status: "hero",
    livery: "west",
    tagline:
      "B2B prospect intelligence scoring trust and fit from the live web.",
    performance: [
      "Real-time web scraping normalized into a live scoring dashboard",
      "Configurable signal weighting across high-stakes industries",
      "Connection-graph visualization of prospect networks",
    ],
    drivetrain: ["React + Vite", "Supabase", "Apify"],
    lapRecord: "3rd place, Best Use of Apify API — EF Hackathon, Apr 2026",
    raced: "Apr 2026",
    careerEventSlug: "credence-ef-hackathon",
    missionId: "ef-marketing-agents",
    modelPath: "/models/credence.glb",
    modelCredit: {
      title: "TOON: Mercedez Benz CLK GTR",
      author: "LePoint_BAT",
      source: "Sketchfab",
      url: "https://sketchfab.com/3d-models/toon-mercedez-benz-clk-gtr-004f277bc51e432d81770a3d348c8d98",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: "benefitfinder",
    name: "BenefitFinder",
    chassis: "Nissan Skyline GT-R (R32)",
    carClass: "GT1 Hackathon Special",
    status: "hero",
    livery: "calsonic",
    tagline:
      "Matches students to aid programs they'd never find on their own.",
    performance: [
      "Matching across 20+ eligibility criteria, built in 36 hours",
      "Gemini AI semantic search across federal, state, and nonprofit programs",
      "Featured by Santa Cruz Works as 1 of 5 projects with startup potential",
    ],
    drivetrain: ["Vite + React", "Firebase", "Gemini AI"],
    lapRecord: "Best Beginner Hack — CruzHacks, Apr 2025",
    raced: "Apr 2025",
    careerEventSlug: "benefitfinder-cruzhacks",
    missionId: "cruzhacks-2025",
    modelPath: "/models/benefitfinder.glb",
    modelCredit: {
      title: "Nissan Skyline R32 GTR",
      author: "Blue3D",
      source: "Sketchfab",
      url: "https://sketchfab.com/3d-models/nissan-skyline-r32-gtr-e2a16f567a7e4d0ab99c0bd6460ba396",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: "calendarize",
    name: "Calendarize",
    chassis: "Lancia Delta HF Integrale Evo II",
    carClass: "Production Class",
    status: "hero",
    livery: "leyton",
    tagline: "AI-powered calendar tool, launched on Product Hunt.",
    performance: [
      "Serverless analytics pipeline capturing 100% of user interactions",
      "Retention & funnel dashboards drove weekly prioritization",
      "Public Product Hunt launch with early-adopter feedback loop",
    ],
    drivetrain: ["Next.js", "PostHog", "Product research → PRD → launch"],
    lapRecord: "Shipped — Product Hunt launch, Spring 2025",
    raced: "Jan – Jun 2025",
    links: [{ label: "Live demo", href: "https://calendarize.ratcliff.cc/" }],
    careerEventSlug: "slugai-calendarize",
    modelPath: "/models/calendarize.glb",
    modelCredit: {
      title: "FREE Lancia Delta HF Integrale evo 2",
      author: "TARANTULA",
      source: "Sketchfab",
      url: "https://sketchfab.com/3d-models/free-lancia-delta-hf-integrale-evo-2-85614131e0dc4613a948472aaa935fc7",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: "clientsight",
    name: "ClientSight",
    carClass: "GT1 Hackathon Special",
    status: "silhouette",
    livery: "warsteiner",
    tagline:
      "Eye-tracking reveals where users actually look; AI optimizes components around real attention.",
    performance: [
      "Attention patterns from eye-tracking, not click heatmaps",
      "AI generates and optimizes components to boost retention & engagement",
      "1st place ($500) at SlugAI's tech startup pitch competition",
    ],
    drivetrain: ["Eye-tracking", "AI component generation"],
    lapRecord: "1st place — SlugAI Pitch Competition, Feb 2025",
    raced: "Feb 2025",
    missionId: "slugai-pitch-2025",
    team: [
      { name: "Surya Pugazhenthi", role: "Co-founder" },
      { name: "Glenn-Grant Richards", role: "Co-founder" },
      { name: "Jaisuraj Kaleeswaran", role: "Co-founder" },
    ],
  },
  {
    id: "slugspace",
    name: "slugspace",
    carClass: "Concept Car",
    status: "silhouette",
    livery: "redbull",
    tagline: "Tinder-style roommate matching for UCSC students.",
    performance: [
      "Swipe-based matching with saved searches and student profiles",
      "Shown at UCSC project showcases",
    ],
    drivetrain: ["React Native", "Mobile app development"],
    lapRecord: "Working prototype — 2024–25 season",
    raced: "Oct 2024 – Apr 2025",
    links: [
      {
        label: "View code",
        href: "https://github.com/Nxver-GitHub/Roommate-Finder-GDG",
      },
    ],
    careerEventSlug: "slugspace",
  },
  {
    id: "racing-portfolio",
    name: "Surya Racing Portfolio",
    chassis: "GT2 menu system–inspired",
    carClass: "Production Class",
    status: "silhouette",
    livery: "gulf",
    tagline:
      "This very site — a Gran Turismo–styled portfolio you can drive. You're sitting in it.",
    performance: [
      "Seven pavilions on a GT2-style world map, from a 3D garage to an AI café terminal",
      "Baked-lighting café museum and inspectable hero cars in React Three Fiber",
      "GT2 boot sequence, CRT screen effect, and a live sound engine",
      "CSP-enforced, SEO-tuned, shipped to production",
    ],
    drivetrain: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "Tailwind v4",
      "Blender",
      "OpenNext",
      "Cloudflare Workers",
    ],
    lapRecord: "Live now — you're driving it",
    raced: "2026 – Present",
    links: [
      {
        label: "View code",
        href: "https://github.com/Nxver-GitHub/surya-portfolio",
      },
    ],
  },
  {
    id: "big-back-bakery",
    name: "Big Back Bakery",
    carClass: "GT1 Hackathon Special",
    status: "silhouette",
    livery: "jager",
    tagline:
      "A two-person bakery: an AI agent that investigates the books and prices the odds, and the human who makes the call.",
    performance: [
      "3rd place of 193 solo players at Theory Ventures' Great Business Bake Off",
      "$37,695.47 profit when scoring closed on day 289",
      "10,000 simulated demand scenarios run locally to compare bake quantities",
      "$2,000 in OpenAI credits",
    ],
    drivetrain: [
      "Fable 5.2 in Claude Code",
      "MotherDuck",
      "DuckDB",
      "Python",
      "SQL",
      "Monte Carlo simulation",
    ],
    lapRecord: "3rd of 193 — The Great Business Bake Off, Dec 2026",
    raced: "Dec 2026",
    links: [
      {
        label: "View code",
        href: "https://github.com/Nxver-GitHub/Bake-Off-Hack",
      },
      {
        label: "Theory Ventures write-up",
        href: "https://theoryvc.com/blog-posts/still-riding-the-sugar-high-celebrating-the-winners-of-the-great-business-bake-off",
      },
    ],
    careerEventSlug: "bake-off-theory",
    missionId: "theory-bake-off-2026",
  },
  // Garage-only by the owner's call: it did not place, so it has no Mission
  // card (Missions are podiums only), no Career event and no licence evidence.
  {
    id: "exchangent",
    name: "Exchangent",
    carClass: "GT1 Hackathon Special",
    status: "silhouette",
    livery: "martini",
    tagline:
      "An agent-to-agent marketplace: a buyer's agent and sellers' agents negotiate the deal, and a person approves only the payment.",
    performance: [
      "Buyer and seller agents trade offers and counters on their own, demoed in ChatGPT and Claude",
      "Two MCP servers with 34 tools, so any AI platform with connectors can buy or sell",
      "Rules enforced on the server, so an agent cannot move money without a person's approval",
    ],
    drivetrain: [
      "MCP",
      "Manufact",
      "Inkbox agent-to-agent messaging",
      "Stripe Checkout",
      "InsForge",
    ],
    lapRecord:
      "Working demo, built in two days at Y Combinator's Make Something Agents Want hackathon, Oct 2026",
    raced: "Oct 2026",
    links: [
      { label: "View code", href: "https://github.com/jaximus808/Exchangent" },
      { label: "Try it", href: "https://web-five-jet-34.vercel.app/" },
      {
        label: "Watch the demo",
        href: "https://www.youtube.com/watch?v=TeSanVY8MK8",
      },
      {
        label: "Hackathon page",
        href: "https://events.ycombinator.com/MakeSomethingAgentsWant",
      },
    ],
    team: [
      { name: "Surya Pugazhenthi", role: "Co-builder" },
      { name: "Jaxon Poentis", role: "Co-builder" },
    ],
  },
  {
    id: "stealth",
    name: "???",
    status: "locked",
    livery: "west",
  },
];

export const carById = new Map(cars.map((c) => [c.id, c]));

/**
 * Cars that get their own /garage/<id> spec-sheet page: hero + silhouette.
 * The locked stealth entry never gets a URL — a path would leak that it exists.
 */
export const detailCars: readonly Car[] = cars.filter(
  (c) => c.status !== "locked",
);

/** The crawlable, server-rendered page for one project. */
export function carPath(id: string): string {
  return `/garage/${id}`;
}

/**
 * Where a link to a car should go from elsewhere on the site: its spec-sheet
 * page, or — for the locked entry, which has none — its bay in the 3D Garage.
 */
export function carHref(car: Car): string {
  return car.status === "locked" ? `/garage?car=${car.id}` : carPath(car.id);
}
export const garageCarIds = new Set(
  cars.filter((c) => c.status !== "locked").map((c) => c.id),
);
