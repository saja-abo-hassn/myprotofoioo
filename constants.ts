import type { Project } from './types';

// All translatable data (skills, experience, education, project details) has been moved to /locales

export const PROJECTS_DATA: Project[] = [
  {
    id: "hawaak",
    link: "https://m-hawaak.com",
    technologies: ["Node.js", "Express.js", "MongoDB", "Payment Gateway", "Linux VPS", "PM2"],
  },
  {
    id: "megatop",
    link: "https://megatop.com.eg/",
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "Stripe API"],
  },
  {
    id: "roadapp",
    technologies: ["Node.js", "Express.js",  "PostgreSQL", "WebSockets"],
  },
  {
    id: "ecommerce",
    link: "https://github.com/z4dev/e-commerce-api",
    technologies: ["Node.js", "Express.js", "Mongoose", "Cloudinary", "Swagger"],
  },
  {
    id: "kayan",
    link: "https://github.com/z4dev/kayan-api",
    technologies: ["Node.js", "Express.js", "MongoDB"],
  }
];