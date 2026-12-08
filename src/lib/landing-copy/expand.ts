import type { LandingCopy, LandingCopySet, LandingSlug } from "./types";

/** [title, description, answer, section heading, section paragraph], in LANDING_ORDER. */
export type Tuple = readonly [string, string, string, string, string];

export const LANDING_ORDER: readonly LandingSlug[] = [
  "how-much-house-can-i-afford", "mortgage-on-my-salary", "years-to-buy-a-house", "will-i-ever-afford-a-house", "how-long-to-save-for-a-deposit",
  "how-much-deposit-for-a-house", "is-it-a-good-time-to-buy-a-house", "what-percentage-of-income-for-housing", "28-36-rule",
  "most-affordable-countries-to-buy-a-house", "first-time-buyer-affordability",
];

export function expand(tuples: readonly Tuple[]): LandingCopySet {
  const entries = LANDING_ORDER.map((slug, i): [LandingSlug, LandingCopy] => {
    const [title, description, answer, heading, para] = tuples[i];
    return [slug, { title, seoTitle: title, description, answer, sections: [{ heading, paragraphs: [para] }] }];
  });
  return Object.fromEntries(entries) as LandingCopySet;
}
