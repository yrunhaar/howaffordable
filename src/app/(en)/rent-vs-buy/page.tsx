import type { Metadata } from "next";
import { englishOnlyMetadata } from "@/lib/page-meta";
import RentVsBuyContent from "@/components/RentVsBuyContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = englishOnlyMetadata("/rent-vs-buy", "Rent vs buy calculator", "Compare your own rent with the mortgage payment on a home at the official median price and mortgage rate.");

export default function RentVsBuyPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Rent vs buy", path: "/rent-vs-buy" }]} />
      <RentVsBuyContent />
    </>
  );
}
