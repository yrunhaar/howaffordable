import type { Metadata } from "next";
import { englishOnlyMetadata } from "@/lib/page-meta";
import DecadesContent from "@/components/DecadesContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = englishOnlyMetadata("/decades", "Housing affordability since 1990", "Price-to-income ratios per decade for 8 major rich-country housing markets, plus the OECD average.");

export default function DecadesPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Decades", path: "/decades" }]} />
      <DecadesContent />
    </>
  );
}
