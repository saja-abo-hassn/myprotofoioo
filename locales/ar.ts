import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "الرئيسية",
  about: "عني",
  projects: "مشاريعي",
  contact: "تواصل معي",
};

export const HERO = {
  greeting: "مرحباً، أنا",
  name: "عز الدين الفرا",
  title: "مطور خلفيات برمجية شغوف مقيم في القاهرة، مصر.",
  aboutButton: "اعرف المزيد عني",
  contactButton: "تواصل معي",
};

export const ABOUT = {
  title: "عني",
  bio: "كمطور خلفيات برمجية بخبرة 3 سنوات، أنا متخصص في إنشاء تطبيقات خوادم قوية وقابلة للتطوير. تكمن خبرتي في Node.js و Express.js والعمل مع قواعد البيانات SQL (PostgreSQL) و NoSQL (MongoDB). أنا شغوف بكتابة كود نظيف وفعال وحل المشكلات المعقدة لبناء حلول برمجية عالية الجودة.",
  skillsTitle: "مهاراتي",
  experienceTab: "الخبرة",
  educationTab: "التعليم",
};

export const SKILLS_DATA = {
    about: {
        bio: ABOUT.bio,
    },
    skills: [
        {
          category: "تطوير الواجهات الخلفية",
          items: ["Node.js", "Express.js", "Nest.js", "REST APIs", "GraphQL"],
        },
        {
          category: "قواعد البيانات",
          items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma"],
        },
        {
          category: "DevOps والأدوات",
          items: ["Docker", "Git", "GitHub", "Linux VPS", "PM2"],
        },
        {
          category: "الواجهات الأمامية وغيرها",
          items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "WebSockets"],
        },
    ] as Skill[]
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    date: "سبتمبر 2021 - حتى الآن",
    title: "مطور خلفيات برمجية",
    company: "DigiFly Group",
    description: [
      "قمت بتطوير وصيانة تطبيقات الخوادم لمشاريع مختلفة.",
      "صممت ونفذت واجهات برمجة تطبيقات RESTful لعملاء الويب والجوال.",
      "تعاونت مع مطوري الواجهات الأمامية لدمج العناصر المواجهة للمستخدم مع منطق الخادم.",
      "أدرت قواعد البيانات وحسّنت الاستعلامات لتحقيق أفضل أداء.",
    ],
  },
  {
    date: "يناير 2021 - أغسطس 2021",
    title: "مطور خلفيات برمجية مستقل",
    company: "Upwork & مستقل",
    description: [
      "عملت على مشاريع حرة متنوعة، حيث قمت ببناء أنظمة خلفية للشركات الصغيرة والمتوسطة.",
      "سلمت أكوادًا عالية الجودة في المواعيد المحددة وتواصلت بفعالية مع العملاء لتلبية متطلباتهم.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2017 - 2022",
    degree: "بكالوريوس العلوم في علوم الحاسب",
    institution: "جامعة عين شمس",
    description: "تخرجت مع التركيز على هندسة البرمجيات والخوارزميات وإدارة قواعد البيانات.",
  },
];

export const PROJECTS = {
  title: "مشاريعي",
  viewProject: "عرض المشروع",
  viewOnGithub: "عرض على GitHub",
};

// FIX: Added missing 'technologies' and 'link' properties to ensure type consistency with the English locale file, resolving the TypeScript error in useLocalization.ts.
export const PROJECTS_DATA = [
  {
    id: "hawaak",
    title: "منصة هواك للتجارة الإلكترونية",
    description: "نظام خلفي متكامل لمتجر أزياء إلكتروني، يشمل إدارة المنتجات، مصادقة المستخدمين، الطلبات، وبوابة دفع متكاملة.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Payment Gateway", "Linux VPS", "PM2"],
    link: "https://m-hawaak.com",
  },
  {
    id: "megatop",
    title: "متجر ميجاتوب الإلكتروني",
    description: "قمت بتطوير النظام الخلفي لمتجر إلكترونيات، مع مصادقة آمنة باستخدام JWT وتكامل مع Stripe API للمدفوعات.",
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "Stripe API"],
    link: "https://megatop.com.eg/",
  },
  {
    id: "roadapp",
    title: "خدمة RoadApp اللوجستية",
    description: "خدمة خلفية لتطبيق لوجستي، باستخدام PostgreSQL لتخزين البيانات و WebSockets لميزات التتبع في الوقت الفعلي.",
    technologies: ["Node.js", "Express.js",  "PostgreSQL", "WebSockets"],
  },
  {
    id: "ecommerce",
    title: "واجهة برمجة تطبيقات للتجارة الإلكترونية",
    description: "واجهة برمجة تطبيقات عامة وقابلة لإعادة الاستخدام للتجارة الإلكترونية تم بناؤها كمشروع للتعلم الذاتي، وتتميز باستخدام Mongoose للتفاعل مع MongoDB، و Cloudinary لرفع الصور، و Swagger لتوثيق الواجهة.",
    technologies: ["Node.js", "Express.js", "Mongoose", "Cloudinary", "Swagger"],
    link: "https://github.com/z4dev/e-commerce-api",
  },
  {
    id: "kayan",
    title: "واجهة برمجة تطبيقات لوسائل التواصل الاجتماعي كيان",
    description: "واجهة برمجة تطبيقات خلفية لتطبيق وسائط اجتماعية مبسط، مصممة للتعامل مع ملفات تعريف المستخدمين والمشاركات والتفاعلات. تم بناؤها باستخدام Node.js و Express.js و MongoDB.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    link: "https://github.com/z4dev/kayan-api",
  }
];

export const CONTACT = {
  getInTouch: "تواصل معي",
  description: "أنا منفتح حاليًا على الفرص الجديدة والتعاون. سواء كان لديك سؤال أو ترغب فقط في إلقاء التحية، فلا تتردد في التواصل. سأبذل قصارى جهدي للرد عليك!",
  email: "البريد الإلكتروني",
  phone: "الهاتف",
  location: "الموقع",
  followMe: "تابعني",
  viewCV: "عرض سيرتي الذاتية"
};

export const FOOTER = {
  copyright: "© 2024 عز الدين الفرا. جميع الحقوق محفوظة.",
};
