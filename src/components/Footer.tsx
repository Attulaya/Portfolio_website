import { ArrowUp, Code2, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-outline bg-surface-container-low py-gutter-xl">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <p className="font-headline text-title-md text-on-surface">
            Designed &amp; Built by {PERSONAL_INFO.shortName}
          </p>
          <p className="text-body-sm text-on-surface-variant">
            Turning data into meaningful impact.
          </p>
        </div>

        <div className="flex items-center gap-gutter-md">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container border border-outline text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-state-change"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container border border-outline text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-state-change"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#home"
            aria-label="Back to Top"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface-container border border-outline text-label-lg text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-state-change"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
