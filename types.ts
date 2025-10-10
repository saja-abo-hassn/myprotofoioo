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
  // FIX: Changed type from `string` to `string[]` to match the data structure in locale files.
  description: string[];
}

export interface Project {
  id: string;
  link?: string;
  technologies: string[];
}