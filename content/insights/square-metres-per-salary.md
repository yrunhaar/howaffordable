---
slug: square-metres-per-salary
title: "How many square metres a year's income buys"
description: "A year of typical income buys about 18 m² of home in the US and Finland, and about 7.5 m² in Australia. How the calculation works, which countries use a real price per m², and which use an assumption."
type: BlogPosting
dataYear: "price 2026 (latest per country); income 2023-2025"
bindings: src/generated/housing.json (countries.*.m2PerYearIncome, m2Basis, perM2, price.value, income.value)
links: [/years-to-buy-a-house, /decades, /insights/price-to-income-since-1990, /insights/finland-the-exception, /methodology]
---

# How many square metres a year's income buys

**In short:** at current prices, a year of typical household income buys about **18 m²** of home in the US and Finland,
**13 m²** in Norway, Belgium and France, and about **7.5 m²** in Australia. Four of these twelve figures come from a real
price per square metre; the other eight rest on an 80 m² assumption, which we explain below.

## Why square metres
A price-to-income ratio of 9.8 is hard to picture. "How much floor does a year of income pay for?" is easier. It also makes
the point that homes differ in size: the same price buys a different amount of space in different places.

The calculation is:

> m² per year of income = income ÷ price per m²

## The data
| Country | m² per year of income | Basis for the price per m² |
|---|---|---|
| Finland | 17.9 | Statistics Finland, old dwellings in housing companies, 2,491 € per m² (Oct 2026) |
| United States | 17.8 | median new house price ÷ 80 m² |
| Norway | 13.5 | Statistics Norway, sales-weighted price per m², 54,142 NOK per m² |
| Belgium | 13.2 | median house price ÷ 80 m² |
| France | 13.1 | data.gouv.fr (DVF), 3,030 € per m² (2021 to 2025 sales) |
| United Kingdom | 11.6 | average dwelling price ÷ 80 m² |
| Ireland | 10.2 | median price ÷ 80 m² |
| Denmark | 9.7 | average one-family house ÷ 80 m² |
| Sweden | 9.6 | average single-family house ÷ 80 m² |
| Portugal | 8.7 | INE, median price per m², 2,493 € per m² (Q2 2026) |
| Netherlands | 8.1 | average existing home ÷ 80 m² |
| Australia | 7.5 | mean dwelling value ÷ 80 m² |

*Sources: national statistics offices and registries (prices), Eurostat, OECD and US Census (incomes), 2023 to 2026. Computed by howaffordable.*

**The honest caveat.** Where an office publishes a price per m² (Finland, France, Norway, Portugal), the figure is a measured
quantity. Everywhere else we only know the price of a typical home, not its size, so we assume it has 80 m². Then the "m² per
year of income" is just the price-to-income ratio turned upside down: 80 divided by the ratio. For the United States, the ratio of
4.5 gives 80 ÷ 4.5 = 17.8. That is a restatement, not a new finding. The assumption is a family-wide reference, not a statistic
about any country's homes.

For the four countries with measured prices per m², we also multiply by 80 to get the reference price in the ratio, so those
ratios use the same assumption in the other direction.

## Reading the table
**The top is not "more space".** The US and Finland top the list because their prices are low relative to income on our bases.
The US price is for newly built houses sold; Finland's is for older flats. Neither is the typical home in a strict sense,
and a US new house is often larger than 80 m². The figure should not be read as the area people actually buy.

**Monthly view.** Divide by 12. A year's income buys about 1.5 m² a month in the US and 1.5 in Finland, about 1.0 in
the UK, and about 0.7 in the Netherlands and 0.6 in Australia.

**Income bases differ.** Incomes are mostly equivalised disposable household incomes, but the US figure is the median
household income before tax. Equivalised means adjusted for household size, so two households of different size are
comparable. See our [methodology](/methodology) for each country.

## Same income, different year
Combine this with the [1990 data](/insights/price-to-income-since-1990): in the Netherlands the ratio went from 4.1 to 9.8, so a
year's income bought about 19.5 m² of an 80 m² reference home in 1990 and about 8.1 m² in 2025. In Finland it went the other way, from
10.7 m² to 17.9 m² ([why](/insights/finland-the-exception)).

## What this means for you
Use the figure as a way to picture the price, not as a size you should aim for. The
[years-to-buy calculator](/years-to-buy-a-house) shows the same data as time: years of your own income.

## FAQ
**Why 80 m²?** It is a round reference area for a modest family home, used for all countries. It is an assumption.

**Does it include land?** Only where the source does. See each country's basis.

**Is this advice?** No. It is general information.

## Sources
1. Statistics Finland, Prices of dwellings in housing companies, https://stat.fi/en/statistics/ashi (accessed 8 Dec 2026).
2. Statistics Norway, house prices per m², https://www.ssb.no/en/statbank/table/06035 (accessed 8 Dec 2026).
3. data.gouv.fr, Statistiques DVF (property transactions), https://www.data.gouv.fr/fr/datasets/statistiques-dvf/ (accessed 8 Dec 2026).
4. Statistics Portugal (INE), https://www.ine.pt/ (accessed 8 Dec 2026).
5. US Census Bureau, New Residential Sales, https://www.census.gov/construction/nrs/index.html (accessed 8 Dec 2026).
6. Eurostat, Mean and median income (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (accessed 8 Dec 2026).
7. FRED, Median Sales Price of Houses Sold, https://fred.stlouisfed.org/series/MSPUS (accessed 8 Dec 2026).
