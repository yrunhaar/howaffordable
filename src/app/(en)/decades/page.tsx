import type { Metadata } from "next";
import DecadesContent from "@/components/DecadesContent";
import { DECADES } from "@/lib/i18n/content/decades";
import { sectionMetadata } from "@/lib/page-meta";
import { JsonLd } from "@family/ui/JsonLd";
import { sectionBlocks } from "@/lib/jsonld-site";

export const metadata: Metadata = sectionMetadata("en", "decades");

export default function Page() {
  return (
    <>
      <JsonLd blocks={sectionBlocks("en", "decades", DECADES.en.h1)} />
      <DecadesContent locale="en" copy={DECADES.en} />
    </>
  );
}
