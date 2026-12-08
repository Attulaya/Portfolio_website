import { BadgeCheck, Download, Eye, FileText } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_INFO, PERSONAL_INFO } from '../data/portfolioData';
import { MotionBlock } from './MotionSection';

interface CredentialsProps {
  onOpenResume: () => void;
}

export function Credentials({ onOpenResume }: CredentialsProps) {
  return (
    <section
      id="credentials"
      className="py-section-sm md:py-section-lg border-b border-outline bg-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin">
        <MotionBlock className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-primary uppercase block mb-gutter-sm">
            CREDENTIALS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Education &amp; Certifications.
          </h2>
        </MotionBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Education Card */}
          <MotionBlock className="lg:col-span-5">
            <div className="h-full bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary/40 transition-colors duration-state-change">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-sm text-primary">
                    {EDUCATION_INFO.eyebrow}
                  </span>
                  <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                    {EDUCATION_INFO.period}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">
                  {EDUCATION_INFO.institution}
                </h3>
                <p className="text-body-md text-on-surface-variant">{EDUCATION_INFO.degree}</p>
              </div>
              <div className="pt-gutter-md border-t border-outline flex items-center justify-between">
                <span className="font-mono text-label-sm text-on-surface-variant">
                  {EDUCATION_INFO.gpaLabel}
                </span>
                <span className="font-headline text-title-lg text-primary tabular-nums">
                  {EDUCATION_INFO.gpaValue}
                </span>
              </div>
            </div>
          </MotionBlock>

          {/* Certifications Stack */}
          <MotionBlock delay={0.05} className="lg:col-span-7 flex flex-col gap-gutter-sm">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="bg-surface-container border border-outline rounded-md px-gutter-lg py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm sm:gap-gutter-md hover:border-primary/50 transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-sm">
                  <BadgeCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-title-md text-on-surface">{cert.title}</h3>
                </div>
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0 pl-6 sm:pl-0">
                  {cert.issuer}
                </span>
              </div>
            ))}
          </MotionBlock>
        </div>

        {/* Downloadable Resume Bar */}
        <MotionBlock delay={0.08} className="mt-gutter-xl">
          <div
            id="resume"
            className="bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg hover:border-primary/40 transition-colors duration-state-change"
          >
            <div className="flex items-start gap-gutter-md">
              <div className="w-10 h-10 rounded bg-primary-container border border-primary/40 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-primary uppercase">
                  CURRICULUM VITAE · PDF
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  Download Full Resume
                </h3>
                <p className="text-body-sm text-on-surface-variant">
                  Includes ACT Fibernet data engineering impact, internship metrics, B.E. credentials, and technical stack summary.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface border border-outline text-on-surface font-label text-label-lg font-medium hover:border-primary hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>Quick Preview</span>
              </button>

              <a
                href={PERSONAL_INFO.resumePdfPath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg font-medium hover:bg-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </MotionBlock>
      </div>
    </section>
  );
}
