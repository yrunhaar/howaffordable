import type { LandingCopy } from "./types";

export const EN_B = {
  "how-long-to-save-for-a-deposit": {
    title: "How long does it take to save for a deposit?",
    seoTitle: "How long to save for a house deposit? Years by country",
    description: "Years needed to save a house deposit on median income at a steady savings rate, for 12 countries, with the calculator preset to your scenario.",
    answer: "In {c}, a typical home costs {price} and the minimum deposit is {dep}, or {depAmt}. Saving {savePct} of a median household income ({income}) a year, that takes about {years} years from zero.",
    sections: [
      { heading: "The arithmetic", paragraphs: [
        "Years to deposit equals the deposit you need, less what you already have, divided by what you save each year. The deposit is the country's minimum share of a typical home price. What you save is a share of income, so a higher income shortens the wait, but so does a lower price or a lower required deposit.",
        "The calculation ignores returns on savings and any rise in prices while you save. In a market where prices are rising faster than your savings, the target moves away from you; where they are flat or falling, you catch up sooner.",
      ] },
      { heading: "The same scenario in every country", paragraphs: [
        "The table fixes the savings rate at {savePct} of median income and shows the minimum deposit and the time it takes in each country. Change the rate or your starting savings in the calculator to personalise it.",
      ], table: "deposit" },
    ],
    faq: [
      { question: "How long does it take to save a deposit in {c}?", answer: "About {years} years at {savePct} of median household income, for the {dep} minimum deposit ({depAmt}) on a typical home of {price}." },
      { question: "What savings rate should I use?", answer: "Use what you can realistically keep saving after essential costs. The calculator accepts any rate from 0 to 100%; try several to see the range." },
      { question: "Is the minimum deposit enough?", answer: "It is the usual minimum in our model. A larger deposit lowers the loan, the monthly payment and often the interest rate you are offered. Buying costs such as taxes and fees are not included." },
      { question: "Do rising prices change the answer?", answer: "Yes. We hold the price constant. If prices rise while you save, the deposit target rises too." },
      { question: "What about help from family or schemes?", answer: "Gifts and first-time-buyer schemes can shorten the wait. We do not model them; enter any gift as starting savings in the calculator." },
      { question: "Is this financial advice?", answer: "No. It is an educational estimate from public statistics." },
    ],
  },
  "how-much-deposit-for-a-house": {
    title: "How much deposit do I need for a house?",
    seoTitle: "How much deposit do I need for a house? Minimums by country",
    description: "The minimum deposit our model uses in each of 12 countries, what that is in cash for a typical home, and how a bigger deposit changes what you can buy.",
    answer: "In {c}, the minimum deposit in our model is {dep} of the price. On a typical home of {price} that is {depAmt}. A deposit above the minimum raises the price you can pay by the same amount and lowers your monthly payment.",
    sections: [
      { heading: "Minimum, usual and comfortable", paragraphs: [
        "Lenders set a minimum share of the price you must pay yourself, and the figure varies by country, loan type and your profile. Our model uses one stated minimum per country, listed in the methodology, so every page works the same way. Some lenders accept less with insurance or guarantees; some ask for more.",
        "A bigger deposit helps three ways: you borrow less, the monthly payment falls, and lenders often price lower loan-to-value mortgages more cheaply. It also needs more saving time, so the trade-off is yours to weigh.",
      ] },
      { heading: "Deposit needed by country", paragraphs: [
        "The table shows the minimum deposit share, what that is in cash on a typical home, and how long it takes to save at the preset savings rate.",
      ], table: "deposit" },
    ],
    faq: [
      { question: "How much deposit do I need in {c}?", answer: "Our model uses {dep} of the price, which is {depAmt} on a typical home of {price}. Actual lender requirements vary." },
      { question: "Can I buy with a smaller deposit?", answer: "Sometimes, through guarantees, insurance or government schemes, usually at a cost or with conditions. We do not model them." },
      { question: "Does a bigger deposit lower my payment?", answer: "Yes. It reduces the loan, and the monthly payment falls in proportion. At {rate}, the payment on the typical home in {c} with the minimum deposit is about {pay} a month." },
      { question: "Do buying costs come out of the deposit?", answer: "Usually they are on top: taxes, legal and agent fees vary widely by country and are not included here." },
      { question: "Is a 20% deposit standard?", answer: "It is the figure many people quote, but it is not universal. The table shows the minimum we assume in each country." },
      { question: "Is this financial advice?", answer: "No. It is an educational estimate from public statistics." },
    ],
  },
  "is-it-a-good-time-to-buy-a-house": {
    title: "Is it a good time to buy a house?",
    seoTitle: "Is it a good time to buy a house? What rates and prices show",
    description: "We cannot call the market, but we can show what today's prices, incomes and mortgage rates mean for the monthly payment on a typical home.",
    answer: "We do not predict markets. What the data show for {c}: a typical home costs {ratio} years of income, the average mortgage rate is {rate} ({period}), and the monthly payment on that home with the minimum deposit is about {pay}, or {burden} of median household income.",
    sections: [
      { heading: "What we can say, and what we cannot", paragraphs: [
        "Whether now is a good time depends on things this site cannot see: your job security, your plans, how long you will stay, local prices and what rents cost near you. We can show how today's prices, incomes and rates combine, and how that compares with the past and with other countries.",
        "Rates move the monthly cost directly. In {c}, one percentage point on the mortgage rate changes the price a median income can support by about {delta}. Prices move the deposit and the loan. Neither is predictable, so any plan that only works at one rate is fragile.",
      ] },
      { heading: "Today's monthly burden by country", paragraphs: [
        "The table shows each country's current average rate, the monthly mortgage payment on a typical home and what share of median household income it takes. Rent versus buy is a separate question; the rent-vs-buy calculator compares them.",
      ], table: "burden" },
    ],
    faq: [
      { question: "Will prices or rates fall?", answer: "We do not forecast either. The price-to-income ratio in {c} was {firstRatio} in {firstYear} and is {lastRatio} in {lastYear}." },
      { question: "What does a payment cost today?", answer: "On the typical home in {c} with the minimum deposit and a 30-year term at {rate}, about {pay} a month, which is {burden} of median household income." },
      { question: "Should I wait for lower rates?", answer: "We cannot advise on timing. The calculator shows how much a rate change moves your budget, so you can test the cases you worry about." },
      { question: "Is renting better right now?", answer: "It depends on local rents, how long you stay and your costs. Use the rent-vs-buy calculator with your own numbers." },
      { question: "How often is the data updated?", answer: "Rates refresh as the sources publish (weekly for the US), prices monthly or quarterly, incomes yearly. The changelog lists each update." },
      { question: "Is this financial advice?", answer: "No. It is an educational estimate from public statistics." },
    ],
  },
  "what-percentage-of-income-for-housing": {
    title: "What percentage of income should go on housing?",
    seoTitle: "What percentage of income should go on a mortgage or housing?",
    description: "There is no single official figure. See what a mortgage on a typical home takes from median income in 12 countries, and the share lenders test against.",
    answer: "There is no official single threshold. For reference, a mortgage on the typical home in {c} takes about {burden} of median household income: {pay} a month on a {price} home at {rate} with the minimum deposit. Lenders test the whole debt load, commonly around 36% of income.",
    sections: [
      { heading: "Rules of thumb and their limits", paragraphs: [
        "Guidelines such as the 28/36 rule express housing and total debt as shares of income. They are rough defaults, and the US Consumer Financial Protection Bureau notes that different lenders and loan types set different limits. Our guide on how much house you can afford sets out the sources.",
        "What is comfortable also depends on income level, other costs, household size and how stable your income is. A share that suits a high earner can be hard on a low one, because the remainder is what you live on.",
      ] },
      { heading: "The burden on a typical home", paragraphs: [
        "The table shows the monthly mortgage on a typical home as a share of median household income in each country, using each country's current average rate and minimum deposit. It leaves out tax, insurance and maintenance, which add to the cost of owning.",
      ], table: "burden" },
    ],
    faq: [
      { question: "What percentage of income should go on housing?", answer: "There is no single correct figure. Our calculator uses 36% of after-tax income for total debts including the mortgage, a stricter basis than the gross-income tests many lenders use." },
      { question: "What share does a typical mortgage take in {c}?", answer: "About {burden} of median household income: {pay} a month on a home of {price}, {dep} deposit, {rate} rate, 30 years." },
      { question: "Does the share include other costs?", answer: "No. Property tax, insurance, maintenance and service charges are extra." },
      { question: "What about rent?", answer: "Rent is a separate cost with its own data. We do not publish a national rent series yet; the rent-vs-buy calculator uses the figures you enter." },
      { question: "Is a lower share always better?", answer: "A lower share leaves more room for other spending and for shocks such as rate rises, but it may mean a smaller or more distant home. That choice is yours." },
      { question: "Is this financial advice?", answer: "No. It is an educational estimate from public statistics." },
    ],
  },
  "28-36-rule": {
    title: "The 28/36 rule: what it means for your mortgage",
    seoTitle: "28/36 rule calculator: debt-to-income limits for a mortgage",
    description: "The 28/36 rule explained with a calculator: how the debt-to-income limit turns your income and debts into a maximum mortgage, and why lenders differ.",
    answer: "The 28/36 rule says housing costs should stay under 28% of gross income and all debts under 36%. This calculator applies the 36% limit to the after-tax income you enter. At the median income in {c} ({income}) and a {rate} rate that supports about {max}.",
    sections: [
      { heading: "What the two numbers mean", paragraphs: [
        "The first number, 28%, is the front-end ratio: housing costs against gross income. The second, 36%, is the back-end ratio: housing plus every other monthly debt payment. In practice lenders set their own limits, often higher for borrowers with strong credit and lower for riskier loans, as the US Consumer Financial Protection Bureau explains.",
        "Debt payments matter as much as income. A monthly debt of a few hundred reduces the maximum loan by tens of thousands. The calculator opens with an existing debt of 5% of monthly income so you can see this effect; set it to zero or to your own figure.",
      ] },
      { heading: "How the basis affects the result", paragraphs: [
        "Lenders usually test gross income. This site tests after-tax income, which is lower, so our figures are the cautious end of what a lender might allow. The table shows the maximum home price this method gives at median income in each country, with the rate used.",
      ], table: "borrow" },
    ],
    faq: [
      { question: "What is the 28/36 rule?", answer: "A guideline: no more than 28% of gross income on housing and no more than 36% on all debt payments together." },
      { question: "Is it a hard limit?", answer: "No. Lenders and loan products set different limits, and some accept higher ratios. The rule is a planning guide." },
      { question: "Which income does the calculator use?", answer: "The after-tax household income you enter, which is stricter than the gross income most lenders use." },
      { question: "What counts as debt?", answer: "Monthly payments on loans and credit that will continue after you buy, such as car and student loans and card minimums. Rent ends when you buy, so it does not count." },
      { question: "What does it give for {c}?", answer: "At the median income of {income}, about {max}, with a monthly payment of {pay} on a typical home." },
      { question: "Is this financial advice?", answer: "No. It is an educational estimate from public statistics." },
    ],
  },
  "most-affordable-countries-to-buy-a-house": {
    title: "Most affordable countries to buy a house",
    seoTitle: "Most affordable countries to buy a house: price-to-income ranking",
    description: "12 countries ranked by how many years of household income a typical home costs, with prices, incomes and the basis for each. Trends are more reliable than gaps.",
    answer: "Of the {n} countries we track, {best} has the lowest ratio of home price to household income ({bestRatio} years) and {worst} the highest ({worstRatio}). Price and income bases differ between countries, so treat the order as indicative.",
    sections: [
      { heading: "How to read the ranking", paragraphs: [
        "The ranking sorts countries by price-to-income: the typical home price divided by median household income. A lower number means a home costs fewer years of income. It says nothing about wages in absolute terms, the quality of homes, or what you can earn if you move.",
        "Source definitions differ: some countries give a national average for all homes, some only new or existing homes, and the US income measure is not adjusted for household size. We state each basis on its country page and avoid over-reading small gaps.",
      ] },
      { heading: "Ranked by years of income", paragraphs: [
        "Open any country for its price and income history since 1990, and use the compare page to put two side by side. Then use the calculator to see what your own income buys in each.",
      ], table: "ratio" },
    ],
    faq: [
      { question: "Which country is the most affordable?", answer: "On our data, {best}, at {bestRatio} years of income. The least affordable is {worst} at {worstRatio}." },
      { question: "Can I compare countries fairly?", answer: "Roughly. Bases differ, so use the ranking as a guide and rely on within-country trends for precision." },
      { question: "What is missing from the list?", answer: "A country appears only when we have an official price level, a matching income series and a current mortgage rate. Others are listed as pending, not estimated." },
      { question: "Does a low ratio mean it is easy to buy?", answer: "Not necessarily. Deposits, lending rules, rates and local incomes matter too." },
      { question: "How often does the ranking change?", answer: "Prices update monthly or quarterly and incomes yearly, so the order shifts slowly. The changelog shows each update." },
      { question: "Where do the numbers come from?", answer: "National statistics offices, the OECD, Eurostat and central banks. See the data page for every source and date." },
    ],
  },
  "first-time-buyer-affordability": {
    title: "First-time buyer affordability",
    seoTitle: "First-time buyer affordability: what you can buy and how long it takes",
    description: "A first-time buyer view: starting from savings and a modest income, how much you could borrow, the deposit needed and how long saving takes, by country.",
    answer: "A first-time buyer in {c} on the median household income ({income}) with savings of a tenth of a year's income needs {depAmt} for the {dep} minimum deposit on a typical {price} home. At {savePct} saved a year that is about {years} years. The calculator opens with this scenario.",
    sections: [
      { heading: "What changes for a first-time buyer", paragraphs: [
        "A first-time buyer has no home equity to sell, so the deposit comes from savings, gifts or schemes. That makes the savings rate and the minimum deposit the main constraints, followed by the borrowing limit that your income and any existing debts allow.",
        "The scenario assumes you start with savings worth 10% of a year's income. Replace it with your own figure; the result updates in the calculator. First-time-buyer schemes and tax reliefs exist in many countries, but they change often and are not included.",
      ] },
      { heading: "Deposit and saving time by country", paragraphs: [
        "The table applies the same scenario everywhere so you can see where a first-time buyer faces the biggest deposit and the longest wait. Read the guide on lending limits by country for the rules that apply where you live, and treat every figure here as a planning estimate rather than an offer from a lender.",
      ], table: "deposit" },
    ],
    faq: [
      { question: "How much can a first-time buyer borrow?", answer: "On median household income in {c}, about {max} as a maximum home price under the 36% test. Your income and debts will differ." },
      { question: "How big a deposit do I need?", answer: "Our model uses {dep} of the price: {depAmt} on a typical home of {price}." },
      { question: "How long will saving take?", answer: "About {years} years at {savePct} of median income a year, starting from a small cushion. Adjust the rate and savings in the calculator." },
      { question: "Are there first-time-buyer schemes?", answer: "Many countries offer them, usually with conditions. We do not model them; check your government's housing pages." },
      { question: "What are the other costs of buying?", answer: "Taxes, legal and agent fees, surveys and moving costs vary by country and are not included here." },
      { question: "Is this financial advice?", answer: "No. It is an educational estimate from public statistics." },
    ],
  },
} as const satisfies Record<string, LandingCopy>;
