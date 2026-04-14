import type { Project, Article, Video } from './types';

// All translatable data (skills, experience, education, project details) has been moved to /locales

export const PROJECTS_DATA: Project[] = [
  {
    id: "tec-store",
    link: "https://ecommretec.netlify.app/",
    technologies: ["React.js", "Tailwind CSS", "Framer Motion"],
    previewImage: "https://i.postimg.cc/MTDJgCyR/589a97fc8440211a5969d5404370b8c2.jpg"
  },
  {
    id: "pomodoro-garden",
    link: "https://pomoodroo.netlify.app/",
    technologies: ["React.js", "CSS Modules", "LocalStorage"],
    previewImage: "https://i.postimg.cc/gkLBh9nM/f05b9b0938648bf8ec91aca145f6496f.jpg"

  },
  {
    id: "interiority",
    link: "https://staticwebs.netlify.app/",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    previewImage: "https://i.postimg.cc/qBFp0Tfp/d338d81a4ce3c6a557658b1793f92f1d.jpg"
  },
  {
    id: "restaurant-landing",
    link: "https://restaurantt-landing-page.netlify.app/",
    technologies: ["React.js", "Tailwind CSS", "Lucide Icons"],
    previewImage: "https://i.postimg.cc/fRCwG0Dy/7fae1cf794acd41a83f6c77d9332efa6.jpg"
  },
  {
    id: "hotel-service",
    link: "https://hotelsurvice.netlify.app/",
    technologies: ["React.js", "Styled Components", "Axios"],
    previewImage: "https://i.postimg.cc/9FPgbdYk/99257d29b26c3eeea700c8054fdd42c7.jpg"
  },
  {
    id: "apple-store",
    link: "https://appell-store.netlify.app/",
    technologies: ["React.js", "Next.js", "Framer Motion"],
    previewImage: "https://i.postimg.cc/mZJmBd85/iphone-cover-bg.png"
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