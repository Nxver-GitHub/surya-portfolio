/**
 * Site update log, newest release first. Surfaced by the VERSION plate in the
 * home footer (VersionLog). `changelog[0].version` is the site's displayed
 * version — bump it here and add an entry when shipping a visitor-visible
 * feature. Keep change lines short (one line each) and in plain English.
 */
export interface ChangelogEntry {
  readonly version: string;
  readonly date: string;
  readonly changes: readonly string[];
}

export const changelog: readonly ChangelogEntry[] = [
  {
    version: "2.0",
    date: "December 2026",
    changes: [
      "The car cover is off: Surya is now Founder, Citation, and Citation is live at citation.so",
      "Career: the locked Season 3 entry is revealed as Citation, Summer 2026 – Present",
      "Ask the café terminal what Surya is working on: the Citation advert now says out now",
      "Online Lobby: open to Citation customers and partners, with a direct link to citation.so and a new intro-call booking page",
      "Missions and Career: The Great Business Bake Off, 3rd place of 193 solo players",
      "Garage: two new bays, Big Back Bakery and Exchangent",
      "Driver Profile: the résumé is updated to December 2026",
    ],
  },
  {
    version: "1.9",
    date: "September 2026",
    changes: [
      "New Rally license tier in the License Center — the go-to-market engineering ladder",
      "Special Stage: the AlphaForge credential is now verifiable, straight from Clay Cohorts' own page",
      "Career: the AlphaForge stint is finished and closed out at September 2026",
    ],
  },
  {
    version: "1.8",
    date: "September 2026",
    changes: [
      "Sound Select: a music deck on the bottom of every screen — three PS1-era jungle tracks by elevchyt, press play",
      "Menu tones now tick on every cursor move; locked doors buzz",
      "Leave the World Map idle and the intro montage takes over",
      "Options changes save to Memory Card (1) — do not remove",
      "CRT: new Full setting with scanlines and grille; Subtle stays the default",
    ],
  },
  {
    version: "1.7",
    date: "September 2026",
    changes: [
      "New pavilion: Special Stage — go-to-market engineering case studies, run as a rally",
      "Reason Codes: the thesis stage above the Special Stage",
      "Original-console redesign: midnight navy, stamped steel, and the SP enamel mark across the whole frontend",
      "Driver card rebuilt; the intro clock now keeps real time",
      "Accessibility pass across every pavilion",
    ],
  },
  {
    version: "1.6",
    date: "August 2026",
    changes: [
      "Ask the café terminal what's coming next",
    ],
  },
  {
    version: "1.5",
    date: "July 2026",
    changes: [
      "Race stewards now monitor scrutineering — inspect the paddock at your own risk",
      "Online Lobby: honest membership — 16VC active, the rest marked former",
    ],
  },
  {
    version: "1.4",
    date: "July 2026",
    changes: [
      "Controller mode: tap an arrow key anywhere — D-pad selection, Enter to confirm, Backspace to go back",
      "GT2 screen wipes between pavilions — forward slides left, back slides right",
      "NOW LOADING screens with rotating tips on the 3D routes",
    ],
  },
  {
    version: "1.3",
    date: "July 2026",
    changes: [
      "License Center rebuilt as a trophy wall — every medal is one line linking into the work that earned it",
      "Garage spec sheets now wear their earned licenses",
      "This site joins its own dealership: Class IB (WebGL / Three.js) earned, evidence — the car you're driving",
    ],
  },
  {
    version: "1.2",
    date: "July 2026",
    changes: [
      "Book a call: Calendly office hours in the Online Lobby, from the café terminal, and via the Garage's new open bay",
      "Garage: an empty dealer slot invites collaborating on the next project",
    ],
  },
  {
    version: "1.1",
    date: "July 2026",
    changes: [
      "Scapes: first real photo roll — fourteen Cars frames, from SpeedVegas to Monterey Car Week to the Singapore GP",
      "GT Café origin revealed: inspired by Motoring Coffee, SF — see the note on the café page, or ask the terminal",
      "New profile photo across the site, license-card style",
    ],
  },
  {
    version: "1.0",
    date: "July 2026",
    changes: [
      "World map opens with all seven pavilions",
      "Garage: hero cars in 3D with full spec sheets",
      "Career: three seasons of events and results",
      "License Center and Missions, backed by evidence",
      "GT Café: 3D exhibit room, menu books, and a guest terminal",
      "Scapes darkroom ready for the first photo roll",
      "GT2-style boot intro with a press-start gate",
      "CRT screen effect and sound engine — see Options",
    ],
  },
];

export const siteVersion = changelog[0].version;
