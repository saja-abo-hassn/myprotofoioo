import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "الرئيسية",
  about: "عني",
  projects: "المشاريع",
  articles: "المقالات",
  contact: "تواصل",
};

export const HERO = {
  greeting: "يا هلا، أنا",
  name: "عز الدين الفرا",
  title: "مهندس Back-End. ببني أنظمة قوية وقابلة للتوسع باستخدام Node.js و Nest.js، وبشارك محتوى تقني على LinkedIn و YouTube عن تجاربي العملية.",
  aboutButton: "تعرف عليّ أكثر",
  contactButton: "تواصل معي",
};

export const ABOUT = {
  title: "عنّي",
  bio: "مهندس Back-End بخبرة عملية في JavaScript و TypeScript و Node.js و Nest.js. أتصمم وأطوّر REST APIs وقواعد بيانات قابلة للتوسع، وأشتغل على تحسين الأداء وجودة الكود واتباع أفضل الممارسات. عندي خبرة بالتعامل مع عمليات النشر، التكامل المستمر، وإدارة النسخ باستخدام Git—وأحب أشتغل ضمن فرق سريعة الحركة.",
  skillsTitle: "المهارات",
  experienceTab: "الخبرة",
  educationTab: "المؤهلات",
};

export const SKILLS_DATA = {
  about: {
    bio: ABOUT.bio,
  },
  skills: [
    {
      category: "لغات البرمجة",
      items: ["JavaScript", "TypeScript", "PHP", "Python"],
    },
    {
      category: "Backend Frameworks",
      items: ["Node.js", "Express.js", "Nest.js"],
    },
    {
      category: "Frontend (مزايا سريعة)",
      items: ["React.js", "Next.js", "HTML", "CSS"],
    },
    {
      category: "قواعد البيانات",
      items: ["MySQL", "PostgreSQL", "MongoDB"],
    },
    {
      category: "ORM / ODM",
      items: ["TypeORM", "Prisma", "Mongoose"],
    },
    {
      category: "DevOps & Tools",
      items: ["Docker", "Git", "GitHub", "AWS", "Render"],
    },
    {
      category: "إدارة المشاريع",
      items: ["Slack", "GitHub Projects", "Agile", "Discord"],
    },
    {
      category: "تحليل البيانات",
      items: ["SQL", "Python (Pandas, NumPy, Matplotlib)"],
    },
  ] as Skill[],
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    date: "مايو 2024 – نوفمبر 2024",
    title: "مهندس Back-End",
    company: "DigiFly Group — القاهرة، مصر",
    description: [
      "طورت وحافظت على خوادم قابلة للتوسع باستخدام Node.js و Express.js لخدمة آلاف المستخدمين يومياً مع مستوى توافُر ~99.9%.",
      "صممت وثّقت REST APIs باستخدام Swagger، وسهّلت على المطورين الجدد يتأقلموا أسرع بنحو 30%.",
      "دمجت بوابة دفع آمنة دعمت معاملات أكثر من 1500 مستخدم وحسّنت معدل نجاح الدفع بنسبة ~25%.",
      "حسّنت نقاط نهاية الـ API فقلّلت زمن الاستجابة من ~800ms إلى ~400ms—تحسّن واضح بأداء التطبيق.",
      "نفّذت رفع ملفات وصور مع تخزين سحابي (Cloudinary & AWS S3)، وتعاملنا مع آلاف الرفع شهرياً.",
      "شاركت في سير عمل Agile ودرست دورات تطوير متعددة مع التزام كامل بالمواعيد النهائية.",
      "طبّقت ممارسات تصميم APIs وCI/CD فتناقصت تقارير الأخطاء بعد النشر بنحو 35%.",
    ],
  },
  {
    date: "مايو 2023 – أغسطس 2023",
    title: "متدرب هندسة برمجيات",
    company: "Gaza Sky Geeks — غزة، فلسطين",
    description: [
      "طورت مهارات في React.js و Next.js ومفاهيم JavaScript المتقدمة.",
      "بنيت واجهات سريعة الاستجابة وتعلمت أفضل ممارسات تجربة المستخدم مع توجيه الموجهين.",
      "شاركت بمراجعات كود وتلقّيت ملاحظات من مطورين كبار حسّنت أسلوبي بالبرمجة.",
      "استخدمت Git و GitHub للعمل التعاوني والتحكم بالإصدارات بفرق التطوير.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "بكالوريوس — هندسة برمجيات",
    institution: "جامعة الأزهر — غزة، فلسطين",
    description: [
      "مقرّرات مهمة: أنماط تصميم البرمجيات، مبادئ SOLID، Agile.",
      "تركيز على الخوارزميات، هياكل البيانات، وأنظمة قواعد البيانات.",
    ],
  },
  {
    date: "2019 – 2022",
    degree: "دبلوم STEM (تكنولوجيا المعلومات)",
    institution: "مدرسة محمد النجار — غزة، فلسطين",
    description: [
      "تخصص بتطوير الويب (Frontend & Backend).",
      "المعدل التراكمي: 4.0 (96%).",
    ],
  },
];

export const PROJECTS = {
  title: "المشاريع",
  viewProject: "عرض المشروع",
  viewOnGithub: "عرض على GitHub",
};

export const PROJECTS_DATA = [
  {
    id: "hawaak",
    title: "API لتطبيق 'هواك'",
    description: "واجهة خلفية لتطبيق تواصل فوري؛ دردشة Live باستخدام WebSockets، مصادقة، وقاعدة بيانات قابلة للتوسع (PostgreSQL).",
  },
  {
    id: "megatop",
    title: "MegaTop Store API",
    description: "تصميم API للتجارة الإلكترونية مع مصادقة آمنة، بوابات دفع، وتحسين استعلامات قواعد البيانات للتعامل مع حجم كبير من الطلبات.",
  },
  {
    id: "roadapp",
    title: "Road App API",
    description: "خدمات خلفية لتطبيق ملاحة: تتبع المواقع، تحسين المسارات، وتكامل مع فريق واجهة المستخدم لتجربة سلسة.",
  },
  {
    id: "ecommerce",
    title: "Node.js Ecommerce API",
    description: "بناء RESTful API بوظائف تجارة إلكترونية متقدمة، معالجة دفع آمن، وتخزين ملفات مع مصادقة قوية.",
  },
  {
    id: "kayan",
    title: "API لمستشفيات HIC (كيان)",
    description: "API آمن وفعّال لإدارة بيانات وإجراءات المستشفيات بالتنسيق مع فريق الصحة.",
  },
];

export const ARTICLES = {
  title: "المقالات",
  readMore: "اقرأ على LinkedIn",
  summarize: "تلخيص بالذكاء الاصطناعي ✨",
  summaryTitle: "ملخص AI",
  summarizing: "جاري التلخيص...",
  close: "إغلاق",
};

export const ARTICLES_DATA = [
  {
    id: "career-motivation",
    title: "كيف تحافظ على شغفك كمطور؟",
    summary: "نصايح عملية للحفاظ على الدافعية المهنية، وأهمية مشاركة الخبرات لتلهم غيرك.",
  },
  {
    id: "backend-not-just-apis",
    title: "دور مهندس Back-End أكبر من كتابة APIs",
    summary: "الـ Back-End مهندس حلول: الأداء، الأمان، والقابلية للتوسع جزء أساسي من شغله.",
  },
  {
    id: "api-types-comparison",
    title: "مقارنة أنواع الـ APIs: REST, GraphQL, WebSocket & gRPC",
    summary: "متى تستخدم كل نوع بناءً على احتياج المشروع ومتطلبات الأداء.",
  },
  {
    id: "structured-clone-deep-cloning",
    title: "ودّع JSON.parse()، مرحباً structuredClone()!",
    summary: "شرح مبسّط للنسخ العميق في JavaScript وكيفية التعامل مع المراجع الدائرية والمجموعات.",
  },
  {
    id: "typescript-pick-omit",
    title: "Pick و Omit في TypeScript — متى ونستخدمهم",
    summary: "أمثلة عملية لإنشاء أنواع جديدة من أنواع موجودة بطريقة بسيطة وذكية.",
  },
];

export const CONTACT = {
  getInTouch: "خلّينا نتواصل",
  description: "مفتوح لفرص جديدة أو مشاريع مشتركة. إذا عندك فكرة، استفسار، أو بدك نصيحة تقنية، راسلني وسأرد عليك بأسرع وقت ممكن.",
  email: "البريد الإلكتروني",
  phone: "الهاتف",
  location: "الموقع",
  followMe: "تابعني",
  viewCV: "عرض السيرة",
  downloadCV: "تحميل PDF",
  emailCopied: "نسخت الإيميل ✅",
};

export const FOOTER = {
  copyright: "© 2025 عز الدين الفرا — كل الحقوق محفوظة.",
};

export const AI_CHAT = {
  title: "Zee-AI Assistant",
  placeholder: "اسألني أي شي...",
  errorUnavailable: "المساعد مش متوفر حالياً.",
  errorResponse: "صار خطأ أثناء المعالجة، جرّب مرة ثانية.",
  initializing: "عم بتهيئ المساعد...",
  sources: "المصادر",
  magicTools: {
    title: "أدوات ذكية",
    haiku: "اخلق هايكو عن تقنية",
    explain: "فسّر مفهوم تقني",
    joke: "نكتة للمطورين",
    haikuPrompt: "اكتب هايكو عن {tech}.",
    explainPrompt: "فسّر بسرعة وببساطة شو هي {tech}.",
    jokePrompt: "قُل نكتة قصيرة للمطوّرين.",
  },
};

// FIX: Added translations for the ProjectIdeaGenerator component to match the English locale file.
export const PROJECT_GENERATOR = {
  title: "مولّد أفكار المشاريع",
  subtitle: "محتاج فكرة مشروع جديدة؟ خلّي الذكاء الاصطناعي يساعدك. اختار التقنيات اللي بتحبها ومستوى الصعوبة، واحصل على فكرة مشروع مخصصة.",
  techLabel: "اختر التقنيات",
  difficultyLabel: "اختر مستوى الصعوبة",
  buttonText: "ولّد فكرة ✨",
  generatingText: "جاري التوليد...",
  ideaTitle: "فكرة مشروعك",
  difficulties: {
    beginner: "مبتدئ",
    intermediate: "متوسط",
    advanced: "متقدم"
  },
  errorSelectTech: "الرجاء اختيار تقنية واحدة على الأقل.",
  errorGeneration: "فشل توليد الفكرة. الرجاء المحاولة مرة أخرى."
};

export const CV_MODAL = {
  professionalSummary: "الملخص المهني",
  languages: "اللغات",
  projects: "المشاريع",
  arabic: "العربية",
  arabicLevel: "اللغة الأم",
  english: "الإنجليزية",
  englishLevel: "متقدم",
};