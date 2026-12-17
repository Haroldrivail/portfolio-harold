import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, FolderGit2, Globe } from 'lucide-react';
import {
  IDENTITY,
  UI_COPY,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  locale: Locale;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  locale,
  projects,
  onSelectProject,
}: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copy = UI_COPY.sections.projects;

  const counts = useMemo(() => {
    return {
      all: projects.length,
      'security-cloud': projects.filter((p) => p.category === 'security-cloud').length,
      fullstack: projects.filter((p) => p.category === 'fullstack').length,
      'systems-3d': projects.filter((p) => p.category === 'systems-3d').length,
    };
  }, [projects]);

  const filtered = useMemo(() => {
    if (category === 'all') return projects;
    return projects.filter((project) => project.category === category);
  }, [category, projects]);

  const handleTabKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    const total = copy.filters.length;
    let nextIndex = -1;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = total - 1;

    if (nextIndex >= 0) {
      event.preventDefault();
      const nextFilter = copy.filters[nextIndex];
      setCategory(nextFilter.id);
      const targetTab = tabRefs.current[nextIndex];
      targetTab?.focus();
      targetTab?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  return (
    <section
      id="projets"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border)] bg-[var(--bg)] py-[clamp(3rem,6vw,5rem)]"
    >
      <div className="mx-auto max-w-[76rem] px-[clamp(1rem,3vw,2rem)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[var(--accent)]">
              // {copy.index}
            </p>
            <h2
              id="projects-heading"
              className="mt-1.5 text-[clamp(1.75rem,1.3rem+1.6vw,2.625rem)] font-bold text-[var(--ink)]"
            >
              {copy.title[locale]}
            </h2>
            <p className="mt-2 max-w-[44rem] text-base text-[var(--ink-muted)]">
              {copy.lead[locale]}
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label={copy.title[locale]}
          className="filter-tablist mt-7"
        >
          {copy.filters.map((filter, idx) => {
            const selected = category === filter.id;
            return (
              <button
                key={filter.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`tab-${filter.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setCategory(filter.id)}
                onKeyDown={(e) => handleTabKeyDown(idx, e)}
                className="filter-tab"
              >
                <span>{filter.label[locale]}</span>
                <span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                  ({counts[filter.id]})
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`tab-${category}`}
          className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <article
              key={project.id}
              className="project-card flex min-w-0 flex-col justify-between p-5 sm:p-6"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
                  <span className="text-[var(--accent)]">
                    {project.index} · {project.categoryLabel[locale]}
                  </span>
                  <span className="tabular-nums">{project.year}</span>
                </div>

                <h3 className="mt-3 w-full max-w-full [overflow-wrap:anywhere] text-xl font-bold text-[var(--ink)]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="w-full max-w-full cursor-pointer bg-transparent p-0 text-left font-display text-inherit [overflow-wrap:anywhere] text-[var(--ink)] after:absolute after:inset-0 hover:text-[var(--accent)]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                  {project.role[locale]}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {project.summary[locale]}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--border)] pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="max-w-full [overflow-wrap:anywhere] rounded-[0.25rem] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--ink)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="inline-flex min-h-[2.75rem] items-center gap-1 font-mono text-xs font-medium text-[var(--accent)]">
                    <span>{copy.inspectCaseStudy[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  <div className="relative z-10 flex items-center gap-3">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[2.75rem] items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{copy.liveDemo[locale]}</span>
                      </a>
                    ) : null}

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[2.75rem] items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink-muted)] no-underline hover:text-[var(--accent)]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--ink-muted)]">{copy.githubOtherText[locale]}</p>
          <a
            href={IDENTITY.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[2.75rem] items-center gap-2 font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
          >
            <span>{copy.githubOtherCta[locale]}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
