import { BarChart3, Box, Brain, Database, GitBranch, Terminal } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import type { SkillGroup } from '../types/portfolio';
import { MotionBlock } from './MotionSection';

const ICON_MAP: Record<SkillGroup['icon'], typeof Terminal> = {
  terminal: Terminal,
  account_tree: GitBranch,
  database: Database,
  bar_chart: BarChart3,
  neurology: Brain,
  deployed_code: Box,
};

export function Skills() {
  return (
    <section id="skills" className="py-section-sm md:py-section-lg border-b border-outline bg-surface">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin">
        <MotionBlock className="mb-gutter-xl">
          <span className="font-mono text-label-sm text-primary uppercase block mb-gutter-sm">
            CAPABILITIES
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            My Engineering Toolkit.
          </h2>
        </MotionBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.icon];
            return (
              <MotionBlock key={group.id} delay={0.03 * idx} className="h-full">
                <div className="h-full bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md hover:border-primary/40 transition-colors duration-state-change">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <Icon className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                      <h3 className="font-headline text-title-md text-on-surface truncate">
                        {group.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-on-surface-variant px-2 py-0.5 rounded bg-surface-container-low border border-outline tabular-nums shrink-0">
                      {String(group.skills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-gutter-sm">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-surface-container-low border border-outline font-mono text-label-sm text-on-surface hover:border-primary/50 transition-colors duration-state-change"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </MotionBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
