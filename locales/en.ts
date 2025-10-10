import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "Home",
  about: "About",
  projects: "Projects",
  contact: "Contact",
};

export const HERO = {
  greeting: "Hello, I'm",
  name: "Izzedeen Alfarra",
  title: "A passionate Backend Developer based in Cairo, Egypt.",
  aboutButton: "About Me",
  contactButton: "Contact Me",
};

export const ABOUT = {
  title: "About Me",
  bio: "As a Backend Developer with 3 years of experience, I specialize in creating robust and scalable server-side applications. My expertise lies in Node.js, Express.js, and working with both SQL (PostgreSQL) and NoSQL (MongoDB) databases. I am passionate about writing clean, efficient code and solving complex problems to build high-quality software solutions.",
  skillsTitle: "My Skills",
  experienceTab: "Experience",
  educationTab: "Education",
};

export const SKILLS_DATA = {
    about: {
        bio: ABOUT.bio,
    },
    skills: [
        {
          category: "Backend Development",
          items: ["Node.js", "Express.js", "Nest.js", "REST APIs", "GraphQL"],
        },
        {
          category: "Databases",
          items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma"],
        },
        {
          category: "DevOps & Tools",
          items: ["Docker", "Git", "GitHub", "Linux VPS", "PM2"],
        },
        {
          category: "Frontend & Others",
          items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "WebSockets"],
        },
    ] as Skill[]
};


export const EXPERIENCE_DATA: Experience[] = [
  {
    date: "Sep 2021 - Present",
    title: "Backend Developer",
    company: "DigiFly Group",
    description: [
      "Developed and maintained server-side applications for various projects.",
      "Designed and implemented RESTful APIs for mobile and web clients.",
      "Collaborated with frontend developers to integrate user-facing elements with server-side logic.",
      "Managed databases and optimized queries for performance.",
    ],
  },
  {
    date: "Jan 2021 - Aug 2021",
    title: "Freelance Backend Developer",
    company: "Upwork & Mostaql",
    description: [
      "Worked on various freelance projects, building backend systems for small to medium-sized businesses.",
      "Delivered high-quality code on schedule and communicated effectively with clients to meet their requirements.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2017 - 2022",
    degree: "Bachelor of Science in Computer Science",
    institution: "Ain Shams University",
    description: "Graduated with a focus on software engineering, algorithms, and database management.",
  },
];

export const PROJECTS = {
  title: "My Projects",
  viewProject: "View Project",
  viewOnGithub: "View on GitHub",
};

export const PROJECTS_DATA = [
  {
    id: "hawaak",
    title: "Hawaak E-commerce Platform",
    description: "A full-featured e-commerce backend for a fashion brand, including product management, user authentication, orders, and an integrated payment gateway.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Payment Gateway", "Linux VPS", "PM2"],
    link: "https://m-hawaak.com",
  },
  {
    id: "megatop",
    title: "Megatop Online Store",
    description: "Developed the backend for an electronics online store, featuring secure JWT authentication and Stripe API integration for payments.",
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "Stripe API"],
    link: "https://megatop.com.eg/",
  },
  {
    id: "roadapp",
    title: "RoadApp Logistics Service",
    description: "A backend service for a logistics application, using PostgreSQL for data storage and WebSockets for real-time tracking features.",
    technologies: ["Node.js", "Express.js",  "PostgreSQL", "WebSockets"],
  },
  {
    id: "ecommerce",
    title: "E-commerce API",
    description: "A generic and reusable e-commerce API built as a self-learning project, featuring Mongoose for MongoDB interaction, Cloudinary for image uploads, and Swagger for API documentation.",
    technologies: ["Node.js", "Express.js", "Mongoose", "Cloudinary", "Swagger"],
    link: "https://github.com/z4dev/e-commerce-api",
  },
  {
    id: "kayan",
    title: "Kayan Social Media API",
    description: "A backend API for a simplified social media application, designed to handle user profiles, posts, and interactions. Built with Node.js, Express.js, and MongoDB.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    link: "https://github.com/z4dev/kayan-api",
  }
];

export const CONTACT = {
  getInTouch: "Get In Touch",
  description: "I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out. I'll do my best to get back to you!",
  email: "Email",
  phone: "Phone",
  location: "Location",
  followMe: "Follow Me",
  viewCV: "View My CV"
};

export const FOOTER = {
  copyright: "© 2024 Izzedeen Alfarra. All rights reserved.",
};
