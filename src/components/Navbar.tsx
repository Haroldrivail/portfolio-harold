import { useEffect, useId, useRef, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { IDENTITY, UI_COPY, type Locale } from '../data/portfolioData';
import type { ResolvedScheme } from '../hooks/useTheme';

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  resolvedScheme: ResolvedScheme;
  onToggleTheme: () => void;
}

const LOCALES: Locale[] = ['fr', 'en', 'de'];

export function Navbar({
  locale,
  onLocaleChange,
  resolvedScheme,
  onToggleTheme,
}: NavbarProps) {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuId = useId();
  const [isWide, setIsWide] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('projets');

  // Conditionally load Popover polyfill only when native support is missing (MWG navbar)
  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      void import('@oddbird/popover-polyfill');
    }
  }, []);

  // Measure natural inline header width and toggle .is-wide without thrashing
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let rafId = 0;

    const syncMenuPopoverAttr = (wide: boolean) => {
      const wasOpen = !wide && menu.matches(':popover-open');
      if (wide) {
        menu.removeAttribute('popover');
      } else {
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            /* already open or unsupported */
          }
        }
      }
    };

    const measure = () => {
      header.classList.add('is-measuring');
      const wasWide = header.classList.contains('is-wide');
      const wasOpen = !wasWide && menu.matches(':popover-open');

      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (!fits) {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            /* ignore */
          }
        }
      } else {
        syncMenuPopoverAttr(true);
      }

      setIsWide(fits);

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    measure();

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(header);
    observer.observe(menu);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [locale]);

  // Lightweight IntersectionObserver scroll-spy
  useEffect(() => {
    const ids = UI_COPY.navItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const closeMenuIfPopover = () => {
    const menu = menuRef.current;
    if (!menu || isWide) return;
    if (menu.matches(':popover-open') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        /* ignore */
      }
    }
  };

  const themeTooltip =
    resolvedScheme === 'dark'
      ? UI_COPY.themeToggleToLight[locale]
      : UI_COPY.themeToggleToDark[locale];

  return (
    <header ref={headerRef} className="site-header is-wide">
      <div ref={innerRef} className="header-inner">
        <a
          href="#top"
          aria-label="Harold Dongmo"
          className="brand-signature inline-flex items-center gap-1.5 min-[360px]:gap-2.5 text-[var(--ink)] no-underline min-block-size-[2.75rem]"
        >
          <span aria-hidden="true" className="prism-scene">
            <span className="prism-cube">
              <span className="prism-face prism-face-front" />
              <span className="prism-face prism-face-back" />
              <span className="prism-face prism-face-right" />
              <span className="prism-face prism-face-left" />
              <span className="prism-face prism-face-top" />
              <span className="prism-face prism-face-bottom" />
            </span>
          </span>
          <span className="font-display text-base font-bold tracking-normal text-[var(--ink)]">
            Harold
            <span className="hidden sm:inline font-medium text-[var(--ink-muted)]">
              {' '}
              Dongmo
            </span>
            <span className="font-mono font-semibold text-[var(--accent)]">.</span>
          </span>
        </a>

        <nav className="site-nav gap-1.5 min-[360px]:gap-2 sm:gap-3" aria-label="Navigation principale">
          <ul id={menuId} ref={menuRef} className="site-menu">
            {UI_COPY.navItems.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isCurrent ? 'location' : undefined}
                    onClick={closeMenuIfPopover}
                  >
                    {item.label[locale]}
                  </a>
                </li>
              );
            })}
            <li className="lg:hidden">
              <a
                href={IDENTITY.cvUrl}
                download="CV-DONGMO-HAROLD.pdf"
                onClick={closeMenuIfPopover}
              >
                <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>CV (PDF)</span>
              </a>
            </li>
          </ul>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-[0.375rem] border border-[var(--border)] bg-[var(--card)] p-0.5"
          >
            {LOCALES.map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onLocaleChange(code)}
                  className={`min-h-[2.5rem] min-w-[1.875rem] min-[360px]:min-w-[2.125rem] sm:min-w-[2.25rem] cursor-pointer rounded-[0.25rem] px-1 min-[360px]:px-1.5 sm:px-2 font-mono text-xs font-medium uppercase transition-colors ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--on-accent)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="icon-btn"
            aria-label={themeTooltip}
            data-tooltip={themeTooltip}
            onClick={onToggleTheme}
          >
            {resolvedScheme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={IDENTITY.cvUrl}
            download="CV-DONGMO-HAROLD.pdf"
            aria-label={UI_COPY.heroPrimaryAction[locale]}
            data-tooltip="CV (PDF)"
            className="icon-btn hidden lg:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            className="menu-button"
            type="button"
            aria-label={UI_COPY.navMenuButton[locale]}
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
          >
            {isWide ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden min-[360px]:inline">{UI_COPY.navMenuButton[locale]}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
