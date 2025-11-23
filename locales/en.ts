import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "Home",
  about: "About",
  projects: "Projects",
  articles: "Articles",
  videos: "Videos",
  contact: "Contact",
};

export const HERO = {
  greeting: "Hello, I'm",
  name: "Izzedeen Alfarra",
  title: "Backend Developer crafting scalable applications with Node.js & Nest.js. Also a LinkedIn & YouTube Content Creator.",
  aboutButton: "About Me",
  contactButton: "Contact Me",
};

export const ABOUT = {
  title: "About Me",
  bio: "Results-driven Backend Developer with hands-on experience and strong expertise in JavaScript, TypeScript, Node.js, and Nest.js frameworks. Demonstrated ability to design, develop, and implement scalable server-side applications and RESTful APIs from concept to production. Proven experience in database management, API integration, error handling, and unit testing. Passionate about creating innovative and efficient software solutions with a focus on performance optimization, code quality, and best practices. Experience with version control (Git), debugging, and collaborative development in fast-paced environments.",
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
          category: "Programming Languages",
          items: ["JavaScript", "TypeScript", "PHP", "Python"],
        },
        {
          category: "Backend Frameworks",
          items: ["Node.js", "Express.js", "Nest.js"],
        },
        {
          category: "Frontend Technologies",
          items: ["React.js", "Next.js", "HTML", "CSS"],
        },
        {
          category: "Databases",
          items: ["MySQL", "PostgreSQL", "MongoDB"],
        },
        {
          category: "ORMs & ODMs",
          items: ["TypeORM", "Prisma", "Mongoose"],
        },
        {
          category: "DevOps & Tools",
          items: ["Docker", "Git", "GitHub", "AWS", "Render"],
        },
        {
          category: "Project Management",
          items: ["Slack", "GitHub Projects", "Agile methodologies", "Discord"],
        },
        {
          category: "Data Analysis",
          items: ["SQL", "Python (Pandas, NumPy, Matplotlib)"],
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
      "Designed and implemented RESTful APIs, documented using Swagger, resulting in a 30% reduction in onboarding time for new developers.",
      "Integrated secure payment gateway, enabling seamless and secure transactions for 1,500+ users and increasing successful transaction rate by 25%.",
      "Optimized API endpoints, reducing average response time from 800ms to 400ms, improving overall application performance by 50%.",
      "Implemented image uploading functionality with secure cloud storage integration (Cloudinary and AWS S3), handling up to 5,000 media uploads monthly.",
      "Participated in agile development workflows, delivering features and fixes across 6+ sprints with 100% on-time delivery for critical milestones.",
      "Applied best practices in RESTful API design and continuous integration, reducing bug reports by 35% post-deployment.",
    ],
  },
  {
    date: "May 2023 – Aug 2023",
    title: "Software Engineering Intern",
    company: "Gaza Sky Geeks, Gaza, Palestine",
    description: [
      "Developed proficiency in React.js, Next.js, and advanced JavaScript concepts.",
      "Created responsive user interfaces for web applications under mentor guidance.",
      "Participated in code reviews and integrated feedback from senior developers.",
      "Utilized Git and GitHub for version control in collaborative development environments.",
    ],
  },
];


export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "Bachelor's Degree, Software Engineering",
    institution: "Al-Azhar University of Gaza, Gaza, Palestine",
    description: [
      "Relevant coursework: Software Design Patterns, SOLID Principles, Agile Methodologies.",
      "Focus on Algorithms and Data Structures, Database Systems.",
    ],
  },
  {
    date: "2019 – 2022",
    degree: "Diploma in STEM (IT Field)",
    institution: "Mohammed AlNajjar School, Gaza, Palestine",
    description: [
      "Specialization in Web Development (Frontend & Backend).",
      "GPA: 4.0 (96%).",
    ],
  },
];

export const PROJECTS = {
  title: "My Projects",
  viewProject: "View Project",
  viewOnGithub: "View on GitHub",
  interactPreview: "Click to Interact",
  share: "Share",
  linkCopied: "Link Copied!",
};

export const PROJECTS_DATA = [
  {
    id: "hawaak",
    title: "Hawaak Beauty Website",
    description: "A freelance project for a modern beauty and cosmetics e-commerce website, featuring a seamless user experience and secure payment integration, built with Node.js and MongoDB.",
  },
  {
    id: "megatop",
    title: "MegaTop Store API",
    description: "Engineered a comprehensive e-commerce API with Node.js & Express.js, implementing secure authentication, payment gateways, and optimized database operations for scalability.",
  },
  {
    id: "roadapp",
    title: "Road App Mobile Application API",
    description: "Developed backend services for a navigation app, including location tracking and route optimization algorithms, while collaborating with the UI/UX team.",
  },
  {
    id: "ecommerce",
    title: "Node.js Ecommerce API",
    description: "Built a RESTful API with Express.js featuring advanced e-commerce functionalities, secure payment processing, and file storage with authentication.",
  },
  {
    id: "kayan",
    title: "Kayan - HIC Hospitals API",
    description: "Developed a secure and efficient API for the Health Insurance Company (HIC) to manage hospital data and operations.",
  },
];

export const ARTICLES = {
  title: "My Articles",
  readMore: "Read on LinkedIn",
  share: "Share",
  linkCopied: "Link Copied!",
};

export const ARTICLES_DATA = [
  {
    id: "career-motivation",
    title: "How to Keep Your Career Motivation Alive?",
    image : "https://media.licdn.com/dms/image/v2/D4D22AQGBQuNPe2S-dw/feedshare-shrink_1280/B4DZkygtn3JQAs-/0/1757489070229?e=1763596800&v=beta&t=i9Q4axSePmI1UN_tOzOrZUpkckjgYd1-HmZTjVFsG4k",
    summary: "A discussion on maintaining career motivation, remembering the 'why' behind our goals, and a call to share experiences to inspire each other through tough times.",
  },
  {
    id: "backend-not-just-apis",
    title: "Being a Backend Developer is More Than Just Writing APIs",
    image : "https://media.licdn.com/dms/image/v2/D4D22AQHt2AUO-KVw8Q/feedshare-shrink_1280/B4DZjqc_LoHsA0-/0/1756280125673?e=1763596800&v=beta&t=z50fl886wbuXx92EDi-8vU36Z2XCom80Hju0dKoOty0",
    summary: "A real-world story emphasizing the importance of architectural thinking in backend development, focusing on security, scalability, and performance, not just writing code.",
  },
  {
    id: "api-types-comparison",
    title: "A Guide to API Architectures: REST, GraphQL, WebSockets & gRPC",
    image : "https://media.licdn.com/dms/image/v2/D4D22AQHhhwKrI0J5sQ/feedshare-shrink_2048_1536/B4DZafDRO9HQAs-/0/1746425158324?e=1763596800&v=beta&t=xOJlFDyvSuxloeu4BidhJd6qGqkjtU0tRehKG2L57VY",
    summary: "A breakdown of different API types—REST, GraphQL, WebSocket, and gRPC. Learn about their use cases and how to choose the right one for your project's needs.",
  },
  {
    id: "structured-clone-deep-cloning",
    title: "Goodbye JSON.parse()! Meet structuredClone()",
    image : "https://media.licdn.com/dms/image/v2/D4D22AQF6k6q2PNjMPQ/feedshare-shrink_1280/B4DZUnPIbOHIAo-/0/1740120034036?e=1763596800&v=beta&t=nk0WshmpOnuQYwO6hbOwisOl-8XHVMVZWLxWkGJk5T8",
    summary: "Discover the modern, built-in JavaScript function for deep cloning objects. See how structuredClone() handles Dates, Maps, Sets, and circular references with ease.",
  },
  {
    id: "typescript-pick-omit",
    title: "TypeScript Tip: Selectively Choosing Properties with Pick & Omit",
    image: "https://media.licdn.com/dms/image/v2/D4D22AQFgIDtOyf100w/feedshare-shrink_1280/B4DZnH0K2vHsAs-/0/1759993967024?e=1763596800&v=beta&t=qBjSsbpdDjg9J4CnMDoBJWEezJA1ESu0OoDCG2_wm5Q",
    summary: "A quick look at TypeScript's useful 'Pick' and 'Omit' utility types. Learn how to easily create new types by including or excluding properties from an existing one.",
  },
];

export const VIDEOS = {
  title: "My Videos",
  viewChannel: "View My Channel",
};

export const VIDEOS_DATA = [
  {
    id: "linkedin-guide",
    title: "LinkedIn Guide for Students",
    description: "A comprehensive video explaining how students can optimize their LinkedIn profiles to land opportunities.",
  },
  {
    id: "github-guide",
    title: "GitHub Guide for Students",
    description: "Learn how to use GitHub effectively as a student to showcase your projects and collaborate with others.",
  }
];

export const CONTACT = {
  getInTouch: "Get In Touch",
  description: "I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out. I'll do my best to get back to you!",
  infoTitle: "Contact Information",
  email: "Email",
  phone: "Phone",
  location: "Location",
  followMe: "Follow Me",
  viewCV: "View CV",
  downloadCV: "Download PDF",
  emailCopied: "Email copied!",
  form: {
    title: "Send Me a Message",
    nameLabel: "Your Name",
    emailLabel: "Your Email",
    subjectLabel: "Subject",
    messageLabel: "Message",
    namePlaceholder: "e.g. John Doe",
    emailPlaceholder: "e.g. john.doe@example.com",
    subjectPlaceholder: "Select a subject...",
    messagePlaceholder: "Your message here...",
    messageHint: "Tip: Press Ctrl + Enter to send",
    subjectOptions: [
      { value: "build-backend", label: "Build a back-end service" },
      { value: "free-consultation", label: "Free Consultation" },
      { value: "teaching", label: "Teaching a student" },
      { value: "other", label: "Other" },
    ],
    sendButton: "Send Message",
    sendingButton: "Sending...",
    successTitle: "Message Sent!",
    successMessage: "Thank you for reaching out! I've received your message and will get back to you shortly.",
    sendAnotherButton: "Send Another Message",
    errorMessage: "Oops! Something went wrong. Please try again later.",
    rateLimitMessage: "You've sent too many messages. Please wait a few minutes before trying again."
  }
};

export const FOOTER = {
  copyright: "© 2024 Izzedeen Alfarra. All rights reserved.",
};

export const AI_CHAT = {
  title: "z4dev-ai Assistant",
  placeholder: "Ask me anything...",
  errorUnavailable: "Sorry, the AI chat is currently unavailable.",
  errorResponse: "Sorry, I encountered an error. Please try again.",
  initializing: "Initializing AI assistant...",
  sources: "Sources",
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

// FIX: Add translations for the Project Idea Generator component.
export const PROJECT_GENERATOR = {
  title: "Need Project Ideas?",
  subtitle: "Select your preferred technologies and difficulty level to get a custom project idea generated by AI.",
  techLabel: "1. Select Technologies",
  difficultyLabel: "2. Choose Difficulty",
  buttonText: "Generate Idea ✨",
  generatingText: "Generating...",
  ideaTitle: "Your AI-Generated Project Idea",
  errorSelectTech: "Please select at least one technology.",
  errorGeneration: "Sorry, an error occurred while generating the idea. Please try again.",
  difficulties: {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
  },
};

export const CV_MODAL = {
  pdfPreviewTitle: "Izzedeen Alfarra CV PDF Preview",
  loading: "Loading CV...",
};