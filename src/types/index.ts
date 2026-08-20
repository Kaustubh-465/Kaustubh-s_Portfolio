export type RoleTrack = 'swe' | 'data';

export interface PersonalInfo {
  name: string;
  title: Record<RoleTrack, string>;
  subTitle: Record<RoleTrack, string>;
  summary: Record<RoleTrack, string>;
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
  trackTarget?: RoleTrack | 'all';
  skills: { name: string; level?: string; iconName?: string; isPrimary?: boolean }[];
}

export interface Project {
  id: string;
  title: string;
  tracks: RoleTrack[];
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
  track: RoleTrack;
  title: string;
  filename: string;
  downloadUrl: string;
  summary: string;
}
