export type ProjectCategory = 'all' | 'data' | 'swe';

export type ProductCategory = 'all' | 'ai-kits' | 'analytics' | 'dev-tools';

export type OpenSourceCategory = 'all' | 'maintained' | 'collaboration' | 'tooling';

export type PhosphorTheme = 'green' | 'amber' | 'cyan';

export interface PersonalInfo {
  brand: string;
  name: string;
  handle: string;
  title: string;
  subTitle: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  education: Education[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  year: string;
  cgpa?: string;
  grades?: { label: string; value: string }[];
  coursework?: string[];
}

export interface SkillCategory {
  category: string;
  code: string;
  skills: { name: string; level?: string; iconName?: string; isPrimary?: boolean }[];
}

export interface Project {
  id: string;
  title: string;
  category?: 'data' | 'swe';
  technologies: string[];
  description: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl: string;
  featured?: boolean;
}

export interface ProductItem {
  id: string;
  sku: string;
  title: string;
  category: Exclude<ProductCategory, 'all'>;
  tagline: string;
  description: string;
  priceUsd: number;
  priceInr: number;
  commercialUsd: number;
  commercialInr: number;
  status: 'available' | 'early-access' | 'coming-soon';
  version: string;
  technologies: string[];
  deliverables: string[];
  demoUrl?: string;
  checkoutUrl?: string;
  featured?: boolean;
}

export interface OpenSourceItem {
  id: string;
  repo: string;
  owner: string;
  category: Exclude<OpenSourceCategory, 'all'>;
  role: 'Maintainer' | 'Core Contributor' | 'Author';
  status: 'Active' | 'Merged' | 'Public';
  license: string;
  language: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  repoUrl: string;
  prOrReleaseLabel?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  platform?: string;
  period: string;
  highlights: string[];
}

export interface ResumeFile {
  track: 'swe' | 'data';
  title: string;
  filename: string;
  downloadUrl: string;
  summary: string;
}
