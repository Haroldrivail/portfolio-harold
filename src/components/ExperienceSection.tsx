import { Award, GraduationCap, Languages as LanguagesIcon } from 'lucide-react';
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
      <div className="mx-auto max-w-[76rem] px-[clamp(1rem,3vw,2rem)]">
        <p className="font-mono text-xs font-medium text-[var(--accent)]">// {copy.index}</p>
        <h2
          id="experience-heading"
          className="mt-1.5 text-[clamp(1.75rem,1.3rem+1.6vw,2.625rem)] font-bold text-[var(--ink)]"
        >
          {copy.title[locale]}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs font-semibold uppercase text-[var(--ink-muted)]">
              {copy.experienceHeading[locale]}
            </h3>

            <ol className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {EXPERIENCES.map((exp) => (
                <li key={exp.id} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-bold text-[var(--ink)]">{exp.role[locale]}</h4>
                    <span className="font-mono text-xs tabular-nums text-[var(--accent)]">
                      {exp.period[locale]}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                    {exp.company} · {exp.location}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--ink)]">
                    {exp.highlights[locale].map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {exp.stack.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[0.25rem] border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 font-mono text-xs text-[var(--ink-muted)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--ink-muted)]">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{copy.educationHeading[locale]}</span>
              </h3>

              <ol className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {EDUCATIONS.map((edu) => (
                  <li key={edu.id} className="py-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-base font-semibold text-[var(--ink)]">
                        {edu.title[locale]}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                        {edu.period[locale]}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                      {edu.institution}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-[var(--ink-muted)]">
                <Award className="h-4 w-4 text-[var(--accent-warm)]" aria-hidden="true" />
                <span>{copy.certificationsHeading[locale]}</span>
              </h3>

              <ul className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3.5"
                  >
                    <div>
                      <span className="block font-display text-sm font-semibold text-[var(--ink)]">
                        {cert.name}
                      </span>
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        {cert.issuer}
                      </span>
                    </div>
                    <span className="rounded-[0.25rem] border border-[var(--border)] bg-[var(--warm-tint)] px-2 py-0.5 font-mono text-xs tabular-nums text-[var(--accent-warm)]">
                      {cert.date[locale]}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <p className="flex items-center gap-2 font-mono text-xs font-medium text-[var(--ink-muted)]">
                  <LanguagesIcon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{LANGUAGES.map((l) => `${l.name[locale]} (${l.level[locale]})`).join(' · ')}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
