/**
 * Site-level configuration for howaffordable. The only place that knows which
 * countries are published; everything else asks the router.
 */
import { COUNTRIES as HOUSING_DATA } from "@/data/housing-data";
import { COUNTRIES, type Country } from "@family/i18n/countries";
import { createRouter } from "@family/i18n/routes";

export const SITE_URL = "https://howaffordable.org";
export const SITE_OG_IMAGE = "/opengraph-image";

/** Sections that exist in every locale (English at `/x`, others at `/{locale}/x`). */
export const SECTIONS = ["compare", "report", "map", "about", "faq", "methodology"] as const;

/** English-only pages: they live outside the router and are listed in the sitemap by hand. */
export const ENGLISH_ONLY_PAGES = ["/cities", "/decades", "/mortgage-types", "/rent-vs-buy"] as const;

export const NESTED_COUNTRY_SECTIONS = [] as const;

/**
 * Countries with a trustworthy official price level (data/howaffordable/countries.md,
 * pass 2: 8 keep + BE PT NO LU). Every other country is removed: it returns 404
 * and is not redirected. DK and SG are pending and stay out.
 */
export const TARGET_COUNTRY_ISO2 = [
  "US", "GB", "IE", "NL", "FI", "AU", "SE", "FR", "BE", "PT", "NO", "LU",
] as const;

/**
 * Which countries get pages. Pluggable: a country is published when it is on
 * the target list AND has a row in the bundled dataset. BE PT NO LU appear
 * automatically once WP A2 adds their rows to the data layer.
 */
export type PublishedCountrySource = () => readonly Country[];

export const currentDatasetCountries: PublishedCountrySource = () =>
  COUNTRIES.filter(
    (c) => (TARGET_COUNTRY_ISO2 as readonly string[]).includes(c.iso2) && c.iso2 in HOUSING_DATA,
  );

export function createSiteRouter(source: PublishedCountrySource = currentDatasetCountries) {
  return createRouter({
    sections: SECTIONS,
    nestedCountrySections: NESTED_COUNTRY_SECTIONS,
    countrySlugs: source().map((c) => c.slug),
  });
}

export const router = createSiteRouter();
