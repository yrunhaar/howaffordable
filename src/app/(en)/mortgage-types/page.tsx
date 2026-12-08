import type { Metadata } from "next";
import MortgageTypesContent from "@/components/MortgageTypesContent";
import { MORTGAGE_TYPES } from "@/lib/i18n/content/mortgage-types";
import { sectionMetadata } from "@/lib/page-meta";
import { JsonLd } from "@family/ui/JsonLd";
import { sectionBlocks } from "@/lib/jsonld-site";

export const metadata: Metadata = sectionMetadata("en", "mortgage-types");

export default function Page() {
  return (
    <>
      <JsonLd blocks={sectionBlocks("en", "mortgage-types", MORTGAGE_TYPES.en.h1)} />
      <MortgageTypesContent locale="en" copy={MORTGAGE_TYPES.en} />
    </>
  );
}
