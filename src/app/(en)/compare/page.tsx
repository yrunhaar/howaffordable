import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import CompareContent from "@/components/CompareContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = sectionMetadata("en", "compare");

export default function ComparePage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Compare countries", path: "/compare" }]} />
      <CompareContent />
    </>
  );
}
