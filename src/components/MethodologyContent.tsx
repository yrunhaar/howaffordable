"use client";

import MethodologyData from "./MethodologyData";

import { useLanguage } from "./LanguageProvider";
import { METHODOLOGY } from "@/lib/i18n/content/methodology";

export default function MethodologyContent() {
  const { locale } = useLanguage();
  const c = METHODOLOGY[locale];

  return (
    <main className="container-page bg-surface text-fg pt-10 sm:pt-16 pb-24 text-base sm:text-[1.0625rem]">
      <article className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-8">
          {c.h1}
        </h1>

        <p className="text-fg-muted text-lg leading-relaxed mb-10">{c.intro}</p>

        {c.sections.map((s) => (
          <section key={s.heading} className="mb-10">
            <h2 className="font-display text-2xl font-bold mb-4">
              {s.heading}
            </h2>
            <div className="space-y-3 text-fg-muted leading-relaxed">
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold mb-4">
            {c.assumptions.heading}
          </h2>
          <ul className="list-disc list-inside text-fg-muted leading-relaxed space-y-2 ml-2">
            {c.assumptions.body.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold mb-4">
            Sources
          </h2>
          <ul className="list-none text-fg-muted leading-relaxed space-y-3 ml-2">
            {c.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-text hover:underline font-semibold"
                >
                  {s.title}
                </a>
                <span className="text-fg-muted"> — {s.note}</span>
              </li>
            ))}
          </ul>
        </section>
      <MethodologyData />
      </article>
    </main>
  );
}
