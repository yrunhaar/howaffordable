import type { Metadata } from "next";
import { englishOnlyMetadata } from "@/lib/page-meta";
import CitiesContent from "@/components/CitiesContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = englishOnlyMetadata("/cities", "City-level housing affordability", "Major-metro affordability premiums against country medians. London, Paris, Sydney, Hong Kong, NYC and more. Demographia + OECD data.");

export default function CitiesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "Home", path: "/" }, { name: "Cities", path: "/cities" }]}
      />
      <CitiesContent />
    </>
  );
}
