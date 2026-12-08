/**
 * Site-level configuration for howaffordable. The only place that knows which
 * countries are published; everything else asks the router.
 */
import published from "@/generated/published.json";
import { COUNTRIES, type Country } from "@family/i18n/countries";
import { createRouter } from "@family/i18n/routes";

export const SITE_URL = "https://howaffordable.org";
/** The one publisher string rendered on About and in the citation. */
export const publisher = "an independent, non-commercial project";
export const REPO_URL = "https://github.com/yrunhaar/howaffordable";
export const SITE_OG_IMAGE = "/og/en/home.png";

/** Sections that exist in every locale (English at `/x`, others at `/{locale}/x`). */
export const SECTIONS = [
  "compare", "report", "map", "about", "faq", "methodology", "decades", "mortgage-types", "rent-vs-buy", "data", "changelog",
] as const;

export const NESTED_COUNTRY_SECTIONS = [] as const;

/**
 * The 12 countries kept by the data decision (8 + BE PT NO LU). Every other country is
 * removed: it returns 404 and is not redirected. DK and SG are pending and stay out.
 */
export const TARGET_COUNTRY_ISO2 = [
  "US", "GB", "IE", "NL", "FI", "AU", "SE", "FR", "BE", "PT", "NO", "LU", "DK",
] as const;

/**
 * Which countries get pages: on the target list AND complete in the generated data
 * (price level, income and mortgage rate all sourced; scripts/data/generate.ts).
 * A pending country appears automatically once its fetchers land.
 */
export type PublishedCountrySource = () => readonly Country[];

export const currentDatasetCountries: PublishedCountrySource = () =>
  COUNTRIES.filter(
    (c) => (TARGET_COUNTRY_ISO2 as readonly string[]).includes(c.iso2) && (published as readonly string[]).includes(c.iso2),
  );

export function createSiteRouter(source: PublishedCountrySource = currentDatasetCountries) {
  return createRouter({
    sections: SECTIONS,
    nestedCountrySections: NESTED_COUNTRY_SECTIONS,
    countrySlugs: source().map((c) => c.slug),
  });
}

export const router = createSiteRouter();
