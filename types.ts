
export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  date: string;
  title: string;
  company: string;
  description: string[];
}

export interface Education {
  date: string;
  degree: string;
  institution: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  link?: string;
}
