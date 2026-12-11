export type ThemeMode = 'dark' | 'light';

export interface ProfileInfo {
  name: string;
  firstName: string;
  initials: string;
  headline: string;
  roleBadge: string;
  location: string;
  introduction: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  engineeringPrinciples: {
    title: string;
    description: string;
  }[];
  contact: {
    email: string;
    github: string;
    githubHandle: string;
    linkedin: string;
    linkedinHandle: string;
  };
  resumeFileName: string;
}

export interface SkillItem {
  name: string;
  level: 'Core' | 'Production' | 'Applied';
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'cyan' | 'emerald' | 'indigo' | 'amber';
  skills: SkillItem[];
}

export interface ArchitectureNode {
  stage: string;
  component: string;
  tech: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  impactMetric: string;
  techStack: string[];
  githubUrl: string;
  architectureHighlights: string[];
  pipelineFlow: ArchitectureNode[];
  accentGradient: string;
  featuredLabel: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
}
