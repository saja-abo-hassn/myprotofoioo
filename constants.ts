import type { Project, Article, Video } from './types';

// All translatable data (skills, experience, education, project details) has been moved to /locales

export const PROJECTS_DATA: Project[] = [
  {
    id: "hawaak",
    link: "https://m-hawaak.com",
    technologies: ["Node.js", "Express.js", "MongoDB", "Payment Gateway", "Linux VPS", "PM2"],
    previewImage: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=800&q=80"
  },
  {
    id: "megatop",
    link: "https://megatop.com.eg/en",
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "Stripe API"],
    previewImage: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80"
  },
  {
    id: "roadapp",
    technologies: ["Node.js", "Express.js",  "PostgreSQL", "WebSockets"],
    previewImage: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&q=80"
  },
  {
    id: "ecommerce",
    link: "https://github.com/z4dev/e-commerce-api",
    technologies: ["Node.js", "Express.js", "Mongoose", "Cloudinary", "Swagger"],
    previewImage: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=800&q=80"
  },
  {
    id: "kayan",
    link: "https://github.com/z4dev/kayan-api",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    previewImage: "https://images.unsplash.com/photo-1538108149393-fbbd8189718c?w=800&q=80"
  }
];
export const ARTICLES_DATA: Article[] = [
  {
    id: "career-motivation",
    link: "https://www.linkedin.com/posts/z4dev_%D8%B5%D8%A8%D8%A7%D8%AD-%D8%A7%D9%84%D8%AE%D9%8A%D8%B1-%D9%84%D9%83%D9%84-%D9%88%D8%A7%D8%AD%D8%AF-%D8%A8%D9%8A%D8%B3%D8%B9%D9%89-%D9%88%D8%B1%D8%A7-%D9%87%D8%AF%D9%81%D9%87-%D9%85%D9%8A%D9%86-activity-7371443440724828162-OdsH",
    date: "Oct 28, 2024",
    image: "https://media.licdn.com/dms/image/v2/D4D22AQGBQuNPe2S-dw/feedshare-shrink_1280/B4DZkygtn3JQAs-/0/1757489070229?e=1765411200&v=beta&t=8NfpN18-D8-uJD1a7gfB4UHwe8D9nzQttJZXP1A7sv8",
  },
  {
    id: "backend-not-just-apis",
    link: "https://www.linkedin.com/posts/z4dev_%D8%A7%D9%86%D8%AA-%D8%A8%D8%A7%D9%83-%D8%A7%D9%86%D8%AF-%D8%A7%D9%86%D8%AA-%D8%A8%D8%B3-%D8%A8%D8%AA%D8%B3%D9%88%D9%8A-apis-activity-7366372760194867201-M9Qa",
    date: "Oct 26, 2024",
    image: "https://media.licdn.com/dms/image/v2/D4D22AQHt2AUO-KVw8Q/feedshare-shrink_1280/B4DZjqc_LoHsA0-/0/1756280125673?e=1765411200&v=beta&t=fbDzdW54rh4YLHh3WaR_DGLXIqZt1Hz5AQuSg0uBSoc",
  },
  {
    id: "api-types-comparison",
    link: "https://www.linkedin.com/posts/z4dev_javascript-webdevelopment-rest-activity-7325038032351313921-XRnZ",
    date: "Oct 24, 2024",
    image: "https://media.licdn.com/dms/image/v2/D4D22AQHhhwKrI0J5sQ/feedshare-shrink_2048_1536/B4DZafDRO9HQAs-/0/1746425158324?e=1765411200&v=beta&t=XmJLF-HmwFvk20Vqopj7KFRlxa86POB1Z6f7wK2Ahl8",
  },
  {
    id: "structured-clone-deep-cloning",
    link: "https://www.linkedin.com/posts/z4dev_linkedincommunity-javascript-webdevelopment-activity-7298592422232571904-YEki",
    date: "Oct 22, 2024",
    image: "https://media.licdn.com/dms/image/v2/D4D22AQF6k6q2PNjMPQ/feedshare-shrink_1280/B4DZUnPIbOHIAo-/0/1740120034036?e=1765411200&v=beta&t=jUaSqT2wgOTBBLey-axqMNhIEyut1yTOzgsPLxT5rJg",
  },
  {
    id: "typescript-pick-omit",
    link: "https://www.linkedin.com/posts/z4dev_%D9%85%D8%B1%D8%A7%D8%AA-%D9%85%D8%A7-%D8%A8%D8%AF%D9%83-%D9%83%D9%84-%D8%A7%D9%84%D8%AE%D8%B5%D8%A7%D8%A6%D8%B5-%D9%88%D9%85%D8%B1%D8%A7%D8%AA-%D8%A8%D8%B3-%D8%A8%D8%AF%D9%83-%D8%B4%D9%88%D9%8A%D8%A9-activity-7381949740030128128-jtna",
    date: "Oct 20, 2024",
    image: "https://media.licdn.com/dms/image/v2/D4D22AQFgIDtOyf100w/feedshare-shrink_1280/B4DZnH0K2vHsAs-/0/1759993967024?e=1765411200&v=beta&t=H12RgsFFZHngdenHcYQVFdO4WAERiWjabNQGCNWDjHk",
  },
];

export const VIDEOS_DATA: Video[] = [
  {
    id: "linkedin-guide",
    youtubeId: "0-BaRrYSTFU",
  },
  {
    id: "github-guide",
    youtubeId: "KF4xdWbRy6Q",
  }
];