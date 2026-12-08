/**
 * howaffordable page metadata: picks the localized strings and hands them to
 * the family builder, which owns brand, canonical and hreflang.
 */
import type { Metadata } from "next";
import { getDictionary, interpolate } from "@/lib/i18n";
import { MAP_TITLE, PAGE_STRINGS, type SectionKey } from "@/lib/i18n/page-strings";
import { getCountryBySlug } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { buildMetadata } from "@family/seo/metadata";
import { COUNTRIES } from "@/data/housing-data";
import { SITE_OG_IMAGE, SITE_URL } from "@/site.config";
import { resolveCountryCode } from "@/lib/seo";

/** The brand is the domain name; it is never translated. */
export const BRAND = "howaffordable.org";

function common(locale: LocaleCode, defaultPath: string) {
  return { siteUrl: SITE_URL, brand: BRAND, locale, defaultPath, ogImage: SITE_OG_IMAGE };
}

export function homeMetadata(locale: LocaleCode): Metadata {
  const { meta } = getDictionary(locale);
  return buildMetadata({
    ...common(locale, "/"),
    title: meta.siteTitle,
    description: meta.homeDescription,
    ogTitle: meta.homeOgTitle,
    ogDescription: meta.homeOgDescription,
  });
}

function sectionTitle(locale: LocaleCode, section: SectionKey): string {
  const t = getDictionary(locale);
  switch (section) {
    case "compare": return t.nav.compare;
    case "report": return t.report.title;
    case "map": return MAP_TITLE[locale];
    case "about": return t.nav.about;
    case "faq": return t.nav.faq;
    case "methodology": return t.nav.methodology;
  }
}

export function sectionMetadata(locale: LocaleCode, section: SectionKey): Metadata {
  return buildMetadata({
    ...common(locale, `/${section}`),
    title: sectionTitle(locale, section),
    description: PAGE_STRINGS[locale].sections[section],
  });
}

export function countryMetadata(locale: LocaleCode, countrySlug: string): Metadata {
  const country = getCountryBySlug(countrySlug);
  const code = resolveCountryCode(countrySlug);
  if (!country || !code) return {};
  const row = COUNTRIES[code];
  const vars = {
    inCountry: country.forms[locale].in,
    ratio: (row.medianHomePrice / row.medianHouseholdIncome).toFixed(1),
  };
  const strings = PAGE_STRINGS[locale];
  return buildMetadata({
    ...common(locale, `/${countrySlug}`),
    title: interpolate(strings.countryTitle, vars),
    description: interpolate(strings.countryDescription, vars),
  });
}

/** Metadata for the English-only pages (cities, decades, ...): one brand suffix, hreflang limited to English. */
export function englishOnlyMetadata(path: string, title: string, description: string): Metadata {
  return buildMetadata({ ...common("en", path), title, description, locales: ["en"] });
}
