import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import MethodologyContent from "@/components/MethodologyContent";
import { COUNTRY_CODES } from "@/data/housing-data";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = sectionMetadata("en", "methodology");

const datasetJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Country-level housing affordability data",
  description: `Median home price, median household income, mortgage rate, minimum down payment fraction, and and mortgage rate for ${COUNTRY_CODES.length} countries (${COUNTRY_CODES.join(", ")}), each with source and year.`,
  url: "https://howaffordable.org/methodology",
  license: "https://creativecommons.org/licenses/by/4.0/",
  creator: { "@type": "Organization", name: "National statistics offices, OECD, Eurostat, ECB, Federal Reserve, Bank of England" },
  isAccessibleForFree: true,
  keywords: ["housing affordability","price-to-income ratio","mortgage rate by country","OECD housing"],
  citation: [
    { "@type": "CreativeWork", url: "https://data-explorer.oecd.org/", name: "OECD analytical house price indices" },
    { "@type": "CreativeWork", url: "https://ec.europa.eu/eurostat/databrowser/view/ilc_di03", name: "Eurostat EU-SILC" },
    { "@type": "CreativeWork", url: "https://fred.stlouisfed.org/", name: "Federal Reserve FRED" },
    { "@type": "CreativeWork", url: "https://landregistry.data.gov.uk/app/ukhpi", name: "HM Land Registry UK HPI" },
  ],
};

export default function MethodologyPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Methodology", path: "/methodology" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }} />
      <MethodologyContent />
    </>
  );
}
