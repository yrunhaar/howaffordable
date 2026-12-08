import { CATALOG } from "@/lib/catalog";
import { DATA_PAGES } from "@family/i18n/data-pages";
import type { LocaleCode } from "@family/i18n/locales";
import { METHOD_NOTES } from "@/lib/i18n/content/method-notes";

/** Generated "Sources and vintages" table plus the site notes on anchors, per-m2 prices and income, appended to /methodology. */
export default function MethodologyDataSection({ locale }: { readonly locale: LocaleCode }) {
  const m = DATA_PAGES[locale].method;
  const cols = DATA_PAGES[locale].data.cols;
  return (
    <section className="bg-surface text-fg px-4 pb-16">
      <div className="mx-auto max-w-4xl">
        <h2 id="sources-and-vintages" className="font-display text-2xl sm:text-3xl">{m.sourcesHeading}</h2>
        <p className="mt-3 text-sm text-fg-muted">{m.sourcesIntro}</p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-hairline">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface-raised text-fg-muted">
              <tr>{[cols.dataset, cols.source, cols.licence, cols.latest, cols.version].map((h) => <th key={h} scope="col" className="px-3 py-2 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {CATALOG.map((e) => (
                <tr key={e.id} className="border-t border-hairline">
                  <th scope="row" className="px-3 py-2 font-medium">{e.title}</th>
                  <td className="px-3 py-2">{e.publisher}</td>
                  <td className="px-3 py-2">{e.licence}</td>
                  <td className="px-3 py-2 font-mono">{e.latestYear}</td>
                  <td className="px-3 py-2 font-mono text-xs">{e.vintage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {METHOD_NOTES[locale].map(({ heading: h, text: t }) => (
          <div key={h} className="mt-8">
            <h3 className="font-display text-xl">{h}</h3>
            <p className="mt-2 text-fg-muted leading-relaxed">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
