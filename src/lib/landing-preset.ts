/** Starting values a landing page gives the calculator. Fractions are relative to the chosen country's median income. */
import type { CountryHousingData } from "@/data/housing-data";
import { defaultInputs, type AffordabilityInputs } from "@/lib/affordability";

export interface CalcPreset {
  /** Savings as a share of one year of median income. */
  readonly savingsOfIncome?: number;
  /** Existing monthly debt as a share of monthly median income. */
  readonly debtOfMonthlyIncome?: number;
  readonly mortgageYears?: number;
  readonly savingsRatePct?: number;
}

export function presetInputs(country: CountryHousingData, preset: CalcPreset): AffordabilityInputs {
  const base = defaultInputs(country);
  const monthly = base.annualIncome / 12;
  return {
    ...base,
    savings: Math.round(((preset.savingsOfIncome ?? 0) * base.annualIncome) / 100) * 100,
    monthlyDebt: Math.round(((preset.debtOfMonthlyIncome ?? 0) * monthly) / 10) * 10,
    mortgageYears: preset.mortgageYears ?? base.mortgageYears,
    savingsRatePct: preset.savingsRatePct ?? base.savingsRatePct,
  };
}
