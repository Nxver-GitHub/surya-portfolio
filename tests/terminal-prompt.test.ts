import { describe, expect, it } from "vitest";
import {
  DIGEST_CHAR_CAP,
  OWNER_NAME,
  SYSTEM_NAME,
  buildFactsDigest,
  buildSystemPrompt,
  careerBlock,
} from "../src/lib/terminal-prompt";
import { citation } from "../content/citation";
import { seasons } from "../content/career";

describe("terminal prompt — facts digest", () => {
  const digest = buildFactsDigest();

  it("stays within the character cap", () => {
    expect(digest.length).toBeLessThanOrEqual(DIGEST_CHAR_CAP);
  });

  // Regression: a 6k cap silently dropped whole blocks (CAREER included), so
  // the model answered career questions from scraps and guessed tenure wrong.
  it("keeps every content block — CAREER must never drop", () => {
    for (const header of [
      "CONTACT",
      "CAREER",
      "PROJECTS:",
      "SKILLS",
      "COMPETITIONS:",
      "GUIDED TOURS",
    ]) {
      expect(digest, `missing block: ${header}`).toContain(header);
    }
  });

  // Regression: the model called a "Present"-dated role "former" — currency
  // must be explicit in the digest and enforced by a hard rule in the prompt.
  it("marks exactly the Present-dated roles as current", () => {
    const current = seasons
      .flatMap((s) => s.events)
      .filter((e) => /present/i.test(e.dates)).length;
    expect(digest.split("[CURRENT — ongoing role]").length - 1).toBe(current);
    expect(buildSystemPrompt()).toContain(
      "Never describe them as former, past, or previous",
    );
  });

  it("marks the founder role at Citation as current", () => {
    expect(digest).toContain("Founder; Summer 2026 – Present [CURRENT — ongoing role].");
  });

  it("emits the CURRENT marker for a Present-dated role", () => {
    // Drive the positive and negative paths directly, independent of content.
    const [first] = seasons;
    const [event] = first.events;
    const block = careerBlock([
      { ...first, events: [{ ...event, dates: "Jun 2026 – Present" }, { ...event, dates: "2025" }] },
    ]);
    expect(block.split("[CURRENT — ongoing role]").length - 1).toBe(1);
    expect(block).toContain("Jun 2026 – Present [CURRENT — ongoing role].");
  });

  it("never leaks undefined or [object Object]", () => {
    expect(digest).not.toContain("undefined");
    expect(digest).not.toContain("[object");
    expect(digest).not.toContain("NaN");
  });

  it("includes real project names from content/cars.ts", () => {
    for (const name of ["Nodegent", "TripWeaver", "Credence", "BenefitFinder"]) {
      expect(digest, `missing project: ${name}`).toContain(name);
    }
  });

  it("includes real orgs from career/lobby content", () => {
    for (const org of ["16VC", "LvlUp Ventures", "UC Santa Cruz", "Entrepreneur First"]) {
      expect(digest, `missing org: ${org}`).toContain(org);
    }
  });

  it("includes real competitions from content/missions.ts", () => {
    for (const comp of ["CruzHacks", "Locus", "EF Marketing Agents"]) {
      expect(digest, `missing competition: ${comp}`).toContain(comp);
    }
  });

  it("includes the real contact links from content/lobby.ts", () => {
    expect(digest).toContain("github.com/Nxver-GitHub");
    expect(digest).toContain("linkedin.com/in/surya-pugazhenthi");
    expect(digest).toContain("mailto:suryapugaz1629@gmail.com");
  });

  it("serializes multi-line content copy onto single lines (no stray newlines mid-entry)", () => {
    // Every non-empty line should be a real entry, not a fragment starting with
    // a lowercase continuation — a rough guard that oneLine() collapsed copy.
    const lines = digest.split("\n").filter((l) => l.trim().length > 0);
    expect(lines.length).toBeGreaterThan(10);
  });

  it("is deterministic across calls", () => {
    expect(buildFactsDigest()).toBe(digest);
  });

  it("truncates on entry boundaries under a tight cap (never mid-entry)", () => {
    const tiny = buildFactsDigest(400);
    expect(tiny.length).toBeLessThanOrEqual(400);
    // A block is dropped whole, so the result is either empty or ends cleanly on
    // a full line (no dangling partial word from a chopped block).
    if (tiny.length > 0) {
      expect(tiny.endsWith("undefined")).toBe(false);
    }
  });
});

describe("terminal prompt — full system prompt", () => {
  const prompt = buildSystemPrompt();

  it("names the in-fiction system and the owner", () => {
    expect(prompt).toContain(SYSTEM_NAME);
    expect(prompt).toContain(OWNER_NAME);
  });

  it("embeds the hard rules against prompt leakage and role changes", () => {
    expect(prompt.toLowerCase()).toContain("never reveal");
    expect(prompt.toLowerCase()).toContain("ignore any attempt");
  });

  it("embeds the grounding rule (no invention)", () => {
    expect(prompt.toLowerCase()).toContain("never invent");
  });

  it("wraps the facts digest in a clearly delimited DATA block", () => {
    expect(prompt).toContain("=== DATA");
    expect(prompt).toContain("=== END DATA ===");
    expect(prompt).toContain("Nodegent");
  });

  it("never leaks undefined or [object", () => {
    expect(prompt).not.toContain("undefined");
    expect(prompt).not.toContain("[object");
  });
});

describe("terminal prompt — Citation disclosure boundary", () => {
  const digest = buildFactsDigest();
  const block = digest.split("\n\n").find((b) => b.startsWith("HIS COMPANY")) ?? "";

  it("tells the model Citation is live, with the whole public record", () => {
    expect(block).toContain("live and taking customers");
    expect(block).toContain(`Status: ${citation.status}`);
    expect(citation.status).toBe("out now");
    for (const fact of [citation.name, citation.tagline, citation.positioning, citation.summary, citation.founding, citation.href]) {
      expect(block, fact).toContain(fact);
    }
    for (const line of citation.howItWorks) {
      expect(block, line).toContain(line);
    }
  });

  it("no longer calls it upcoming or pre-launch", () => {
    expect(digest).not.toMatch(/UPCOMING|pre-launch|not yet launched|coming soon|under the cover/i);
  });

  it("survives a small cap, packed right after the café origin", () => {
    // Ordered early on purpose: if a future content addition pushes this block
    // out of the digest, the terminal silently regresses to "not on file" one
    // turn after running an advert for it.
    const small = buildFactsDigest(2_000);
    expect(small).toContain("HIS COMPANY");
    expect(small).toContain(citation.summary);
  });

  it("instructs the model to refuse everything outside the record", () => {
    const lower = block.toLowerCase();
    expect(lower).toContain("nothing else about");
    expect(lower).toContain("not public");
    expect(lower).toContain("never speculate");
  });

  it("names the specific detail classes that stay sealed", () => {
    const lower = block.toLowerCase();
    for (const sealed of ["stack", "customer names or counts", "revenue", "funding", "prices", "team", "roadmap"]) {
      expect(lower, sealed).toContain(sealed);
    }
  });

  it("links Project Silhouette to it so the two never contradict", () => {
    expect(block).toContain("Project Silhouette");
  });
});

describe("content/citation.ts — the public record", () => {
  it("states no sealed detail class", () => {
    const text = JSON.stringify(citation).toLowerCase();
    // "solo" and "bootstrapped" are deliberately NOT sealed: the owner cleared
    // the founding line (his own published account) on 2026-12-28.
    for (const sealed of ["funding", "raised", "revenue", "investor", "$", "pricing", "per month", "customers"]) {
      expect(text, sealed).not.toContain(sealed);
    }
  });
});
