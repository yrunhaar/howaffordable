import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCountryBySlug } from "@family/i18n/countries";
import { countryMetadata } from "@/lib/page-meta";
import { resolveCountryCode } from "@/lib/seo";
import { JsonLd } from "@family/ui/JsonLd";
import { countryBlocks } from "@/lib/jsonld-site";
import CountryCrossLinks from "@/components/CountryCrossLinks";
import CountryGuideLinks from "@/components/CountryGuideLinks";
import { router } from "@/site.config";
import { COUNTRIES } from "@/data/housing-data";
import CountryHome from "@/components/CountryHome";
import LandingPage from "@/components/LandingPage";
import { LANDING_SLUGS, isLandingSlug } from "@/lib/landings";
import { landingMetadata } from "@/lib/landing-meta";
import { LOCALE_CODES, isLocaleCode } from "@family/i18n/locales";

interface ChildPageProps {
  readonly params: Promise<{ slug: string; child: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const landings = LOCALE_CODES.filter((l) => l !== "en").flatMap((slug) => LANDING_SLUGS.map((child) => ({ slug, child })));
  return [...router.localeCountryParams(), ...landings];
}

export async function generateMetadata({ params }: ChildPageProps): Promise<Metadata> {
  const { slug, child } = await params;
  if (isLocaleCode(slug) && slug !== "en" && isLandingSlug(child)) return landingMetadata(child, slug);
  const route = router.resolve([slug, child]);
  return route?.countrySlug ? countryMetadata(route.locale, route.countrySlug) : {};
}

export default async function LocaleCountryPage({ params }: ChildPageProps) {
  const { slug, child } = await params;
  if (isLocaleCode(slug) && slug !== "en" && isLandingSlug(child)) return <LandingPage slug={child} locale={slug} />;
  const route = router.resolve([slug, child]);
  const code = route?.countrySlug ? resolveCountryCode(route.countrySlug) : null;
  const country = route?.countrySlug ? getCountryBySlug(route.countrySlug) : undefined;
  if (!route || !code || !country) notFound();

  return (
    <>
      <CountryHome country={COUNTRIES[code]} />
      <CountryGuideLinks locale={route.locale} />
      <CountryCrossLinks slug={country.slug} locale={route.locale} />
      <JsonLd blocks={countryBlocks(route.locale, country, code)} />
    </>
  );
}
