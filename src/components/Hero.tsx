import { ArrowDown, Download } from 'lucide-react';
import { IDENTITY, UI_COPY, type Locale } from '../data/portfolioData';

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[74rem] px-[clamp(1rem,3vw,2rem)] pt-[clamp(2.25rem,5vw,4rem)] pb-[clamp(2.25rem,4vw,3.5rem)]">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-8">
            <p className="mb-5 flex items-start gap-2.5 text-sm text-[var(--ink-muted)]">
              <span
                aria-hidden="true"
                className="mt-[0.4375rem] h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
              />
              <span>{UI_COPY.heroEyebrow[locale]}</span>
            </p>

            <h1 className="hero-title font-normal text-[var(--ink)]">
              {IDENTITY.displayName}
            </h1>

            <p className="mt-6 max-w-[38rem] text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {UI_COPY.heroSubtitle[locale]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={IDENTITY.cvUrl}
                download="CV-DONGMO-HAROLD.pdf"
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-[0.25rem] bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--on-accent)] no-underline transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{UI_COPY.heroPrimaryAction[locale]}</span>
              </a>

              <a
                href="#projets"
                className="inline-flex min-h-[2.75rem] items-center gap-1.5 border-b border-[var(--border-strong)] px-0.5 text-sm font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{UI_COPY.heroSecondaryAction[locale]}</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="min-w-0 divide-y divide-[var(--border)] border-t border-[var(--border)] lg:col-span-4">
            {UI_COPY.heroMeta.map((item) => (
              <div key={item.label.fr} className="py-3">
                <dt className="font-mono text-xs text-[var(--ink-muted)]">
                  {item.label[locale]}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                  {item.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
