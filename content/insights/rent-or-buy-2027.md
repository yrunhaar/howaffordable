---
slug: rent-or-buy-2027
title: "Rent or buy: the break-even rent in 12 countries"
description: "On a typical US home with a 20% deposit at 7.21%, the mortgage payment equals a rent of about $2,138 a month. The break-even rent in 12 countries, and what it leaves out."
type: BlogPosting
dataYear: "price 2026; rates 2026; incomes 2023-2025"
bindings: src/lib/rent-vs-buy.ts (rentVsBuy, monthlyPayment); src/generated/housing.json (countries.*.price.value, rate.pct, income.value)
links: [/rent-vs-buy, /how-much-house-can-i-afford, /insights/rates-this-month, /insights/deposit-years, /guides/rent-vs-buy, /methodology]
---

# Rent or buy: the break-even rent in 12 countries

**In short:** we do not have a national rent for each country, so we do not tell you whether renting or buying "wins".
What we can compute is the **break-even rent**: the monthly rent at which the mortgage payment on a typical home is
equal. Rents below it make renting cheaper month to month; rents above it make buying cheaper month to month.
It is one half of a decision, and the half that leaves out the most.

## The simple version
Our [rent vs buy calculator](/rent-vs-buy) takes four inputs you supply: price, deposit, interest rate and term, plus your monthly rent.
It returns the loan, the monthly payment, the *price-to-annual-rent ratio* (price divided by a year of rent) and the gap
between payment and rent. It contains no built-in rent level, because published rents differ from the rent you would pay.

The maths is a standard repayment mortgage:

> payment = loan × r ÷ (1 − (1 + r)^−n), with r the monthly rate and n the number of months

## The break-even rent
Take each country's typical price (2026 latest), a 20% deposit, the latest mortgage rate in our data and a 30-year term.
The payment is the break-even rent.

| Country | Typical price | Rate | Break-even rent per month | Price ÷ break-even annual rent |
|---|---|---|---|---|
| United States | $393,300 | 7.21% | $2,138 | 15.3 |
| Australia | A$1,050,200 | 6.50% | A$5,310 | 16.5 |
| Norway | NOK 4,331,360 | 5.39% | NOK 19,436 | 18.6 |
| United Kingdom | £272,642 | 5.30% | £1,211 | 18.8 |
| Denmark | DKK 3,339,804 | 4.22% | DKK 13,103 | 21.2 |
| Netherlands | €508,793 | 3.96% | €1,934 | 21.9 |
| Belgium | €285,000 | 3.87% | €1,071 | 22.2 |
| Ireland | €415,000 | 3.49% | €1,489 | 23.2 |
| Finland | €199,280 | 3.40% | €707 | 23.5 |
| France | €242,400 | 3.23% | €842 | 24.0 |
| Portugal | €199,440 | 3.16% | €687 | 24.2 |
| Sweden | SEK 4,086,000 | 2.91% | SEK 13,630 | 25.0 |

*Sources: national statistics offices and central banks (prices, rates), 2026; computed by howaffordable. Interest and principal only.*

Read the last column as a hurdle. Where the market price is 15 times a year of break-even rent, buying looks relatively
expensive month to month against the same rent; at 25, much less so. A high rate (US, Australia) pushes the
break-even rent up, which makes buying look more demanding relative to renting. A low rate (Sweden, Portugal) lowers it.

## What the payment does not include
This is where the comparison usually tips, and where we have no number to give:

- **Costs of owning:** property tax, insurance, maintenance, and in some countries building or association charges.
- **Costs of moving:** transfer taxes, agent and legal fees, valuation. These are one-off and differ by country.
- **Equity:** every repayment includes principal, which you keep as part of the home's value. Rent buys nothing you keep.
- **The deposit's alternative use:** a 20% deposit on the US price is $78,660; invested elsewhere it would earn a return. Saving it is
  also a [matter of years](/insights/deposit-years).
- **Price changes and rate resets:** if prices fall, or a variable rate rises, the result changes.
- **Flexibility:** renting is easier to end; owning ties up capital.

Whether these favour buying or renting depends on how long you stay, local rules and your circumstances. That is why we
do not publish a single "buy wins at X years" figure: it would be false precision.

## How to use it
1. Look up the rent for a comparable home near you. Use the rent you would actually pay, not a national average.
2. Compare it with the payment from the [calculator](/rent-vs-buy) at the rate you are offered.
3. Add the owning costs you would face in your country.
4. Decide how long you expect to stay.

If rent is well below break-even and you may move within a few years, renting is likely to be the lower-cost option.
If rent is near or above break-even and you will stay long, buying deserves a serious look. These are rules of thumb, not advice.

## FAQ
**Why 20%?** It is a common benchmark, and keeps the table comparable. Lower deposits raise the payment.

**Why not use OECD price-to-rent?** Price-to-rent indices track change over time, not the rent you pay, and they are
indices, so they do not give you a monthly figure. We use them for context only.

**Is the 2027 in the title a forecast?** No. It marks the next edition; the calculation uses today's data.

## Sources
1. Freddie Mac, Primary Mortgage Market Survey, https://www.freddiemac.com/pmms (accessed 8 Dec 2026).
2. European Central Bank, MFI interest rate statistics, https://data.ecb.europa.eu/data/datasets/MIR (accessed 8 Dec 2026).
3. US Consumer Financial Protection Bureau, Owning a Home, https://www.consumerfinance.gov/owning-a-home/ (accessed 8 Dec 2026).
4. Eurostat, Housing price statistics, https://ec.europa.eu/eurostat/web/housing-price-statistics (accessed 8 Dec 2026).
5. Bank for International Settlements, Property price statistics, https://www.bis.org/statistics/pp.htm (accessed 8 Dec 2026).
6. FRED, Median Sales Price of Houses Sold, https://fred.stlouisfed.org/series/MSPUS (accessed 8 Dec 2026).
7. Bank of England, Interactive Database, https://www.bankofengland.co.uk/boeapps/database/ (accessed 8 Dec 2026).
