import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "Home",
  about: "About",
  articles: "Articles",
  videos: "Videos",
  contact: "Contact",
};

export const HERO = {
  greeting: "Crafting Beautiful Interfaces",
  name: "Saja Abu Hasan",
  title: "Frontend Engineer specialized in React.js & Next.js. With 3 years of production experience building exceptional web applications and user interfaces.",
  aboutButton: "About Me",
  contactButton: "Let's Talk",
};

export const ABOUT = {
  title: "Frontend Excellence",
  bio: "Frontend Engineer with 3 years of production experience building scalable, high-performance web applications. Expert in modern architecture and performance optimization, with a deep focus on crafting exceptional user experiences. I leverage cutting-edge AI tools to streamline development workflows and deliver innovative solutions.",
  skillsTitle: "Technical Stack",
  experienceTab: "Experience",
  educationTab: "Education",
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
          items: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
        },
        {
          category: "Frameworks",
          items: ["React.js", "Next.js", "Tailwind CSS"],
        },
        {
          category: "Tools & Technologies",
          items: ["Git", "GitHub", "Vite", "npm"],
        },
        {
          category: "AI Assisted Development",
          items: ["Claude", "Gemini", "v0.dev", "Antigravity"],
        },
    ] as Skill[]
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    date: "Jan 2025 – Present",
    title: "Frontend Engineer",
    company: "Studio Digital (Remote)",
    description: [
      "Developing beautiful user interfaces using React.js and Next.js.",
      "Continuously optimizing application performance and user experience.",
    ],
  },
  {
    date: "May 2024 – Dec 2024",
    title: "Frontend Engineer",
    company: "Pixel Agency, Capital",
    description: [
      "Built and maintained scalable web applications for major clients.",
      "Improved CSS and JavaScript performance following best practices.",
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
  copyright: "© 2026 Saja Abu Hasan. Built for reliability.",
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
