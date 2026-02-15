import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "الرئيسية",
  about: "عنّي",
  articles: "المقالات",
  videos: "فيديو",
  contact: "تواصل",
};

export const HERO = {
  greeting: "تطوير أنظمة الـ Backend",
  name: "عز الدين الفرا",
  title: "مطور Backend متخصص في Node.js. ضمن قائمة أفضل 20 صانع محتوى لجافا سكريبت على LinkedIn وبمجتمع يضم 5000+ متابع.",
  aboutButton: "عنّي",
  contactButton: "تواصل معي",
  bookMeeting: "احجز جلسة قهوة تقنية",
};

export const ABOUT = {
  title: "تطوير الأنظمة",
  bio: "مطور Backend بخبرة 3 سنوات. بالإضافة للهندسة، أنا مؤثر تقني على LinkedIn، مصنف ضمن أفضل 20 في JavaScript، أشارك خبراتي مع مجتمع يضم أكثر من 5000 مطور ومهتم بالتقنية.",
  skillsTitle: "المهارات التقنية",
  experienceTab: "الخبرة",
  educationTab: "التعليم",
};

export const MENTORSHIP = {
  title: "النمو والاستراتيجية",
  description1: "سد الفجوة بين الكود البرمجي والنمو المهني الحقيقي.",
  description2: "أقدم جلسات قهوة تقنية للمطورين وصناع المحتوى. سواء كان الأمر يتعلق بتصميم أنظمة Backend أو بناء حضور مهني قوي على LinkedIn، أشاركك الاستراتيجيات التي ساعدتني في الوصول لـ 5000 متابع وتصنيف الـ Top 20.",
};

export const SKILLS_DATA = {
  about: {
    bio: ABOUT.bio,
  },
  skills: [
    {
      category: "اللغات",
      items: ["TypeScript", "Python", "PHP", "JavaScript"],
    },
    {
      category: "الإطارات",
      items: ["Nest.js", "Next.js", "Express.js"],
    },
    {
      category: "Cloud/DevOps",
      items: ["AWS", "Docker", "Kubernetes"],
    },
    {
      category: "قواعد البيانات",
      items: ["PostgreSQL", "MongoDB", "Redis", "ElasticSearch"],
    },
  ] as Skill[],
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    date: "يناير 2025 – الحاضر",
    title: "مطور Backend",
    company: "Global Tech Solutions (عن بعد)",
    description: [
      "تطوير microservices لأكثر من مليون مستخدم نشط باستخدام Nest.js و Kubernetes.",
      "تحسين أداء البنية التحتية والعمليات السحابية.",
    ],
  },
  {
    date: "مايو 2024 – نوفمبر 2024",
    title: "مطور Backend",
    company: "DigiFly Group — القاهرة",
    description: [
      "بناء وصيانة أنظمة التجارة الإلكترونية التي تخدم آلاف المستخدمين.",
      "تحسين استعلامات قواعد البيانات وتنفيذ بروتوكولات أمان متقدمة.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "بكالوريوس هندسة البرمجيات",
    institution: "جامعة الأزهر — غزة",
    description: [
      "التركيز على تطوير البرمجيات والأنظمة الموزعة.",
    ],
  },
];

export const PROJECTS = {
  title: "مشاريع مختارة",
  viewProject: "زيارة الموقع",
  viewOnGithub: "كود المصدر",
  interactPreview: "استكشف",
  share: "مشاركة",
  linkCopied: "تم النسخ!",
};

export const PROJECTS_DATA = [
  {
    id: "hawaak",
    title: "منظومة هواك السحابية",
    description: "منصة تجارة إلكترونية متطورة مع إدارة مخزون ودفع آمن.",
  },
  {
    id: "megatop",
    title: "MegaTop API",
    description: "محرك تجارة إلكترونية مبني على Nest.js مع طبقات أمان متقدمة.",
  },
  {
    id: "roadapp",
    title: "Navi-Core",
    description: "محرك لوجستي يعالج بيانات الموقع الجغرافي في الوقت الحقيقي.",
  }
];

export const ARTICLES_DATA = [
  {
    id: "career-motivation",
    title: "الأداء في المجال التقني",
    summary: "رؤى حول النمو المهني والتحفيز المستمر.",
  },
  {
    id: "backend-not-just-apis",
    title: "منطق هندسة الـ Backend",
    summary: "استكشاف أمان الأنظمة وتحسين قواعد البيانات.",
  },
];

export const ARTICLES = {
  title: "مقالات تقنية",
  readMore: "اقرأ المزيد",
  share: "مشاركة",
  linkCopied: "تم النسخ!",
};

export const VIDEOS = {
  title: "مركز التعلم",
  viewChannel: "شاهد على يوتيوب",
};

export const VIDEOS_DATA = [
  {
    id: "linkedin-guide",
    title: "Linkedin Master for university student",
    description: "دليل احترافي لبناء هوية رقمية قوية على لينكد إن للطلاب والمهندسين الجدد.",
  },
  {
    id: "github-guide",
    title: "git and github part 1",
    description: "أساسيات التعامل مع Git و GitHub لإدارة المشاريع البرمجية بكفاءة.",
  }
];

export const CONTACT = {
  getInTouch: "تواصل معي",
  description: "أنا متاح لتلقي عروض العمل في هندسة الـ Backend والمشاريع التقنية المتخصصة.",
  infoTitle: "تواصل",
  email: "البريد الإلكتروني",
  phone: "الهاتف",
  location: "الموقع",
  followMe: "تابعني",
  viewCV: "عرض السيرة الذاتية",
  downloadCV: "تحميل PDF",
  emailCopied: "تم نسخ الإيميل!",
  form: {
    title: "أرسل رسالة",
    nameLabel: "الاسم",
    emailLabel: "البريد الإلكتروني",
    subjectLabel: "الموضوع",
    messageLabel: "الرسالة",
    namePlaceholder: "اسمك الكريم",
    emailPlaceholder: "example@email.com",
    subjectPlaceholder: "ما هو موضوع رسالتك؟",
    messagePlaceholder: "كيف يمكنني مساعدتك؟",
    messageHint: "Ctrl+Enter للإرسال",
    subjectOptions: [
      { value: "backend", label: "هندسة Backend" },
      { value: "mentorship", label: "جلسة استراتيجية" },
      { value: "consultation", label: "استشارة" },
    ],
    sendButton: "إرسال",
    sendingButton: "جاري الإرسال...",
    successTitle: "تم الإرسال بنجاح",
    successMessage: "شكراً لتواصلك! سأرد عليك في أقرب وقت ممكن.",
    sendAnotherButton: "إرسال رسالة أخرى",
    errorMessage: "حدث خطأ ما.",
    rateLimitMessage: "محاولات كثيرة، انتظر قليلاً."
  }
};

export const FOOTER = {
  copyright: "© 2026 عز الدين الفرا. صُمم للموثوقية.",
};

export const AI_CHAT = {
  title: "المساعد الذكي",
  placeholder: "اسألني عن مهاراتي...",
  errorUnavailable: "الذكاء الاصطناعي غير متاح.",
  errorResponse: "خطأ في المعالجة.",
  initializing: "جاري الاتصال...",
  sources: "المصادر",
  magicTools: {
    title: "إجراءات سريعة",
    haiku: "هايكو",
    explain: "شرح مفهوم",
    joke: "مزحة",
    haikuPrompt: "اكتب هايكو قصير عن {tech}.",
    explainPrompt: "اشرح تقنية {tech} باختصار.",
    jokePrompt: "قل مزحة عن مطوري الـ Backend.",
  },
};

export const CV_MODAL = {
  pdfPreviewTitle: "السيرة الذاتية - عز الدين الفرا",
  loading: "جاري التحميل...",
};

export const PROJECT_GENERATOR = {
  title: "مختبر الأفكار",
  subtitle: "احصل على فكرة مشروع بناءً على مهاراتك.",
  techLabel: "التقنيات",
  difficultyLabel: "المستوى",
  difficulties: {
    beginner: "مبتدئ",
    intermediate: "متوسط",
    advanced: "متقدم"
  },
  buttonText: "توليد فكرة",
  generatingText: "جاري التفكير...",
  ideaTitle: "فكرة المشروع",
  errorSelectTech: "اختر تقنية واحدة على الأقل.",
  errorGeneration: "فشل في توليد الفكرة.",
};