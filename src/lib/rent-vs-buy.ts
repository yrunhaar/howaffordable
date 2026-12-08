/** Pure rent-vs-buy arithmetic on user inputs. No built-in rent level: the user supplies their rent. */
export interface RentVsBuyInput {
  readonly price: number;
  readonly depositFraction: number;
  readonly annualRatePct: number;
  readonly years: number;
  readonly monthlyRent: number;
}

export interface RentVsBuyResult {
  readonly loan: number;
  readonly monthlyPayment: number;
  readonly priceToAnnualRent: number;
  /** Monthly payment minus rent; positive means buying costs more per month. */
  readonly monthlyGap: number;
}

export function monthlyPayment(loan: number, annualRatePct: number, years: number): number {
  const n = Math.round(years * 12);
  if (loan <= 0 || n <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  return r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
}

export function rentVsBuy(i: RentVsBuyInput): RentVsBuyResult {
  const loan = Math.max(0, i.price * (1 - i.depositFraction));
  const pay = monthlyPayment(loan, i.annualRatePct, i.years);
  return {
    loan,
    monthlyPayment: pay,
    priceToAnnualRent: i.monthlyRent > 0 ? i.price / (i.monthlyRent * 12) : 0,
    monthlyGap: pay - i.monthlyRent,
  };
}
