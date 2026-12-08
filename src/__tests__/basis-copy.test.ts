import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { COUNTRIES, COUNTRY_CODES } from "@/data/housing-data";
import { BASIS_COPY, basisLines } from "@/lib/i18n/basis-copy";
import { homeOgDescription } from "@/lib/i18n/home-copy";
import { sectionCopy } from "@/lib/page-meta";

describe("basis copy", () => {
  it("states price and income basis for every country in every locale", () => {
    for (const locale of LOCALE_CODES) {
      for (const code of COUNTRY_CODES) {
        const b = basisLines(locale, COUNTRIES[code], (v) => String(v));
        expect(b.price.length, `${locale} ${code}`).toBeGreaterThan(5);
        expect(b.income).toContain(String(COUNTRIES[code].incomeYear));
      }
    }
  });
  it("flags the unequivalised US income and the AU wage uprating", () => {
    expect(basisLines("en", COUNTRIES.US, String).income).toMatch(/pre-tax.*not equivalised/);
    expect(basisLines("en", COUNTRIES.AU, String).income).toMatch(/uprated from 2020 to 2025/);
    expect(basisLines("en", COUNTRIES.FR, String).price).toMatch(/per m² × 80 m²/);
  });
  it("builds the home count from data, never hardcoded", () => {
    for (const locale of LOCALE_CODES) {
      const text = homeOgDescription(locale);
      expect(text).toContain(String(COUNTRY_CODES.length - 1));
      expect(text).not.toContain("{others}");
      expect(text).not.toMatch(/\b47\b/);
      expect(BASIS_COPY[locale].teaserBadge(COUNTRY_CODES.length)).toContain(String(COUNTRY_CODES.length));
    }
  });
  it("keeps section titles unique within a locale", () => {
    for (const locale of LOCALE_CODES) {
      const titles = (["compare", "report", "map", "about", "faq", "methodology"] as const).map((s) => sectionCopy(locale, s).title);
      expect(new Set(titles).size, locale).toBe(titles.length);
    }
  });
});
