
import type { Skill, Experience, Education, Project } from './types';

export const SKILLS_DATA: Skill[] = [
  { category: "Programming Languages", items: ["JavaScript", "TypeScript", "PHP", "Python"] },
  { category: "Backend", items: ["Node.js", "Express.js", "Nest.js"] },
  { category: "Databases & ORMs", items: ["MySQL", "PostgreSQL", "MongoDB", "TypeORM", "Prisma", "Mongoose"] },
  { category: "DevOps & Tools", items: ["Docker", "Git", "GitHub", "AWS", "Render"] },
  { category: "Frontend", items: ["HTML", "CSS", "React.js"] },
];

export const EXPERIENCE_DATA: Experience[] = [
    {
    date: "May 2024 - November 2024",
    title: "Backend Developer",
    company: "DigiFly Group, Cairo",
    description: [
      "Developed and maintained scalable server-side applications using Node.js and Express.js, supporting 10,000+ daily active users with 99.9% uptime.",
      "Designed and implemented RESTful APIs, documented using Swagger, resulting in a 30% reduction in onboarding time for new developers.",
      "Integrated a secure payment gateway, increasing the successful transaction rate by 25%.",
      "Optimized API endpoints, reducing average response time by 50% (from 800ms to 400ms).",
      "Implemented secure image uploading functionality with Cloudinary and AWS S3, handling up to 5,000 media uploads monthly."
    ]
  },
  {
    date: "May 2023 – August 2023",
    title: "Software Engineering Intern",
    company: "Gaza Sky Geeks, Palestine",
    description: [
      "Developed proficiency in React.js, Next.js, and advanced JavaScript concepts. Created responsive user interfaces for web applications under mentor guidance and participated in code reviews, utilizing Git and GitHub for version control."
    ]
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 - 2027",
    degree: "Bachelor's Degree, Software Engineering",
    institution: "Al-Azhar University of Gaza",
    description: "Focus on Algorithms and Data Structures, Database Systems. Relevant coursework includes Software Design Patterns, SOLID Principles, and Agile Methodologies."
  },
  {
    date: "2019 - 2022",
    degree: "Diploma in STEM (IT Field)",
    institution: "Mohammed AlNajjar School",
    description: "Specialized in Web Development (Frontend & Backend) and graduated with a GPA of 4.0 (96%)."
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "MegaTop Store API | E-commerce Solution",
    description: "Engineered a comprehensive e-commerce API with Node.js and Express.js, featuring secure authentication, authorization, and payment gateway integrations. Optimized for scalability and performance.",
  },
  {
    title: "Road App API | Mobile Navigation Application",
    description: "Developed backend services for a mobile navigation app. Implemented location tracking, route optimization algorithms, and collaborated with the UI/UX team to ensure a seamless user experience.",
  },
  {
    title: "Node.js Ecommerce API",
    description: "Developed a RESTful API with Express.js featuring advanced e-commerce functionalities, including secure payment processing, transaction handling, file storage, and authentication.",
    link: "https://github.com/z4dev/e-commerce-api"
  },
];
