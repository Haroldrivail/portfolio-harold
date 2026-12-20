import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { IDENTITY, UI_COPY, type Locale } from '../data/portfolioData';

interface ContactFooterProps {
  locale: Locale;
}

export function ContactFooter({ locale }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY.sections.contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${IDENTITY.email}`;
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--surface)] py-[clamp(3rem,6vw,5.5rem)]"
    >
      <div className="mx-auto max-w-[74rem] px-[clamp(1rem,3vw,2rem)]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs font-medium tabular-nums text-[var(--accent)]">
              {copy.index}
            </p>
            <h2
              id="contact-heading"
              className="mt-2 text-[clamp(2.25rem,1.5rem+2.8vw,4rem)] font-normal leading-[1.04] text-[var(--ink)]"
            >
              {copy.title[locale]}
            </h2>
            <p className="mt-4 max-w-[38rem] text-base leading-relaxed text-[var(--ink-muted)]">
              {copy.lead[locale]}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${IDENTITY.email}`}
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-[0.25rem] bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--on-accent)] no-underline transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.sendEmail[locale]}</span>
              </a>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex min-h-[2.75rem] cursor-pointer items-center gap-2 rounded-[0.25rem] border border-[var(--border-strong)] bg-[var(--card)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{copy.copyEmail[locale]}</span>
              </button>
            </div>

            {/* Reserved live region prevents any layout shift (CLS = 0) */}
            <p
              aria-live="polite"
              className={`min-h-[1.375rem] font-mono text-xs ${
                copied ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
              }`}
            >
              {copied ? copy.copiedEmail[locale] : IDENTITY.email}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border)] pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ink-muted)]">
            <span className="font-mono">
              {IDENTITY.fullName} · {IDENTITY.location}
            </span>
            {IDENTITY.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex min-h-[2.75rem] items-center gap-1.5 font-mono tabular-nums text-[var(--ink)] no-underline transition-colors hover:text-[var(--accent)]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>

          <ul className="flex flex-wrap items-center gap-5 font-mono text-xs">
            <li>
              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-1 text-[var(--ink)] no-underline transition-colors hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-1 text-[var(--ink)] no-underline transition-colors hover:text-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={IDENTITY.cvUrl}
                download="CV-DONGMO-HAROLD.pdf"
                className="inline-flex min-h-[2.75rem] items-center gap-1 text-[var(--accent)] no-underline hover:underline"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>CV (PDF)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
