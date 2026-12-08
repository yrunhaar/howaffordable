import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MortgageTypesContent from "@/components/MortgageTypesContent";
import { MORTGAGE_TYPES } from "@/lib/i18n/content/mortgage-types";
import { isLocaleCode } from "@/lib/i18n";
import { sectionMetadata } from "@/lib/page-meta";
import { router } from "@/site.config";
import { JsonLd } from "@family/ui/JsonLd";
import { sectionBlocks } from "@/lib/jsonld-site";

interface Props {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return router.localeParams();
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = router.resolve([slug, "mortgage-types"]);
  return route ? sectionMetadata(route.locale, "mortgage-types") : {};
}

export default async function LocalePage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return (
    <>
      <JsonLd blocks={sectionBlocks(slug, "mortgage-types", MORTGAGE_TYPES[slug].h1)} />
      <MortgageTypesContent locale={slug} copy={MORTGAGE_TYPES[slug]} />
    </>
  );
}
