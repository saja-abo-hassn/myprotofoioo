import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "الرئيسية",
  about: "عني",
  projects: "المشاريع",
  articles: "المقالات",
  contact: "تواصل معي",
};

export const HERO = {
  greeting: "مرحباً، أنا",
  name: "عز الدين الفرا",
  title: "مهندس Back-End متخصص في بناء أنظمة قوية وقابلة للتوسع باستخدام Node.js وNest.js. أنشئ محتوى تقني على LinkedIn و YouTube أشارك فيه تجاربي ومعرفتي مع المطورين.",
  aboutButton: "اعرف المزيد عني",
  contactButton: "تواصل معي",
};

export const ABOUT = {
  title: "عني",
  bio: "بخبرة تمتد لثلاث سنوات في مجال تطوير الأنظمة الخلفية (Back-End Development)، أعمل على تصميم وبناء حلول برمجية عالية الكفاءة وقابلة للتوسع. أمتلك خبرة عميقة في بيئة Node.js باستخدام Express.js و Nest.js، مع إتقان للتعامل مع قواعد البيانات SQL مثل PostgreSQL و NoSQL مثل MongoDB. شغفي يتمحور حول كتابة كود نظيف، تحسين الأداء، وبناء بنى معمارية (Architectures) متينة تخدم التطبيقات على المدى الطويل.",
  skillsTitle: "المهارات",
  experienceTab: "الخبرة العملية",
  educationTab: "المؤهلات العلمية",
};

export const SKILLS_DATA = {
  about: {
    bio: ABOUT.bio,
  },
  skills: [
    {
      category: "Back-End Development",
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
      category: "Front-End & Others",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "WebSockets"],
    },
  ] as Skill[],
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    date: "مايو 2024 – نوفمبر 2024",
    title: "مهندس Back-End",
    company: "شركة DigiFly Group – القاهرة، مصر",
    description: [
      "بنيت وطبقت أنظمة خوادم متكاملة باستخدام Node.js و Express.js لدعم أكثر من 10,000 مستخدم نشط يوميًا مع نسبة توفر 99.9٪.",
      "طورت RESTful APIs ووثقتها عبر Swagger مما ساهم في تسريع عملية الانضمام للمطورين الجدد بنسبة 30٪.",
      "نفذت تكاملات دفع إلكتروني آمنة، مما زاد من معدل نجاح المعاملات بنسبة 25٪ لأكثر من 1,500 مستخدم.",
      "قمت بتحسين أداء الـ APIs وخفض زمن الاستجابة من 800ms إلى 400ms بنسبة تحسن 50٪.",
      "أضفت ميزة رفع الصور مع تكامل سحابي (Cloudinary و AWS S3) لمعالجة آلاف العمليات شهريًا.",
      "شاركت ضمن فريق يعتمد منهجية Agile وسلّمت المهام في الوقت المحدد ضمن أكثر من 6 Sprints.",
      "اتبعت أفضل الممارسات في التصميم والتكامل المستمر (CI/CD) مما قلل عدد الأخطاء بعد الإطلاق بنسبة 35٪.",
    ],
  },
  {
    date: "مايو 2023 – أغسطس 2023",
    title: "متدرب هندسة برمجيات",
    company: "Gaza Sky Geeks – غزة، فلسطين",
    description: [
      "طورت واجهات مستخدم باستخدام React.js و Next.js تحت إشراف مهندسين ذوي خبرة.",
      "تعلمت مفاهيم متقدمة في JavaScript وكتابة كود نظيف وقابل لإعادة الاستخدام.",
      "شاركت في Code Reviews واستفدت من الملاحظات لتحسين جودة الكود.",
      "استخدمت Git و GitHub لإدارة الإصدارات والعمل ضمن فريق تطوير متكامل.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "بكالوريوس هندسة برمجيات",
    institution: "جامعة الأزهر – غزة، فلسطين",
    description: [
      "تركيز على مبادئ تصميم الأنظمة، أنماط التصميم (Design Patterns)، ومفاهيم الـ SOLID.",
      "أساس قوي في الخوارزميات، هياكل البيانات، وأنظمة إدارة قواعد البيانات.",
    ],
  },
  {
    date: "2019 – 2022",
    degree: "دبلوم STEM في تكنولوجيا المعلومات",
    institution: "مدرسة محمد النجار – غزة، فلسطين",
    description: [
      "تخصص في تطوير الويب (Front-End و Back-End).",
      "تخرجت بمعدل GPA: ‎4.0‎ (96٪).",
    ],
  },
];

export const PROJECTS = {
  title: "المشاريع",
  viewProject: "زيارة المشروع",
  viewOnGithub: "عرض على GitHub",
};

export const PROJECTS_DATA = [
  {
    id: "hawaak",
    title: "Hawaak",
    description: "نظام Back-End متكامل لمتجر أزياء إلكتروني يشمل إدارة المنتجات، تسجيل الدخول، الطلبات، وتكامل مع بوابة دفع إلكتروني.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Payment Gateway", "Linux VPS", "PM2"],
    link: "https://m-hawaak.com",
  },
  {
    id: "megatop",
    title: "Megatop Store",
    description: "تطوير النظام الخلفي لمتجر إلكترونيات مع مصادقة JWT وتكامل مع Stripe API لمعالجة المدفوعات.",
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "Stripe API"],
    link: "https://megatop.com.eg/",
  },
  {
    id: "roadapp",
    title: "RoadApp Logistics",
    description: "نظام Back-End لتطبيق خدمات لوجستية يعتمد PostgreSQL لتخزين البيانات و WebSockets لتتبع العمليات بشكل لحظي.",
    technologies: ["Node.js", "Express.js", "PostgreSQL", "WebSockets"],
  },
  {
    id: "ecommerce",
    title: "E-Commerce API",
    description: "واجهة برمجة تطبيقات عامة للتجارة الإلكترونية، مبنية باستخدام Mongoose و MongoDB مع تكامل Cloudinary لرفع الصور و Swagger لتوثيق الـ APIs.",
    technologies: ["Node.js", "Express.js", "Mongoose", "Cloudinary", "Swagger"],
    link: "https://github.com/z4dev/e-commerce-api",
  },
  {
    id: "kayan",
    title: "Kayan API",
    description: "نظام Back-End للرعاية الصحية لإدارة بيانات المرضى والمواعيد والسجلات الطبية بشكل آمن باستخدام Node.js و MongoDB.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    link: "https://github.com/z4dev/kayan-api",
  },
];

export const ARTICLES = {
  title: "المقالات",
  readMore: "اقرأ على LinkedIn",
};

export const ARTICLES_DATA = [
  {
    id: "career-motivation",
    title: "كيف تحافظ على شغفك المهني كمطور؟",
    summary: "حديث عن كيفية الحفاظ على الدافع في مسيرتك التقنية، وأهمية تذكّر السبب الذي بدأنا من أجله، ومشاركة الخبرات لتلهم غيرك.",
  },
  {
    id: "backend-not-just-apis",
    title: "أن تكون مهندس Back-End يعني أكثر من مجرد كتابة APIs",
    summary: "رؤية مختلفة عن دور مهندس الـ Back-End كمهندس حلول معمارية، يهتم بالأداء، الأمان، وقابلية التوسع، وليس فقط بالكود.",
  },
  {
    id: "api-types-comparison",
    title: "دليل لأنواع الـ APIs: REST, GraphQL, WebSocket & gRPC",
    summary: "مقارنة عملية بين أشهر أنواع الـ APIs واستخداماتها ومتى تختار كل نوع بناءً على طبيعة مشروعك.",
  },
  {
    id: "structured-clone-deep-cloning",
    title: "وداعاً JSON.parse()، أهلاً بـ structuredClone()!",
    summary: "شرح مبسّط للدالة الحديثة في JavaScript للنسخ العميق للكائنات، وكيف تتعامل مع المراجع الدائرية والمجموعات.",
  },
  {
    id: "typescript-pick-omit",
    title: "Pick و Omit في TypeScript: لما تحتاج جزء من النوع فقط",
    summary: "شرح عملي لأداتي Pick و Omit لإنشاء أنواع مخصصة من أنواع موجودة بطريقة ذكية وسهلة.",
  },
];

export const CONTACT = {
  getInTouch: "تواصل معي",
  description: "حالياً متاح لفرص جديدة أو مشاريع مشتركة. سواء كان لديك فكرة أو استفسار أو ترغب فقط بالدردشة التقنية، راسلني وسأرد بأقرب وقت.",
  email: "البريد الإلكتروني",
  phone: "رقم الهاتف",
  location: "الموقع",
  followMe: "تابعني",
  viewCV: "عرض السيرة الذاتية",
  emailCopied: "تم نسخ البريد الإلكتروني ✅",
};

export const FOOTER = {
  copyright: "© 2025 عز الدين الفرا — جميع الحقوق محفوظة.",
};

export const AI_CHAT = {
  title: "z4dev-AI Assistant",
  placeholder: "اسألني أي شيء...",
  errorUnavailable: "عذراً، المساعد الذكي غير متاح حالياً.",
  errorResponse: "حدث خطأ أثناء المعالجة، حاول مرة أخرى.",
  initializing: "جاري تهيئة المساعد الذكي...",
  magicTools: {
    title: "الأدوات الذكية",
    haiku: "أنشئ هايكو عن تقنية",
    explain: "اشرح مفهوم تقني",
    joke: "نكتة للمطورين",
    haikuPrompt: "اكتب قصيدة هايكو إبداعية عن {tech}.",
    explainPrompt: "اشرح بطريقة بسيطة وسريعة ما هي {tech}.",
    jokePrompt: "قل نكتة قصيرة وذكية للمطورين.",
  },
};
