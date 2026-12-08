/**
 * howaffordable page metadata: picks the localized strings and hands them to
 * the family builder, which owns brand, canonical and hreflang.
 */
import type { Metadata } from "next";
import { getDictionary, interpolate } from "@/lib/i18n";
import { homeOgDescription } from "@/lib/i18n/home-copy";
import { MAP_TITLE, PAGE_STRINGS, type SectionKey } from "@/lib/i18n/page-strings";
import { getCountryBySlug } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { buildMetadata } from "@family/seo/metadata";
import { COUNTRIES } from "@/data/housing-data";
import { SITE_URL } from "@/site.config";
import { fmtNumber } from "@family/lib/format";
import { resolveCountryCode } from "@/lib/seo";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { DECADES } from "@/lib/i18n/content/decades";
import { MORTGAGE_TYPES } from "@/lib/i18n/content/mortgage-types";
import { RENT_VS_BUY } from "@/lib/i18n/content/rent-vs-buy";

/** The brand is the domain name; it is never translated. */
export const BRAND = "howaffordable.org";

function common(locale: LocaleCode, defaultPath: string) {
  return { siteUrl: SITE_URL, brand: BRAND, locale, defaultPath, ogImage: `/og/${locale}/home.png` };
}

export function homeMetadata(locale: LocaleCode): Metadata {
  const { meta } = getDictionary(locale);
  return buildMetadata({
    ...common(locale, "/"),
    title: meta.siteTitle,
    description: meta.homeDescription,
    ogTitle: meta.homeOgTitle,
    ogDescription: homeOgDescription(locale),
  });
}

/** Titles that would otherwise collide across locales (identical nav labels): every page title stays unique. */
const FAQ_TITLE: Readonly<Record<LocaleCode, string>> = {
  en: "FAQ: how affordability is calculated", es: "Preguntas frecuentes sobre la asequibilidad", de: "FAQ: Wie Erschwinglichkeit berechnet wird",
  fr: "FAQ : comment l'accessibilité est calculée", pt: "Perguntas frequentes sobre acessibilidade", it: "Domande frequenti sull'accessibilità",
  ja: "よくある質問：計算方法とデータ", "zh-cn": "常见问题：负担能力如何计算",
};
const TITLE_OVERRIDE: Readonly<Partial<Record<LocaleCode, Partial<Record<SectionKey, string>>>>> = {
  pt: { compare: "Comparar países lado a lado", methodology: "Metodologia e fontes dos dados" },
  it: { methodology: "Metodologia e fonti dei dati" },
};

function sectionTitle(locale: LocaleCode, section: SectionKey): string {
  const t = getDictionary(locale);
  const override = TITLE_OVERRIDE[locale]?.[section];
  if (override) return override;
  switch (section) {
    case "compare": return t.nav.compare;
    case "report": return t.report.title;
    case "map": return MAP_TITLE[locale];
    case "about": return t.nav.about;
    case "faq": return FAQ_TITLE[locale];
    case "methodology": return t.nav.methodology;
  }
}

export type AnySection = SectionKey | "decades" | "mortgage-types" | "rent-vs-buy" | "data" | "changelog";

/** Title and description of a section page in a locale (also read by scripts/seo/routes.ts). */
export function sectionCopy(locale: LocaleCode, section: AnySection): { title: string; description: string } {
  switch (section) {
    case "data": case "changelog": return DATA_PAGES[locale][section];
    case "decades": return DECADES[locale];
    case "mortgage-types": return MORTGAGE_TYPES[locale];
    case "rent-vs-buy": return RENT_VS_BUY[locale];
    default: return { title: sectionTitle(locale, section), description: PAGE_STRINGS[locale].sections[section] };
  }
}

export function sectionMetadata(locale: LocaleCode, section: AnySection): Metadata {
  const { title, description } = sectionCopy(locale, section);
  return buildMetadata({
    ...common(locale, `/${section}`),
    title, description,
    ogImage: `/og/${locale}/${section === "data" ? "data" : "home"}.png`,
  });
}

export function countryMetadata(locale: LocaleCode, countrySlug: string): Metadata {
  const country = getCountryBySlug(countrySlug);
  const code = resolveCountryCode(countrySlug);
  if (!country || !code) return {};
  const row = COUNTRIES[code];
  const vars = {
    inCountry: country.forms[locale].in,
    ratio: fmtNumber(locale, row.medianHomePrice / row.medianHouseholdIncome, 1),
  };
  const strings = PAGE_STRINGS[locale];
  return buildMetadata({
    ...common(locale, `/${countrySlug}`),
    ogImage: `/og/${locale}/${countrySlug}.png`,
    title: interpolate(strings.countryTitle, vars),
    description: interpolate(strings.countryDescription, vars),
  });
}
