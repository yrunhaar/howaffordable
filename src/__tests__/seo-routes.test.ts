import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { COUNTRIES, getCountryBySlug } from "@family/i18n/countries";
import { LOCALE_CODES } from "@family/i18n/locales";
import { buildRedirects, legacyToNew, renderRedirectsFile, toPathname } from "@family/seo/redirects";
import { countrySlug, resolveCountryCode } from "@/lib/seo";
import { countryMetadata, homeMetadata, sectionMetadata } from "@/lib/page-meta";
import { legacyIso2ToSlug, REMOVED_SECTIONS } from "@/lib/legacy-countries";
import { createSiteRouter, router, SECTIONS, TARGET_COUNTRY_ISO2 } from "@/site.config";

const root = resolve(__dirname, "../..");
const legacy = readFileSync(resolve(root, "data/legacy-urls.txt"), "utf8").split("\n").filter(Boolean);
const iso2ToSlug = Object.fromEntries(COUNTRIES.map((c) => [c.iso2.toLowerCase(), c.slug]));
const ctx = { router, iso2ToSlug: legacyIso2ToSlug(legacy), removedSections: REMOVED_SECTIONS };
const existing = new Set(router.routes().map((r) => r.url));

describe("slug <-> ISO mapping", () => {
  it("round-trips every published country and publishes only the target list", () => {
    expect(router.config.countrySlugs.length).toBeGreaterThan(0);
    for (const slug of router.config.countrySlugs) {
      const c = getCountryBySlug(slug);
      expect(c, slug).toBeDefined();
      expect(TARGET_COUNTRY_ISO2 as readonly string[]).toContain(c?.iso2);
      expect(countrySlug(c!.iso2)).toBe(slug);
      expect(resolveCountryCode(slug)).toBe(c!.iso2);
    }
  });

  it("uses names, not ISO codes or locale codes", () => {
    expect(countrySlug("US")).toBe("united-states");
    expect(countrySlug("FR")).toBe("france");
    expect(resolveCountryCode("us")).toBeNull();
    expect(resolveCountryCode("germany")).toBeNull(); // removed: no verified source
  });

  it("serves English and every localized variant of every country", () => {
    for (const slug of router.config.countrySlugs) {
      for (const loc of LOCALE_CODES) {
        expect(existing.has(loc === "en" ? `/${slug}` : `/${loc}/${slug}`)).toBe(true);
      }
    }
    expect(existing.has("/de/de")).toBe(false);
  });

  it("is pluggable: a smaller source shrinks the route list", () => {
    const small = createSiteRouter(() => COUNTRIES.filter((c) => c.iso2 === "GB"));
    expect(small.config.countrySlugs).toEqual(["united-kingdom"]);
    expect(small.resolve(["united-states"])).toBeNull();
  });
});

describe("legacy redirect map", () => {
  it("sends every legacy URL to an existing page or leaves it 404 on purpose", () => {
    for (const u of legacy) {
      const path = toPathname(u);
      const out = legacyToNew(path, ctx);
      if (out.kind === "redirect") expect(existing.has(out.to), `${u} -> ${out.to}`).toBe(true);
      else if (out.kind === "same") expect(existing.has(path), `${u} unchanged`).toBe(true);
      else {
        const segs = path.split("/").filter(Boolean);
        const last = segs[segs.length - 1];
        const removedCountry = /^[a-z]{2}$/.test(last) && !router.config.countrySlugs.includes(iso2ToSlug[last] ?? "");
        expect(removedCountry, u).toBe(true); // only removed countries may 404; removed sections 301
      }
    }
  });

  it("covers the required examples", () => {
    const lines = buildRedirects(legacy, ctx).lines;
    expect(lines).toContain("/us /united-states 301");
    expect(lines).toContain("/en/us /united-states 301");
    expect(lines).toContain("/fr/us /fr/united-states 301");
    expect(lines).toContain("/de/gb /de/united-kingdom 301");
  });

  it("does not redirect a removed country", () => {
    const lines = buildRedirects(legacy, ctx).lines;
    expect(lines.some((l) => l.startsWith("/jp ") || l.startsWith("/de/jp "))).toBe(false);
    expect(legacyToNew("/jp", ctx)).toEqual({ kind: "gone" });
  });

  it("never redirects a locale home or an existing page", () => {
    const sources = buildRedirects(legacy, ctx).lines.map((l) => l.split(" ")[0]);
    for (const loc of LOCALE_CODES.filter((l) => l !== "en")) expect(sources).not.toContain(`/${loc}`);
    for (const s of sources) expect(existing.has(s), s).toBe(false);
  });

  it("stays within the Workers limits and has no dynamic rules", () => {
    const lines = buildRedirects(legacy, ctx).lines;
    expect(lines.length).toBeLessThanOrEqual(2000);
    expect(lines.filter((l) => /[:*]/.test(l))).toHaveLength(0);
  });

  it("matches the committed public/_redirects", () => {
    const committed = readFileSync(resolve(root, "public/_redirects"), "utf8");
    expect(committed).toBe(renderRedirectsFile(buildRedirects(legacy, ctx)));
  });
});

describe("page metadata", () => {
  const title = (m: ReturnType<typeof homeMetadata>) => (m.title as { absolute: string }).absolute;

  it("localizes the country title with the in-country phrase", () => {
    expect(title(countryMetadata("fr", "united-states"))).toContain("aux États-Unis");
    expect(title(countryMetadata("en", "united-states"))).toContain("in the United States");
    expect(title(countryMetadata("ja", "united-states"))).toMatch(/アメリカ|米国/);
  });

  it("carries the brand exactly once on every page", () => {
    for (const loc of LOCALE_CODES) {
      const titles = [
        title(homeMetadata(loc)),
        title(countryMetadata(loc, "united-states")),
        ...SECTIONS.map((s) => title(sectionMetadata(loc, s))),
      ];
      for (const t of titles) expect(t.toLowerCase().split("howaffordable.org").length - 1, `${loc}: ${t}`).toBe(1);
    }
  });

  it("emits 8 hreflang entries plus x-default on country pages", () => {
    const m = countryMetadata("es", "united-states");
    const langs = m.alternates?.languages as Record<string, string>;
    expect(Object.keys(langs)).toHaveLength(9);
    expect(langs["x-default"]).toBe("https://howaffordable.org/united-states");
    expect(m.alternates?.canonical).toBe("https://howaffordable.org/es/united-states");
  });
});

describe("removed sections and basis copy", () => {
  it("301s the removed /cities section (all locales) to an existing page", () => {
    for (const prefix of ["", "/de", "/es", "/zh-cn"]) {
      const out = legacyToNew(`${prefix}/cities`, ctx);
      expect(out.kind).toBe("redirect");
      if (out.kind === "redirect") expect(existing.has(out.to), out.to).toBe(true);
    }
  });
});
