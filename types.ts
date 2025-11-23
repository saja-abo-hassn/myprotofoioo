// FIX: Removed conflicting self-import.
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
  description: string[];
}

export interface Project {
  id: string;
  link?: string;
  technologies: string[];
  previewImage?: string;
}

export interface Article {
  id: string;
  link: string;
  date: string;
  image: string;
}

export interface Video {
  id: string;
  youtubeId: string;
}