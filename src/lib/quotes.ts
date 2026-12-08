/** Verified pull quotes (PASS in quote-proof, 2026-12-08). Texts are verbatim and stay in their original language. */
import type { PullQuoteProps } from "@family/ui/PullQuote";

export const QUOTES = {
  udhr25: { text: "Everyone has the right to a standard of living adequate for the health and well-being of himself and of his family, including food, clothing, housing", attribution: "Universal Declaration of Human Rights, Article 25(1), United Nations", year: 1948, sourceUrl: "https://www.un.org/en/about-us/universal-declaration-of-human-rights" },
  sdg111: { text: "By 2030, ensure access for all to adequate, safe and affordable housing and basic services and upgrade slums", attribution: "UN Sustainable Development Goals, target 11.1", year: 2015, sourceUrl: "https://sdgs.un.org/goals/goal11" },
  us1949: { text: "a decent home and a suitable living environment for every American family", attribution: "US Housing Act of 1949, 42 U.S.C. § 1441", year: 1949, sourceUrl: "https://www.law.cornell.edu/uscode/text/42/1441" },
} as const satisfies Record<string, PullQuoteProps>;
