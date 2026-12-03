export interface ProjectRepository {
  label: string;
  shortLabel: string;
  url: string;
}

export interface ProjectArchitecture {
  summary: string;
  frontendRepoUrl: string;
  frontend: string[];
  backendRepoUrl?: string;
  backend?: string[];
}

export interface ProjectTechnology {
  name: string;
  category:
    | "Frontend"
    | "Backend"
    | "Styling"
    | "Auth"
    | "Database"
    | "Payments"
    | "Media"
    | "UI"
    | "API";
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  liveUrl: string;
  repositories: ProjectRepository[];
  tags: string[];
  role: string;
  category: string;
  overview: string[];
  features: string[];
  technologies: ProjectTechnology[];
  architecture: ProjectArchitecture;
}

export interface SkillCategory {
  title: string;
  iconName: "frontend" | "backend" | "tools" | "design";
  description: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  location?: string;
  description: string;
  highlights?: string[];
  isCurrent?: boolean;
}

export interface AchievementItem {
  title: string;
  organization: string;
  year: string;
  description: string;
  badge: string;
}

export interface PersonalInfo {
  name: string;
  lastName: string;
  designation: string;
  availability: string;
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  whatsappUrl: string;
  github: string;
  linkedin: string;
  twitter: string;
  bioHeadline: string;
  bioShort: string;
  aboutStory: string[];
  quickFocus: {
    title: string;
    description: string;
  }[];
  stats: {
    label: string;
    value: string;
  }[];
}

