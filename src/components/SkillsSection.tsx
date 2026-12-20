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
      <div className="mx-auto max-w-[74rem] px-[clamp(1rem,3vw,2rem)]">
        <p className="font-mono text-xs font-medium tabular-nums text-[var(--accent)]">
          {copy.index}
        </p>
        <h2
          id="skills-heading"
          className="mt-2 text-[clamp(2rem,1.4rem+2.2vw,3.5rem)] font-normal leading-[1.06] text-[var(--ink)]"
        >
          {copy.title[locale]}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {SKILL_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="min-w-0 border-t border-[var(--border)] pt-6"
            >
              <p className="font-mono text-xs tabular-nums text-[var(--accent)]">
                {pillar.index}
              </p>
              <h3 className="mt-2 text-2xl font-normal leading-snug text-[var(--ink)] sm:text-3xl">
                {pillar.title[locale]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {pillar.description[locale]}
              </p>

              <ul className="mt-6 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {pillar.items.map((item) => (
                  <li
                    key={item}
                    className="py-2.5 text-sm text-[var(--ink)]"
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
