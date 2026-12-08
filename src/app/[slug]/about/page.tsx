import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import { router } from "@/site.config";
import { notFound } from "next/navigation";
import AboutContent from "@/components/AboutContent";
import { isLocaleCode, NON_DEFAULT_LOCALES } from "@/lib/i18n";

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = router.resolve([slug, "about"]);
  return route ? sectionMetadata(route.locale, "about") : {};
}

export default async function LocaleAbout({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLocaleCode(slug)) notFound();
  return <AboutContent locale={slug} />;
}
