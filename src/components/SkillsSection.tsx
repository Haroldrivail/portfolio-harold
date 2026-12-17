import { SKILL_PILLARS, UI_COPY, type Locale } from '../data/portfolioData';

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const copy = UI_COPY.sections.skills;

  return (
    <section
      id="competences"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-[clamp(3rem,6vw,5rem)]"
    >
      <div className="mx-auto max-w-[76rem] px-[clamp(1rem,3vw,2rem)]">
        <p className="font-mono text-xs font-medium text-[var(--accent)]">// {copy.index}</p>
        <h2
          id="skills-heading"
          className="mt-1.5 text-[clamp(1.75rem,1.3rem+1.6vw,2.625rem)] font-bold text-[var(--ink)]"
        >
          {copy.title[locale]}
        </h2>

        <div className="mt-8 grid grid-cols-1 divide-y divide-[var(--border)] border-y border-[var(--border)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {SKILL_PILLARS.map((pillar) => (
            <div key={pillar.id} className="min-w-0 py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                [{pillar.index}]
              </p>
              <h3 className="mt-2 text-xl font-bold text-[var(--ink)]">{pillar.title[locale]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {pillar.description[locale]}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-[0.25rem] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
