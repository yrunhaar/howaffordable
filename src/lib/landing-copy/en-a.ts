import type { LandingCopy } from "./types";

export const EN_A = {
  "how-much-house-can-i-afford": {
    title: "How much house can I afford?",
    seoTitle: "How much house can I afford? Max price from income and rates",
    description: "Work out the most home you could borrow for from your income, deposit, debts and today's mortgage rate, then compare it with the typical home price.",
    answer: "On the median household income in {c} ({income}), a 36% debt-to-income limit and a {rate} mortgage rate support a home of about {max}. The typical home there costs {price}. Change the income, deposit, debts or term below to see your own number.",
    sections: [
      { heading: "How the maximum price is worked out", paragraphs: [
        "The calculator takes the after-tax household income you enter, allows 36% of it to go on the mortgage and other debts each month, and turns that monthly budget into a loan using the country's current average mortgage rate and the term you choose. It then adds the deposit you have to reach a maximum home price.",
        "Lenders usually apply their limit to gross income, so using take-home pay is deliberately stricter. Treat the result as a cautious planning figure, not an offer. Real limits differ by lender, loan type and credit history, and some countries also cap the loan as a multiple of income.",
      ] },
      { heading: "What moves the number most", paragraphs: [
        "Rates matter more than most people expect. In {c}, one extra percentage point on the mortgage rate cuts the price this income supports by about {delta}. Longer terms raise the maximum but cost more interest overall. Existing monthly debts come straight off the budget, so clearing a car loan can lift your maximum more than a pay rise of the same size.",
      ], table: "borrow" },
    ],
    faq: [
      { question: "What income do I need for a typical home in {c}?", answer: "A typical home in {c} costs {price}, or {ratio} years of median household income ({income}). At the current rate of {rate}, the 36% budget on that income supports about {max}. Whether you need more or less depends on your deposit, debts and term." },
      { question: "What is the 28/36 rule?", answer: "It is a rule of thumb: housing costs of no more than 28% of gross income and total debt payments of no more than 36%. Lenders set their own limits. This calculator applies the 36% total-debt limit to the after-tax income you enter, which is stricter than a gross-income test." },
      { question: "Does my deposit matter?", answer: "Yes. The deposit is added to the loan to give the price you can pay, and a larger deposit also lowers the monthly payment on any given price. In {c} the calculator assumes a minimum deposit of {dep} of the price for the typical home." },
      { question: "Gross or net income?", answer: "Enter after-tax household income, the combined take-home pay of everyone who will be on the loan. Lenders usually test gross income, so our figure is the more cautious one." },
      { question: "Do interest rates change the answer much?", answer: "Substantially. One percentage point more on the rate removes about {delta} from the maximum price at median income in {c}. Rates used here are the latest published averages ({period}), not a quote." },
      { question: "Is this financial advice?", answer: "No. It is an educational estimate from public statistics. Speak to a lender or an independent adviser before making decisions." },
    ],
  },
  "mortgage-on-my-salary": {
    title: "How much can I borrow on my salary?",
    seoTitle: "How much mortgage can I get on my salary? Borrowing estimate",
    description: "Enter your household income and see the largest mortgage a standard debt-to-income test allows at today's average rate, by country.",
    answer: "On a household income of {income}, the median in {c}, a 36% debt-to-income budget at {rate} over 30 years supports a home price of roughly {max}, deposit included. The monthly payment on the median home is {pay}, which is {burden} of that income.",
    sections: [
      { heading: "From salary to loan", paragraphs: [
        "Start with what you take home each month across everyone on the application. The calculator lets 36% of it go to housing and other debts, subtracts debts you already pay, and converts what is left into a loan size at the average mortgage rate and your chosen term. That is the same arithmetic a lender's affordability model uses, simplified.",
        "Two borrowers on the same salary can get very different answers. A car loan or student-loan payment reduces the budget one for one, and a longer term lowers the monthly payment on the same loan.",
      ] },
      { heading: "Rules differ by country", paragraphs: [
        "Some countries limit the loan as a multiple of income, others cap the loan against the property value, and many require lenders to stress-test the payment against a higher rate. Our guide on lending limits by country sets out the main rules with sources. The table shows each country's current average mortgage rate and the maximum home price this method gives at its median income.",
      ], table: "borrow" },
    ],
    faq: [
      { question: "How much can I borrow on my salary?", answer: "Enter your household income in the calculator. For the median income in {c} ({income}) the method gives about {max} as a maximum home price including the minimum deposit. Your debts, term and deposit change it." },
      { question: "What multiple of salary is that?", answer: "At the median income in {c}, the maximum price above is about {tenth} times annual income. Lenders and regulators in some countries cap the loan at a set multiple, so check the rule where you live." },
      { question: "Can two people apply together?", answer: "Yes, and the calculator expects it: enter the combined after-tax income of everyone on the loan, and the combined monthly debts." },
      { question: "How does the term change the answer?", answer: "A longer term lowers the monthly payment, so the same budget supports a larger loan, but you pay more interest in total. The default is 30 years; change it in the calculator." },
      { question: "Do banks stress-test the payment?", answer: "Many do. Regulators in several countries require lenders to check that you could still pay if rates were higher. We do not model that, so a lender may offer less than this estimate." },
      { question: "Is this a mortgage offer?", answer: "No. It is an estimate from public data and a standard test. Only a lender can tell you what it would actually lend." },
    ],
  },
  "years-to-buy-a-house": {
    title: "How many years of income does a house cost?",
    seoTitle: "How many years of income to buy a house? Price-to-income by country",
    description: "A typical home costs several years of household income, and the number has changed a lot since 1990. See it for 12 countries, then check your own.",
    answer: "A typical home in {c} costs {price}, which is {ratio} years of median household income ({income}). In {firstYear} it was {firstRatio} years. The most affordable of the {n} countries we track is {best} at {bestRatio}; the least is {worst} at {worstRatio}.",
    sections: [
      { heading: "What the ratio means", paragraphs: [
        "The price-to-income ratio divides a typical home price by a typical yearly household income. A ratio of {ratio} means a home costs {ratio} years of income before tax, interest and everything else. It is the simplest way to compare homes across places and decades, because it cancels out inflation and currency.",
        "Price bases differ between countries (new or existing homes, mean or median, whole country or flats only), so we compare trends within a country like for like and treat cross-country gaps as indicative. Each country page states its basis.",
      ] },
      { heading: "Then and now", paragraphs: [
        "Prices and incomes rarely move together. The table compares the earliest year in our series with the latest for each country. Use it to see whether your country is a place where homes have become more or less affordable over time, then open the calculator to see what the ratio means for your income.",
      ], table: "history" },
    ],
    faq: [
      { question: "How many years of salary is a house?", answer: "In {c}, the typical home costs {ratio} years of median household income. Your own figure is your home price divided by your household income; the calculator does it for you." },
      { question: "Was it easier in {firstYear}?", answer: "In {c} the ratio was {firstRatio} in {firstYear} and is {lastRatio} in {lastYear}. Compare each country in the table above; they have not all moved the same way." },
      { question: "Why is the ratio higher in some countries?", answer: "Because homes cost more relative to incomes there. Land supply, planning rules, interest rates, lending rules and population growth all play a part. Our guide on why house prices rose faster than wages sets out the evidence." },
      { question: "How is the ratio calculated?", answer: "National statistics offices provide price levels, and OECD or Eurostat provide household incomes. We divide one by the other and label the basis. See the methodology page for sources." },
      { question: "Does the ratio include my deposit?", answer: "No. It is the full price against a year's income. For deposit timing, see how long it takes to save one." },
      { question: "Can I trust cross-country comparisons?", answer: "Use them as a guide, not a ranking. Price and income definitions differ, and we say so wherever we compare. Trends within one country are more reliable." },
    ],
  },
  "will-i-ever-afford-a-house": {
    title: "Will I ever afford a house?",
    seoTitle: "Will I ever afford a house? What it takes in your country",
    description: "A straight answer from the numbers: how many years of saving a deposit takes, what you could borrow, and how each country compares. No forecasts.",
    answer: "At median household income in {c} ({income}), saving {savePct} a year, the {dep} deposit on a typical {price} home ({depAmt}) takes about {years} years. The calculator below starts from that scenario so you can change the savings rate and see how the answer moves.",
    sections: [
      { heading: "What the numbers can and cannot say", paragraphs: [
        "We do not forecast prices, rates or wages, so we cannot tell you whether a home will become more or less affordable. What the data can do is show you today's position and the levers you control: the share of income you save, the deposit you need, and the price range you can borrow for.",
        "The scenario assumes a steady savings rate and a fixed home price. In reality prices and incomes both move, so rerun the calculation once a year with the latest data.",
      ] },
      { heading: "How long a deposit takes by country", paragraphs: [
        "The table applies the same scenario in every country: median income, the preset savings rate and each country's minimum deposit on a typical home. The differences come from the price-to-income ratio and from deposit rules, which range from nothing to a fifth of the price.",
      ], table: "deposit" },
    ],
    faq: [
      { question: "Will prices fall?", answer: "We do not forecast. The ratio of price to income in {c} has gone from {firstRatio} in {firstYear} to {lastRatio} in {lastYear}; what happens next depends on rates, supply and incomes." },
      { question: "What if I save more?", answer: "Saving {savePct} of income gives about {years} years to a deposit in this scenario. Raise the savings rate in the calculator to see the effect; the time falls roughly in proportion." },
      { question: "Should I wait?", answer: "That is a personal and financial decision we cannot make for you. The calculator shows what the current numbers imply; a lender or independent adviser can advise on timing." },
      { question: "How do other countries compare?", answer: "The table above shows the same scenario in each country. {best} has the lowest price-to-income ratio of the {n} countries ({bestRatio}); {worst} the highest ({worstRatio})." },
      { question: "Are there schemes that help buyers?", answer: "Many countries have deposit or tax schemes for first-time buyers. We do not model them, so check your government's housing pages." },
      { question: "Is this financial advice?", answer: "No. It is an educational estimate from public statistics." },
    ],
  },
} as const satisfies Record<string, LandingCopy>;
