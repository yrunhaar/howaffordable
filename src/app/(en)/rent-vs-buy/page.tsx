import type { Metadata } from "next";
import RentVsBuyContent from "@/components/RentVsBuyContent";
import { RENT_VS_BUY } from "@/lib/i18n/content/rent-vs-buy";
import { sectionMetadata } from "@/lib/page-meta";
import { JsonLd } from "@family/ui/JsonLd";
import { sectionBlocks } from "@/lib/jsonld-site";

export const metadata: Metadata = sectionMetadata("en", "rent-vs-buy");

export default function Page() {
  return (
    <>
      <JsonLd blocks={sectionBlocks("en", "rent-vs-buy", RENT_VS_BUY.en.h1)} />
      <RentVsBuyContent locale="en" copy={RENT_VS_BUY.en} />
    </>
  );
}
