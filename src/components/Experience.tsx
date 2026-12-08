import { ArrowRight, Check, Layers, MapPin, Zap } from 'lucide-react';
import { CURRENT_EXPERIENCE, PAST_EXPERIENCES } from '../data/portfolioData';
import { MotionBlock } from './MotionSection';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-section-sm md:py-section-lg border-b border-outline bg-surface"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin">
        <MotionBlock className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-primary uppercase block mb-gutter-sm">
            EXPERIENCE
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Where I&apos;ve Made an Impact.
          </h2>
        </MotionBlock>

        <div className="relative pl-6 md:pl-8 border-l border-outline flex flex-col gap-gutter-xl">
          {/* ACT Fibernet (Visually Dominant Current Role) */}
          <MotionBlock className="relative">
            <span
              className="absolute -left-[31px] md:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-primary border-4 border-surface"
              aria-hidden="true"
            />
            <article className="bg-surface-container border border-primary/50 border-t-2 border-t-primary rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-outline pb-gutter-md">
                <div>
                  <div className="flex flex-wrap items-center gap-gutter-sm mb-1">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {CURRENT_EXPERIENCE.company}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-mono text-label-sm">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"
                        aria-hidden="true"
                      />
                      {CURRENT_EXPERIENCE.badge}
                    </span>
                  </div>
                  <p className="font-headline text-title-md text-primary">
                    {CURRENT_EXPERIENCE.role}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-body-sm text-on-surface-variant font-mono">
                  <MapPin className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{CURRENT_EXPERIENCE.location}</span>
                </div>
              </header>

              {/* Platform Architecture Flow */}
              <div className="bg-surface-container-low border border-outline rounded-md px-gutter-md py-3 flex flex-col gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] text-on-surface-variant uppercase">
                  <Layers className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>PRODUCTION DATA ECOSYSTEM FLOW</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-label-sm">
                  {CURRENT_EXPERIENCE.architectureFlow.map((node, idx) => (
                    <span key={node} className="inline-flex items-center gap-1.5">
                      <span
                        className={`px-2.5 py-1 rounded border ${
                          idx === 1 || idx === 2
                            ? 'bg-primary-container/60 border-primary/50 text-on-primary-container'
                            : 'bg-surface border-outline text-on-surface'
                        }`}
                      >
                        {node}
                      </span>
                      {idx < CURRENT_EXPERIENCE.architectureFlow.length - 1 && (
                        <ArrowRight
                          className="w-3.5 h-3.5 text-primary shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievement Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {CURRENT_EXPERIENCE.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="bg-surface-container-low border border-outline rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm hover:border-primary/50 transition-colors duration-state-change"
                  >
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-headline text-title-md text-on-surface">
                          {item.title}
                        </h4>
                        {item.badge ? (
                          <span className="px-2 py-0.5 rounded bg-primary-container font-mono text-label-sm text-primary tabular-nums shrink-0">
                            {item.badge}
                          </span>
                        ) : (
                          <Zap className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-body-sm text-on-surface-variant">{item.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full bg-surface border border-outline font-mono text-[11px] text-on-surface-variant"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </MotionBlock>

          {/* Past Internships */}
          {PAST_EXPERIENCES.map((exp, idx) => (
            <MotionBlock key={exp.company} delay={0.04 * (idx + 1)} className="relative">
              <span
                className="absolute -left-[30px] md:-left-[38px] top-2 w-3 h-3 rounded-full bg-surface-container-high border-2 border-outline"
                aria-hidden="true"
              />
              <article className="bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md hover:border-primary/40 transition-colors duration-state-change">
                <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-headline text-title-lg text-on-surface">{exp.company}</h3>
                    <p className="text-body-md text-on-surface-variant">{exp.role}</p>
                  </div>
                  <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                    {exp.period}
                  </span>
                </header>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm text-body-sm text-on-surface-variant">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </MotionBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
