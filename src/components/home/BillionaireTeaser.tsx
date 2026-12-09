import { localePath } from "@family/i18n/urls";
import type { LocaleCode } from "@family/i18n/locales";
import { Reveal } from "@family/ui/motion/Reveal";
import type { HomeBroadsheetCopy } from "@/lib/i18n/content/home-broadsheet";

/** Teaser to howpoorami.org/how-long. Carries no billionaire figures (no open source), so nothing here needs a citation. */
export function BillionaireTeaser({ copy, locale }: { readonly copy: HomeBroadsheetCopy; readonly locale: LocaleCode }) {
  const href = `https://howpoorami.org${localePath(locale, "/how-long")}`;
  return (
    <Reveal as="section" className="container-page pt-24" aria-labelledby="teaser-h">
      <div className="grid gap-x-6 border-t border-fg pt-6 md:grid-cols-[64px_minmax(0,1fr)]">
        <span aria-hidden="true" className="num text-sm font-semibold leading-none pt-[0.55rem] text-accent-text">↗</span>
        <div>
          <h2 id="teaser-h" className="m-0 font-display text-3xl font-medium">{copy.teaserHeading}</h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-fg-muted">{copy.teaserBody}</p>
          <a href={href} className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">{copy.teaserCta} →</a>
        </div>
      </div>
    </Reveal>
  );
}
