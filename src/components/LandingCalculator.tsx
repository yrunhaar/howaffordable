"use client";

import AffordabilityCalculator from "./AffordabilityCalculator";
import { useLanguage } from "./LanguageProvider";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { UI_COPY } from "@family/i18n/ui-copy";
import type { CalcPreset } from "@/lib/landing-preset";

/** The real calculator, opened on a landing page's scenario. */
export default function LandingCalculator({ country, preset }: { readonly country: string; readonly preset: CalcPreset }) {
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  return (
    <CalculatorShell eyebrow={`${ui.stepCountry} · ${ui.stepAmount}`} privacy={ui.privacy}>
      <AffordabilityCalculator initialCountry={country} preset={preset} />
    </CalculatorShell>
  );
}
