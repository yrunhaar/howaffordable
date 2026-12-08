---
slug: one-point-of-interest
title: "What one percentage point does to the home you can afford"
description: "At 7.21%, a median-income US household can borrow about $386,000 under a standard lending test. At 6.21%, about $428,000. How rates move your budget, with the maths shown."
type: BlogPosting
dataYear: "rate 2026-12-03; income 2025; price 2026-Q3"
bindings: src/generated/housing.json (US.rate.pct, US.income.value, US.price.value, US.minDownPaymentFraction); LENDER_DTI_LIMIT in src/lib/affordability.ts
links: [/how-much-house-can-i-afford, /mortgage-on-my-salary, /guides/how-mortgage-rates-change-affordability, /guides/lending-limits-by-country, /united-states, /rent-vs-buy]
---

# What one percentage point does to the home you can afford

**In short:** with a 30-year fixed mortgage and a standard lending limit, every one-point change in
the interest rate moves the amount a household can borrow by roughly **10%**. For a US household on the
median income of **$87,460**, the 7.21% average rate of 3 December 2026 supports a loan of about
**$386,000**. At 6.21% that rises to about **$428,000**; at 5.21%, about **$477,000**.

## The lending test we use
Lenders limit how much of your income can go to debt each month. A common benchmark is that total
monthly debt payments should not exceed **36%** of monthly income. Our calculator applies that limit,
which you can adjust, because real limits vary by lender, loan type and country.

For the median US household:
- Annual income: $87,460, so monthly income is about $7,288.
- 36% of that: about **$2,624 a month** available for the mortgage (assuming no other debts).

The question is then: how large a 30-year loan does $2,624 a month repay? That depends entirely on the
interest rate.

## The numbers
| 30-year fixed rate | Largest loan $2,624/month repays | Home price with a 5% deposit |
|---|---|---|
| 4.21% | about $536,000 | about $564,000 |
| 5.21% | about $477,000 | about $502,000 |
| 6.21% | about $428,000 | about $450,000 |
| **7.21% (3 Dec 2026)** | **about $386,000** | **about $406,000** |
| 8.21% | about $351,000 | about $369,000 |

*Calculation: standard annuity formula, 360 monthly payments, principal and interest only. Income:
US Census Bureau median household income, 2025. Rate: Freddie Mac Primary Mortgage Market Survey.*

From 7.21% to 6.21% the borrowing limit rises by about 11%; from 6.21% to 5.21%, by about 12%. The
effect is slightly larger at lower rates, but "about 10% per point" is a good rule of thumb in this range.

## Seen from the other side: the monthly payment
Hold the loan fixed instead. On a **$380,000** loan over 30 years:

| Rate | Monthly payment | Total repaid over 30 years |
|---|---|---|
| 5.21% | $2,089 | about $752,000 |
| 6.21% | $2,330 | about $839,000 |
| 7.21% | $2,582 | about $930,000 |

One percentage point adds about $250 a month and around $90,000 over the life of the loan.

## Where the typical home sits
The median price of a new house sold in the US was **$393,300** in the third quarter of 2026. At 7.21%,
a median-income household passing a 36% test could, on paper, just reach that price with a 5% deposit.
But that is principal and interest only. Lenders also count property tax, home insurance and, with a
small deposit, mortgage insurance, which together can add several hundred dollars a month. In practice
the typical new home is out of reach for many median-income households at today's rates without a
larger deposit or a second income. Our [calculator](/how-much-house-can-i-afford) lets you add these costs.

## Why this matters beyond the US
The same mathematics applies everywhere, but the effect on households differs:
- **Where fixed rates are long** (the US, France, the Netherlands), a rate change mainly affects new
  buyers and people moving.
- **Where rates are variable or fixed for short periods** (Australia, Sweden, Finland and much of the
  UK market), rate changes pass through to existing borrowers within months or a few years.
- **Where lenders cap loans as a multiple of income** (for example Ireland and the UK), the cap can
  bind before the payment test does, so rates matter less for the maximum loan, but still matter for
  the monthly cost.

Our [lending limits guide](/guides/lending-limits-by-country) compares the rules country by country.

## What this means for you
Interest rates are a large part of affordability, often larger than a year or two of price changes. A
one-point fall in rates can add as much purchasing power as several years of wage growth. That is one
reason why the long fall in rates after the 1990s pushed prices up, as we show in [From 4 years to
nearly 10](/insights/price-to-income-since-1990), and why the rise since 2022 hit new buyers so hard.

This is not financial advice. A lender will look at your full situation, and the right choice between
a fixed and a variable rate depends on your circumstances. What the numbers can do is show which lever
matters most for you: rate, deposit, term or income.

## FAQ
**Is the 36% limit gross or net income?** Lenders in the US usually apply debt-to-income limits to
gross (pre-tax) income. Rules differ in other countries; our [Methodology](/methodology) explains what
we apply where.

**Does a longer term help?** It lowers the monthly payment, but you pay more interest overall. Our
calculator lets you change the term.

**How often does the rate update?** Weekly for the US. The figures in this post update automatically.

## Sources
1. Freddie Mac, Primary Mortgage Market Survey (30-year fixed rate, week of 3 Dec 2026), https://www.freddiemac.com/pmms (accessed 8 Dec 2026).
2. US Census Bureau, New Residential Sales (median sales price of new houses sold, 2026-Q3), https://www.census.gov/construction/nrs/index.html (accessed 8 Dec 2026).
3. US Census Bureau, median household income 2025 (FRED series MEHOINUSA672N; FRED unreachable from our checker on 8 Dec 2026, verify link before publishing).
