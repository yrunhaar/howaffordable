import { COUNTRY_CODES } from "@/data/housing-data";
import { getDictionary, interpolate } from "@/lib/i18n";
import type { LocaleCode } from "@family/i18n/locales";

/** Home OG/meta sentence; the "other countries" count comes from the published data, never hardcoded. */
export function homeOgDescription(locale: LocaleCode): string {
  return interpolate(getDictionary(locale).meta.homeOgDescription, { others: String(Math.max(0, COUNTRY_CODES.length - 1)) });
}
