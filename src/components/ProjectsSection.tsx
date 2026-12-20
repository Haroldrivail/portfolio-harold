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
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);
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

  const activeProject = useMemo(() => {
    if (filtered.length === 0) return null;
    return filtered.find((p) => p.id === activePreviewId) ?? filtered[0];
  }, [activePreviewId, filtered]);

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
      className="border-b border-[var(--border)] bg-[var(--bg)] pt-[clamp(2.5rem,4.5vw,3.75rem)] pb-[clamp(3rem,6vw,5rem)]"
    >
      <div className="mx-auto max-w-[74rem] px-[clamp(1rem,3vw,2rem)]">
        <div className="max-w-[44rem]">
          <p className="font-mono text-xs font-medium tabular-nums text-[var(--accent)]">
            {copy.index}
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-[clamp(2rem,1.4rem+2.2vw,3.5rem)] font-normal leading-[1.06] text-[var(--ink)]"
          >
            {copy.title[locale]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            {copy.lead[locale]}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={copy.title[locale]}
          className="filter-tablist mt-8"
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
                  {counts[filter.id]}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`tab-${category}`}
          className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <ol className="min-w-0 divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-7">
            {filtered.map((project) => {
              const isPreviewed = activeProject?.id === project.id;
              return (
                <li
                  key={project.id}
                  data-preview-active={isPreviewed ? 'true' : 'false'}
                  onPointerEnter={() => setActivePreviewId(project.id)}
                  onFocus={() => setActivePreviewId(project.id)}
                  className="index-row py-5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <div className="flex min-w-0 items-baseline gap-3.5">
                      <span
                        className={`shrink-0 font-mono text-xs tabular-nums ${
                          isPreviewed ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {project.index}
                      </span>

                      <h3 className="min-w-0 flex-1 text-2xl font-normal leading-snug sm:text-[1.75rem]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="w-full cursor-pointer bg-transparent p-0 text-left font-display font-normal leading-snug text-[var(--ink)] [overflow-wrap:anywhere] transition-colors hover:text-[var(--accent)]"
                        >
                          {project.title}
                        </button>
                      </h3>
                    </div>

                    <p className="shrink-0 pl-8 font-mono text-xs tabular-nums text-[var(--ink-muted)] sm:pl-0 sm:text-right">
                      <span>{project.categoryLabel[locale]}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{project.year}</span>
                    </p>
                  </div>

                  {/* Inline summary & stack visible on smaller viewports where the sticky plate is hidden */}
                  <div className="mt-2.5 pl-8 lg:hidden">
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                      {project.summary[locale]}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)] [overflow-wrap:anywhere]">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 pl-8">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[2.75rem] cursor-pointer items-center gap-1 bg-transparent p-0 font-mono text-xs font-medium text-[var(--accent)] hover:underline lg:hidden"
                    >
                      <span>{copy.inspectCaseStudy[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>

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
                        className="inline-flex min-h-[2.75rem] items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] no-underline transition-colors hover:text-[var(--accent)]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="ml-auto hidden min-h-[2.75rem] cursor-pointer items-center gap-1 bg-transparent p-0 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)] lg:inline-flex"
                    >
                      <span>{copy.inspectCaseStudy[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>

          {activeProject ? (
            <aside
              aria-label={activeProject.title}
              className="hidden min-w-0 lg:sticky lg:top-24 lg:col-span-5 lg:block"
            >
              <div className="border border-[var(--border)] border-t-2 border-t-[var(--accent)] bg-[var(--surface)] p-6 xl:p-7">
                <p className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                  <span className="text-[var(--accent)]">{activeProject.index}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{activeProject.categoryLabel[locale]}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{activeProject.year}</span>
                </p>

                <h3 className="mt-3 text-3xl font-normal leading-[1.08] text-[var(--ink)] [overflow-wrap:anywhere]">
                  {activeProject.title}
                </h3>

                <p className="mt-1.5 font-mono text-xs text-[var(--ink-muted)]">
                  {activeProject.role[locale]}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[var(--ink)]">
                  {activeProject.summary[locale]}
                </p>

                <p className="mt-5 border-l-2 border-[var(--accent)] pl-3.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {activeProject.outcome[locale]}
                </p>

                <p className="mt-5 border-t border-[var(--border)] pt-4 font-mono text-xs leading-relaxed text-[var(--ink-muted)] [overflow-wrap:anywhere]">
                  {activeProject.stack.join(' · ')}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProject)}
                    className="inline-flex min-h-[2.75rem] cursor-pointer items-center gap-1.5 rounded-[0.25rem] bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90"
                  >
                    <span>{copy.inspectCaseStudy[locale]}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  {activeProject.liveUrl ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[2.75rem] items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.liveDemo[locale]}</span>
                    </a>
                  ) : null}

                  {activeProject.repoUrl ? (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[2.75rem] items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] no-underline transition-colors hover:text-[var(--accent)]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </aside>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--ink-muted)]">{copy.githubOtherText[locale]}</p>
          <a
            href={IDENTITY.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[2.75rem] items-center gap-1.5 border-b border-[var(--border-strong)] font-mono text-xs font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>{copy.githubOtherCta[locale]}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
