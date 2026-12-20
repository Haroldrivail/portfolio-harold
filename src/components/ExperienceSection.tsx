import {
  CERTIFICATIONS,
  EDUCATIONS,
  EXPERIENCES,
  LANGUAGES,
  UI_COPY,
  type Locale,
} from '../data/portfolioData';

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const copy = UI_COPY.sections.experience;

  return (
    <section
      id="parcours"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border)] bg-[var(--surface)] py-[clamp(3rem,6vw,5rem)]"
    >
      <div className="mx-auto max-w-[74rem] px-[clamp(1rem,3vw,2rem)]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-medium tabular-nums text-[var(--accent)]">
                {copy.index}
              </p>
              <h2
                id="experience-heading"
                className="mt-2 text-[clamp(1.875rem,1.4rem+1vw,2.375rem)] font-normal leading-[1.08] text-[var(--ink)]"
              >
                {copy.title[locale]}
              </h2>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-9">
            <h3 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
              {copy.experienceHeading[locale]}
            </h3>

            <ol className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {EXPERIENCES.map((exp) => (
                <li
                  key={exp.id}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="font-mono text-xs tabular-nums text-[var(--accent)] sm:col-span-3 sm:pt-1.5">
                    {exp.period[locale]}
                  </p>

                  <div className="min-w-0 sm:col-span-9">
                    <h4 className="text-2xl font-normal leading-snug text-[var(--ink)]">
                      {exp.role[locale]}
                    </h4>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {exp.company} · {exp.location}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink)]">
                      {exp.highlights[locale].map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-[var(--accent)]">
                            —
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--ink-muted)] [overflow-wrap:anywhere]">
                      {exp.stack.join(' · ')}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--border)] pt-10 md:grid-cols-2">
              <div className="min-w-0">
                <h3 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                  {copy.educationHeading[locale]}
                </h3>

                <ol className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {EDUCATIONS.map((edu) => (
                    <li key={edu.id} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-lg font-normal leading-snug text-[var(--ink)]">
                          {edu.title[locale]}
                        </span>
                        <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                          {edu.period[locale]}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        {edu.institution}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="min-w-0">
                <h3 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                  {copy.certificationsHeading[locale]}
                </h3>

                <ul className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-4"
                    >
                      <div className="min-w-0">
                        <span className="block font-display text-lg font-normal leading-snug text-[var(--ink)]">
                          {cert.name}
                        </span>
                        <span className="text-xs text-[var(--ink-muted)]">
                          {cert.issuer}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--accent)]">
                        {cert.date[locale]}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {LANGUAGES.map((l) => `${l.name[locale]} (${l.level[locale]})`).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
