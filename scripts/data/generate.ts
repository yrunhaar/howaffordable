/**
 * Prebuild: committed snapshots -> src/generated/*.json (gitignored). Pure and offline.
 * A country is published only when level + income + mortgage rate are all present;
 * otherwise it is listed in `pending` with the missing parts, and its routes 404.
 */
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readProvenance, readSnapshot, type Row } from "@family/data";
import { priceToIncomeHistory, rollForward, type QuarterIndex } from "../../src/lib/rollforward";
import { HOUSEHOLD_EQUIVALENCE, META, REFERENCE_FLOOR_AREA_M2, TARGET_ISO2 } from "./meta";

const root = process.cwd();
const out = join(root, "src", "generated");
mkdirSync(out, { recursive: true });

const load = (id: string): readonly Row[] => readSnapshot({ root }, id)?.snapshot.rows ?? [];
const one = (id: string, geo: string, metric: string): Row | undefined => load(id).find((r) => r.geo === geo && r.metric === metric);

const hpi = load("idx-oecd-hpi");
const quarterIndex = (geo: string): QuarterIndex =>
  Object.fromEntries(hpi.filter((r) => r.geo === geo && /^hpi_q\d$/.test(r.metric) && r.tag).map((r) => [r.tag!, r.value]));
const ydhAnnual = (geo: string): Record<number, number> =>
  Object.fromEntries(hpi.filter((r) => r.geo === geo && r.metric === "hpi_ydh").map((r) => [r.year, r.value]));

const countries: Record<string, unknown> = {};
const pending: Record<string, readonly string[]> = {};

for (const iso2 of TARGET_ISO2) {
  const m = META[iso2]!;
  const lvl = one(m.levelDataset, iso2, m.priceUnit === "per_m2" ? "price_per_m2" : "price_level");
  const inc = one(m.incomeDataset, iso2, "income_median_household") ?? one(m.incomeDataset, iso2, "income_median_eq");
  const rate = one(m.rateDataset, iso2, "mortgage_rate");
  const missing = [!lvl && "price level", !inc && "income", !rate && "mortgage rate"].filter((x): x is string => !!x);
  if (!lvl || !inc || !rate) { pending[iso2] = missing; continue; }
  const rolledSrc = rollForward(lvl.value, lvl.tag ?? String(lvl.year), quarterIndex(iso2));
  const perM2 = m.priceUnit === "per_m2";
  const area = perM2 ? REFERENCE_FLOOR_AREA_M2 : null;
  const roll = perM2 ? { ...rolledSrc, value: rolledSrc.value * REFERENCE_FLOOR_AREA_M2 } : rolledSrc;
  // Optional uprating of an older official income level with an official wage index (disclosed in the model).
  const wage = m.incomeUprateDataset ? load(m.incomeUprateDataset).filter((r) => r.geo === iso2 && r.metric === "wage_index") : [];
  const wageAt = (y: number) => wage.find((r) => r.year === y)?.value;
  const latestWage = wage.reduce<Row | undefined>((a, r) => (!a || r.year > a.year ? r : a), undefined);
  const upratable = latestWage && latestWage.year > inc.year && wageAt(inc.year) !== undefined;
  const incomeYear = upratable ? latestWage.year : inc.year;
  const baseIncome = upratable ? inc.value * (latestWage.value / wageAt(inc.year)!) : inc.value;
  const income = Math.round(m.incomeIsHousehold ? baseIncome : baseIncome * HOUSEHOLD_EQUIVALENCE);
  const ratio = roll.value / income;
  // m2 one year of median household income buys: exact where the source is per m2, else via the reference area.
  const pricePerM2 = perM2 ? rolledSrc.value : roll.value / REFERENCE_FLOOR_AREA_M2;
  countries[iso2] = {
    code: iso2,
    currency: m.currency,
    priceBasis: m.priceBasis,
    minDownPaymentFraction: m.minDownPaymentFraction,
    perM2: perM2 ? { value: rolledSrc.value, anchor: lvl.value, anchorPeriod: lvl.tag, areaM2: area, areaBasis: "reference assumption (family-wide)" } : null,
    m2PerYearIncome: Math.round((income / pricePerM2) * 10) / 10,
    m2Basis: perM2 ? "sourced price per m2" : `dwelling price / ${REFERENCE_FLOOR_AREA_M2} m2 reference area`,
    price: { anchor: perM2 ? lvl.value * REFERENCE_FLOOR_AREA_M2 : lvl.value, anchorPeriod: lvl.tag, value: roll.value, rolled: roll.rolled, factor: roll.factor, fromQuarter: roll.fromQuarter, toQuarter: roll.toQuarter, dataset: m.levelDataset },
    income: { value: income, year: incomeYear, equivalised: !m.incomeIsHousehold, source: inc.value, dataset: m.incomeDataset, ...(upratable ? { uprated: { from: inc.year, to: incomeYear, dataset: m.incomeUprateDataset } } : {}) },
    rate: { pct: rate.value, period: rate.tag, dataset: m.rateDataset },
    history: priceToIncomeHistory(ratio, ydhAnnual(iso2)),
  };
}

const provenance: Record<string, unknown> = {};
const ids = readdirSync(join(root, "data", "provenance")).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
for (const id of ids) {
  const p = readProvenance({ root }, id);
  if (p) provenance[id] = { source_id: p.source_id, source_url: p.source_url, licence: p.licence, retrieved_at: p.retrieved_at, updated_at: p.updated_at, latest_year: p.latest_year, vintage: p.vintage };
}

const write = (name: string, v: unknown) => writeFileSync(join(out, name), JSON.stringify(v));
write("housing.json", { countries, pending });
write("published.json", Object.keys(countries));
write("provenance.json", provenance);
console.log(`generate: published ${Object.keys(countries).join(" ")}; pending ${Object.entries(pending).map(([k, v]) => `${k}(${v.join("/")})`).join(" ")}`);
