import type { LandingCopy, LandingCopySet, LandingSlug } from "./types";
import type { TableKind } from "@/lib/landing-figures";

/** [question, answer] */
export type QA = readonly [string, string];
/** [title, description, answer, heading 1, paragraph 1, heading 2 (carries the table), paragraph 2, faq (>= 5)], in LANDING_ORDER. */
export type Page = readonly [string, string, string, string, string, string, string, readonly QA[]];

export const LANDING_ORDER: readonly LandingSlug[] = [
  "how-much-house-can-i-afford", "mortgage-on-my-salary", "years-to-buy-a-house", "will-i-ever-afford-a-house", "how-long-to-save-for-a-deposit",
  "how-much-deposit-for-a-house", "is-it-a-good-time-to-buy-a-house", "what-percentage-of-income-for-housing", "28-36-rule",
  "most-affordable-countries-to-buy-a-house", "first-time-buyer-affordability",
];

/** The comparison table shown under the second section, per landing (same order as LANDING_ORDER). */
const TABLES: readonly TableKind[] = ["borrow", "borrow", "history", "deposit", "deposit", "deposit", "burden", "burden", "borrow", "ratio", "deposit"];

export function expand(pages: readonly Page[]): LandingCopySet {
  const entries = LANDING_ORDER.map((slug, i): [LandingSlug, LandingCopy] => {
    const [title, description, answer, h1, p1, h2, p2, faq] = pages[i];
    return [slug, {
      title, seoTitle: title, description, answer,
      sections: [{ heading: h1, paragraphs: [p1] }, { heading: h2, paragraphs: [p2], table: TABLES[i] }],
      faq: faq.map(([question, answer]) => ({ question, answer })),
    }];
  });
  return Object.fromEntries(entries) as LandingCopySet;
}
