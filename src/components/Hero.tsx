import { ArrowDownRight, Download } from 'lucide-react';
import { IDENTITY, UI_COPY, type Locale } from '../data/portfolioData';

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  return (
    <section
      id="top"
      className="hero-band relative isolate flex items-end overflow-hidden border-b border-[var(--border)] bg-[#0c0f12] text-[#f3f5f7]"
    >
      <img
        src="/hero-atelier.webp"
        alt=""
        width={1344}
        height={756}
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-right"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(95deg, var(--hero-scrim-start) 0%, var(--hero-scrim-mid) 56%, var(--hero-scrim-end) 100%), linear-gradient(180deg, rgba(12, 15, 18, 0.25) 0%, rgba(12, 15, 18, 0.72) 100%)',
        }}
      />

      <div className="mx-auto w-full max-w-[76rem] px-[clamp(1rem,3vw,2rem)] py-[clamp(2.25rem,5vw,4rem)]">
        <div className="max-w-[46rem]">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-normal text-[#2dd4bf]">
            {UI_COPY.heroEyebrow[locale]}
          </p>

          <h1 className="hero-title font-bold text-white">
            {IDENTITY.displayName}
          </h1>

          <p className="mt-4 max-w-[42rem] text-base leading-relaxed text-[#d7dde3] sm:text-lg">
            {UI_COPY.heroSubtitle[locale]}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={IDENTITY.cvUrl}
              download="CV-DONGMO-HAROLD.pdf"
              className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-[0.375rem] bg-[#2dd4bf] px-4 py-2.5 text-sm font-semibold text-[#061317] no-underline transition-colors hover:bg-[#5eead4]"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{UI_COPY.heroPrimaryAction[locale]}</span>
            </a>

            <a
              href="#projets"
              className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-[0.375rem] border border-[#f3f5f7]/35 bg-[#0c0f12]/55 px-4 py-2.5 text-sm font-medium text-[#f3f5f7] no-underline backdrop-blur-sm transition-colors hover:border-[#2dd4bf] hover:text-[#2dd4bf]"
            >
              <span>{UI_COPY.heroSecondaryAction[locale]}</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-5 lg:grid-cols-4">
          {UI_COPY.heroMeta.map((item) => (
            <div key={item.label.fr} className="min-w-0">
              <dt className="font-mono text-xs text-[#9ca6b0]">{item.label[locale]}</dt>
              <dd className="mt-1 text-sm font-medium text-[#f3f5f7]">{item.value[locale]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
