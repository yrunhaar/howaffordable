import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { insightLocales, insights } from "@/lib/insights";
import { insightLinkLabels } from "@/lib/insight-links";

const english = insights("en");
const translated = LOCALE_CODES.filter((l) => l !== "en");

describe("translated insights", () => {
  it("covers every locale with every English post (7 x 8 files on disk)", () => {
    expect(insightLocales()).toEqual(LOCALE_CODES);
    for (const l of translated) {
      const files = readdirSync(join(process.cwd(), "content", "insights", l)).filter((f) => f.endsWith(".md")).sort();
      expect(files, l).toEqual(english.map((p) => `${p.slug}.md`).sort());
    }
  });

  it.each(translated)("%s: every post parses, has a FAQ and keeps the English source count and URLs", (l) => {
    const posts = insights(l);
    expect(posts.length).toBe(english.length);
    for (const p of posts) {
      const en = english.find((e) => e.slug === p.slug);
      expect(en, p.slug).toBeDefined();
      expect(p.locale).toBe(l);
      expect(p.faq.length, `${l}/${p.slug} faq`).toBe(en?.faq.length);
      expect(p.faq.length).toBeGreaterThanOrEqual(2);
      expect(p.sources.length, `${l}/${p.slug} sources`).toBe(en?.sources.length);
      expect(p.sources.map((s) => s.url)).toEqual(en?.sources.map((s) => s.url));
      expect(p.title, `${l}/${p.slug} title`).not.toBe(en?.title);
      expect(p.inShort).not.toContain("**");
      expect(p.date).toBe(en?.date);
      expect(p.links).toEqual(en?.links);
    }
  });

  it("localizes the 'accessed' label on source lines", () => {
    for (const l of translated) {
      for (const p of insights(l)) for (const s of p.sources) expect(s.text, `${l}/${p.slug}`).not.toMatch(/\(accessed/);
    }
  });

  it("labels related links in the page language", () => {
    for (const l of translated) {
      const labels = insightLinkLabels(l);
      expect(labels["/insights/deposit-years"]).toBe(insights(l).find((p) => p.slug === "deposit-years")?.title);
      expect(labels["/methodology"]).not.toBe(insightLinkLabels("en")["/methodology"]);
    }
  });

  it("deposit-years: description and In short use the same 20% scenario", () => {
    for (const l of LOCALE_CODES) {
      const p = insights(l).find((x) => x.slug === "deposit-years");
      expect(p?.inShort, l).toMatch(/4[.,]5/);
      expect(p?.inShort, l).toMatch(/10[.,]7/);
      expect(p?.description, l).toMatch(/4[.,]5/);
    }
  });
});
