import { describe, expect, it } from "vitest";
import { findEvent, seasons, type CareerEvent } from "../content/career";
import { careerLede } from "../src/lib/career-lede";
import { markdownForPath } from "../src/lib/agent-docs/pages";
import { llmsFullTxt } from "../src/lib/agent-docs/llms";

const events: readonly CareerEvent[] = seasons.flatMap((s) => s.events.filter((e) => !e.locked));

describe("career page ledes", () => {
  it.each(events.map((e) => [e.slug, e] as const))("%s leads with who, when and the result", (_slug, event) => {
    const lede = careerLede(event);
    expect(lede.startsWith("Surya Pugazhenthi ")).toBe(true);
    expect(lede).toContain(event.dates);
    expect(lede).toContain(`Result: ${event.result}`);
    expect(lede.endsWith(".")).toBe(true);
  });

  it("never doubles brackets when the org already ends in one", () => {
    for (const e of events) expect(careerLede(e)).not.toMatch(/\) \(/);
    expect(careerLede(findEvent("lvlup-ventures")!.event)).toContain(
      "at LvlUp Ventures (Shopline-backed seed fund), Feb – May 2026.",
    );
  });

  it("uses the present tense only for stints still running", () => {
    const templated = events.filter((x) => !x.lede);
    expect(templated.some((e) => !/present/i.test(e.dates))).toBe(true);
    const vc = findEvent("16vc")!.event;
    expect(careerLede(vc)).toContain("served as Venture Associate at 16VC (Jun – Oct 2026).");
    // No real stint is running today, so exercise the present branch directly.
    expect(careerLede({ ...vc, dates: "Jun 2026 – Present" })).toContain(
      "serves as Venture Associate at 16VC (Jun 2026 – Present).",
    );
    for (const e of templated) {
      const current = /present/i.test(e.dates);
      expect(careerLede(e)).toContain(current ? " serves as " : " served as ");
    }
  });

  it("overrides restate the page's dates and never the generated employment phrasing", () => {
    const overridden = events.filter((e) => e.lede);
    expect(overridden.map((e) => e.slug).sort()).toEqual(
      ["bake-off-theory", "benefitfinder-cruzhacks", "credence-ef-hackathon", "slugspace", "tripweaver-locus"],
    );
    for (const e of overridden) {
      const lede = e.lede!.toLowerCase();
      expect(e.lede).toContain(e.dates);
      expect(e.lede).not.toMatch(/served as/);
      // Retyped facts can drift: if `role` or `org` is edited, the override
      // must be edited with it.
      expect(lede, `${e.slug} role`).toContain(e.role.toLowerCase());
      const orgName = e.org.split(/[,(]/)[0].trim().toLowerCase();
      expect(lede, `${e.slug} org`).toContain(orgName);
    }
  });

  it("matches the approved wording for the flagged page", () => {
    expect(careerLede(findEvent("code-for-your-future")!.event)).toBe(
      "Surya Pugazhenthi served as VP of Growth & Strategy at Code for Your Future, DVC (Aug – Dec 2023). Result: Shaped long-term vision and prepared members for CS exams, internships, and interviews.",
    );
  });

  it("records slugspace as a GDG team project, not independent", () => {
    const { event } = findEvent("slugspace")!;
    expect(event.org).toBe("Google Developer Groups on Campus, UCSC");
    expect(careerLede(event)).toContain("Google Developer Groups on Campus team");
    expect(JSON.stringify(seasons)).not.toContain("Independent, UCSC");
  });

  it("reaches the markdown twin and llms-full.txt", () => {
    for (const e of events) {
      const md = markdownForPath(`/career/${e.slug}`)!;
      expect(md.split("\n\n")[1]).toBe(careerLede(e));
    }
    expect(llmsFullTxt()).toContain(careerLede(findEvent("16vc")!.event));
  });
});
