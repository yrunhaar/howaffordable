---
slug: what-changed-this-release
title: "What moved in the latest price data: the first release"
description: "Our 8 December 2026 release added 27 datasets and revised one, with no changed values. What went in, which country is missing, and how future release notes will work."
type: BlogPosting
dataYear: "release 2026-12-08"
bindings: data/changes.jsonl; src/generated/changelog.json; src/generated/provenance.json; src/generated/housing.json (pending)
links: [/changelog, /methodology, /insights/rates-this-month, /insights/price-to-income-since-1990, /data]
---

# What moved in the latest price data: the first release

**In short:** the 8 December 2026 release is our first. Its change log has **28 entries**: **27 additions** and **1 revision**,
and **0 changed values**, because there was nothing earlier to compare against. This post lists what went in. In later months it
will report what moved.

## How a release note works
Each time a data source is refreshed, we compare the new file with the previous snapshot and write one line to a change log:
the dataset, the date, the vintage (the period the data cover), the number of rows, and whether it was *added*, *revised*
or *unchanged*. A *revision* means the source republished data for periods we already held; the *changes* count is how many values
differed. The log is public: see [our changelog](/changelog).

This matters because official statistics are revised. A house price index, or an income estimate, can move after
first publication. If a number on this site changes, you should be able to see why.

## What went in on 8 December 2026
| Group | Entries | Datasets (vintage) |
|---|---|---|
| House price levels | 13 | US (Q3 2026), UK (Sep 2026), Ireland (Sep 2026), Netherlands (Oct 2026; plus a 1995-01 series start), Sweden (Nov 2026), Australia (Q3 2026), Belgium (Q2 2026), Finland (Oct 2026), Portugal (Q2 2026), Norway (2024), France (2021 to 2025), Denmark (Sep 2025) |
| Mortgage rates | 7 | US (3 Dec 2026), UK (Nov 2026), euro area via ECB (7 rows, Oct 2026), Sweden, Norway, Australia, Denmark (Oct 2026) |
| Incomes | 5 | US (2025), Eurostat (2025; 9 and 3 rows), OECD income distribution (2023; 2 rows), Australia wage price index (11 rows) |
| House price indices | 3 | OECD: two additions (1,939 rows each) and one revision (2,103 rows) |

*Source: howaffordable change log, 8 Dec 2026 (data/changes.jsonl).*

Several things to note:

- **Mixed ages.** Norway's level is a 2024 value and France's covers sales from 2021 to 2025, while the US level is for Q3 2026.
  We show the vintage next to each number; where a level is older, a roll-forward using an index brings it to a comparable date.
- **Incomes lag.** Most incomes are for 2025, and the UK's is for 2023 (OECD). Incomes are published later than prices.
- **One revision.** The OECD house price index file was loaded twice and then revised, growing from 1,939 to 2,103 rows. The
  log counts 0 changed values, so no existing value was altered by the revision.

## What is missing
Luxembourg is listed as pending, with the price level as the missing piece, so we do not publish it. We would rather
leave a country out than estimate. The pending list is part of the data file and is shown on the [data page](/data).

## Why "0 changes" is the right answer today
Zero changed values is not a sign of stable data; it is a sign of a first load. In the next release, expect entries such as:

- a new quarter for the US, UK, Australia, Belgium or Portugal prices;
- a new monthly rate for each of the 12 countries, which will let [the rates post](/insights/rates-this-month) report a month-on-month change;
- revisions to past periods, with the count of values that differ.

We will report the numbers as they are, including when nothing moved.

## How to read the vintage
A *vintage* is the period a dataset covers, not the day we downloaded it. All 28 entries carry the same release date, 8 December 2026, but their vintages run from 1995 (the start of the Dutch price series) to 3 December 2026 (the latest US mortgage rate). When two numbers on a page have different vintages, the page says so. When the gap is large, as with Norway's 2024 level, we say that too and show how the figure was brought forward.

## What this means for you
If you use the calculator or have saved a result, the date and vintage printed with it tell you which release it
came from. A figure you saved in December 2026 is not wrong in January 2027 because of this process; it is dated.

## FAQ
**Where can I see the raw log?** In the [changelog](/changelog) and in the open data files on the [data page](/data).

**Do you correct errors?** Yes. A correction appears as a revision in the log with the number of values changed.

**Why are some sources older than others?** Statistics offices publish on their own schedules.

## Sources
1. Statistics Netherlands (CBS), https://opendata.cbs.nl/ (accessed 8 Dec 2026).
2. Eurostat, Mean and median income (ilc_di03), https://ec.europa.eu/eurostat/databrowser/view/ilc_di03 (accessed 8 Dec 2026).
3. OECD Data Explorer, https://data-explorer.oecd.org/ (accessed 8 Dec 2026).
4. European Central Bank, MFI interest rate statistics, https://data.ecb.europa.eu/data/datasets/MIR (accessed 8 Dec 2026).
5. Australian Bureau of Statistics, Wage Price Index, https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/wage-price-index-australia (accessed 8 Dec 2026).
6. Bank of England, Interactive Database, https://www.bankofengland.co.uk/boeapps/database/ (accessed 8 Dec 2026).
7. HM Land Registry, UK House Price Index, https://landregistry.data.gov.uk/app/ukhpi (accessed 8 Dec 2026).
