import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "Home",
  about: "About",
  experience: "Experience",
  projects: "Projects",
  articles: "Articles",
  videos: "Videos",
  contact: "Contact",
};

export const HERO = {
  greeting: "Crafting Beautiful Interfaces",
  name: "Saja Mohammed Abu Hasan",
  title: "Frontend Engineer specialized in React.js & Next.js. With 3 years of production experience building exceptional web applications and user interfaces.",
  aboutButton: "Discover Core",
  contactButton: "Let's Talk",
  engineering: "Front-End Engineering",
  role: "Front-End Developer",
  status: "Status",
  statusValue: "FRONTEND_PROD_2026",
};

export const ABOUT = {
  title: "Frontend Excellence",
  tagline: "High Concurrency Architecture",
  coreStack: "The Core Stack.",
  bio: "Frontend Engineer with 3 years of production experience building scalable, high-performance web applications. Expert in modern architecture and performance optimization, with a deep focus on crafting exceptional user experiences. I leverage cutting-edge AI tools to streamline development workflows and deliver innovative solutions.",
  skillsTitle: "Technical Stack",
  experienceTab: "Experience",
  educationTab: "Education",
  yearsOfProduction: "Years of Production",
};

export const MENTORSHIP = {
  title: "Growth & Strategy",
  description1: "Bridging the gap between technical code and professional career growth.",
  description2: "I provide mentorship sessions for developers. Whether it's building robust Frontend solutions or developing a professional presence on LinkedIn, I share the strategies that have helped me succeed in the tech industry.",
};

export const SKILLS_DATA = {
    about: {
        bio: ABOUT.bio,
    },
    skills: [
        {
          category: "Languages",
          items: ["JavaScript", "TypeScript", "C++", "HTML5", "CSS3"],
        },
        {
          category: "Frameworks & Core Tech",
          items: ["React.js", "Next.js", "Tailwind CSS", "MUI", "Bootstrap"],
        },
        {
          category: "Tools & Technologies",
          items: ["Git", "GitHub", "Vite", "VS Code", "Firebase"],
        },
        {
          category: "AI Assisted Development",
          items: ["Claude", "Gemini", "v0.dev", "Antigravity", "Box AI"],
        },
    ] as Skill[]
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "job-1",
    date: "60 Hours",
    title: "Front-End Development Course",
    company: "Learn More Foundation",
    description: [
      "Completed comprehensive training in frontend fundamentals and modern styling techniques under international accreditation standards.",
      "Accredited by The Canadian Board & Palestinian ISO.",
    ],
  },
  {
    id: "job-2",
    date: "120 Hours",
    title: "React Development Trainee",
    company: "Gaza Sky Geeks",
    description: [
      "Focused on building scalable web applications using React.js, managing state, and integrating modern frontend workflows.",
    ],
  },
  {
    id: "job-3",
    date: "120 Hours",
    title: "React Development Trainee",
    company: "Gaza Tech Builders",
    description: [
      "Advanced training in component-based architecture and developing responsive user interfaces.",
    ],
  },
  {
    id: "job-4",
    date: "Graduate Program",
    title: "Web Development Intern",
    company: "Aristo Software Company",
    description: [
      "Part of the \"Capable Graduate\" (Khareejan Qader) Program.",
      "Gained hands-on experience in a professional software environment, contributing to web development projects and local software solutions.",
    ],
  },
  {
    id: "job-5",
    date: "Field Training",
    title: "Technical Intern",
    company: "Nasser Hospital",
    description: [
      "Provided technical support and assisted in maintaining IT infrastructure within a high-pressure healthcare environment.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "Bachelor in Computer Science",
    institution: "King Abdulaziz University, Riyadh",
    description: [
      "Specializing in Web Development and User Interfaces.",
    ],
  },
];

export const PROJECTS = {
  title: "Selected Work",
  tagline: "Production-Grade Architecture",
  viewProject: "Visit App",
  viewOnGithub: "View Code",
  interactPreview: "Explore",
  share: "Share",
  linkCopied: "Link Copied!",
};

export const PROJECTS_DATA = [
  {
    id: "tec-store",
    title: "Tec Store",
    description: "A modern e-commerce platform for electronic devices and tech gadgets with a seamless user experience.",
  },
  {
    id: "pomodoro-garden",
    title: "Pomodoro Garden",
    description: "A productivity app that combines a Pomodoro timer with a virtual garden to boost focus.",
  },
  {
    id: "interiority",
    title: "Interiority Design",
    description: "A professional landing page for an interior design studio focusing on aesthetics and minimalism.",
  },
  {
    id: "restaurant-landing",
    title: "Food Lover",
    description: "A vibrant restaurant website featuring a modern menu display and reservation options.",
  },
  {
    id: "hotel-service",
    title: "Hotel HBS",
    description: "A comprehensive platform for hotel services and room bookings with an advanced UI.",
  },
  {
    id: "apple-store",
    title: "Apple Store Clone",
    description: "A high-fidelity clone of the Apple Store web interface demonstrating interactive design and animation skills.",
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
    title: "API Types Comparison",
    summary: "A comprehensive guide on REST, GraphQL, and gRPC.",
  },
  {
    id: "structured-clone-deep-cloning",
    title: "Deep Cloning with structuredClone",
    summary: "Using the native structuredClone API in JavaScript.",
  },
  {
    id: "typescript-pick-omit",
    title: "Typescript Pick & Omit",
    summary: "How to customize types in TypeScript.",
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
  description: "I am available for frontend engineering roles and exciting specialized technical projects.",
  infoTitle: "Connect",
  email: "Email",
  phone: "Phone",
  location: "Location",
  locationValue: "Gaza, Palestine",
  followMe: "Follow",
  digitalDossier: "Digital Dossier",
  viewEngineeringCV: "View Engineering CV",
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
      { value: "engineering", label: "Frontend Engineering" },
      { value: "mentorship", label: "Mentorship" },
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
  copyright: "© 2026 Saja Mohammed Abu Hasan. Built for reliability.",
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
  title: "Saja Mohammed Abu Hasan",
  role: "Front-end Developer",
  pdfPreviewTitle: "CV Preview",
  loading: "Loading PDF...",
  close: "Close",
};

export const OFFLINE_GAME = {
  title: "You are offline",
  subtitle: "But you can still play a game!",
  score: "SCORE",
  highScore: "HIGH",
  gameOver: "Game Over",
  playAgain: "Play Again",
  startGame: "Start Game",
  desktopHint: "Use Arrow Keys to play",
  mobileHint: "Use controls or swipe to play",
  moveUp: "Move up",
  moveDown: "Move down",
  moveLeft: "Move left",
  moveRight: "Move right",
};

export const SCROLL_TO_TOP = {
  label: "Go to top",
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
