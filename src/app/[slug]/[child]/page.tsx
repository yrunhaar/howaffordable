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

interface ChildPageProps {
  readonly params: Promise<{ slug: string; child: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return router.localeCountryParams();
}

export async function generateMetadata({ params }: ChildPageProps): Promise<Metadata> {
  const { slug, child } = await params;
  const route = router.resolve([slug, child]);
  return route?.countrySlug ? countryMetadata(route.locale, route.countrySlug) : {};
}

export default async function LocaleCountryPage({ params }: ChildPageProps) {
  const { slug, child } = await params;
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
