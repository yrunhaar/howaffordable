import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DecadesContent from "@/components/DecadesContent";
import { DECADES } from "@/lib/i18n/content/decades";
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
  const route = router.resolve([slug, "decades"]);
  return route ? sectionMetadata(route.locale, "decades") : {};
}

export default async function LocalePage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return (
    <>
      <JsonLd blocks={sectionBlocks(slug, "decades", DECADES[slug].h1)} />
      <DecadesContent locale={slug} copy={DECADES[slug]} />
    </>
  );
}
