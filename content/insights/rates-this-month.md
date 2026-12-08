---
slug: rates-this-month
title: "Mortgage rates this month, and what they did to budgets"
description: "Mortgage rates in our 12 countries range from 2.9% in Sweden to 7.2% in the US (autumn 2026). What each implies for a monthly payment on a typical home, and why one point costs 10 to 13% more."
type: BlogPosting
dataYear: "rates 2026-10 to 2026-12-03; prices 2026; incomes 2023-2025"
bindings: src/generated/housing.json (countries.*.rate.pct, rate.period, price.value, income.value, minDownPaymentFraction)
links: [/how-much-house-can-i-afford, /mortgage-on-my-salary, /insights/one-point-of-interest, /guides/how-mortgage-rates-change-affordability, /methodology]
---

# Mortgage rates this month, and what they did to budgets

**In short:** the latest mortgage rate in our data runs from **2.9%** in Sweden to **7.2%** in the US. On a typical home with the
minimum deposit and a 30-year term, that is a monthly payment of **21%** of household income in Finland and **73%** in Australia.
This is the December 2026 edition of a monthly post; it describes levels, because our dataset has only one snapshot so far.

## Where rates stand
| Country | Rate | Period | Series |
|---|---|---|---|
| United States | 7.21% | week of 3 Dec 2026 | Freddie Mac 30-year fixed |
| Australia | 6.50% | Oct 2026 | Reserve Bank of Australia |
| Norway | 5.39% | Oct 2026 | Statistics Norway |
| United Kingdom | 5.30% | Nov 2026 | Bank of England |
| Denmark | 4.22% | Oct 2026 | Statistics Denmark |
| Netherlands | 3.96% | Oct 2026 | ECB MFI interest rates |
| Belgium | 3.87% | Oct 2026 | ECB MFI interest rates |
| Ireland | 3.49% | Oct 2026 | ECB MFI interest rates |
| Finland | 3.40% | Oct 2026 | ECB MFI interest rates |
| France | 3.23% | Oct 2026 | ECB MFI interest rates |
| Portugal | 3.16% | Oct 2026 | ECB MFI interest rates |
| Sweden | 2.91% | Oct 2026 | Statistics Sweden |

*Sources: Freddie Mac PMMS via FRED, central banks and statistics offices as listed, 2026.*

**Read within a country, not across.** A US 30-year fixed rate is a survey of offers. Euro-area figures are average rates on new
loans for house purchase, which mix fixed and variable terms. The UK, Nordic and Australian series have their own
definitions. A 3.4% Finnish rate and a 7.2% US rate are real figures, but they do not describe identical products.

## What it does to a monthly payment
Take each country's typical home price, the minimum deposit our model assumes, and a 30-year repayment loan at the rate above.
Interest and principal only; no tax, insurance or fees.

| Country | Monthly payment | Share of monthly income | Cost of +1 point |
|---|---|---|---|
| Australia | A$5,974 | 73.1% | +10.6% |
| Netherlands | €2,417 | 56.1% | +12.5% |
| Denmark | DKK 15,560 | 46.1% | +12.3% |
| United Kingdom | £1,438 | 43.5% | +11.5% |
| Ireland | €1,675 | 38.1% | +12.8% |
| Portugal | €687 | 38.0% | +13.1% |
| Sweden | SEK 14,482 | 35.5% | +13.3% |
| United States | $2,539 | 34.8% | +10.2% |
| Norway | NOK 20,651 | 33.9% | +11.4% |
| Belgium | €1,205 | 30.8% | +12.5% |
| France | €947 | 28.6% | +13.1% |
| Finland | €795 | 21.4% | +12.9% |

*Computed by howaffordable from the sources in the other tables. Incomes are disposable for most countries, pre-tax for the US.*

Two things stand out.

**Rates matter less than prices in this table.** Australia's payment is large mostly because the typical price is
10.7 years of income, with a rate of 6.5% on top. The Netherlands, with a rate of 3.96%, still needs 56% of income because its ratio is 9.8.
Finland's rate (3.4%) is similar to France's (3.23%), but its ratio of 4.5 gives the lowest share.

**A point costs 10 to 13% more.** A one percentage point rise lifts the payment by 10.2% at a 7.2% starting rate and
by 13.3% at 2.9%. A point matters proportionally more when rates are low. Our post
[What one percentage point does](/insights/one-point-of-interest) shows the US case in detail: about $386,000 borrowable at 7.21%, about
$428,000 at 6.21%.

## What we cannot say yet
Our snapshot contains one observation per series, so we cannot report this month's change against last month's.
When the next release arrives, this post will show the change for each country. We will not guess.

## What this means for you
If you are weighing a purchase, the decision depends on your rate and your term, not the national average. Enter yours in the
[calculator](/how-much-house-can-i-afford). Rates can be fixed for a period and then reset in some countries; check the
terms with a lender. This is general information, not advice.

## FAQ
**Why is the US rate so far above the rest?** It is a different product: a 30-year fixed rate. We do not compare across.

**Is 30 years right for everyone?** No. Terms of 20 to 35 years are common; ours is a modelling convention.

**Do you include fees?** No.

## Sources
1. Freddie Mac, Primary Mortgage Market Survey, https://www.freddiemac.com/pmms (accessed 8 Dec 2026).
2. FRED, 30-Year Fixed Rate Mortgage Average in the US, https://fred.stlouisfed.org/series/MORTGAGE30US (accessed 8 Dec 2026).
3. European Central Bank, MFI interest rate statistics, https://data.ecb.europa.eu/data/datasets/MIR (accessed 8 Dec 2026).
4. Bank of England, Interactive Database, https://www.bankofengland.co.uk/boeapps/database/ (accessed 8 Dec 2026).
5. Reserve Bank of Australia, Statistical tables, https://www.rba.gov.au/statistics/tables/ (accessed 8 Dec 2026).
6. Statistics Norway, interest rates table 10738, https://www.ssb.no/en/statbank/table/10738 (accessed 8 Dec 2026).
7. Statistics Denmark, https://www.statbank.dk/DNRNURI (accessed 8 Dec 2026).
8. Statistics Sweden, https://www.statistikdatabasen.scb.se/pxweb/en/ssd/START__FM__FM5001__FM5001C/RantaT04N/ (accessed 8 Dec 2026).
