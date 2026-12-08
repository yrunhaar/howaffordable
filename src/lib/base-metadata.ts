import type { Metadata } from "next";
import { SITE_URL } from "@/site.config";

/** Site-wide metadata shared by every root layout. Titles and descriptions
 *  come from `lib/page-meta.ts`, so the brand is appended exactly once. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  keywords: [
    "how affordable", "housing affordability calculator", "can I afford a house",
    "price to income ratio", "house price by country", "mortgage affordability",
    "down payment calculator", "OECD housing data", "median home price",
    "median household income", "years to down payment",
  ],
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
