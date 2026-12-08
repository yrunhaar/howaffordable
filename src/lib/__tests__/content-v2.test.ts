import { describe, expect, it } from "vitest";
import { LANDING_SLUGS, LANDING_DEFS, buildLanding } from "@/lib/landings";
import { LOCALE_CODES } from "@family/i18n/locales";
import { ABOUT_COPY } from "@/lib/about-copy";
import { HOME_V2 } from "@/lib/i18n/home-v2";
import { QUOTES } from "@/lib/quotes";
import { loadInsights } from "@family/insights/loader";
import { presetInputs } from "@/lib/landing-preset";
import { COUNTRIES } from "@/data/housing-data";
import { COUNTRY_TOKENS, REFERENCE_COUNTRY } from "@/lib/landing-figures";
import { LOCAL_COPY } from "@/lib/landing-copy/local";
import { computeAffordability } from "@/lib/affordability";

const title = () => "Guide";

describe("intent landings (thin-page gate)", () => {
  it("has at least 10 unique landings", () => {
    expect(new Set(LANDING_SLUGS).size).toBe(LANDING_SLUGS.length);
    expect(LANDING_SLUGS.length).toBeGreaterThanOrEqual(10);
  });
  for (const locale of LOCALE_CODES) {
    it(`${locale}: every landing has FAQ >= 5, a data table with >= 3 rows, enough text and no leftover placeholders`, () => {
      const seen = new Set<string>();
      for (const slug of LANDING_SLUGS) {
        const l = buildLanding(slug, locale, title);
        expect(l.faq.length, `${locale} ${slug}`).toBeGreaterThanOrEqual(5);
        expect(l.sections.some((s) => (s.table?.rows.length ?? 0) >= 3), `${locale} ${slug}`).toBe(true);
        expect(l.words, `${locale} ${slug}`).toBeGreaterThanOrEqual(locale === "en" ? 300 : 250);
        expect(l.related.length, `${locale} ${slug}`).toBeGreaterThanOrEqual(6);
        expect(l.description.length, `${locale} ${slug}`).toBeLessThanOrEqual(190);
        expect(JSON.stringify(l), `${locale} ${slug}`).not.toMatch(/\{\w+\}|\{\{|NaN|undefined|Infinity/);
        expect(seen.has(l.title), `${locale} ${slug} unique title`).toBe(false);
        seen.add(l.title);
      }
    });
  }
  it("uses a single reference country only where it speaks the language and has data", () => {
    expect(REFERENCE_COUNTRY).toEqual({ en: "US", fr: "FR", pt: "PT" });
  });
  for (const locale of LOCALE_CODES.filter((l) => l !== "en" && !REFERENCE_COUNTRY[l])) {
    it(`${locale}: country-neutral copy names no single country's figures`, () => {
      const tokens = COUNTRY_TOKENS.map((t) => `{${t}}`);
      for (const slug of LANDING_SLUGS) {
        const raw = JSON.stringify(LOCAL_COPY[locale as Exclude<typeof locale, "en">][slug]);
        for (const t of tokens) expect(raw.includes(t), `${locale} ${slug} ${t}`).toBe(false);
        const l = buildLanding(slug, locale, title);
        expect(l.sections.filter((s) => (s.table?.rows.length ?? 0) >= 10).length, `${locale} ${slug} multi-country table`).toBeGreaterThan(0);
      }
    });
  }
  it("gives every landing a preset that the calculator can start from", () => {
    for (const slug of LANDING_SLUGS) {
      const c = COUNTRIES.US;
      const r = computeAffordability(presetInputs(c, LANDING_DEFS[slug].preset), c);
      expect(Number.isFinite(r.maxAffordableHomePrice)).toBe(true);
    }
  });
});

describe("home, about and quotes", () => {
  it("covers all 8 locales and ships no publisher placeholder", () => {
    for (const l of LOCALE_CODES) {
      expect(HOME_V2[l].purpose.length, l).toBe(2);
      expect(HOME_V2[l].learn.length, l).toBe(3);
      expect(JSON.stringify(ABOUT_COPY[l]).replace(/\{publisher\}|\{repo\}/g, ""), l).not.toMatch(/\{\{|\{\w+\}/);
      expect(ABOUT_COPY[l].how[1][0], l).toContain("36");
    }
  });
  it("keeps quotes verbatim and short", () => {
    for (const q of Object.values(QUOTES)) expect(q.text.split(/\s+/).length).toBeLessThanOrEqual(25);
  });
});

describe("insights content", () => {
  it("loads the 8 posts with sources and FAQ, and no unsourced Finland crisis claim", () => {
    const posts = loadInsights(process.cwd());
    expect(posts.length).toBe(8);
    for (const p of posts) { expect(p.sources.length, p.slug).toBeGreaterThan(0); expect(p.faq.length, p.slug).toBeGreaterThanOrEqual(2); }
    const fin = posts.find((p) => p.slug === "finland-the-exception");
    expect(JSON.stringify(fin)).not.toMatch(/banking crisis|financial crisis/);
  });
});
