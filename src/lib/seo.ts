import { COUNTRIES, type CountryCode, isCountryCode } from "@/data/housing-data";
import { getCountryBySlug, getCountryByIso2 } from "@family/i18n/countries";
import { SITE_URL, SITE_OG_IMAGE as OG_PATH, router } from "@/site.config";

export { SITE_URL };
export const SITE_NAME = "How affordable?";
export const SITE_OG_IMAGE = `${SITE_URL}${OG_PATH}`;

/** URL slug for a country code: the English kebab name ("US" -> "united-states"). */
export function countrySlug(code: string): string {
  return getCountryByIso2(code)?.slug ?? code.toLowerCase();
}

export interface CountrySeoData {
  readonly code: CountryCode;
  readonly name: string;
  readonly slug: string;
}

/** Codes of the published countries only (the router is the single list). */
export const SEO_COUNTRY_CODES: readonly CountryCode[] = router
  .config.countrySlugs.map((s) => getCountryBySlug(s)?.iso2)
  .filter((c): c is CountryCode => c !== undefined && isCountryCode(c));

export function getCountrySeo(code: CountryCode): CountrySeoData {
  return { code, name: COUNTRIES[code].name, slug: countrySlug(code) };
}

export function getAllCountrySeo(): readonly CountrySeoData[] {
  return SEO_COUNTRY_CODES.map(getCountrySeo);
}

/** Inverse of `countrySlug`; null for unknown or unpublished slugs. */
export function resolveCountryCode(slug: string): CountryCode | null {
  if (!router.config.countrySlugs.includes(slug)) return null;
  const iso2 = getCountryBySlug(slug)?.iso2;
  return iso2 && isCountryCode(iso2) ? iso2 : null;
}
