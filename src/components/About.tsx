import { Terminal } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  CURRENTLY_EXPLORING,
  PERSONAL_INFO,
  PROFILE_FACTS,
} from '../data/portfolioData';
import { MotionBlock } from './MotionSection';

export function About() {
  return (
    <section
      id="about"
      className="py-section-sm md:py-section-lg border-b border-outline bg-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin">
        <MotionBlock className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-primary uppercase block mb-gutter-sm">
            PROFILE
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Beyond the Data.
          </h2>
        </MotionBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Editorial Introduction */}
          <MotionBlock className="lg:col-span-7 flex flex-col gap-gutter-md text-body-md text-on-surface-variant">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'text-on-surface' : undefined}>
                {paragraph}
              </p>
            ))}
          </MotionBlock>

          {/* Professional Profile Card & Currently Exploring */}
          <MotionBlock delay={0.05} className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <article className="bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md hover:border-primary/40 transition-colors duration-state-change">
              <header className="flex items-center justify-between border-b border-outline pb-gutter-md">
                <div>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="font-mono text-label-sm text-primary">
                    DATA ENGINEER · ACT FIBERNET
                  </p>
                </div>
                <Terminal className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
              </header>

              <dl className="flex flex-col gap-gutter-sm text-body-sm">
                {PROFILE_FACTS.map((fact) => (
                  <div key={fact.label} className="flex items-start justify-between gap-gutter-md">
                    <dt className="font-mono text-label-sm text-on-surface-variant shrink-0">
                      {fact.label}
                    </dt>
                    <dd
                      className={`text-right ${
                        fact.highlight ? 'text-primary font-semibold' : 'text-on-surface'
                      } ${fact.tabular ? 'tabular-nums' : ''}`}
                    >
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>

            {/* Currently Exploring Subsection */}
            <div className="bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                CURRENTLY EXPLORING
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                {CURRENTLY_EXPLORING.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1.5 rounded-full bg-surface-container-high border border-outline text-body-sm text-on-surface hover:border-primary/40 transition-colors duration-state-change"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </MotionBlock>
        </div>
      </div>
    </section>
  );
}
