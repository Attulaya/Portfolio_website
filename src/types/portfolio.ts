export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface CredibilityStat {
  value: string;
  label: string;
  accent?: boolean;
}

export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  shortLabel: string;
  layer: string;
  summary: string;
  tools: string[];
  codeTitle: string;
  codeLang: string;
  codeSnippet: string[];
}

export interface ProfileFact {
  label: string;
  value: string;
  highlight?: boolean;
  tabular?: boolean;
}

export interface ImpactHighlight {
  title: string;
  badge?: string;
  icon?: 'zap';
  description: string;
  tags: string[];
}

export interface PastExperienceItem {
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface OutcomeSegment {
  text: string;
  highlight?: boolean;
}

export interface FeaturedProject {
  id: string;
  category: string;
  title: string;
  description: string;
  architecture: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  outcomesHeading: string;
  outcomes: OutcomeSegment[][];
  techStack: string[];
  ctaUrl: string;
  ctaLabel: string;
  ctaIcon: 'code' | 'paper';
}

export interface GitHubRepo {
  name: string;
  url: string;
  language: string;
  description: string;
  stars?: number;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: 'terminal' | 'account_tree' | 'database' | 'bar_chart' | 'neurology' | 'deployed_code';
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}
