"use client";

import { SourceBadge } from "@family/ui/SourceBadge";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_COPY } from "@family/i18n/ui-copy";
import provenance from "@/generated/provenance.json";

type Provenance = { source_url: string; licence?: string; updated_at: string; latest_year: number };
const P = provenance as unknown as Record<string, Provenance>;

const PUBLISHERS: Readonly<Record<string, string>> = {
  "idx-oecd-hpi": "OECD",
  "inc-us-fred": "US Census Bureau via FRED",
  "inc-eurostat-ilc": "Eurostat",
  "inc-eurostat-nac": "Eurostat",
  "inc-oecd-idd": "OECD",
  "inc-au-wpi": "Australian Bureau of Statistics",
};

/** Source, year and updated date for one dataset id from the committed provenance, with a cite popover. */
export default function ProvenanceBadge({ dataset, label }: { readonly dataset: string; readonly label: string }) {
  const p = P[dataset];
  const { locale } = useLanguage();
  if (!p) return null;
  const ui = UI_COPY[locale];
  return (
    <SourceBadge
      source={label}
      year={p.latest_year}
      updated={p.updated_at}
      href={p.source_url}
      locale={locale}
      labels={{ source: ui.source, updated: ui.updated }}
      citation={{ title: label, publisher: PUBLISHERS[dataset] ?? label, year: p.latest_year, url: p.source_url, licence: p.licence }}
    />
  );
}
