import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RentVsBuyContent from "@/components/RentVsBuyContent";
import { RENT_VS_BUY } from "@/lib/i18n/content/rent-vs-buy";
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
  const route = router.resolve([slug, "rent-vs-buy"]);
  return route ? sectionMetadata(route.locale, "rent-vs-buy") : {};
}

export default async function LocalePage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return (
    <>
      <JsonLd blocks={sectionBlocks(slug, "rent-vs-buy", RENT_VS_BUY[slug].h1)} />
      <RentVsBuyContent locale={slug} copy={RENT_VS_BUY[slug]} />
    </>
  );
}
