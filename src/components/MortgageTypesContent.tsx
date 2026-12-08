import { getCountryByIso2 } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { REGIMES, type MortgageTypesCopy } from "@/lib/i18n/content/mortgage-types";

const LINK = "text-accent-periwinkle hover:underline";
const H2 = "font-[family-name:var(--font-heading)] text-2xl font-bold mb-4";

export default function MortgageTypesContent({ locale, copy }: { readonly locale: LocaleCode; readonly copy: MortgageTypesCopy }) {
  return (
    <main className="bg-bg-primary text-text-primary min-h-screen pt-20 pb-16 px-4">
      <article className="max-w-3xl mx-auto">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold mb-4">{copy.h1}</h1>
        <p className="text-text-secondary text-lg leading-relaxed mb-10">{copy.intro}</p>

        <section className="mb-10">
          <h2 className={H2}>{copy.tableHeading}</h2>
          <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-bg-card shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-text-muted text-xs uppercase tracking-wider text-left border-b border-border-subtle">
                  <th className="py-3 px-4">{copy.colCountry}</th>
                  <th className="py-3 px-4">{copy.colFix}</th>
                  <th className="py-3 px-4">{copy.colLock}</th>
                </tr>
              </thead>
              <tbody>
                {REGIMES.map((r, i) => {
                  const [fix, lock, note] = copy.rows[i]!;
                  const name = r.iso2.length > 1 ? copy.southLabel : (getCountryByIso2(r.iso2[0])?.forms[locale].name ?? r.iso2[0]);
                  return (
                    <tr key={r.iso2.join("-")} className="border-b border-border-subtle/50 last:border-b-0">
                      <td className="py-3 px-4">
                        <span className="mr-2">{r.flag}</span>
                        <span className="text-text-primary font-semibold">{name}</span>
                        <div className="text-xs text-text-muted mt-0.5">{note}</div>
                      </td>
                      <td className="py-3 px-4 text-text-primary">{fix}</td>
                      <td className="py-3 px-4 text-text-primary">{lock}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>{copy.meansHeading}</h2>
          <ul className="list-disc list-inside text-text-secondary leading-relaxed space-y-2 ml-2">
            {copy.means.map(([h, t]) => (
              <li key={h}><strong className="text-text-primary">{h}</strong> {t}</li>
            ))}
            <li>{copy.calcNote}</li>
          </ul>
        </section>

        <section>
          <h2 className={H2}>{copy.sourcesHeading}</h2>
          <ul className="list-disc list-inside text-text-secondary leading-relaxed space-y-2 ml-2">
            <li>
              <a href="https://www.imf.org/en/Publications/GFSR/Issues/2024/04/16/global-financial-stability-report-april-2024" target="_blank" rel="noopener noreferrer" className={LINK}>{copy.imf}</a>
              {" "}({copy.imfNote})
            </li>
            <li><a href="https://www.bis.org/publ/work864.htm" target="_blank" rel="noopener noreferrer" className={LINK}>{copy.bis}</a></li>
            <li>{copy.central}</li>
          </ul>
        </section>
      </article>
    </main>
  );
}
