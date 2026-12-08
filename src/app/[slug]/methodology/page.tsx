import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import { router } from "@/site.config";
import { notFound } from "next/navigation";
import MethodologyContent from "@/components/MethodologyContent";
import MethodologyDataSection from "@/components/MethodologyDataSection";
import { JsonLd } from "@family/ui/JsonLd";
import { sectionBlocks } from "@/lib/jsonld-site";
import { getDictionary, isLocaleCode, NON_DEFAULT_LOCALES } from "@/lib/i18n";

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = router.resolve([slug, "methodology"]);
  return route ? sectionMetadata(route.locale, "methodology") : {};
}

export default async function LocaleMethodology({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLocaleCode(slug)) notFound();
  return (
    <>
      <JsonLd blocks={sectionBlocks(slug, "methodology", getDictionary(slug).nav.methodology)} />
      <MethodologyContent />
      <MethodologyDataSection locale={slug} />
    </>
  );
}
