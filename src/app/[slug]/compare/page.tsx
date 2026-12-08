import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import { router } from "@/site.config";
import { notFound } from "next/navigation";
import CompareContent from "@/components/CompareContent";
import { isLocaleCode, NON_DEFAULT_LOCALES } from "@/lib/i18n";

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = router.resolve([slug, "compare"]);
  return route ? sectionMetadata(route.locale, "compare") : {};
}

export default async function LocaleCompare({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLocaleCode(slug)) notFound();
  return <CompareContent />;
}
