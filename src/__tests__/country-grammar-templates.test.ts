import { describe, expect, it } from "vitest";
import { getDictionary, interpolate } from "@/lib/i18n";
import { SITE_COPY } from "@/lib/i18n/site-copy";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fillTemplate, fillWithCountries } from "@family/i18n/country-phrases";
import { getCountryByIso2 } from "@family/i18n/countries";

const EXPECTED = {
  de: { US: "den Vereinigten Staaten", NL: "den Niederlanden", GB: "Vereinigten Königreich", DE: "Deutschland", FR: "Frankreich" },
  fr: { US: "aux États-Unis", NL: "aux Pays-Bas", GB: "au Royaume-Uni", DE: "en Allemagne", FR: "en France" },
} as const;
type Iso = keyof (typeof EXPECTED)["de"];

describe.each(["de", "fr"] as const)("country phrases in %s templates", (locale) => {
  const t = getDictionary(locale);
  const render = (iso: Iso): string => {
    const name = getCountryByIso2(iso)?.forms[locale].name ?? iso;
    const vars = { country: name, c: name, best: name, worst: name, ratio: "5", years: "3", pct: "10", year: "2020", price: "1", income: "2" };
    return [
      ...Object.values(t.country).filter((v): v is string => typeof v === "string").map((v) => interpolate(v, vars)),
      ...Object.values(SITE_COPY[locale]).filter((v): v is string => typeof v === "string").map((v) => interpolate(v, vars)),
      fillTemplate(UI_COPY[locale].medianExplain, vars),
      fillWithCountries(locale === "de" ? "In {best} liegt es am höchsten." : "En {best}, c'est le plus haut.", locale, vars),
      fillWithCountries(locale === "de" ? "Kosten in {c}" : "Coûts en {c}", locale, vars),
    ].join("\n");
  };

  it.each(Object.keys(EXPECTED[locale]) as Iso[])("renders %s with the right preposition form", (iso) => {
    const out = render(iso);
    expect(out).not.toMatch(/\{@/);
    expect(out).toContain(EXPECTED[locale][iso]);
    if (locale === "de" && iso === "US") expect(out).not.toMatch(/[Ii]n Vereinigte Staaten/);
    if (locale === "fr" && iso !== "DE" && iso !== "FR") expect(out).not.toMatch(/[Ee]n (États-Unis|Pays-Bas|Royaume-Uni)/);
  });
});
