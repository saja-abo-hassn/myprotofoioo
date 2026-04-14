import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "الرئيسية",
  about: "عنّي",
  articles: "المقالات",
  videos: "فيديو",
  contact: "تواصل",
};

export const HERO = {
  greeting: "تطوير واجهات المستخدم",
  name: "سجى أبو حسن",
  title: "مطورة Frontend متخصصة في React.js و Next.js. بخبرة 3 سنوات في بناء تطبيقات ويب عالية الأداء وواجهات مستخدم استثنائية.",
  aboutButton: "عنّي",
  contactButton: "تواصل معي",
};

export const ABOUT = {
  title: "بناء الواجهات",
  bio: "مطورة Frontend بخبرة 3 سنوات في بناء تطبيقات ويب قابلة للتوسع وعالية الأداء. خبيرة في الهندسة الحديثة وتحسين الأداء، مع تركيز عميق على صياغة تجارب مستخدم استثنائية. أستفيد من أدوات الذكاء الاصطناعي المتطورة لتبسيط سير العمل وتقديم حلول مبتكرة.",
  skillsTitle: "المهارات التقنية",
  experienceTab: "الخبرة",
  educationTab: "التعليم",
};

export const MENTORSHIP = {
  title: "النمو والاستراتيجية",
  description1: "سد الفجوة بين الكود البرمجي والنمو المهني الحقيقي.",
  description2: "أقدم جلسات إرشاد للمطورين والمطورات. سواء كان الأمر يتعلق ببناء واجهات Frontend قوية أو تطوير حضور مهني قوي على LinkedIn، أشاركك الاستراتيجيات التي ساعدتني في تحقيق نجاحي.",
};

export const SKILLS_DATA = {
  about: {
    bio: ABOUT.bio,
  },
  skills: [
    {
      category: "اللغات",
      items: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
    },
    {
      category: "الإطارات",
      items: ["React.js", "Next.js", "Tailwind CSS"],
    },
    {
      category: "أدوات وأنظمة",
      items: ["Git", "GitHub", "Vite", "npm"],
    },
    {
      category: "الذكاء الاصطناعي",
      items: ["Claude", "Gemini", "v0.dev", "Antigravity"],
    },
  ] as Skill[],
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    date: "يناير 2025 – الحاضر",
    title: "مطورة Frontend",
    company: "Studio Digital (عن بعد)",
    description: [
      "تطوير واجهات مستخدم استثنائية باستخدام React.js و Next.js.",
      "تحسين أداء التطبيقات وتجربة المستخدم بشكل مستمر.",
    ],
  },
  {
    date: "مايو 2024 – نوفمبر 2024",
    title: "مطورة Frontend",
    company: "Pixel Agency — العاصمة",
    description: [
      "بناء وصيانة تطبيقات ويب قابلة للتوسع للعملاء الكبار.",
      "تحسين أداء الـ CSS والـ JavaScript وتطبيق أفضل الممارسات.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "بكالوريوس علوم الحاسب",
    institution: "جامعة الملك عبد العزيز — الرياض",
    description: [
      "التركيز على تطوير الويب وواجهات المستخدم.",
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
    id: "tec-store",
    title: "متجر Tec",
    description: "متجر إلكتروني عصري للأجهزة الإلكترونية والتقنية مع تجربة مستخدم سلسة.",
  },
  {
    id: "pomodoro-garden",
    title: "حديقة البومودورو",
    description: "تطبيق إنتاجية يجمع بين مؤقت البومودورو وبناء حديقة افتراضية لتحفيز التركيز.",
  },
  {
    id: "interiority",
    title: "إنتيريوريتي (Interiority)",
    description: "صفحة هبوط احترافية لاستوديو تصميم داخلي تركز على الجمالية والبساطة.",
  },
  {
    id: "restaurant-landing",
    title: "فود لوفر (Food Lover)",
    description: "موقع لمطعم يعرض القائمة بتصميم حيوي وجذاب مع خيارات الحجز.",
  },
  {
    id: "hotel-service",
    title: "فندق HBS",
    description: "منصة متكاملة لخدمات الفنادق وحجز الغرف مع واجهة مستخدم متطورة.",
  },
  {
    id: "apple-store",
    title: "متجر آبل (نسخة مطورة)",
    description: "استنساخ دقيق لمتجر آبل الإلكتروني يبرز مهارات التصميم التفاعلي والرسوم المتحركة.",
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
  description: "أنا متاحة لتلقي عروض العمل في هندسة الـ Frontend والمشاريع التقنية المتخصصة المثيرة للاهتمام.",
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
      { value: "frontend", label: "هندسة Frontend" },
      { value: "mentorship", label: "إرشاد" },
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
  copyright: "© 2026 سجى أبو حسن. صُمم للموثوقية.",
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
  pdfPreviewTitle: "السيرة الذاتية - سجى أبو حسن",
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
