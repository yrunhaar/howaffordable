"use client";

import { useMemo, useState } from "react";
import { SourceBadge } from "@family/ui/SourceBadge";
import { COUNTRIES, COUNTRY_CODES } from "@/data/housing-data";
import provenance from "@/generated/provenance.json";
import { rentVsBuy } from "@/lib/rent-vs-buy";

type Prov = { source_url: string; updated_at: string; latest_year: number };
const P = provenance as unknown as Record<string, Prov>;

const money = (v: number, cur: string): string => `${Math.round(v).toLocaleString("en")} ${cur}`;

/** Pure calculator: the user's rent and deposit; price and rate default to the sourced figures. */
export default function RentVsBuyContent() {
  const [code, setCode] = useState<string>(COUNTRY_CODES[0] ?? "");
  const c = COUNTRIES[code];
  const [rent, setRent] = useState("");
  const [price, setPrice] = useState("");
  const [deposit, setDeposit] = useState("");
  const [years, setYears] = useState("25");

  const result = useMemo(() => {
    if (!c) return null;
    const monthlyRent = Number(rent);
    if (!(monthlyRent > 0)) return null;
    return rentVsBuy({
      price: price ? Number(price) : c.medianHomePrice,
      depositFraction: deposit ? Number(deposit) / 100 : c.minDownPaymentFraction,
      annualRatePct: c.mortgageRatePct,
      years: Number(years) || 25,
      monthlyRent,
    });
  }, [c, rent, price, deposit, years]);

  const field = "w-full rounded-lg border border-border bg-bg-card px-3 py-2";
  return (
    <main className="bg-bg-primary text-text-primary min-h-screen pt-20 pb-16 px-4">
      <article className="max-w-2xl mx-auto">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold mb-4">Rent vs buy</h1>
        <p className="text-text-secondary text-lg leading-relaxed mb-8">
          Enter what you pay in rent. The home price and mortgage rate start from the official figures for the country you
          pick, and you can overwrite the price and the deposit. There is no built-in rent level: the comparison uses only
          your numbers.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 mb-8">
          <label className="block">Country
            <select className={field} value={code} onChange={(e) => setCode(e.target.value)}>
              {COUNTRY_CODES.map((k) => <option key={k} value={k}>{COUNTRIES[k]!.flag} {COUNTRIES[k]!.name}</option>)}
            </select>
          </label>
          <label className="block">Your monthly rent{c ? ` (${c.currency})` : ""}
            <input className={field} inputMode="decimal" value={rent} onChange={(e) => setRent(e.target.value)} />
          </label>
          <label className="block">Home price{c ? ` (default ${money(c.medianHomePrice, c.currency)})` : ""}
            <input className={field} inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
          </label>
          <label className="block">Deposit %{c ? ` (default ${Math.round(c.minDownPaymentFraction * 100)}%)` : ""}
            <input className={field} inputMode="decimal" value={deposit} onChange={(e) => setDeposit(e.target.value)} />
          </label>
          <label className="block">Mortgage term (years)
            <input className={field} inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
          </label>
        </div>
        {c && (
          <div className="mb-6">
            <SourceBadge source={`Mortgage rate ${c.mortgageRatePct.toFixed(2)}%`} year={P[c.rateDataset]?.latest_year ?? 0} updated={P[c.rateDataset]?.updated_at ?? ""} href={P[c.rateDataset]?.source_url ?? ""} />
            <SourceBadge source={`Price ${c.priceBasis}`} year={P[c.priceDataset]?.latest_year ?? 0} updated={P[c.priceDataset]?.updated_at ?? ""} href={P[c.priceDataset]?.source_url ?? ""} />
          </div>
        )}
        {c && result && (
          <section aria-live="polite" className="rounded-xl border border-border bg-bg-card p-5 space-y-2">
            <p>Loan: <strong>{money(result.loan, c.currency)}</strong></p>
            <p>Monthly mortgage payment: <strong>{money(result.monthlyPayment, c.currency)}</strong></p>
            <p>Price-to-annual-rent: <strong>{result.priceToAnnualRent.toFixed(1)}</strong></p>
            <p>
              Monthly payment minus your rent: <strong>{money(result.monthlyGap, c.currency)}</strong>
              {result.monthlyGap > 0 ? " more per month to buy" : " less per month to buy"}. Payments only: taxes, upkeep and
              fees are not included.
            </p>
          </section>
        )}
      </article>
    </main>
  );
}
