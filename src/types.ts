export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  coursework: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  technologies?: string[];
}

export interface Project {
  title: string;
  description: string;
  highlights: string[];
  link?: string;
}

export interface Publication {
  title: string;
  description: string;
  link?: string;
}

export interface ResumeData {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  phone: string;
  location: string;
  education: Education[];
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  publications: Publication[];
}
