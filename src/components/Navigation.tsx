"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { localePath, stripLocale } from "@family/i18n/urls";
import { SiteHeader, type NavItem } from "@family/layout/SiteHeader";
import { router } from "@/site.config";
import { LocaleMenu } from "@family/layout/LocaleMenu";
import { CHROME } from "@family/i18n/chrome";

/** Home is active on the root and on a single-segment country page. */
function isHomePath(path: string): boolean {
  if (path === "/" || path === "") return true;
  const segments = path.split("/").filter(Boolean);
  return segments.length === 1 && router.config.countrySlugs.includes(segments[0]);
}

/** howaffordable's header: the family SiteHeader fed with this site's links. */
export default function Navigation() {
  const pathname = usePathname();
  const { locale, t, setLocale } = useLanguage();

  const stripped = stripLocale(pathname || "/").path;
  const isActive = (defaultPath: string) =>
    defaultPath === "/" ? isHomePath(stripped) : stripped.startsWith(defaultPath);

  // Four links (Broadsheet masthead); home is the wordmark.
  const items = [
    { defaultPath: "/compare", label: t.nav.compare },
    { defaultPath: "/map", label: t.nav.map },
    { defaultPath: "/report", label: t.nav.report },
    { defaultPath: "/methodology", label: t.footer.methodology },
  ];
  const nav: readonly NavItem[] = items.map((item) => ({
    href: localePath(locale, item.defaultPath),
    label: item.label,
    active: isActive(item.defaultPath),
  }));

  // The family header keeps the language menu in its mobile sheet; here a compact menu also sits
  // beside the theme toggle on desktop (the nav gets matching right margin so nothing overlaps).
  return (
    <div className="relative md:[&_header_nav]:mr-[88px]">
      <SiteHeader
        siteId="howaffordable"
        locale={locale}
        homeHref={localePath(locale, "/")}
        siblingPath={localePath(locale, "/")}
        nav={nav}
        onLocaleChange={setLocale}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[var(--z-header)] hidden h-[68px] md:block">
        <div className="container-page flex h-full items-center justify-end">
          <div className="pointer-events-auto mr-[52px]">
            <LocaleMenu locale={locale} label={CHROME[locale].language} onSelect={setLocale} />
          </div>
        </div>
      </div>
    </div>
  );
}
