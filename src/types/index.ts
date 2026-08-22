export type ProjectCategory = 'all' | 'data' | 'swe';

export interface PersonalInfo {
  name: string;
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

