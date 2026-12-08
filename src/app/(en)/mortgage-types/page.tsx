import type { Metadata } from "next";
import { englishOnlyMetadata } from "@/lib/page-meta";
import MortgageTypesContent from "@/components/MortgageTypesContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = englishOnlyMetadata("/mortgage-types", "Mortgage types by country", "How long do mortgages fix in your country? US 30-year vs UK 2-year vs AU variable. Rate-risk lock-in regime by country.");

export default function MortgageTypesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Mortgage types", path: "/mortgage-types" },
        ]}
      />
      <MortgageTypesContent />
    </>
  );
}
