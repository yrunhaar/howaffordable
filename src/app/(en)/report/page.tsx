import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import ReportContent from "@/components/ReportContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = sectionMetadata("en", "report");

export default function ReportPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Report", path: "/report" },
        ]}
      />
      <ReportContent />
    </>
  );
}
