import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  allEventSlugs,
  findEvent,
  seasons,
} from "../content/career";
import { liveries } from "../content/liveries";
import { openCount, pavilions } from "../content/pavilions";

const PUBLIC_DIR = join(__dirname, "..", "public");

describe("pavilions", () => {
  it("has all eight pavilions with unique slugs", () => {
    expect(pavilions).toHaveLength(8);
    const slugs = pavilions.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("keeps map coordinates inside the canvas", () => {
    for (const p of pavilions) {
      expect(p.map.x).toBeGreaterThan(0);
      expect(p.map.x).toBeLessThan(100);
      expect(p.map.y).toBeGreaterThan(0);
      expect(p.map.y).toBeLessThan(100);
    }
  });

  it("references only defined liveries", () => {
    for (const p of pavilions) {
      expect(liveries[p.livery]).toBeDefined();
    }
  });

  it("counts open pavilions correctly", () => {
    expect(openCount).toBe(
      pavilions.filter((p) => p.status === "open").length,
    );
    expect(openCount).toBeGreaterThanOrEqual(1);
  });

  it("opens every pavilion, Scapes included (the map reads 8/8)", () => {
    expect(pavilions.find((p) => p.id === "scapes")?.status).toBe("open");
    expect(openCount).toBe(pavilions.length);
  });
});

describe("career content", () => {
  it("has unique event slugs across all seasons", () => {
    expect(new Set(allEventSlugs).size).toBe(allEventSlugs.length);
    expect(allEventSlugs.length).toBeGreaterThan(0);
  });

  it("resolves every slug through findEvent", () => {
    for (const slug of allEventSlugs) {
      const found = findEvent(slug);
      expect(found).not.toBeNull();
      expect(found?.event.slug).toBe(slug);
    }
    expect(findEvent("does-not-exist")).toBeNull();
  });

  it("gives every event the required GT2 fields and a full story", () => {
    for (const season of seasons) {
      for (const e of season.events) {
        expect(e.title).toBeTruthy();
        expect(e.org).toBeTruthy();
        expect(e.role).toBeTruthy();
        expect(e.dates).toBeTruthy();
        expect(e.result).toBeTruthy();
        expect(e.story.problem).toBeTruthy();
        expect(e.story.actions.length).toBeGreaterThan(0);
        expect(e.story.results).toBeTruthy();
      }
    }
  });

  it("points every logo path at a real file in public/", () => {
    const logoPaths = [
      ...seasons.map((s) => s.logo),
      ...seasons.flatMap((s) => s.events.map((e) => e.logo)),
    ].filter((l): l is string => Boolean(l));
    expect(logoPaths.length).toBeGreaterThan(0);
    for (const logo of logoPaths) {
      expect(existsSync(join(PUBLIC_DIR, logo)), `${logo} missing`).toBe(true);
    }
  });

  it("uses only external https links", () => {
    for (const season of seasons) {
      for (const e of season.events) {
        for (const link of e.links ?? []) {
          expect(link.href).toMatch(/^https:\/\//);
        }
      }
    }
  });

  // Owner decision 2026-12-28: the locked "Project Silhouette" placeholder is
  // revealed as Citation. The placeholder slug never had a page, so nothing
  // public pointed at it.
  it("reveals Citation as an unlocked, current Season 3 event", () => {
    const found = findEvent("citation");
    expect(found?.season.id).toBe("s3");
    expect(found?.event).toMatchObject({
      title: "Citation",
      org: "Citation",
      role: "Founder",
      dates: "Summer 2026 – Present",
    });
    expect(found?.event.locked).toBeUndefined();
    expect(found?.event.links).toEqual([{ label: "Live site", href: "https://citation.so" }]);
    expect(allEventSlugs).toContain("citation");
  });

  it("leaves no trace of the Project Silhouette placeholder", () => {
    expect(findEvent("project-silhouette")).toBeNull();
    const s3 = seasons.find((s) => s.id === "s3")!;
    expect(s3.summary).not.toMatch(/took shape|under the car cover/);
    expect(s3.summary).toContain("Citation");
    expect(JSON.stringify(seasons)).not.toMatch(/Project Silhouette|Undisclosed/);
  });
});

describe("liveries", () => {
  it("defines bars and a key color for every livery", () => {
    for (const livery of Object.values(liveries)) {
      expect(livery.bars.length).toBeGreaterThanOrEqual(2);
      expect(livery.key).toMatch(/^#[0-9a-f]{6}$/i);
      for (const bar of livery.bars) {
        expect(bar).toMatch(/^#[0-9a-f]{6}$/i);
      }
    }
  });
});

describe("cars", () => {
  it("has unique car ids", async () => {
    const { cars } = await import("../content/cars");
    const ids = cars.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every non-locked car a class, tagline, and lap record", async () => {
    const { cars } = await import("../content/cars");
    for (const c of cars.filter((c) => c.status !== "locked")) {
      expect(c.carClass, c.id).toBeTruthy();
      expect(c.tagline, c.id).toBeTruthy();
      expect(c.lapRecord, c.id).toBeTruthy();
    }
  });

  it("resolves every career carId to a real car", async () => {
    const { carById } = await import("../content/cars");
    for (const season of seasons) {
      for (const e of season.events) {
        for (const carId of e.carIds ?? []) {
          expect(carById.has(carId), `career ${e.slug} → ${carId}`).toBe(true);
        }
      }
    }
  });

  it("links car careerEventSlugs back to real career events", async () => {
    const { cars } = await import("../content/cars");
    for (const c of cars) {
      if (c.careerEventSlug) {
        expect(findEvent(c.careerEventSlug), `${c.id}`).not.toBeNull();
      }
    }
  });

  it("references only defined liveries and existing media files", async () => {
    const { cars } = await import("../content/cars");
    for (const c of cars) {
      expect(liveries[c.livery], c.id).toBeDefined();
      for (const src of [c.media?.video?.src, c.media?.deck?.src]) {
        if (src) {
          expect(existsSync(join(PUBLIC_DIR, src)), `${c.id}: ${src}`).toBe(true);
        }
      }
    }
  });
});

describe("missions", () => {
  it("has unique mission ids with complete cards", async () => {
    const { missionPacks } = await import("../content/missions");
    const all = missionPacks.flatMap((p) => p.missions);
    expect(new Set(all.map((m) => m.id)).size).toBe(all.length);
    for (const m of all) {
      expect(m.objective, m.id).toBeTruthy();
      expect(m.constraints.length, m.id).toBeGreaterThan(0);
      expect(m.outcome, m.id).toBeTruthy();
    }
  });

  it("cross-links resolve in both directions", async () => {
    const { missionPacks, missionById } = await import("../content/missions");
    const { cars, carById } = await import("../content/cars");
    for (const m of missionPacks.flatMap((p) => p.missions)) {
      if (m.carId) expect(carById.has(m.carId), `${m.id} → ${m.carId}`).toBe(true);
      if (m.careerEventSlug)
        expect(findEvent(m.careerEventSlug), m.id).not.toBeNull();
      if (m.logo)
        expect(existsSync(join(PUBLIC_DIR, m.logo)), m.logo).toBe(true);
    }
    for (const c of cars) {
      if (c.missionId)
        expect(missionById.has(c.missionId), `${c.id} → ${c.missionId}`).toBe(true);
    }
    for (const season of seasons) {
      for (const e of season.events) {
        for (const mid of e.missionIds ?? []) {
          expect(missionById.has(mid), `career ${e.slug} → ${mid}`).toBe(true);
        }
      }
    }
  });

  it("wires the Bake Off mission, car, career event and licence evidence together", async () => {
    const { missionById } = await import("../content/missions");
    const { carById } = await import("../content/cars");
    const { licenses } = await import("../content/licenses");
    const mission = missionById.get("theory-bake-off-2026");
    const car = carById.get("big-back-bakery");
    const found = findEvent("bake-off-theory");
    expect(mission?.carId).toBe("big-back-bakery");
    expect(mission?.careerEventSlug).toBe("bake-off-theory");
    expect(car?.status).toBe("silhouette");
    expect(car?.missionId).toBe("theory-bake-off-2026");
    expect(car?.careerEventSlug).toBe("bake-off-theory");
    expect(found?.event.carIds).toEqual(["big-back-bakery"]);
    expect(found?.event.missionIds).toEqual(["theory-bake-off-2026"]);
    const evidence = licenses
      .flatMap((l) => l.tests)
      .filter((t) => t.missionId === "theory-bake-off-2026");
    expect(evidence).toHaveLength(1);
    expect(evidence[0].carId).toBe("big-back-bakery");
    expect(evidence[0].careerEventId).toBe("bake-off-theory");
  });

  // Exchangent is a Garage project and nothing else: it did not place, so it
  // has no Mission card (Missions are podiums only), no Career event and no
  // licence evidence. The entry must not grow those links by accident.
  it("keeps Exchangent a Garage-only project", async () => {
    const { missionById } = await import("../content/missions");
    const { carById, detailCars } = await import("../content/cars");
    const { licenses } = await import("../content/licenses");
    const car = carById.get("exchangent");
    expect(car, "exchangent car").toBeDefined();
    expect(car?.status).toBe("silhouette");
    expect(car?.raced).toBe("Oct 2026");
    expect(car?.missionId).toBeUndefined();
    expect(car?.careerEventSlug).toBeUndefined();
    expect(car?.modelPath).toBeUndefined();
    expect(detailCars.map((c) => c.id)).toContain("exchangent");
    for (const link of car?.links ?? []) {
      expect(link.href.startsWith("https://"), link.href).toBe(true);
    }
    expect([...missionById.values()].some((m) => m.carId === "exchangent")).toBe(false);
    expect(
      seasons.some((s) => s.events.some((e) => e.carIds?.includes("exchangent"))),
    ).toBe(false);
    expect(
      licenses.flatMap((l) => l.tests).some((t) => t.carId === "exchangent"),
    ).toBe(false);
    // No placement was won, so the copy must not claim one.
    const copy = [car?.tagline, car?.lapRecord, ...(car?.performance ?? [])].join(" ");
    expect(copy).not.toMatch(/\b(1st|2nd|3rd|place|winner|won|prize)\b/i);
  });
});
