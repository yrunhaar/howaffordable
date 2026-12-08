import type { Metadata } from "next";
import { englishOnlyMetadata } from "@/lib/page-meta";
import RentVsBuyContent from "@/components/RentVsBuyContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = englishOnlyMetadata("/rent-vs-buy", "Rent vs buy by country", "Price-to-rent ratios for 24 countries, with mortgage-on-median-home vs median monthly rent.");

export default function RentVsBuyPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Rent vs buy", path: "/rent-vs-buy" }]} />
      <RentVsBuyContent />
    </>
  );
}
