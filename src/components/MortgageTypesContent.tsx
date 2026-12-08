import type { LocaleCode } from "@family/i18n/locales";
import type { MortgageTypesCopy } from "@/lib/i18n/content/mortgage-types";

const LINK = "text-accent-periwinkle hover:underline";
const H2 = "font-[family-name:var(--font-heading)] text-2xl font-bold mb-4";
const CFPB = "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-fixed-rate-and-adjustable-rate-mortgage-arm-loan-en-100/";
const PMMS = "https://www.freddiemac.com/pmms";

export default function MortgageTypesContent({ copy }: { readonly locale: LocaleCode; readonly copy: MortgageTypesCopy }) {
  return (
    <main className="bg-bg-primary text-text-primary min-h-screen pt-20 pb-16 px-4">
      <article className="max-w-3xl mx-auto">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold mb-4">{copy.h1}</h1>
        <p className="text-text-secondary text-lg leading-relaxed mb-10">{copy.intro}</p>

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
          <ol className="list-decimal list-inside text-text-secondary leading-relaxed space-y-2 ml-2">
            <li><a href={CFPB} target="_blank" rel="noopener noreferrer" className={LINK}>{copy.cfpb}</a></li>
            <li><a href={PMMS} target="_blank" rel="noopener noreferrer" className={LINK}>{copy.pmms}</a></li>
          </ol>
        </section>
      </article>
    </main>
  );
}
