import { Check, Code2, Copy, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MotionBlock } from './MotionSection';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure contexts; mailto link remains active
    }
  };

  return (
    <section id="contact" className="py-section-sm md:py-section-lg bg-surface">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin">
        <MotionBlock>
          <div className="bg-surface-container-low bg-tech-grid border border-outline rounded-lg p-gutter-lg md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md max-w-xl">
              <span className="font-mono text-label-sm text-primary uppercase">GET IN TOUCH</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Have a Data Challenge? Let&apos;s Talk.
              </h2>
              <p className="text-body-md text-on-surface-variant text-pretty">
                I&apos;m always interested in connecting with people building interesting things with
                data, analytics, and technology. Let&apos;s exchange ideas or explore opportunities
                to collaborate.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono text-mono-sm text-on-surface hover:text-primary transition-colors duration-state-change"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container border border-outline font-mono text-label-sm text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-state-change"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      <span className="text-primary">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label font-medium hover:bg-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span className="text-label-lg">Email Me</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-surface-container border border-outline text-on-surface font-label font-medium hover:border-primary hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span className="text-label-lg">GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-surface-container border border-outline text-on-surface font-label font-medium hover:border-primary hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span className="text-label-lg">LinkedIn</span>
              </a>
            </div>
          </div>
        </MotionBlock>
      </div>
    </section>
  );
}
