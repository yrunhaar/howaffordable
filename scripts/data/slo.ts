/** Freshness SLO check: prints one line per dataset older than its allowed age; exit 1 on any breach. */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { readProvenance } from "@family/data";

/** Max age in days of `retrieved_at`, per dataset (slow annual releases get a year plus slack). */
export const SLO_DAYS: Readonly<Record<string, number>> = {
  "rate-us": 21,
  "rate-ecb": 70,
  "rate-gb": 70,
  "lvl-us": 150,
  "lvl-gb": 100,
  "lvl-ie": 100,
  "lvl-nl": 100,
  "lvl-se": 100,
  "lvl-au": 150,
  "lvl-be": 150,
  "lvl-fi": 100, "lvl-pt": 150, "lvl-no": 500, "lvl-fr": 500, "lvl-dk": 150,
  "rate-se": 70, "rate-no": 70, "rate-au": 70, "rate-dk": 70, "inc-eurostat-nac": 400,
  "idx-oecd-hpi": 150,
  "inc-us-fred": 400,
  "inc-eurostat-ilc": 400,
  "inc-oecd-idd": 600,
};

export function breaches(
  entries: readonly { readonly id: string; readonly retrievedAt: string }[],
  now: Date,
): readonly string[] {
  return entries.flatMap(({ id, retrievedAt }) => {
    const limit = SLO_DAYS[id] ?? 400;
    const age = Math.floor((now.getTime() - new Date(retrievedAt).getTime()) / 86_400_000);
    return Number.isFinite(age) && age <= limit ? [] : [`${id}: retrieved ${retrievedAt}, ${age} days old, limit ${limit}`];
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = process.cwd();
  const ids = readdirSync(join(root, "data", "provenance")).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
  const entries = ids.flatMap((id) => {
    const p = readProvenance({ root }, id);
    return p ? [{ id, retrievedAt: p.retrieved_at }] : [];
  });
  const out = breaches(entries, new Date());
  for (const line of out) console.log(line);
  if (out.length > 0) process.exit(1);
  console.log(`slo ok (${entries.length} datasets)`);
}
