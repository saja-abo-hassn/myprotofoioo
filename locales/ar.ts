import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "الرئيسية",
  about: "عنّي",
  experience: "الخبرة",
  projects: "المشاريع",
  articles: "المقالات",
  videos: "فيديو",
  contact: "تواصل",
};

export const HERO = {
  greeting: "تطوير واجهات المستخدم",
  name: "سجى محمد أبو حسن",
  title: "مطورة Frontend متخصصة في React.js و Next.js. بخبرة 3 سنوات في بناء تطبيقات ويب عالية الأداء وواجهات مستخدم استثنائية.",
  aboutButton: "اكتشف المزيد",
  contactButton: "تواصل معي",
  engineering: "هندسة واجهات المستخدم",
  role: "مطورة Frontend",
  status: "الحالة",
  statusValue: "قيد التشغيل 2026",
};

export const ABOUT = {
  title: "الواجهات البرمجية",
  tagline: "بنيان برمجي عالي الأداء",
  coreStack: "مجموعة الأدوات الأساسية",
  bio: "مطورة Frontend بخبرة 3 سنوات في بناء تطبيقات ويب قابلة للتوسع وعالية الأداء. خبيرة في الهندسة الحديثة وتحسين الأداء، مع تركيز عميق على صياغة تجارب مستخدم استثنائية. أستفيد من أدوات الذكاء الاصطناعي المتطورة لتبسيط سير العمل وتقديم حلول مبتكرة.",
  skillsTitle: "المهارات التقنية",
  experienceTab: "الخبرة",
  educationTab: "التعليم",
  yearsOfProduction: "سنوات من الخبرة العملية",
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
      items: ["JavaScript", "TypeScript", "C++", "HTML5", "CSS3"],
    },
    {
      category: "الإطارات والتقنيات الأساسية",
      items: ["React.js", "Next.js", "Tailwind CSS", "MUI", "Bootstrap"],
    },
    {
      category: "أدوات وأنظمة",
      items: ["Git", "GitHub", "Vite", "VS Code", "Firebase"],
    },
    {
      category: "الذكاء الاصطناعي",
      items: ["Claude", "Gemini", "v0.dev", "Antigravity", "Box AI"],
    },
  ] as Skill[],
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "job-1",
    date: "60 ساعة",
    title: "دورة تطوير واجهات المستخدم (Front-End)",
    company: "Learn More Foundation",
    description: [
      "إتمام تدريب شامل في أساسيات الـ Frontend وتقنيات التنسيق الحديثة وفق معايير الاعتماد الدولية.",
      "معتمدة من البورد الكندي والآيزو الفلسطيني.",
    ],
  },
  {
    id: "job-2",
    date: "120 ساعة",
    title: "متدربة تطوير React",
    company: "Gaza Sky Geeks",
    description: [
      "التركيز على بناء تطبيقات ويب قابلة للتوسع باستخدام React.js، وإدارة الحالة، ودمج سير عمل الـ frontend الحديث.",
    ],
  },
  {
    id: "job-3",
    date: "120 ساعة",
    title: "متدربة تطوير React",
    company: "Gaza Tech Builders",
    description: [
      "تدريب متقدم في معماريّة المكونات وتطوير واجهات مستخدم استجابة.",
    ],
  },
  {
    id: "job-4",
    date: "برنامج خريجين قادر",
    title: "متدربة تطوير ويب",
    company: "Aristo Software Company",
    description: [
      "جزء من برنامج \"خريجين قادر\".",
      "اكتساب خبرة عملية في بيئة برمجية احترافية، والمساهمة في مشاريع تطوير الويب والحلول البرمجية المحلية.",
    ],
  },
  {
    id: "job-5",
    date: "تدريب ميداني",
    title: "متدربة تقنية",
    company: "مستشفى ناصر",
    description: [
      "تقديم الدعم الفني والمساعدة في صيانة البنية التحتية لتكنولوجيا المعلومات داخل بيئة رعاية صحية عالية الضغط.",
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
  tagline: "بنية برمجية احترافية",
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
  {
    id: "api-types-comparison",
    title: "مقارنة أنواع الـ APIs",
    summary: "دليل شامل حول REST و GraphQL و gRPC.",
  },
  {
    id: "structured-clone-deep-cloning",
    title: "النسخ العميق (Deep Cloning)",
    summary: "استخدام structuredClone في جافاسكريبت.",
  },
  {
    id: "typescript-pick-omit",
    title: "Typescript Pick & Omit",
    summary: "كيفية تخصيص الـ Types في TypeScript.",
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
    title: "دليل لينكد إن للطلاب",
    description: "دليل احترافي لبناء هوية رقمية قوية على لينكد إن للطلاب والمهندسين الجدد.",
  },
  {
    id: "github-guide",
    title: "أساسيات Git و GitHub",
    description: "أساسيات التعامل مع Git و GitHub لإدارة المشاريع البرمجية بكفاءة.",
  }
];

export const CONTACT = {
  getInTouch: "تواصل معي",
  description: "أنا متاحة لتلقي عروض العمل في هندسة الـ Frontend والمشاريع التقنية المتخصصة.",
  infoTitle: "تواصل",
  email: "البريد الإلكتروني",
  phone: "الهاتف",
  location: "الموقع",
  locationValue: "غزة، فلسطين",
  followMe: "تابعني",
  digitalDossier: "الملف الرقمي",
  viewEngineeringCV: "عرض السيرة الذاتية البرمجية",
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
  copyright: "© 2026 سجى محمد أبو حسن. صُمم للموثوقية.",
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
  title: "سجى محمد أبو حسن",
  role: "مطورة واجهات أمامية",
  pdfPreviewTitle: "معاينة السيرة الذاتية",
  loading: "جاري التحميل...",
  close: "إغلاق",
};

export const OFFLINE_GAME = {
  title: "أنت غير متصل بالإنترنت",
  subtitle: "لكن يمكنك الاستمتاع بلعبة سريعة!",
  score: "النتيجة",
  highScore: "أعلى نتيجة",
  gameOver: "انتهت اللعبة",
  playAgain: "العب مرة أخرى",
  startGame: "ابدأ اللعبة",
  desktopHint: "استخدم الأسهم للعب",
  mobileHint: "استخدم أزرار التحكم أو السحب للعب",
  moveUp: "تحرك للأعلى",
  moveDown: "تحرك للأسفل",
  moveLeft: "تحرك لليسار",
  moveRight: "تحرك لليمين",
};

export const SCROLL_TO_TOP = {
  label: "العودة للأعلى",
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
