---
slug: finland-the-exception
title: "Why Finland got more affordable: the one ratio that fell"
description: "Finland's price-to-income ratio fell from 7.5 years of income in 1990 to 4.5 in 2025, while most of Europe went the other way. What the data show, what they cannot show, and why the basis matters."
type: BlogPosting
dataYear: "price 2026-10; income 2025; rate 2026-10"
bindings: src/generated/housing.json (countries.FI.history[].priceToIncome, FI.price, FI.perM2, FI.income, FI.rate, FI.minDownPaymentFraction)
links: [/finland, /years-to-buy-a-house, /decades, /insights/price-to-income-since-1990, /insights/deposit-years, /methodology]
---

# Why Finland got more affordable: the one ratio that fell

**In short:** of the 11 countries we track back to 1990, Finland is the only one where a typical home costs fewer
years of income today than it did then: **4.5** in 2025, down from **7.5** in 1990. The Netherlands went from 4.1 to 9.8.
Finland's series needs careful reading, because it describes older flats priced per square metre, not houses.

## What the ratio says
The *price-to-income ratio* divides a typical home price by a typical yearly income. A ratio of 4.5 means a home
costs four and a half years of income, before tax, interest or other spending. Here is Finland's path in our data:

| Year | 1990 | 2000 | 2010 | 2015 | 2020 | 2025 |
|---|---|---|---|---|---|---|
| Years of income | 7.5 | 5.5 | 5.9 | 5.8 | 5.5 | 4.5 |

*Sources: Statistics Finland for prices; Eurostat for incomes (2025); ratios computed by howaffordable.*

The big fall happened in the 1990s (7.5 to 5.5). For the next twenty years the ratio hardly moved, between 5.5 and 5.9.
The second fall, from 5.5 in 2020 to 4.5 in 2025, is more recent.

## What the series does not explain
Our Finnish series starts in 1990, and we do not attribute the fall since then, or the 2020 to 2025 decline, to any single cause. We do not forecast.

## What a Finnish home costs now
Our Finnish price is the average price per square metre of old dwellings in housing companies (mostly flats), from
Statistics Finland: **2,491 euros per m²** in October 2026. We multiply it by a reference area of 80 m²
(a family-wide assumption, not a Finnish statistic), giving about **199,000 euros**.

The income side is Eurostat's equivalised disposable income for Finland in 2025, **29,740 euros** per equivalent adult.
We scale it to a household figure of **44,610 euros**. Dividing, 199,280 by 44,610 gives **4.5**.

Three details matter when you read that number:

1. **Flats, not houses.** In the Netherlands our price is for all existing owner-occupied homes; in Denmark and Sweden it is for
   single-family houses. A flat series will read lower than a house series in the same country.
2. **An average of old dwellings.** New builds are excluded. If you are buying new, your ratio will differ.
3. **A national average.** Helsinki is not Kajaani. We show one national figure; Statistics Finland publishes regional detail
   at [stat.fi](https://stat.fi/en/statistics/ashi).

## Interest rates and the monthly picture
In October 2026 the average new mortgage rate in Finland in the ECB's MFI interest rate statistics was **3.4%**.
Our model assumes a minimum deposit of **10%**. On a 30-year loan covering the other 90% of a 199,280 euro home, the
monthly payment is about **795 euros**, or **21.4%** of household income. For comparison, the same calculation on
the Dutch figures (0% minimum deposit assumed in our data, 3.96% rate) gives about 56% of income.

This is a simple annuity calculation: it leaves out property tax, housing-company charges, insurance, maintenance and
fees. Finnish housing-company charges can be significant, so treat 21.4% as a floor, not a budget.

## Why Finland is not a template
It is tempting to say "Finland shows prices can fall relative to incomes". The data allow a narrower statement: it has
happened once among the countries we track back to 1990. A falling ratio is not
the same as a better situation for everyone. For a buyer it means fewer years of income per home; for an existing owner it
means a smaller asset. We report the ratio; we do not judge which outcome is desirable.

What the Finnish case does show is that the ratio is not a one-way street. Our other posts show where it rose
([price-to-income since 1990](/insights/price-to-income-since-1990)) and how long deposits take
([deposit years](/insights/deposit-years)).

## FAQ
**Is Finland really the cheapest place in our list?** On this ratio, Finland and the US are both at 4.5. The bases differ
(old flats vs new houses), so we do not rank them.

**Why not use a house price index?** An index shows change but not a level, so it cannot tell you years of income. We use
indices only for cross-checks (OECD).

**Will the ratio keep falling?** We do not forecast.

## Sources
1. Statistics Finland, Prices of dwellings in housing companies, https://stat.fi/en/statistics/ashi (accessed 8 Dec 2026).
2. Eurostat, Mean and median income by household type (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (accessed 8 Dec 2026).
3. European Central Bank, MFI interest rate statistics (MIR), https://data.ecb.europa.eu/data/datasets/MIR (accessed 8 Dec 2026).
4. Eurostat, Housing price statistics, https://ec.europa.eu/eurostat/web/housing-price-statistics (accessed 8 Dec 2026).
5. Statistics Netherlands (CBS), https://opendata.cbs.nl/ (accessed 8 Dec 2026).
