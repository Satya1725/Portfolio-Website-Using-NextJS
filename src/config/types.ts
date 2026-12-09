export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface PersonalConfig {
  name: string;
  tagline: string;
  roles?: string[];
  availability?: string;
  bio: string;
  stats?: StatItem[];
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
  resumeFile: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  liveUrl: string;
  repoUrl: string;
}

export interface ArchitectureLayer {
  label: string;
  items: string[];
}

export interface ExperienceProject {
  name: string;
  tag?: string;
  highlights: string[];
  layers?: ArchitectureLayer[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  category?: string;
  domain?: string;
  summary?: string;
  techStack?: string[];
  projects?: ExperienceProject[];
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
