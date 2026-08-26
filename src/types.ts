export interface Project {
  id: string;
  number: string;
  title: string;
  category: '2D Animation' | 'Motion Graphics' | 'Video Editing' | 'Commercials' | 'Projection Mapping';
  dateRange?: string;
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  impact: string;
  tools: string[];
  duration?: string;
  client?: string;
  year: string;
  role: string;
  thumbnail: string;
  frames: string[];
  videoUrl?: string; // Replaceable video link
  linkUrl?: string; // External campaign link (e.g. Instagram Reel, Behance, Showcase)
  linkLabel?: string; // Label for external link button
  aspectRatio?: '16:9' | '9:16' | '1:1';
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  skills: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  iconName: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    focus: string;
    level: string;
  }[];
}

export interface ToolItem {
  name: string;
  category: string;
  purpose: string;
  badge: string;
  accent: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  details: string[];
  timelineEst: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  url: string;
  icon: string;
}
