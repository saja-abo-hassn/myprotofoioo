import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "Home",
  about: "About",
  projects: "Projects",
  articles: "Articles",
  contact: "Contact",
};

export const HERO = {
  greeting: "Hello, I'm",
  name: "Izzedeen Alfarra",
  title: "A passionate Backend Developer specializing in building high-performance, scalable server-side applications with Node.js and Nest.js.",
  aboutButton: "About Me",
  contactButton: "Contact Me",
};

export const ABOUT = {
  title: "About Me",
  bio: "With 3 years of dedicated experience as a Backend Developer, I architect and build robust, scalable server-side applications. My core expertise is in the Node.js ecosystem, including Express.js and Nest.js, complemented by a strong command of both SQL (PostgreSQL) and NoSQL (MongoDB) databases. I am driven by a passion for writing clean, high-performance code, tackling complex architectural challenges, and delivering software solutions that excel in both functionality and reliability.",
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
    date: "May 2024 – Nov 2024",
    title: "Backend Developer",
    company: "DigiFly Group, Cairo, Egypt",
    description: [
      "Developed and maintained scalable server-side applications using Node.js and Express.js, supporting 10,000+ daily active users with 99.9% uptime.",
      "Designed and implemented RESTful APIs, documented with Swagger, reducing developer onboarding time by 30%.",
      "Integrated secure payment gateways, improving successful transaction rate by 25% for 1,500+ users.",
      "Optimized API endpoints, cutting average response time from 800ms to 400ms — a 50% performance boost.",
      "Implemented image uploading with secure cloud storage integration (Cloudinary and AWS S3), handling up to 5,000 media uploads monthly.",
      "Followed Agile development workflows and delivered all sprint milestones on time across 6+ iterations.",
      "Applied RESTful best practices and CI/CD principles, decreasing post-deployment bug reports by 35%.",
    ],
  },
  {
    date: "May 2023 – Aug 2023",
    title: "Software Engineering Intern",
    company: "Gaza Sky Geeks, Gaza, Palestine",
    description: [
      "Built responsive user interfaces using React.js and Next.js under mentor supervision.",
      "Enhanced skills in advanced JavaScript, frontend development, and clean code practices.",
      "Collaborated in code reviews, applied feedback from senior engineers, and improved code quality.",
      "Used Git and GitHub for version control and team collaboration in real-world projects.",
    ],
  },
];


export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "Bachelor’s Degree in Software Engineering",
    institution: "Al-Azhar University of Gaza, Gaza, Palestine",
    description: [
      "Focused on Software Design Patterns, SOLID Principles, and Agile Methodologies.",
      "Strong foundation in Algorithms, Data Structures, and Database Systems.",
    ],
  },
  {
    date: "2019 – 2022",
    degree: "Diploma in STEM (IT Field)",
    institution: "Mohammed AlNajjar School, Gaza, Palestine",
    description: [
      "Specialized in Web Development (Frontend & Backend).",
      "Graduated with GPA: 4.0 (96%).",
    ],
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
    title: "Hawaak",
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
    title: "Kayan Healthcare API",
    description: "A backend API for a healthcare solution designed to manage patient data, appointments, and medical records securely. Built with Node.js, Express.js, and MongoDB.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    link: "https://github.com/z4dev/kayan-api",
  }
];

export const ARTICLES = {
  title: "My Articles",
  readMore: "Read on LinkedIn",
};

export const ARTICLES_DATA = [
  {
    id: "career-motivation",
    title: "How to Keep Your Career Motivation Alive?",
    summary: "A discussion on maintaining career motivation, remembering the 'why' behind our goals, and a call to share experiences to inspire each other through tough times.",
  },
  {
    id: "backend-not-just-apis",
    title: "Being a Backend Developer is More Than Just Writing APIs",
    summary: "A real-world story emphasizing the importance of architectural thinking in backend development, focusing on security, scalability, and performance, not just writing code.",
  },
  {
    id: "api-types-comparison",
    title: "A Guide to API Architectures: REST, GraphQL, WebSockets & gRPC",
    summary: "A breakdown of different API types—REST, GraphQL, WebSocket, and gRPC. Learn about their use cases and how to choose the right one for your project's needs.",
  },
  {
    id: "structured-clone-deep-cloning",
    title: "Goodbye JSON.parse()! Meet structuredClone()",
    summary: "Discover the modern, built-in JavaScript function for deep cloning objects. See how structuredClone() handles Dates, Maps, Sets, and circular references with ease.",
  },
  {
    id: "typescript-pick-omit",
    title: "TypeScript Tip: Selectively Choosing Properties with Pick & Omit",
    summary: "A quick look at TypeScript's useful 'Pick' and 'Omit' utility types. Learn how to easily create new types by including or excluding properties from an existing one.",
  },
];

export const CONTACT = {
  getInTouch: "Get In Touch",
  description: "I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out. I'll do my best to get back to you!",
  email: "Email",
  phone: "Phone",
  location: "Location",
  followMe: "Follow Me",
  viewCV: "View My CV",
  emailCopied: "Email copied!"
};

export const FOOTER = {
  copyright: "© 2024 Izzedeen Alfarra. All rights reserved.",
};

export const AI_CHAT = {
  title: "Zee-AI Assistant",
  placeholder: "Ask me anything...",
  errorUnavailable: "Sorry, the AI chat is currently unavailable.",
  errorResponse: "Sorry, I encountered an error. Please try again.",
  initializing: "Initializing AI assistant...",
  magicTools: {
    title: "Magic Tools",
    haiku: "Generate Tech Haiku",
    explain: "Explain a Skill",
    joke: "Tell a Developer Joke",
    haikuPrompt: "Write a creative haiku about {tech}.",
    explainPrompt: "In simple and friendly terms, briefly explain what {tech} is.",
    jokePrompt: "Tell me a short, clever developer joke.",
  },
};