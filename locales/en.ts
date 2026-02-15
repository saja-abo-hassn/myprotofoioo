import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "Home",
  about: "About",
  articles: "Articles",
  videos: "Videos",
  contact: "Contact",
};

export const HERO = {
  greeting: "Crafting Scalable Backends",
  name: "Izzedeen Alfarra",
  title: "Backend Engineer specialized in Node.js & Nest.js. Top 20 LinkedIn JavaScript Contributor with a community of 5,000+ followers.",
  aboutButton: "About Me",
  contactButton: "Let's Talk",
  bookMeeting: "Book A Coffee Chat",
};

export const ABOUT = {
  title: "The Backend Engineer",
  bio: "Backend Engineer with 3 years of production experience in high-concurrency environments. Beyond engineering, I am a technical influencer on LinkedIn, ranked in the Top 20 for JavaScript, sharing insights with over 5,000 developers and tech enthusiasts.",
  skillsTitle: "Technical Stack",
  experienceTab: "Experience",
  educationTab: "Education",
};

export const MENTORSHIP = {
  title: "Growth & Strategy",
  description1: "Bridging the gap between technical code and professional career growth.",
  description2: "I provide 1:1 coffee chat sessions for developers and creators. Whether it's backend system design or building a professional presence on LinkedIn, I share the strategies that helped me reach 5K+ followers and the Top 20 JS ranking.",
};

export const SKILLS_DATA = {
    about: {
        bio: ABOUT.bio,
    },
    skills: [
        {
          category: "Languages",
          items: ["TypeScript", "Python", "PHP", "JavaScript"],
        },
        {
          category: "Frameworks",
          items: ["Nest.js", "Next.js", "Express.js"],
        },
        {
          category: "Cloud/DevOps",
          items: ["AWS", "Docker", "Kubernetes"],
        },
        {
          category: "Databases",
          items: ["PostgreSQL", "MongoDB", "Redis", "ElasticSearch"],
        },
    ] as Skill[]
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    date: "Jan 2025 – Present",
    title: "Backend Engineer",
    company: "Global Tech Solutions (Remote)",
    description: [
      "Developing microservices for 1M+ active users using Nest.js and Kubernetes.",
      "Optimizing infrastructure performance and serverless workflows.",
      "Ensuring high availability for real-time data pipelines.",
    ],
  },
  {
    date: "May 2024 – Dec 2024",
    title: "Backend Engineer",
    company: "DigiFly Group, Cairo",
    description: [
      "Built and maintained e-commerce backends handling 10k+ concurrent requests.",
      "Implemented secure JWT authentication and optimized database queries.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "Software Engineering",
    institution: "Al-Azhar University of Gaza",
    description: [
      "Specializing in Software Development and Distributed Computing.",
    ],
  },
];

export const PROJECTS = {
  title: "Selected Work",
  viewProject: "Visit App",
  viewOnGithub: "View Code",
  interactPreview: "Explore",
  share: "Share",
  linkCopied: "Link Copied!",
};

export const PROJECTS_DATA = [
  {
    id: "hawaak",
    title: "Hawaak Beauty Cloud",
    description: "E-commerce platform with distributed inventory management and payment integration.",
  },
  {
    id: "megatop",
    title: "MegaTop API",
    description: "Commerce engine featuring Redis caching and multi-tenant security layers.",
  },
  {
    id: "roadapp",
    title: "Navi-Core",
    description: "Real-time logistics engine processing geolocation data for delivery tracking.",
  },
  {
    id: "ecommerce",
    title: "E-Commerce API",
    description: "Scalable backend architecture for online retail operations.",
  },
  {
    id: "kayan",
    title: "Kayan Healthcare",
    description: "Secure data management platform for healthcare providers.",
  }
];

export const ARTICLES_DATA = [
  {
    id: "career-motivation",
    title: "Performance in Tech Careers",
    summary: "Insights on maintaining growth and technical consistency in a fast-paced field.",
  },
  {
    id: "backend-not-just-apis",
    title: "The Logic of Backend Engineering",
    summary: "Exploring system security, database optimization, and scalable logic.",
  },
  {
    id: "api-types-comparison",
    title: "REST vs GraphQL vs gRPC",
    summary: "Comparing communication protocols for efficient data exchange.",
  },
];

export const VIDEOS_DATA = [
  {
    id: "linkedin-guide",
    title: "Linkedin Master for university student",
    description: "Essential strategies to optimize your digital identity and network effectively within the tech ecosystem.",
  },
  {
    id: "github-guide",
    title: "git and github part 1",
    description: "Foundational techniques to manage codebases and collaborate using Git version control.",
  }
];

export const ARTICLES = {
  title: "Technical Writing",
  readMore: "Read More",
  share: "Share",
  linkCopied: "Copied.",
};

export const VIDEOS = {
  title: "Learning Hub",
  viewChannel: "Watch on YouTube",
};

export const CONTACT = {
  getInTouch: "Contact Me",
  description: "I am available for backend engineering roles and specialized technical projects.",
  infoTitle: "Connect",
  email: "Email",
  phone: "Phone",
  location: "Location",
  followMe: "Follow",
  viewCV: "View CV",
  downloadCV: "Download PDF",
  emailCopied: "Email Copied!",
  form: {
    title: "Send a Message",
    nameLabel: "Name",
    emailLabel: "Email",
    subjectLabel: "Subject",
    messageLabel: "Message",
    namePlaceholder: "Your Name",
    emailPlaceholder: "your@email.com",
    subjectPlaceholder: "What is this about?",
    messagePlaceholder: "How can I help you?",
    messageHint: "Ctrl+Enter to Send",
    subjectOptions: [
      { value: "engineering", label: "Backend Engineering" },
      { value: "mentorship", label: "Strategy Coffee Chat" },
      { value: "collab", label: "Collaboration" },
    ],
    sendButton: "Send Message",
    sendingButton: "Sending...",
    successTitle: "Message Sent",
    successMessage: "Thanks for reaching out! I'll get back to you soon.",
    sendAnotherButton: "Send Another",
    errorMessage: "Something went wrong.",
    rateLimitMessage: "Too many attempts. Wait a bit."
  }
};

export const FOOTER = {
  copyright: "© 2026 Izzedeen Alfarra. Built for reliability.",
};

export const AI_CHAT = {
  title: "Assistant",
  placeholder: "Ask about my tech stack...",
  errorUnavailable: "AI Offline.",
  errorResponse: "Error processing.",
  initializing: "Connecting...",
  sources: "Sources",
  magicTools: {
    title: "Quick Tasks",
    haiku: "Dev Haiku",
    explain: "Explain Concept",
    joke: "Dev Joke",
    haikuPrompt: "Write a short haiku about {tech}.",
    explainPrompt: "Briefly explain {tech}.",
    jokePrompt: "Tell a funny backend developer joke.",
  },
};

export const CV_MODAL = {
  pdfPreviewTitle: "Izzedeen Alfarra CV",
  loading: "Loading PDF...",
};

export const PROJECT_GENERATOR = {
  title: "Idea Lab",
  subtitle: "Generate a project concept based on your preferences.",
  techLabel: "Tech Stack",
  difficultyLabel: "Complexity",
  difficulties: {
    beginner: "Entry",
    intermediate: "Intermediate",
    advanced: "Advanced"
  },
  buttonText: "Generate Concept",
  generatingText: "Thinking...",
  ideaTitle: "Project Concept",
  errorSelectTech: "Select a technology.",
  errorGeneration: "Failed to generate.",
};