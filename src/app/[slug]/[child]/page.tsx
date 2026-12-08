import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCountryBySlug } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { countryMetadata } from "@/lib/page-meta";
import { resolveCountryCode, SITE_URL } from "@/lib/seo";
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}${localePath(route.locale, "/")}` },
      { "@type": "ListItem", position: 2, name: country.forms[route.locale].name, item: `${SITE_URL}${route.url}` },
    ],
  };

  return (
    <>
      <CountryHome country={COUNTRIES[code]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </>
  );
}
