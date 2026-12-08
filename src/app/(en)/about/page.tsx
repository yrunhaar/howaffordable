import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = sectionMetadata("en", "about");

export default function AboutPage() {
  return <AboutContent locale="en" />;
}
