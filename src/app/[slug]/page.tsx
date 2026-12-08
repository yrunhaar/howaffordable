import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCountryBySlug } from "@family/i18n/countries";
import { countryMetadata, homeMetadata } from "@/lib/page-meta";
import { resolveCountryCode } from "@/lib/seo";
import { JsonLd } from "@family/ui/JsonLd";
import { countryBlocks, homeBlocks } from "@/lib/jsonld-site";
import CountryCrossLinks from "@/components/CountryCrossLinks";
import CountryGuideLinks from "@/components/CountryGuideLinks";
import { router } from "@/site.config";
import { COUNTRIES } from "@/data/housing-data";
import HomeClient from "@/components/HomeClient";
import HomeTopics from "@/components/HomeTopics";
import HomeOtherWays from "@/components/HomeOtherWays";
import { UI_COPY } from "@family/i18n/ui-copy";
import CountryHome from "@/components/CountryHome";
import LandingPage from "@/components/LandingPage";
import { LANDING_SLUGS, isLandingSlug } from "@/lib/landings";
import { landingMetadata } from "@/lib/landing-meta";

interface SlugPageProps {
  readonly params: Promise<{ slug: string }>;
}

/**
 * Dispatcher for the one dynamic segment at the root. `router.resolve` decides:
 *   - a non-default locale code  -> that locale's home (`/de`)
 *   - an English country slug    -> the English country page (`/united-states`)
 * Country slugs are English names, so they never collide with locale codes.
 */
export function generateStaticParams() {
  return [...router.rootSlugParams(), ...LANDING_SLUGS.map((slug) => ({ slug }))];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isLandingSlug(slug)) return landingMetadata(slug, "en");
  const route = router.resolve([slug]);
  if (!route) return {};
  if (route.kind === "home") return homeMetadata(route.locale);
  return route.countrySlug ? countryMetadata(route.locale, route.countrySlug) : {};
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  if (isLandingSlug(slug)) return <LandingPage slug={slug} locale="en" />;
  const route = router.resolve([slug]);
  if (!route) notFound();

  if (route.kind === "home") {
    return (
      <>
        <JsonLd blocks={homeBlocks(route.locale)} />
        <HomeClient initialCountry="US" topics={<><HomeTopics locale={route.locale} /><HomeOtherWays locale={route.locale} /></>} />
      </>
    );
  }

  const code = route.countrySlug ? resolveCountryCode(route.countrySlug) : null;
  const country = route.countrySlug ? getCountryBySlug(route.countrySlug) : undefined;
  if (!code || !country) notFound();

  return (
    <>
      <CountryHome country={COUNTRIES[code]} />
      <CountryGuideLinks locale={route.locale} />
      <CountryCrossLinks slug={country.slug} locale={route.locale} />
      <JsonLd blocks={countryBlocks(route.locale, country, code)} />
    </>
  );
}
