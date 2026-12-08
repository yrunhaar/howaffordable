import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { DECADES } from "@/lib/i18n/content/decades";
import { MORTGAGE_TYPES, REGIMES } from "@/lib/i18n/content/mortgage-types";
import { RENT_VS_BUY } from "@/lib/i18n/content/rent-vs-buy";
import { METHOD_NOTES } from "@/lib/i18n/content/method-notes";
import { sectionCopy } from "@/lib/page-meta";
import { SECTIONS } from "@/site.config";

describe("localized tool pages", () => {
  it("every locale has the same shape as English", () => {
    for (const l of LOCALE_CODES) {
      expect(DECADES[l].drivers.length).toBe(DECADES.en.drivers.length);
      expect(DECADES[l].readItems.length).toBe(DECADES.en.readItems.length);
      expect(MORTGAGE_TYPES[l].rows.length, l).toBe(REGIMES.length);
      expect(MORTGAGE_TYPES[l].means.length).toBe(3);
      expect(METHOD_NOTES[l].length).toBe(METHOD_NOTES.en.length);
      for (const v of Object.values(RENT_VS_BUY[l])) expect(String(v).length, l).toBeGreaterThan(0);
    }
  });

  it("non-English locales are actually translated", () => {
    for (const l of LOCALE_CODES.filter((x) => x !== "en")) {
      expect(DECADES[l].h1, l).not.toBe(DECADES.en.h1);
      expect(MORTGAGE_TYPES[l].h1, l).not.toBe(MORTGAGE_TYPES.en.h1);
      expect(RENT_VS_BUY[l].h1, l).not.toBe(RENT_VS_BUY.en.h1);
    }
  });

  it("every section has a title and description in every locale", () => {
    for (const l of LOCALE_CODES) for (const s of SECTIONS) {
      const c = sectionCopy(l, s);
      expect(c.title.length, `${l}/${s}`).toBeGreaterThan(1);
      expect(c.description.length, `${l}/${s}`).toBeGreaterThan(10);
    }
  });
});
