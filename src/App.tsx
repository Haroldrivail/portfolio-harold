import { useEffect, useMemo, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  getProjects,
  isWorstCaseMode,
  UI_COPY,
  type Locale,
  type ProjectItem,
} from './data/portfolioData';
import { useTheme } from './hooks/useTheme';

const LOCALE_STORAGE_KEY = 'portfolio-locale';

function readInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en' || saved === 'de') {
      return saved;
    }
  } catch {
    /* ignore storage restrictions */
  }
  return 'fr';
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => readInitialLocale());
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { resolvedScheme, toggleTheme } = useTheme();
  const worstCase = useMemo(() => isWorstCaseMode(), []);
  const projects = useMemo(() => getProjects(worstCase), [worstCase]);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale]);

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-50 -translate-y-[250%] rounded-[0.375rem] bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] no-underline focus:translate-y-0"
      >
        {UI_COPY.skipToContent[locale]}
      </a>

      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        resolvedScheme={resolvedScheme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero locale={locale} />
        <ProjectsSection
          locale={locale}
          projects={projects}
          onSelectProject={setSelectedProject}
        />
        <ExperienceSection locale={locale} />
        <SkillsSection locale={locale} />
      </main>

      <ContactFooter locale={locale} />

      <ProjectModal
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
