---
slug: deposit-years
title: "How long a deposit takes in 12 countries"
description: "A 20% deposit on a typical home takes 4.5 years of saving 20% of income in the US and Finland, and 10.7 in Australia. The arithmetic for 12 countries, with the assumptions shown."
type: BlogPosting
dataYear: "price 2026 (latest quarter per country); income 2023-2025; rates 2026"
bindings: src/generated/housing.json (countries.*.price.value, income.value, minDownPaymentFraction)
links: [/years-to-buy-a-house, /will-i-ever-afford-a-house, /guides/lending-limits-by-country, /insights/price-to-income-since-1990, /methodology]
---

# How long a deposit takes in 12 countries

**In short:** if you could set aside 20% of a typical yearly income, a 20% deposit on a typical home would take about
**4.5 years** in the US and Finland and about **10.7 years** in Australia. The spread comes from two things: how many years of income a
home costs, and how large a deposit lenders ask for.

## The arithmetic
A deposit is a share of the price. Saving it takes:

> years = (price × deposit share) ÷ (income × share of income saved)

Everything in that formula is either a published statistic or an assumption you can change. We take prices and incomes from
the sources below. The savings share is **not** a statistic: it is a scenario. We show 10%, 15% and 20% of income, and we do not
claim any of them is typical. Saving 20% of income is out of reach for many households; saving 10% is out of reach for some.

Three simplifications. Prices are held fixed while you save (they do not stand still). Interest on savings is ignored.
Income is the figure in our data, which for most countries is an equivalised disposable household income, so it is after tax.

## Years to save a 20% deposit
| Country | Typical price | Income | 10% saved | 15% saved | 20% saved |
|---|---|---|---|---|---|
| United States | $393,300 | $87,460 | 9.0 | 6.0 | 4.5 |
| Finland | €199,280 | €44,610 | 8.9 | 6.0 | 4.5 |
| Norway | NOK 4.33m | NOK 731,283 | 11.8 | 7.9 | 5.9 |
| United Kingdom | £272,642 | £39,691 | 13.7 | 9.2 | 6.9 |
| Belgium | €285,000 | €46,949 | 12.1 | 8.1 | 6.1 |
| France | €242,400 | €39,689 | 12.2 | 8.1 | 6.1 |
| Ireland | €415,000 | €52,707 | 15.7 | 10.5 | 7.9 |
| Sweden | SEK 4.09m | SEK 490,007 | 16.7 | 11.1 | 8.3 |
| Denmark | DKK 3.34m | DKK 404,930 | 16.5 | 11.0 | 8.2 |
| Portugal | €199,440 | €21,698 | 18.4 | 12.3 | 9.2 |
| Netherlands | €508,793 | €51,699 | 19.7 | 13.1 | 9.8 |
| Australia | A$1.05m | A$98,061 | 21.4 | 14.3 | 10.7 |

*Sources: national statistics offices (prices), Eurostat, OECD, FRED/US Census (incomes), 2023 to 2026 latest values. Ratios computed by howaffordable.*

The ranking follows the price-to-income ratio, because a 20% deposit at 20% saved is simply the ratio, in years. That is the
shortcut: at a 20% saving rate, deposit years equal the price-to-income ratio in years. Our post
[From 4 years to nearly 10](/insights/price-to-income-since-1990) shows how those ratios moved.

## What changes with the minimum deposit
Not every lender or country asks for 20%. Our data assume the following minimum deposits for a first purchase:
**0%** in the Netherlands, **5%** in the US, UK and Denmark, **10%** in Ireland, Finland, Australia, France and Belgium,
**15%** in Sweden and Norway, **20%** in Portugal. These are modelling assumptions, documented in our
[methodology](/methodology); lenders set their own terms and rules change.

At those minimums, saving 15% of income takes about:

- **1.5 years** in the US (a $19,665 deposit) and **2.3 years** in the UK;
- **2.7 years** in Denmark and **3.0 years** in Finland;
- **5.2 years** in Ireland and **8.3 years** in Sweden;
- **12.3 years** in Portugal, where the assumed minimum is highest (20%).

Lower minimum deposits shorten the saving, but they enlarge the loan. The same buyer carries a bigger monthly payment, as our
[rate post](/insights/one-point-of-interest) shows. Regulators in several countries set limits on loan-to-value and
loan-to-income for this reason; see for example the [Central Bank of Ireland's mortgage measures](https://www.centralbank.ie/consumer-hub/explainers/what-are-the-mortgage-measures)
and the [Bank of England's financial stability pages](https://www.bankofengland.co.uk/financial-stability).

## What the table leaves out
- **Costs on top of the deposit.** Transfer taxes, legal fees and valuations differ by country and are not in the table.
- **Rising prices.** If prices rise 3% a year while you save, the target moves. We do not model it.
- **Family help.** Many buyers receive gifts or loans from relatives. The table describes saving alone.
- **Different bases.** A US new-house price and a Dutch existing-home price are different things; compare rows with care.

## What this means for you
The point of the table is not to say how fast you should save. It is to show that the same effort has very different results
depending on where, and when, you buy. Use the [calculator](/years-to-buy-a-house) with your own income, savings rate and country.
This is general information, not financial advice.

## FAQ
**Why 20%?** It is a common benchmark and avoids insurance or extra costs in some markets. Our minimum-deposit column shows the lower bound.

**Does saving 20% of income make sense?** It is a scenario, not a recommendation. Pick the column that matches you.

**Why are Swedish and Danish numbers in local currency?** Because years are unit-free; comparing krona to euros would add nothing.

## Sources
1. Statistics Finland, https://stat.fi/en/statistics/ashi (accessed 8 Dec 2026).
2. FRED, Median Sales Price of Houses Sold for the United States, https://fred.stlouisfed.org/series/MSPUS (accessed 8 Dec 2026).
3. FRED, Real Median Household Income in the United States, https://fred.stlouisfed.org/series/MEHOINUSA672N (accessed 8 Dec 2026).
4. Eurostat, Mean and median income (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (accessed 8 Dec 2026).
5. HM Land Registry, UK House Price Index, https://landregistry.data.gov.uk/app/ukhpi (accessed 8 Dec 2026).
6. Central Statistics Office Ireland, Residential Property Price Index (HPM04), https://data.cso.ie/table/HPM04 (accessed 8 Dec 2026).
7. Australian Bureau of Statistics, Total Value of Dwellings, https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/total-value-dwellings (accessed 8 Dec 2026).
8. Statistics Norway, table 06035, https://www.ssb.no/en/statbank/table/06035 (accessed 8 Dec 2026).
9. Statistics Denmark, EJ131, https://www.statbank.dk/EJ131 (accessed 8 Dec 2026).
10. Central Bank of Ireland, mortgage measures, https://www.centralbank.ie/consumer-hub/explainers/what-are-the-mortgage-measures (accessed 8 Dec 2026).
