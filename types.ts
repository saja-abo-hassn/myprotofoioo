import type { Skill, Experience, Education } from '../types';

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
}