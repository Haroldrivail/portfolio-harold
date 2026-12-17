export type Locale = 'fr' | 'en' | 'de';

export type ProjectCategory = 'all' | 'security-cloud' | 'fullstack' | 'systems-3d';

export interface LocalizedText {
  fr: string;
  en: string;
  de: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: string;
  year: string;
  role: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  decisions: Record<Locale, string[]>;
  outcome: LocalizedText;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoLabel?: string;
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  company: string;
  location: string;
  highlights: Record<Locale, string[]>;
  stack: string[];
}

export interface EducationItem {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  institution: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: LocalizedText;
}

export interface LanguageSkill {
  id: string;
  name: LocalizedText;
  level: LocalizedText;
}

export interface SkillPillar {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export function isWorstCaseMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('data') === 'worst';
}

export const IDENTITY = {
  fullName: 'Harold Botrel Dongmo Ngouajio',
  displayName: 'Harold Botrel Dongmo',
  location: 'Douala, Cameroun',
  email: 'dongrold@gmail.com',
  phones: [
    { display: '+237 653 149 884', href: 'tel:+237653149884' },
    { display: '+237 657 202 023', href: 'tel:+237657202023' },
  ],
  githubUrl: 'https://github.com/Haroldrivail',
  githubReposUrl: 'https://github.com/Haroldrivail?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/harold-dongmo-18a22a242',
  cvUrl: '/CV-DONGMO-HAROLD.pdf',
};

export const UI_COPY = {
  skipToContent: {
    fr: 'Aller au contenu principal',
    en: 'Skip to main content',
    de: 'Zum Hauptinhalt springen',
  },
  navMenuButton: {
    fr: 'Menu',
    en: 'Menu',
    de: 'Menü',
  },
  navItems: [
    { id: 'projets', label: { fr: 'Projets', en: 'Projects', de: 'Projekte' } },
    { id: 'parcours', label: { fr: 'Parcours', en: 'Experience', de: 'Werdegang' } },
    { id: 'competences', label: { fr: 'Compétences', en: 'Skills', de: 'Kompetenzen' } },
    { id: 'contact', label: { fr: 'Contact', en: 'Contact', de: 'Kontakt' } },
  ],
  themeToggleToLight: {
    fr: 'Passer en mode clair',
    en: 'Switch to light mode',
    de: 'Zum hellen Modus wechseln',
  },
  themeToggleToDark: {
    fr: 'Passer en mode sombre',
    en: 'Switch to dark mode',
    de: 'Zum dunklen Modus wechseln',
  },
  heroEyebrow: {
    fr: 'Ingénierie Logicielle · ENSPD Douala · 5e année',
    en: 'Software Engineering · ENSPD Douala · Year 5',
    de: 'Software-Engineering · ENSPD Douala · 5. Jahr',
  },
  heroSubtitle: {
    fr: 'Conception d’applications web fullstack (TypeScript, React, Next.js, PHP/Laravel), durcissement sécurité, outillage système Rust et fondations Cloud AWS.',
    en: 'Fullstack web applications (TypeScript, React, Next.js, PHP/Laravel), security hardening, Rust systems tooling, and AWS Cloud foundations.',
    de: 'Fullstack-Webanwendungen (TypeScript, React, Next.js, PHP/Laravel), Sicherheitsarchitektur, Rust-Systemwerkzeuge und AWS-Cloud-Grundlagen.',
  },
  heroMeta: [
    {
      label: { fr: 'Formation', en: 'Education', de: 'Studium' },
      value: { fr: 'ENSPD · Génie Logiciel', en: 'ENSPD · Software Eng.', de: 'ENSPD · Softwaretechnik' },
    },
    {
      label: { fr: 'Cloud & Sécurité', en: 'Cloud & Security', de: 'Cloud & Sicherheit' },
      value: { fr: 'AWS Practitioner · Google Sec.', en: 'AWS Practitioner · Google Sec.', de: 'AWS Practitioner · Google Sec.' },
    },
    {
      label: { fr: 'Disponibilité', en: 'Availability', de: 'Verfügbarkeit' },
      value: { fr: 'Recherche stage ingénieur', en: 'Seeking engineering internship', de: 'Suche Ingenieurpraktikum' },
    },
    {
      label: { fr: 'Localisation', en: 'Location', de: 'Standort' },
      value: { fr: 'Douala, Cameroun', en: 'Douala, Cameroon', de: 'Douala, Kamerun' },
    },
  ],
  heroPrimaryAction: {
    fr: 'Télécharger le CV (PDF)',
    en: 'Download Resume (PDF)',
    de: 'Lebenslauf laden (PDF)',
  },
  heroSecondaryAction: {
    fr: 'Explorer les projets',
    en: 'Explore projects',
    de: 'Projekte ansehen',
  },
  sections: {
    projects: {
      index: '01',
      title: {
        fr: 'Projets & Réalisations Techniques',
        en: 'Projects & Technical Work',
        de: 'Projekte & Technische Arbeiten',
      },
      lead: {
        fr: 'Systèmes livrés, outillage cybersécurité, applications fullstack durcies et architecture MDE/3D.',
        en: 'Delivered platforms, cybersecurity tooling, hardened fullstack web apps, and MDE/3D systems.',
        de: 'Produktivsysteme, Cybersicherheits-Werkzeuge, gehärtete Fullstack-Webapps und MDE/3D-Systeme.',
      },
      filters: [
        { id: 'all' as ProjectCategory, label: { fr: 'Tous', en: 'All', de: 'Alle' } },
        { id: 'security-cloud' as ProjectCategory, label: { fr: 'Sécurité & Cloud', en: 'Security & Cloud', de: 'Sicherheit & Cloud' } },
        { id: 'fullstack' as ProjectCategory, label: { fr: 'Fullstack Web', en: 'Fullstack Web', de: 'Fullstack-Web' } },
        { id: 'systems-3d' as ProjectCategory, label: { fr: 'Systèmes Rust & 3D', en: 'Rust & 3D Systems', de: 'Rust & 3D-Systeme' } },
      ],
      inspectCaseStudy: {
        fr: 'Étude technique',
        en: 'Technical brief',
        de: 'Technische Analyse',
      },
      liveDemo: {
        fr: 'Démo',
        en: 'Live',
        de: 'Live',
      },
      githubOtherText: {
        fr: 'Autres dépôts publics (C#, Python, Docker, Exercism et scripts d’automatisation)',
        en: 'More public repositories (C#, Python, Docker, Exercism, and automation scripts)',
        de: 'Weitere öffentliche Repositories (C#, Python, Docker, Exercism und Automatisierung)',
      },
      githubOtherCta: {
        fr: 'Voir les dépôts GitHub',
        en: 'Browse GitHub repositories',
        de: 'GitHub-Repositories öffnen',
      },
    },
    experience: {
      index: '02',
      title: {
        fr: 'Expérience, Formation & Certifications',
        en: 'Experience, Education & Certifications',
        de: 'Berufserfahrung, Studium & Zertifikate',
      },
      experienceHeading: {
        fr: 'Expériences en entreprise',
        en: 'Industry Internships',
        de: 'Praktische Berufserfahrung',
      },
      educationHeading: {
        fr: 'Parcours académique',
        en: 'Academic Background',
        de: 'Ausbildung',
      },
      certificationsHeading: {
        fr: 'Certifications & Langues',
        en: 'Certifications & Languages',
        de: 'Zertifizierungen & Sprachen',
      },
    },
    skills: {
      index: '03',
      title: {
        fr: 'Architecture & Socle Technique',
        en: 'Engineering Stack & Practices',
        de: 'Technologie-Stack & Architektur',
      },
    },
    contact: {
      index: '04',
      title: {
        fr: 'Contact & Stage Ingénieur',
        en: 'Contact & Internship Inquiries',
        de: 'Kontakt & Praktikumsanfragen',
      },
      lead: {
        fr: 'Disponible pour un stage professionnel en ingénierie logicielle, développement fullstack, Cloud AWS ou cybersécurité.',
        en: 'Available for a software engineering, fullstack development, AWS Cloud, or cybersecurity internship.',
        de: 'Verfügbar für ein Fachpraktikum in Software-Engineering, Fullstack-Entwicklung, AWS Cloud oder Cybersicherheit.',
      },
      copyEmail: {
        fr: 'Copier l’adresse e-mail',
        en: 'Copy email address',
        de: 'E-Mail-Adresse kopieren',
      },
      copiedEmail: {
        fr: 'Adresse copiée dans le presse-papiers.',
        en: 'Email address copied to clipboard.',
        de: 'E-Mail-Adresse in die Zwischenablage kopiert.',
      },
      sendEmail: {
        fr: 'Envoyer un e-mail',
        en: 'Send email',
        de: 'E-Mail senden',
      },
      modal: {
        context: { fr: 'Contexte', en: 'Context', de: 'Kontext' },
        decisions: { fr: 'Choix techniques & sécurité', en: 'Technical & Security Decisions', de: 'Technische & Sicherheitsentscheidungen' },
        outcome: { fr: 'Résultat vérifié', en: 'Verified Outcome', de: 'Verifiziertes Ergebnis' },
        stack: { fr: 'Technologies', en: 'Stack', de: 'Technologien' },
        openLiveDemo: { fr: 'Ouvrir la démo live', en: 'Open live demo', de: 'Live-Demo öffnen' },
        openRepo: { fr: 'Ouvrir le dépôt GitHub', en: 'Open GitHub repository', de: 'GitHub-Repository öffnen' },
        close: { fr: 'Fermer', en: 'Close', de: 'Schließen' },
      },
    },
  },
};

const BASE_PROJECTS: ProjectItem[] = [
  {
    id: 'securevault',
    index: '01',
    category: 'security-cloud',
    categoryLabel: { fr: 'Sécurité · Rust', en: 'Security · Rust', de: 'Sicherheit · Rust' },
    title: 'SecureVault',
    year: '2026',
    role: { fr: 'Architecture Rust & Cryptographie', en: 'Rust Architecture & Cryptography', de: 'Rust-Architektur & Kryptografie' },
    summary: {
      fr: 'Coffre-fort de secrets en workspace Rust (vault-core + vault-cli) chiffrant les variables sensibles avec AES-256-GCM, Argon2 et journalisation d’audit.',
      en: 'Rust workspace secrets manager (vault-core + vault-cli) encrypting sensitive variables using AES-256-GCM, Argon2 KDF, and audit logging.',
      de: 'Rust-Workspace-Tresor (vault-core + vault-cli) zur Verschlüsselung sensibler Secrets mit AES-256-GCM, Argon2 und Audit-Protokollierung.',
    },
    context: {
      fr: 'Conçu pour remplacer les fichiers .env en clair par un stockage binaire chiffré administrable en ligne de commande et vérifiable par tests d’audit.',
      en: 'Designed to replace plaintext .env files with authenticated encrypted storage managed cleanly from the terminal with audit test suites.',
      de: 'Entwickelt, um unverschlüsselte .env-Dateien durch einen authentifizierten, verschlüsselten CLI-Speicher mit Audit-Tests zu ersetzen.',
    },
    decisions: {
      fr: [
        'Séparation en workspace multi-crates (vault-core cryptographique et vault-cli interactif via clap).',
        'Chiffrement authentifié AES-256-GCM couplé à une dérivation de clé Argon2 et un générateur CSPRNG (rand).',
        'Scripts migrate-from-dotenv.sh et test_audit.sh pour migrer des .env existants sans exposition en clair.',
      ],
      en: [
        'Split into a clean Cargo workspace (vault-core crypto library and vault-cli binary built with clap).',
        'Authenticated encryption via aes-gcm, Argon2 password-based key derivation, and CSPRNG salt/nonce generation.',
        'Included migrate-from-dotenv.sh and test_audit.sh to automate .env onboarding and audit log verification.',
      ],
      de: [
        'Aufteilung in ein Cargo-Workspace (vault-core Kryptobibliothek und vault-cli auf Basis von clap).',
        'Authentifizierte Verschlüsselung via AES-256-GCM, Argon2-Schlüsselableitung und CSPRNG-Zufallszahlen.',
        'Enthält migrate-from-dotenv.sh und test_audit.sh für nahtlose .env-Migration und Audit-Prüfung.',
      ],
    },
    outcome: {
      fr: 'Workspace Rust compilable avec suite de tests d’intégration (tempfile, pretty_assertions) et migration .env automatisée.',
      en: 'Compilable Rust workspace with automated integration tests (tempfile, pretty_assertions) and .env migration tooling.',
      de: 'Kompilierbarer Rust-Workspace mit automatisierten Integrationstests und .env-Migrationsskripten.',
    },
    stack: ['Rust 2024', 'AES-256-GCM', 'Argon2', 'Clap CLI', 'Shell'],
    repoUrl: 'https://github.com/Haroldrivail/securevault',
    repoLabel: 'Haroldrivail/securevault',
  },
  {
    id: 'otterctf',
    index: '02',
    category: 'security-cloud',
    categoryLabel: { fr: 'Forensic & OWASP', en: 'Forensics & OWASP', de: 'Forensik & OWASP' },
    title: 'OtterCTF — Forensic & OWASP',
    year: '2026',
    role: { fr: 'Analyste Forensic & Sécurité Applicative', en: 'Digital Forensics & AppSec', de: 'Digitale Forensik & AppSec' },
    summary: {
      fr: 'Analyse forensic d’un dump mémoire .vmem de 743 Mo via Volatility 2 sous SIFT et rédaction d’un référentiel de 29 vulnérabilités OWASP.',
      en: 'Memory forensics investigation on a 743 MB .vmem image using Volatility 2 on SIFT, paired with a 29-item OWASP remediation catalog.',
      de: 'Speicherforensik-Analyse eines 743 MB .vmem-Abbilds mit Volatility 2 unter SIFT sowie Erstellung eines 29-Punkte-OWASP-Maßnahmenkatalogs.',
    },
    context: {
      fr: 'Investigation post-incident visant à reconstruire l’activité malveillante depuis la RAM et à traduire les constats techniques en plan de remédiation priorisé.',
      en: 'Incident investigation reconstructing host activity from volatile memory and translating findings into concrete OWASP remediation guidance.',
      de: 'Vorfallsanalyse zur Rekonstruktion von Speicherartefakten und Überführung in konkrete OWASP-Behebungsmaßnahmen.',
    },
    decisions: {
      fr: [
        'Extraction des processus actifs, connexions réseau et artefacts critiques sous SIFT Workstation avec Volatility 2.',
        'Structuration d’un référentiel complet couvrant 29 vulnérabilités OWASP avec impact et préconisations techniques.',
      ],
      en: [
        'Extracted process trees, network sockets, and volatile artifacts under SIFT Workstation using Volatility 2.',
        'Authored a structured catalog documenting 29 OWASP vulnerabilities with concrete technical remediation steps.',
      ],
      de: [
        'Extraktion von Prozesslisten, Netzwerkverbindungen und Speicherartefakten unter SIFT mit Volatility 2.',
        'Strukturierter Katalog über 29 OWASP-Schwachstellen inklusive konkreter technischer Gegenmaßnahmen.',
      ],
    },
    outcome: {
      fr: 'Capture mémoire de 743 Mo exploitée de bout en bout et livrable d’audit de 29 vulnérabilités documentées.',
      en: 'End-to-end analysis of a 743 MB memory image and a 29-vulnerability remediation reference.',
      de: 'Vollständige Auswertung des 743-MB-Speicherabbilds und 29 dokumentierte OWASP-Gegenmaßnahmen.',
    },
    stack: ['Volatility 2', 'SIFT Workstation', 'Memory Forensics', 'OWASP', 'Linux'],
  },
  {
    id: 'iso27001-pssi',
    index: '03',
    category: 'security-cloud',
    categoryLabel: { fr: 'Gouvernance ISO 27001', en: 'ISO 27001 Governance', de: 'ISO 27001 Governance' },
    title: 'Gouvernance & Audit ISO 27001',
    year: '2026',
    role: { fr: 'Rédaction PSSI & Matrices RACI', en: 'ISMS Policy & RACI Authoring', de: 'ISMS-Richtlinien & RACI' },
    summary: {
      fr: 'Élaboration d’un référentiel complet de politiques et procédures de sécurité (PSSI, PCA, PGRSI) aligné ISO 27001 avec matrices RACI.',
      en: 'Development of an ISO 27001-aligned Information Security Policy framework (PSSI, continuity, risk management) backed by RACI matrices.',
      de: 'Erstellung eines ISO-27001-konformen Informationssicherheits-Regelwerks (PSSI, Kontinuitäts- und Risikomanagement) mit RACI-Matrizen.',
    },
    context: {
      fr: 'Travaux menés dans le cadre des missions d’audit sécurité afin de doter les organisations partenaires d’un cadre de gouvernance exploitable.',
      en: 'Security governance deliverable created to provide partner organizations with auditable policies and clear role accountability.',
      de: 'Governance-Projekt zur Bereitstellung prüfbarer Sicherheitsrichtlinien und klarer Zuständigkeiten.',
    },
    decisions: {
      fr: [
        'Alignement strict sur les clauses et mesures de contrôle de la norme ISO/IEC 27001.',
        'Formalisation des responsabilités opérationnelles via des matrices RACI détaillées (PSSI, PCA, PGRSI).',
      ],
      en: [
        'Mapped policy chapters and operational procedures directly to ISO/IEC 27001 control objectives.',
        'Clarified operational accountability across security, IT, and management through RACI matrices.',
      ],
      de: [
        'Direkte Ausrichtung aller Richtlinienkapitel auf die Kontrollziele der ISO/IEC 27001.',
        'Klare Abgrenzung von Verantwortlichkeiten durch detaillierte RACI-Matrizen.',
      ],
    },
    outcome: {
      fr: 'Référentiel PSSI / PCA / PGRSI complet prêt pour la mise en conformité et les audits partenaires.',
      en: 'Complete PSSI, continuity, and risk-management framework ready for partner compliance audits.',
      de: 'Vollständiges PSSI-, Notfall- und Risikomanagement-Regelwerk für Compliance-Audits.',
    },
    stack: ['ISO/IEC 27001', 'PSSI', 'PCA / PGRSI', 'Matrices RACI', 'Audit'],
  },
  {
    id: 'nurse-hilfe',
    index: '04',
    category: 'fullstack',
    categoryLabel: { fr: 'Fullstack Multilingue', en: 'Multilingual Fullstack', de: 'Mehrsprachig Fullstack' },
    title: 'Nurse Hilfe International',
    year: '2025–2026',
    role: { fr: 'Développeur Fullstack Next.js / Supabase', en: 'Fullstack Next.js / Supabase Developer', de: 'Fullstack Next.js / Supabase Entwickler' },
    summary: {
      fr: 'Plateforme web multilingue conçue avec Next.js, Tailwind CSS et Supabase pour accompagner des parcours internationaux de soins.',
      en: 'Multilingual web platform engineered with Next.js, Tailwind CSS, and Supabase for international healthcare coordination.',
      de: 'Mehrsprachige Webplattform mit Next.js, Tailwind CSS und Supabase für internationale Pflegevermittlung.',
    },
    context: {
      fr: 'Besoin d’une interface fiable, rapide et accessible en plusieurs langues reliant candidats, informations réglementaires et gestion de données Supabase.',
      en: 'Built to deliver reliable multilingual navigation, structured program data, and responsive onboarding over Supabase.',
      de: 'Entwickelt für zuverlässige mehrsprachige Nutzerführung und strukturierte Datenverwaltung über Supabase.',
    },
    decisions: {
      fr: [
        'Architecture Next.js modulaire avec routage multilingue et composants Tailwind CSS accessibles.',
        'Persistance et authentification structurées via Supabase (PostgreSQL).',
      ],
      en: [
        'Modular Next.js architecture supporting multilingual routes and responsive Tailwind CSS layouts.',
        'Backend persistence and structured data workflows powered by Supabase.',
      ],
      de: [
        'Modulare Next.js-Architektur mit mehrsprachigen Routen und responsivem Tailwind-CSS-Design.',
        'Datenpersistenz und strukturierte Abläufe über Supabase.',
      ],
    },
    outcome: {
      fr: 'Plateforme multilingue réactive adaptée aux usages mobiles et desktop.',
      en: 'Responsive multilingual platform tailored for both mobile and desktop journeys.',
      de: 'Reaktionsschnelle mehrsprachige Plattform für Desktop und Mobilgeräte.',
    },
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    liveUrl: 'https://nurse-silk.vercel.app',
  },
  {
    id: 'pulseboard',
    index: '05',
    category: 'fullstack',
    categoryLabel: { fr: 'Télémétrie Web', en: 'Web Telemetry', de: 'Web-Telemetrie' },
    title: 'PulseBoard',
    year: '2026',
    role: { fr: 'Conception & Frontend TypeScript', en: 'Architecture & TypeScript UI', de: 'Architektur & TypeScript-UI' },
    summary: {
      fr: 'Tableau de bord unifié néo-brutaliste agrégeant des flux temps réel (Newsletter Hub, Open-Meteo, NewsFeeds, MealSearch) avec registre de sources custom.',
      en: 'Neo-brutalist unified telemetry dashboard aggregating live connectors (Newsletter Hub, Open-Meteo, NewsFeeds, MealSearch) plus a custom source registry.',
      de: 'Neo-brutalistisches Telemetrie-Dashboard zur Bündelung von Live-Quellen (Newsletter Hub, Open-Meteo, NewsFeeds, MealSearch) samt eigener Quellenverwaltung.',
    },
    context: {
      fr: 'Centraliser le suivi opérationnel de plusieurs applications web hétérogènes dans une console unique, résiliente aux pannes réseau et sans exposition de secrets.',
      en: 'Centralize operational health metrics across heterogeneous web apps in one resilient console without exposing credentials.',
      de: 'Zentrale Betriebsüberwachung mehrerer Web-Apps in einer ausfallsicheren Konsole ohne Preisgabe von Zugangsdaten.',
    },
    decisions: {
      fr: [
        'Connecteurs typés avec validation stricte des URL (http:/https:), timeout réseau et instantanés hors-ligne.',
        'Ajout de sources JSON personnalisées via une modale native <dialog> et support light-dark() sans dépendance lourde.',
      ],
      en: [
        'Typed live connectors with strict http:/https: URL validation, request timeouts, and offline fallback snapshots.',
        'Custom JSON source registration powered by native <dialog> and adaptive light-dark() CSS tokens.',
      ],
      de: [
        'Typisierte Live-Konnektoren mit strikter http:/https:-Prüfung, Timeouts und Offline-Fallbacks.',
        'Hinzufügen eigener JSON-Endpunkte über natives <dialog> und adaptives light-dark()-Theming.',
      ],
    },
    outcome: {
      fr: 'Audit npm à 0 vulnérabilité, contrôle mobile sans débordement et synchronisation directe avec les 4 autres services.',
      en: 'Zero npm audit vulnerabilities, verified responsive telemetry layout, and live proxy integration across services.',
      de: 'Null npm-Sicherheitslücken, geprüfte mobile Stabilität und direkte Live-Anbindung der Dienste.',
    },
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite 8', 'Lucide'],
    liveUrl: 'https://pulseboard-gules.vercel.app',
    repoUrl: 'https://github.com/Haroldrivail/PulseBoard',
    repoLabel: 'Haroldrivail/PulseBoard',
  },
  {
    id: 'newsletter-hub',
    index: '06',
    category: 'fullstack',
    categoryLabel: { fr: 'Portail Multi-Sites', en: 'Multi-Site Hub', de: 'Multi-Site-Portal' },
    title: 'Newsletter Hub',
    year: '2026',
    role: { fr: 'Architecture Next.js & Sécurité API', en: 'Next.js Architecture & API Security', de: 'Next.js-Architektur & API-Sicherheit' },
    summary: {
      fr: 'Portail Next.js 16 multi-sites recevant les abonnements d’autres applications avec validation anti-Open Redirect, CORS strict et persistance hybride.',
      en: 'Multi-site Next.js 16 subscription hub serving client apps with anti-Open Redirect return checks, strict CORS, and hybrid Mailchimp/JSON storage.',
      de: 'Multi-Site-Next.js-16-Portal für Newsletter-Anmeldungen mit Open-Redirect-Schutz, striktem CORS und hybrider Speicherung.',
    },
    context: {
      fr: 'Permettre à plusieurs projets satellites (NewsFeeds, Armurerie 3D) de déléguer la gestion des abonnements et de recevoir une réponse fiable au retour.',
      en: 'Allow multiple satellite apps (NewsFeeds, Armurerie 3D) to delegate newsletter signups and receive verified redirect callbacks.',
      de: 'Ermöglicht angebundenen Projekten (NewsFeeds, Armurerie 3D), Abonnements auszulagern und sichere Rückleitungen zu erhalten.',
    },
    decisions: {
      fr: [
        'Liste blanche d’origines autorisées bloquant toute redirection ouverte (Open Redirect) et contrôle des en-têtes CORS.',
        'Stockage hybride basculant proprement entre l’API Mailchimp et une persistance locale sécurisée si non configurée.',
      ],
      en: [
        'Origin allowlist validation blocking open redirects on callback URLs alongside strict CORS enforcement.',
        'Hybrid backend seamlessly switching between Mailchimp and resilient local JSON persistence.',
      ],
      de: [
        'Origin-Allowlist zur Abwehr von Open-Redirect-Angriffen sowie strikte CORS-Prüfung.',
        'Hybride Persistenz zwischen Mailchimp-API und ausfallsicherer lokaler JSON-Ablage.',
      ],
    },
    outcome: {
      fr: '0 vulnérabilité npm, 0 px de décalage de mise en page (CLS) et flux inter-applications vérifié en navigateur.',
      en: 'Zero npm vulnerabilities, zero CLS, and verified cross-app redirect flows in browser testing.',
      de: 'Null npm-Schwachstellen, kein Layout-Shift und verifizierter App-übergreifender Rückfluss.',
    },
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS v4', 'REST API', 'Security'],
    liveUrl: 'https://newsletter-three-flax.vercel.app',
    repoUrl: 'https://github.com/Haroldrivail/newsletter',
    repoLabel: 'Haroldrivail/newsletter',
  },
  {
    id: 'weatherbericht',
    index: '07',
    category: 'fullstack',
    categoryLabel: { fr: 'SSR Météo', en: 'SSR Weather App', de: 'SSR-Wetter-App' },
    title: 'WeatherBericht',
    year: '2026',
    role: { fr: 'Refonte React Router SSR & Perf.', en: 'React Router SSR & Performance', de: 'React Router SSR & Performance' },
    summary: {
      fr: 'Application météo SSR React Router sur Open-Meteo avec conversion métrique/impériale instantanée côté client et zéro dépendance obsolète.',
      en: 'Server-rendered React Router weather application powered by Open-Meteo with zero-refetch metric/imperial unit switching.',
      de: 'Server-gerenderte React-Router-Wetteranwendung über Open-Meteo mit verzögerungsfreier Einheitenumstellung.',
    },
    context: {
      fr: 'Moderniser un projet existant en éliminant axios et les appels API redondants tout en offrant prévisions 12h/7j et autocomplétion de villes.',
      en: 'Modernize a legacy codebase by dropping axios and redundant fetches while delivering 12h/7d forecasts and live city autocomplete.',
      de: 'Modernisierung eines Altprojekts ohne axios und Doppelabfragen, inklusive 12h/7-Tage-Vorhersage und Städtesuche.',
    },
    decisions: {
      fr: [
        'Client fetch natif unifié récupérant en un seul bundle données actuelles, visibilité, indice UV, 12h et 7 jours.',
        'Stockage canonique en unités métriques permettant de basculer °C/°F et km/h/mph sans requête réseau.',
      ],
      en: [
        'Unified native fetch client retrieving current conditions, visibility, UV, 12h hourly, and 7d daily forecasts in one call.',
        'Canonical metric state allowing instant °C/°F and km/h/mph toggles without refetching.',
      ],
      de: [
        'Einheitlicher nativer fetch-Client für aktuelle Werte, Sichtweite, UV-Index, 12h- und 7-Tage-Prognose.',
        'Kanonische metrische Speicherung für sofortiges Umschalten zwischen °C/°F und km/h/mph.',
      ],
    },
    outcome: {
      fr: 'Build client + SSR validé, 0 vulnérabilité sur 192 signatures vérifiées et thème clair/sombre synchronisé au système.',
      en: 'Verified client + SSR builds, 0 vulnerabilities across 192 packages, and system-synced light/dark scheme.',
      de: 'Erfolgreicher Client- und SSR-Build, 0 Schwachstellen und systemgekoppeltes Farbschema.',
    },
    stack: ['React 19', 'React Router 8 SSR', 'Open-Meteo', 'TypeScript', 'Tailwind CSS v4'],
    liveUrl: 'https://weather-bericht.vercel.app',
    repoUrl: 'https://github.com/Haroldrivail/WeatherBericht',
    repoLabel: 'Haroldrivail/WeatherBericht',
  },
  {
    id: 'mealsearch',
    index: '08',
    category: 'fullstack',
    categoryLabel: { fr: 'Explorateur Culinaire', en: 'Culinary Explorer', de: 'Kulinarik-Webapp' },
    title: 'MealSearch',
    year: '2026',
    role: { fr: 'Refonte React 19 & API TheMealDB', en: 'React 19 Redesign & TheMealDB Integration', de: 'React-19-Relaunch & TheMealDB-API' },
    summary: {
      fr: 'Explorateur culinaire React 19 (Botanical Kitchen) branché sur TheMealDB avec recherche par ingrédient/pays, favoris locaux persistants et zéro mur de connexion bloquant.',
      en: 'Botanical Kitchen culinary explorer built with React 19, React Router, and Tailwind CSS v4 over TheMealDB with resilient favorites and clean lookup flows.',
      de: 'Kulinarische Web-App auf React-19-Basis über TheMealDB mit Zutaten- und Länderfilter, persistenten Favoriten und robuster Fehlerbehandlung.',
    },
    context: {
      fr: 'Refondre complètement l’application initiale pour supprimer les boucles réseau N+1, fiabiliser l’API TheMealDB et préserver les favoris locaux sans authentification contrainte.',
      en: 'Refactor the legacy app to eliminate N+1 lookup storms, normalize API URL handling, and preserve local favorites cleanly without blocking guests.',
      de: 'Grundlegende Überarbeitung zur Vermeidung von N+1-Abfragen, stabiler API-Anbindung und direkter Nutzung ohne Login-Zwang.',
    },
    decisions: {
      fr: [
        'Suppression des rafales de 60 requêtes lookup.php, normalisation des URL et élimination de la récursion infinie sur random.php.',
        'Système visuel Botanical Kitchen, cartes à lien étiré accessibles, 0 px de décalage CLS sur le formulaire de connexion et audit npm à 0 vulnérabilité.',
      ],
      en: [
        'Removed 60-request N+1 lookup.php cascades, normalized API base URLs, and fixed unbounded random.php retries.',
        'Delivered the Botanical Kitchen design system, accessible stretched-link cards, zero login CLS, and 0 npm vulnerabilities.',
      ],
      de: [
        'Beseitigung von 60-fachen N+1-Abfragen auf lookup.php sowie Bereinigung von random.php-Wiederholungen.',
        'Botanical-Kitchen-Designsystem, barrierefreie Karten, kein Layout-Shift und 0 npm-Schwachstellen.',
      ],
    },
    outcome: {
      fr: 'Application React 19 / Vite 8 déployée sur Vercel avec audit sécurité à 0 vulnérabilité et stabilité mobile vérifiée.',
      en: 'React 19 / Vite 8 app live on Vercel with 0 security vulnerabilities and verified mobile layout stability.',
      de: 'React-19-/Vite-8-Anwendung produktiv auf Vercel mit 0 Sicherheitslücken.',
    },
    stack: ['React 19', 'React Router', 'Tailwind CSS v4', 'TheMealDB API', 'Vite 8'],
    liveUrl: 'https://react-test-liart-three.vercel.app',
    repoUrl: 'https://github.com/Haroldrivail/mealsearch',
    repoLabel: 'Haroldrivail/mealsearch',
  },
  {
    id: 'newsfeeds',
    index: '09',
    category: 'fullstack',
    categoryLabel: { fr: 'Agrégateur Éditorial', en: 'Editorial News Feed', de: 'Redaktioneller News-Feed' },
    title: 'NewsFeeds',
    year: '2026',
    role: { fr: 'Refonte Éditoriale & Intégration Hub', en: 'Editorial UI Redesign & Hub Integration', de: 'Redaktionelles UI-Design & Hub-Anbindung' },
    summary: {
      fr: 'Agrégateur d’actualités façon grand format éditorial avec catalogue de secours hors-ligne, proxy API propre et redirection intégrée vers Newsletter Hub.',
      en: 'Broadsheet editorial news aggregator built with React and Vite, featuring a curated offline fallback catalog, clean API proxying, and Newsletter Hub callbacks.',
      de: 'Redaktioneller Nachrichtenaggregator mit React und Vite, Offline-Ersatzkatalog, sauberem API-Proxy und direkter Newsletter-Hub-Anbindung.',
    },
    context: {
      fr: 'Transformer un lecteur de flux basique en une interface éditoriale lisible, résistante aux quotas API externes et connectée au portail Newsletter Hub.',
      en: 'Elevate a basic news reader into a resilient broadsheet reading experience capable of surviving API rate limits and integrating with Newsletter Hub.',
      de: 'Ausbau eines einfachen Feed-Readers zu einer ausfallsicheren redaktionellen Oberfläche mit Anbindung an den Newsletter Hub.',
    },
    decisions: {
      fr: [
        'Remplacement complet d’une dépendance UI lourde par une grille éditoriale sur mesure (Newsreader + IBM Plex Sans) et visuels de couverture dédiés.',
        'Catalogue de secours hors-ligne structuré en local et variables d’environnement unifiées (VITE_API_KEY, VITE_API_BASE_URL).',
      ],
      en: [
        'Replaced heavy UI presets with a custom broadsheet editorial layout (Newsreader + IBM Plex Sans) and dedicated cover photography.',
        'Added structured offline fallback articles and aligned environment variable handling cleanly.',
      ],
      de: [
        'Umstellung auf ein eigenes redaktionelles Layout (Newsreader + IBM Plex Sans) mit kuratierten Cover-Grafiken.',
        'Integrierter Offline-Fallback-Katalog und bereinigte Umgebungsvariablen.',
      ],
    },
    outcome: {
      fr: 'Edition éditoriale active en production sur Vercel et synchronisée avec PulseBoard et Newsletter Hub.',
      en: 'Production editorial deployment live on Vercel and integrated with both PulseBoard and Newsletter Hub.',
      de: 'Produktiv auf Vercel veröffentlicht und direkt mit PulseBoard sowie Newsletter Hub verbunden.',
    },
    stack: ['React', 'Tailwind CSS', 'Vite', 'Newsletter Hub', 'REST API'],
    liveUrl: 'https://feeds-lake.vercel.app',
    repoUrl: 'https://github.com/Haroldrivail/feeds',
    repoLabel: 'Haroldrivail/feeds',
  },
  {
    id: 'syswatch',
    index: '10',
    category: 'systems-3d',
    categoryLabel: { fr: 'Programmation Système', en: 'Systems Programming', de: 'Systemprogrammierung' },
    title: 'SysWatch',
    year: '2026',
    role: { fr: 'Système Distribué Rust TCP', en: 'Rust Multi-Threaded TCP Monitor', de: 'Multi-Thread-TCP-Monitor in Rust' },
    summary: {
      fr: 'Moniteur système réseau multi-threadé en Rust (ENSPD 2026) : agent étudiant TCP (port 7878, auth par token) et master de supervision.',
      en: 'Multi-threaded Rust TCP system monitor (ENSPD 2026): authenticated student agent on port 7878 and central interactive master.',
      de: 'Multi-Thread-Netzwerkmonitor in Rust (ENSPD 2026): authentifizierter Agent auf Port 7878 und zentraler Master.',
    },
    context: {
      fr: 'Permettre à un poste superviseur d’interroger en temps réel CPU, RAM et top 5 processus des postes d’un réseau local universitaire.',
      en: 'Enable live classroom supervision of CPU, memory, and top-5 processes across networked student machines.',
      de: 'Echtzeitüberwachung von CPU, Arbeitsspeicher und Top-5-Prozessen im lokalen Hochschulnetz.',
    },
    decisions: {
      fr: [
        'Double binaire Rust : agent syswatch (écoute port 7878, authentification par jeton, collecte via sysinfo) et client syswatch-master.',
        'Journalisation structurée des connexions et exécution concurrente multi-threadée.',
      ],
      en: [
        'Dual Rust binaries: syswatch TCP agent (port 7878, token verification, sysinfo metrics) and interactive syswatch-master.',
        'Concurrent multi-threaded socket handling with structured event logging.',
      ],
      de: [
        'Zwei Rust-Binaries: syswatch-Agent (Port 7878, Token-Prüfung, sysinfo) und syswatch-master.',
        'Nebenläufige Thread-Verarbeitung mit strukturierter Ereignisprotokollierung.',
      ],
    },
    outcome: {
      fr: 'Supervision simultanée de plusieurs machines sur réseau local avec protocole léger authentifié.',
      en: 'Simultaneous monitoring of multiple LAN nodes over a lightweight authenticated TCP protocol.',
      de: 'Gleichzeitige Überwachung mehrerer LAN-Knoten über ein schlankes authentifiziertes Protokoll.',
    },
    stack: ['Rust', 'TCP Sockets', 'Multi-threading', 'sysinfo', 'Linux'],
    repoUrl: 'https://github.com/Haroldrivail/syswatch_CC_Prog_system',
    repoLabel: 'Haroldrivail/syswatch_CC_Prog_system',
  },
  {
    id: 'armurerie-3d',
    index: '11',
    category: 'systems-3d',
    categoryLabel: { fr: 'MDE & Three.js', en: 'MDE & Three.js', de: 'MDE & Three.js' },
    title: 'Armurerie 3D — ENSPD',
    year: '2026',
    role: { fr: 'Configurateur 3D & Chaîne MDE', en: '3D Configurator & MDE Toolchain', de: '3D-Konfigurator & MDE-Pipeline' },
    summary: {
      fr: 'Configurateur 3D interactif Three.js couplé à une chaîne d’ingénierie dirigée par les modèles Eclipse (Xtext DSL, ATL, générateur Acceleo).',
      en: 'Interactive Three.js 3D configurator coupled with an Eclipse Model-Driven Engineering toolchain (Xtext DSL, ATL, Acceleo).',
      de: 'Interaktiver Three.js-3D-Konfigurator verbunden mit einer Eclipse-MDE-Werkzeugkette (Xtext, ATL, Acceleo).',
    },
    context: {
      fr: 'Relier une grammaire métier formelle sous Eclipse (Armurerie3D) à une application web 3D temps réel (armurerie-web-3d) dotée d’une interface WCAG AA auditable.',
      en: 'Bridge a formal Eclipse domain grammar (Armurerie3D) to a real-time WebGL/Three.js web configurator (armurerie-web-3d) with WCAG AA UI ergonomics.',
      de: 'Verbindung einer formalen Eclipse-DSL (Armurerie3D) mit einem echtzeitfähigen WebGL/Three.js-Konfigurator nach WCAG-AA-Standards.',
    },
    decisions: {
      fr: [
        'Chaîne MDE complète (org.enspd.armurerie.dsl, transformation ATL, génération Acceleo) alimentant le frontal Three.js.',
        'Gestion propre du cycle GPU (.dispose() sur scènes et géométries), modale native et bascule 3 onglets sur mobile.',
      ],
      en: [
        'Full Eclipse MDE pipeline (dsl, ATL model transformation, Acceleo generation) feeding the Three.js configurator.',
        'Clean GPU resource lifecycle (.dispose()), native accessible <dialog>, and mobile 3-tab switcher.',
      ],
      de: [
        'Vollständige MDE-Pipeline (Xtext, ATL, Acceleo) zur Speisung des Three.js-Frontends.',
        'Sauberes GPU-Speichermanagement (.dispose()), native Dialoge und mobiles 3-Tab-Layout.',
      ],
    },
    outcome: {
      fr: '17/17 tests validés, build de production propre et rendu 3D vérifié sur desktop et mobile.',
      en: '17/17 tests passing, clean production build, and live 3D rendering verified across desktop and mobile.',
      de: '17/17 Tests bestanden, produktionsreifer Build und geprüftes 3D-Rendering.',
    },
    stack: ['Three.js', 'TypeScript', 'Eclipse Xtext', 'ATL / Acceleo', 'Python'],
    liveUrl: 'https://armurerie-web-3d.vercel.app',
    repoUrl: 'https://github.com/Haroldrivail/armurerie-web-3d',
    repoLabel: 'Haroldrivail/armurerie-web-3d',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cyberix',
    period: { fr: 'Juin – Sept. 2026', en: 'Jun – Sep 2026', de: 'Juni – Sept. 2026' },
    role: {
      fr: 'Stagiaire Auditeur en cybersécurité',
      en: 'Cybersecurity Audit Intern',
      de: 'Praktikant für Cybersicherheits-Audits',
    },
    company: 'Cyberix',
    location: 'Douala',
    highlights: {
      fr: [
        'Rédaction des politiques de sécurité pour des partenaires (PSSI, PCA, PGRSI).',
        'Conception de scripts d’automatisation pour assurer la sécurité opérationnelle.',
      ],
      en: [
        'Authored partner security governance policies (PSSI, business continuity PCA, risk PGRSI).',
        'Developed Python and shell automation scripts to enforce recurring security checks.',
      ],
      de: [
        'Erstellung von Sicherheitsrichtlinien für Partnerunternehmen (PSSI, PCA, PGRSI).',
        'Entwicklung von Automatisierungsskripten zur Absicherung laufender Betriebsabläufe.',
      ],
    },
    stack: ['PSSI / PCA / PGRSI', 'ISO 27001', 'Python', 'Automatisation'],
  },
  {
    id: 'soni-telecom',
    period: { fr: 'Juil. – Sept. 2025', en: 'Jul – Sep 2025', de: 'Juli – Sept. 2025' },
    role: {
      fr: 'Stagiaire Développeur Web',
      en: 'Web Developer Intern',
      de: 'Praktikant Webentwicklung',
    },
    company: 'Soni Telecom Sarl',
    location: 'Douala',
    highlights: {
      fr: [
        'Développement et livraison en toute autonomie du site vitrine d’un partenaire.',
        'Gestion des priorités sous des délais de production serrés avec organisation rigoureuse.',
      ],
      en: [
        'Built and shipped a partner showcase website end-to-end with full autonomy.',
        'Managed delivery milestones under tight production deadlines.',
      ],
      de: [
        'Eigenständige Entwicklung und Auslieferung einer Partner-Website.',
        'Strukturierte Priorisierung und termingerechte Umsetzung unter engem Zeitplan.',
      ],
    },
    stack: ['HTML5 / CSS3', 'JavaScript', 'Tailwind CSS', 'Livraison'],
  },
  {
    id: 'autelab',
    period: { fr: 'Janv. – Mars 2025', en: 'Jan – Mar 2025', de: 'Jan. – März 2025' },
    role: {
      fr: 'Stagiaire Développeur Web',
      en: 'Web Developer Intern',
      de: 'Praktikant Webentwicklung',
    },
    company: 'Autelab Laboratory Sarl',
    location: 'Douala',
    highlights: {
      fr: [
        'Pilotage en autonomie de la refonte complète du site institutionnel.',
        'Optimisation des performances réduisant le temps de chargement de 7 s à 2 s.',
        'Coordination des validations techniques à chaque jalon clé avec livraison conforme.',
      ],
      en: [
        'Led the complete institutional website redesign autonomously.',
        'Reduced page load time from 7 s down to 2 s through front-end and asset optimization.',
        'Coordinated technical milestone reviews with the team for on-spec delivery.',
      ],
      de: [
        'Eigenverantwortliche Leitung des kompletten Relaunchs der Unternehmenswebsite.',
        'Performance-Optimierung mit Reduzierung der Ladezeit von 7 s auf 2 s.',
        'Technische Abstimmung an jedem Meilenstein zur anforderungsgerechten Übergabe.',
      ],
    },
    stack: ['Performance Web', '7 s → 2 s', 'Refonte UI', 'Validation technique'],
  },
  {
    id: 'expertise-logbessou',
    period: { fr: 'Juil. – Sept. 2022', en: 'Jul – Sep 2022', de: 'Juli – Sept. 2022' },
    role: {
      fr: 'Stagiaire Académique en Développement Web',
      en: 'Academic Web Development Intern',
      de: 'Akademischer Praktikant Webentwicklung',
    },
    company: 'Expertise Sarl Logbessou',
    location: 'Douala',
    highlights: {
      fr: [
        'Conception et déploiement de deux sites web responsive (HTML5, CSS3, Bootstrap, Tailwind).',
        'Développement des bases backend (authentification, CRUD, gestion de session) avec PHP/Laravel.',
      ],
      en: [
        'Designed and deployed two responsive websites (HTML5, CSS3, Bootstrap, Tailwind).',
        'Built core backend features (authentication, CRUD, session management) using PHP/Laravel.',
      ],
      de: [
        'Konzeption und Bereitstellung zweier responsiver Websites (HTML5, CSS3, Bootstrap, Tailwind).',
        'Entwicklung der Backend-Grundlagen (Authentifizierung, CRUD, Sessions) mit PHP/Laravel.',
      ],
    },
    stack: ['PHP / Laravel', 'MySQL', 'Bootstrap', 'Tailwind CSS'],
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    id: 'enspd',
    period: { fr: 'Nov. 2024 – En cours', en: 'Nov 2024 – Present', de: 'Nov. 2024 – Laufend' },
    title: {
      fr: 'Génie Logiciel – Cycle Ingénieur (5e année)',
      en: 'Software Engineering – Master of Engineering (Year 5)',
      de: 'Software-Engineering – Ingenieurstudium (5. Jahr)',
    },
    institution: 'ENSPD, Douala',
  },
  {
    id: 'aws-restart',
    period: { fr: 'Jan. – Avr. 2026', en: 'Jan – Apr 2026', de: 'Jan. – Apr. 2026' },
    title: {
      fr: 'AWS re:Start – Cloud Computing (diplômé)',
      en: 'AWS re:Start – Cloud Computing Graduate',
      de: 'AWS re:Start – Cloud Computing (Abschluss)',
    },
    institution: 'Orange Digital Center',
  },
  {
    id: 'simplon-ui',
    period: { fr: 'Juin – Nov. 2024', en: 'Jun – Nov 2024', de: 'Juni – Nov. 2024' },
    title: {
      fr: 'Design UX & UI',
      en: 'UX & UI Design',
      de: 'UX- & UI-Design',
    },
    institution: 'InchClass · Simplon',
  },
  {
    id: 'iuget-bts',
    period: { fr: 'Oct. 2022 – Juin 2024', en: 'Oct 2022 – Jun 2024', de: 'Okt. 2022 – Juni 2024' },
    title: {
      fr: 'Brevet de Technicien Supérieur – Génie Logiciel',
      en: 'Higher National Diploma (BTS) – Software Engineering',
      de: 'Höherer Fachabschluss (BTS) – Software-Engineering',
    },
    institution: 'IUGET, Douala',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-cp',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: { fr: 'Mai 2026', en: 'May 2026', de: 'Mai 2026' },
  },
  {
    id: 'google-sec',
    name: 'Google Cybersecurity Certificate',
    issuer: 'Google · Coursera',
    date: { fr: 'Avr. 2026', en: 'Apr 2026', de: 'Apr. 2026' },
  },
  {
    id: 'ui-ux-cert',
    name: 'UI & UX Design',
    issuer: 'Simplon · InchClass · Digital Africa',
    date: { fr: 'Nov. 2024', en: 'Nov 2024', de: 'Nov. 2024' },
  },
];

export const LANGUAGES: LanguageSkill[] = [
  {
    id: 'fr',
    name: { fr: 'Français', en: 'French', de: 'Französisch' },
    level: { fr: 'Natif', en: 'Native', de: 'Muttersprache' },
  },
  {
    id: 'de',
    name: { fr: 'Allemand', en: 'German', de: 'Deutsch' },
    level: { fr: 'B1 / B2', en: 'B1 / B2', de: 'B1 / B2' },
  },
  {
    id: 'en',
    name: { fr: 'Anglais', en: 'English', de: 'Englisch' },
    level: {
      fr: 'A2 / B1 (lecture technique, documentation)',
      en: 'A2 / B1 (technical reading & documentation)',
      de: 'A2 / B1 (technische Fachlektüre & Dokumentation)',
    },
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'fullstack',
    index: 'A',
    title: {
      fr: 'Développement Fullstack',
      en: 'Fullstack Development',
      de: 'Fullstack-Entwicklung',
    },
    description: {
      fr: 'Applications réactives typées, SSR, authentification sécurisée et bases relationnelles.',
      en: 'Type-safe reactive interfaces, server-side rendering, authentication, and relational persistence.',
      de: 'Typsichere Webanwendungen, SSR, Authentifizierung und relationale Datenbanken.',
    },
    items: ['TypeScript', 'React 19', 'Next.js 16', 'PHP / Laravel', 'Supabase', 'MySQL', 'Tailwind CSS v4', 'HTML5 / CSS3'],
  },
  {
    id: 'cloud-systems',
    index: 'B',
    title: {
      fr: 'Cloud & Systèmes',
      en: 'Cloud & Systems',
      de: 'Cloud & Systeme',
    },
    description: {
      fr: 'Fondations AWS, administration Linux, conteneurisation Docker et programmation système Rust.',
      en: 'AWS cloud primitives, Ubuntu Linux administration, Docker containers, and Rust networking.',
      de: 'AWS-Grundlagen, Linux-Administration, Docker-Container und Systemprogrammierung in Rust.',
    },
    items: ['AWS (EC2, S3, IAM)', 'Linux (Ubuntu)', 'Docker', 'Rust (TCP / Crypto)', 'Git / GitHub', 'Écosystème Microsoft'],
  },
  {
    id: 'security-auto',
    index: 'C',
    title: {
      fr: 'Cybersécurité & Automatisation',
      en: 'Cybersecurity & Automation',
      de: 'Cybersicherheit & Automatisierung',
    },
    description: {
      fr: 'Gouvernance ISO 27001, analyse forensic mémoire, durcissement applicatif OWASP et scripts Python.',
      en: 'ISO 27001 governance, volatile memory forensics, OWASP app hardening, and Python scripting.',
      de: 'ISO-27001-Governance, Speicherforensik, OWASP-Härtung und Python-Automatisierung.',
    },
    items: ['PSSI / PCA / PGRSI', 'ISO 27001 / RACI', 'Volatility 2 / SIFT', 'OWASP Top 29', 'Python', 'Shell / Bash'],
  },
];

export function getProjects(worstCase: boolean): ProjectItem[] {
  if (!worstCase) return BASE_PROJECTS;
  const stressCopy = [...BASE_PROJECTS];
  stressCopy[0] = {
    ...stressCopy[0],
    title: 'SecureVaultUltraLongNonBreakingArchitecturalCryptographicStorageEngineVerificationSuite2026_企業版',
    summary: {
      fr: 'SuperLongUnbreakableIdentifier_With_Extreme_Characters_日本語テスト_ÉÀÙÇ_PourTesterLeRetourALaLigneAutomatiqueSansDébordementHorizontalSur320pxEtDesktop.',
      en: 'SuperLongUnbreakableIdentifier_With_Extreme_Characters_日本語テスト_TestingCleanWrappingAcrossNarrowMobileViewportsWithoutAnyOverflow.',
      de: 'SuperLangerUnunterbrochenerBezeichner_Mit_Sonderzeichen_日本語テスト_ZurPruefungDesSauberenZeilenumbruchsAufSchmalenBildschirmen.',
    },
    stack: [
      'Rust-Edition-2024-Enterprise-Hardened',
      'AES-256-GCM-Authenticated-Cipher',
      'Argon2id-MemoryHard-KDF',
      'ZeroizedSecretBuffers',
      '監査ログ検証済み',
    ],
  };
  return stressCopy;
}
