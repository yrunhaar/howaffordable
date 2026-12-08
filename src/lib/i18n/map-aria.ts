import type { LocaleCode } from "@family/i18n/locales";

/** Accessible name of the world choropleth map, per locale. */
export const MAP_ARIA_LABEL: Readonly<Record<LocaleCode, string>> = {
  en: "World choropleth map", es: "Mapa coroplético mundial", de: "Weltkarte (Choroplethenkarte)",
  fr: "Carte choroplèthe du monde", "zh-cn": "世界分级统计地图", ja: "世界の階級区分図",
  pt: "Mapa coroplético mundial", it: "Mappa coropletica del mondo",
};
