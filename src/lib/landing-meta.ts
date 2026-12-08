import type { Metadata } from "next";
import { buildMetadata } from "@family/seo/metadata";
import { LOCALE_CODES, type LocaleCode } from "@family/i18n/locales";
import { SITE_URL } from "@/site.config";
import { getDictionary } from "@/lib/i18n";
import { landingFor } from "@/components/LandingPage";
import type { LandingSlug } from "@/lib/landings";

export function landingMetadata(slug: LandingSlug, locale: LocaleCode): Metadata {
  const l = landingFor(slug, locale);
  return buildMetadata({
    siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteTitle, locale, defaultPath: `/${slug}`, title: l.seoTitle, description: l.description,
    ogImage: `/og/en/${slug}.png`, locales: LOCALE_CODES,
  });
}
