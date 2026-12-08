import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import MethodologyContent from "@/components/MethodologyContent";
import MethodologyDataSection from "@/components/MethodologyDataSection";
import { JsonLd } from "@family/ui/JsonLd";
import { sectionBlocks } from "@/lib/jsonld-site";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = sectionMetadata("en", "methodology");

export default function MethodologyPage() {
  return (
    <>
      <JsonLd blocks={sectionBlocks("en", "methodology", getDictionary("en").nav.methodology)} />
      <MethodologyContent />
      <MethodologyDataSection locale="en" />
    </>
  );
}
