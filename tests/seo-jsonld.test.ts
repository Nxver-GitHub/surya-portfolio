import { describe, expect, it } from "vitest";
import { cars, carPath, detailCars } from "../content/cars";
import { credentials } from "../content/credentials";
import { emailAddress } from "../content/lobby";
import {
  PERSON_ALTERNATE_NAMES,
  PERSON_HEADLINE,
  PERSON_PROFILES,
  PERSON_ROLE,
  PERSON_SCHOOL_LINE,
  PERSON_SUMMARY,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "../src/lib/identity";
import {
  breadcrumbJsonLd,
  personDetailJsonLd,
  personJsonLd,
  projectJsonLd,
  serializeJsonLd,
  siteGraphJsonLd,
} from "../src/lib/jsonld";
import { projectLede } from "../src/lib/project-lede";
import { SITE_URL } from "../src/lib/site";

describe("site identity", () => {
  // Owner decision 2026-12-28: the headline names his own company, superseding
  // the employer-free "Product Builder" rule.
  it("leads with Founder, Citation and the UC Santa Cruz degree", () => {
    expect(PERSON_ROLE).toBe("Founder, Citation");
    expect(PERSON_SCHOOL_LINE).toBe("UC Santa Cruz · B.S. Computer Science");
    expect(PERSON_HEADLINE).toBe("Founder, Citation · UC Santa Cruz Computer Science");
    expect(SITE_TITLE).toBe(
      "Surya Pugazhenthi — Founder, Citation · UC Santa Cruz Computer Science",
    );
    expect(SITE_DESCRIPTION).toBe(
      "Surya Pugazhenthi is the founder of Citation and a UC Santa Cruz computer science graduate (2026). Projects, hackathon results, career history, skills and contact.",
    );
  });

  it("drops the retired headline and every past employer", () => {
    for (const text of [SITE_TITLE, SITE_DESCRIPTION, PERSON_SUMMARY, PERSON_HEADLINE]) {
      expect(text).not.toMatch(/Product Builder|product builder|'26|16VC/);
    }
  });

  it("describes Citation only in the owner's own public words", () => {
    expect(PERSON_SUMMARY).toContain(
      "is the founder of Citation, which helps local businesses get discovered through AI agents.",
    );
  });

  it("uses only the owner-approved alternate names", () => {
    expect([...PERSON_ALTERNATE_NAMES]).toEqual(["Surya Pugaz", "suryapugaz", "Surya P.", "Surya P"]);
    expect(PERSON_ALTERNATE_NAMES.join(" ")).not.toMatch(/nxver/i);
  });

  it("links GitHub, LinkedIn and X as profiles", () => {
    expect(PERSON_PROFILES).toHaveLength(3);
    expect(PERSON_PROFILES.every((href) => href.startsWith("https://"))).toBe(true);
  });
});

describe("Person JSON-LD", () => {
  const person = personJsonLd() as Record<string, unknown>;
  const json = JSON.stringify([siteGraphJsonLd(), personDetailJsonLd()]);

  it("keeps the site-wide Person to what every page shows", () => {
    expect(person.hasCredential).toBeUndefined();
    expect(person.description).toBeUndefined();
    expect((personDetailJsonLd() as Record<string, unknown>)["@id"]).toBe(person["@id"]);
  });

  it("splits the headline into a bare jobTitle and a worksFor Organization", () => {
    expect(person.jobTitle).toBe("Founder");
    expect(person.worksFor).toEqual({
      "@type": "Organization",
      name: "Citation",
      url: "https://citation.so",
    });
  });

  it("keeps the company site out of the Person's sameAs profiles", () => {
    expect(person.sameAs).not.toContain("https://citation.so");
  });

  it("carries the UCSC degree and every verified credential", () => {
    expect(json).toContain("Baskin School of Engineering");
    for (const c of credentials) {
      expect(json).toContain(c.href);
      expect(json).toContain(c.credentialId);
    }
  });

  it("never leaks the email address or an API route", () => {
    expect(json).not.toContain(emailAddress.user);
    expect(json).not.toContain("/api/");
  });
});

describe("BreadcrumbList", () => {
  it("roots at the World Map with absolute, ordered items", () => {
    const crumbs = breadcrumbJsonLd([
      { name: "Garage", path: "/garage" },
      { name: "Nodegent", path: "/garage/nodegent" },
    ]) as { itemListElement: { position: number; item: string; name: string }[] };
    expect(crumbs.itemListElement.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(crumbs.itemListElement[0]).toMatchObject({ name: "World Map", item: SITE_URL });
    expect(crumbs.itemListElement[2].item).toBe(`${SITE_URL}/garage/nodegent`);
  });
});

describe("project pages", () => {
  it("exist for hero and silhouette cars only", () => {
    const ids = detailCars.map((c) => c.id);
    expect(ids).toHaveLength(10);
    expect(ids).not.toContain("stealth");
    for (const car of cars.filter((c) => c.status !== "locked")) {
      expect(ids).toContain(car.id);
    }
  });

  it("describe each project with its own URL and the owner as creator", () => {
    for (const car of detailCars) {
      const ld = projectJsonLd(car) as Record<string, unknown>;
      expect(ld.url).toBe(`${SITE_URL}${carPath(car.id)}`);
      expect(ld.name).toBe(car.name);
      expect(ld.creativeWorkStatus).toBe(car.status === "hero" ? "Published" : "In development");
    }
  });

  it("link the owner as the site-wide Person, never a duplicate", () => {
    const nodegent = detailCars.find((c) => c.id === "nodegent")!;
    const ld = projectJsonLd(nodegent) as { contributor: Record<string, unknown>[]; sameAs?: string };
    expect(ld.contributor).toContainEqual({ "@id": `${SITE_URL}/#person` });
    expect(ld.contributor.some((c) => c.name === "Surya Pugazhenthi")).toBe(false);
    expect(ld.sameAs).toBe("https://nodegent.app");
  });

  it("lead with a plain-English summary built from rendered fields", () => {
    const nodegent = detailCars.find((c) => c.id === "nodegent")!;
    const lede = projectLede(nodegent);
    expect(lede.startsWith(nodegent.tagline!)).toBe(true);
    expect(lede).toContain("Built by Surya Pugazhenthi (Product Owner & Lead Developer), Spring 2026.");
    expect(lede).toContain("Result: Live at nodegent.app");
  });
});

describe("serializeJsonLd", () => {
  it("cannot close the script element", () => {
    expect(serializeJsonLd({ name: "</script><script>alert(1)</script>" })).not.toContain("</script>");
  });
});
