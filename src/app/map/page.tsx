import MapContent from "@/components/MapContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata = {
  title: "World map of housing affordability",
  description:
    "Interactive choropleth showing price-to-income, mortgage rates, and median home prices for every country with OECD/BIS data. Click a country for the full breakdown.",
  alternates: { canonical: "https://howaffordable.org/map" },
  openGraph: {
    title: "World map of housing affordability",
    description: "Choropleth: price-to-income by country, color-coded by Demographia bands.",
    url: "https://howaffordable.org/map",
  },
};

export default function MapPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "Home", path: "/" }, { name: "Map", path: "/map" }]}
      />
      <MapContent />
    </>
  );
}
