export interface Job {
  company: string;
  role: string;
  location: string;
  period: string;
  details: string[];
  tech: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Achievement {
  title: string;
  /** Headline figure shown large, e.g. "70–75%". Set explicitly so ranges read correctly. */
  figure: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  url?: string;
}

export interface Project {
  name: string;
  summary: string;
  highlights: string[];
  tech: string[];
  repoUrl: string;
  image?: { src: string; alt: string };
}

export interface ResumeData {
  personal: {
    name: string;
    role: string;
    location: string;
    email: string;
    summary: string;
  };
  skills: SkillGroup[];
  projects: Project[];
  experience: Job[];
  education: {
    degree: string;
    school: string;
    year: string;
  }[];
  certifications: Certification[];
  achievements: Achievement[];
}
