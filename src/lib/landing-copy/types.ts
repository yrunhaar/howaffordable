import type { TableKind } from "@/lib/landing-figures";

export interface CopySection { readonly heading: string; readonly paragraphs: readonly string[]; readonly table?: TableKind }
export interface CopyFaq { readonly question: string; readonly answer: string }
/** One landing page in one locale. `{token}` placeholders are filled from `figures()`. */
export interface LandingCopy {
  readonly title: string;
  readonly seoTitle: string;
  readonly description: string;
  readonly answer: string;
  readonly sections: readonly CopySection[];
  /** Page-specific FAQ (English); other locales use the shared FAQ. */
  readonly faq?: readonly CopyFaq[];
}
export type LandingSlug =
  | "how-much-house-can-i-afford" | "mortgage-on-my-salary" | "years-to-buy-a-house" | "will-i-ever-afford-a-house"
  | "how-long-to-save-for-a-deposit" | "how-much-deposit-for-a-house" | "is-it-a-good-time-to-buy-a-house"
  | "what-percentage-of-income-for-housing" | "28-36-rule" | "most-affordable-countries-to-buy-a-house" | "first-time-buyer-affordability";
export type LandingCopySet = Readonly<Record<LandingSlug, LandingCopy>>;
