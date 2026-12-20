import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, FolderGit2, Globe, X } from 'lucide-react';
import { UI_COPY, type Locale, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
}

export function ProjectModal({ project, locale, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const labels = UI_COPY.sections.contact.modal;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // MWG fallback for light-dismiss where HTMLDialogElement closedBy is unavailable
    let cleanupOutside: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupOutside = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupOutside?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="w-full"
    >
      {project ? (
        <div className="flex max-h-[calc(100dvh-2.5rem)] flex-col overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
            <div className="min-w-0">
              <p className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
                <span className="text-[var(--accent)]">{project.index}</span>
                <span aria-hidden="true"> · </span>
                <span>{project.categoryLabel[locale]}</span>
                <span aria-hidden="true"> · </span>
                <span>{project.year}</span>
              </p>
              <h1
                id={titleId}
                className="mt-2 text-3xl font-normal leading-[1.08] text-[var(--ink)] [overflow-wrap:anywhere] sm:text-4xl"
              >
                {project.title}
              </h1>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                {project.role[locale]}
              </p>
            </div>

            <button
              type="button"
              autoFocus
              aria-label={labels.close[locale]}
              onClick={() => dialogRef.current?.close()}
              className="icon-btn shrink-0"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                {labels.context[locale]}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[var(--ink)]">
                {project.context[locale]}
              </p>
            </div>

            <div className="border-t border-[var(--border)] pt-5">
              <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                {labels.decisions[locale]}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.decisions[locale].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]"
                  >
                    <span aria-hidden="true" className="text-[var(--accent)]">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-[var(--accent)] bg-[var(--accent-tint)] py-3 pl-4 pr-4">
              <h2 className="font-mono text-xs font-medium text-[var(--accent)]">
                {labels.outcome[locale]}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                {project.outcome[locale]}
              </p>
            </div>

            <div className="border-t border-[var(--border)] pt-5">
              <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                {labels.stack[locale]}
              </h2>
              <p className="mt-2.5 font-mono text-xs leading-relaxed text-[var(--ink)] [overflow-wrap:anywhere]">
                {project.stack.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-[0.25rem] bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--on-accent)] no-underline transition-opacity hover:opacity-90"
                >
                  <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{labels.openLiveDemo[locale]}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : null}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[2.75rem] items-center gap-2 rounded-[0.25rem] px-4 py-2 text-sm no-underline ${
                    project.liveUrl
                      ? 'border border-[var(--border-strong)] bg-[var(--surface)] font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                      : 'bg-[var(--accent)] font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90'
                  }`}
                >
                  <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{labels.openRepo[locale]}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : null}

              {!project.liveUrl && !project.repoUrl ? (
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {project.categoryLabel[locale]}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-[2.75rem] cursor-pointer items-center rounded-[0.25rem] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {labels.close[locale]}
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
