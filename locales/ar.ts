import type { Skill, Experience, Education } from '../types';

export const NAV_LINKS = {
  home: "الرئيسية",
  about: "عني",
  projects: "مشاريعي",
  articles: "مقالاتي",
  contact: "تواصل معي",
};

export const HERO = {
  greeting: "مرحباً، أنا",
  name: "عز الدين الفرا",
  title: "مطور خلفيات برمجية شغوف متخصص في بناء تطبيقات خوادم عالية الأداء وقابلة للتطوير باستخدام Node.js و Nest.js.",
  aboutButton: "اعرف المزيد عني",
  contactButton: "تواصل معي",
};

export const ABOUT = {
  title: "عني",
  bio: "مع 3 سنوات من الخبرة المخصصة كمطور خلفيات برمجية، أقوم بتصميم وبناء تطبيقات خوادم قوية وقابلة للتطوير. تكمن خبرتي الأساسية في بيئة Node.js، بما في ذلك Express.js و Nest.js، مدعومة بإتقان قوي لكل من قواعد بيانات SQL (PostgreSQL) و NoSQL (MongoDB). يدفعني شغفي بكتابة كود نظيف وعالي الأداء، ومواجهة التحديات المعمارية المعقدة، وتقديم حلول برمجية تتفوق في كل من الوظائف والموثوقية.",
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
    date: "مايو 2024 – نوفمبر 2024",
    title: "مطور خلفيات برمجية",
    company: "شركة DigiFly Group، القاهرة، مصر",
    description: [
      "طورت وصنعت تطبيقات خوادم قابلة للتوسع باستخدام Node.js وExpress.js، لدعم أكثر من 10,000 مستخدم نشط يوميًا مع نسبة توفر 99.9٪.",
      "صممت ونفذت واجهات برمجة تطبيقات RESTful ووثقتها باستخدام Swagger مما قلل وقت تدريب المطورين الجدد بنسبة 30٪.",
      "دمجت بوابات دفع آمنة، مما ساهم في زيادة معدل المعاملات الناجحة بنسبة 25٪ لأكثر من 1,500 مستخدم.",
      "حسّنت نقاط نهاية واجهات البرمجة وخفضت زمن الاستجابة من 800ms إلى 400ms، مما حسّن الأداء بنسبة 50٪.",
      "نفذت ميزة رفع الصور مع تكامل تخزين سحابي آمن (Cloudinary وAWS S3) لمعالجة أكثر من 5,000 عملية رفع شهريًا.",
      "شاركت في بيئة تطوير تعتمد منهجية Agile وسلمت جميع مخرجات السبرنت في الوقت المحدد عبر أكثر من 6 سبرنت.",
      "اتبعت أفضل الممارسات في تصميم واجهات RESTful والتكامل المستمر (CI/CD) مما قلل من عدد تقارير الأخطاء بنسبة 35٪ بعد الإطلاق.",
    ],
  },
  {
    date: "مايو 2023 – أغسطس 2023",
    title: "متدرب هندسة برمجيات",
    company: "Gaza Sky Geeks، غزة، فلسطين",
    description: [
      "أنشأت واجهات مستخدم تفاعلية باستخدام React.js وNext.js تحت إشراف الموجهين.",
      "طورت مهاراتي في مفاهيم JavaScript المتقدمة وتطوير الواجهات الأمامية وكتابة الكود النظيف.",
      "شاركت في مراجعات الكود واستفدت من ملاحظات المهندسين الكبار لتحسين جودة الكود.",
      "استخدمت Git وGitHub لإدارة الإصدارات والتعاون ضمن فرق التطوير.",
    ],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    date: "2022 – 2027",
    degree: "بكالوريوس في هندسة البرمجيات",
    institution: "جامعة الأزهر – غزة، فلسطين",
    description: [
      "تركيز أكاديمي على أنماط تصميم البرمجيات ومبادئ SOLID ومنهجيات Agile.",
      "أساس قوي في الخوارزميات وهياكل البيانات وأنظمة قواعد البيانات.",
    ],
  },
  {
    date: "2019 – 2022",
    degree: "دبلوم في تخصص STEM (مجال تكنولوجيا المعلومات)",
    institution: "مدرسة محمد النجار، غزة، فلسطين",
    description: [
      "تخصص في تطوير الويب (الواجهات الأمامية والخلفية).",
      "تخرجت بمعدل GPA: ‎4.0‎ (96٪).",
    ],
  },
];


export const PROJECTS = {
  title: "مشاريعي",
  viewProject: "عرض المشروع",
  viewOnGithub: "عرض على GitHub",
};

export const PROJECTS_DATA = [
  {
    id: "hawaak",
    title: "هواك",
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
    title: "واجهة برمجة تطبيقات كيان للرعاية الصحية",
    description: "واجهة برمجة تطبيقات خلفية لحل رعاية صحية، مصممة لإدارة بيانات المرضى والمواعيد والسجلات الطبية بشكل آمن. تم بناؤها باستخدام Node.js و Express.js و MongoDB.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    link: "https://github.com/z4dev/kayan-api",
  }
];

export const ARTICLES = {
  title: "مقالاتي",
  readMore: "اقرأ على لينكد إن",
};

export const ARTICLES_DATA = [
  {
    id: "career-motivation",
    title: "كيف تحافظ على حافزك المهني مشتعلاً؟",
    summary: "نقاش حول كيفية الحفاظ على الدافع المهني، وتذكر 'لماذا' بدأنا، ودعوة لمشاركة الخبرات لإلهام بعضنا البعض في الأوقات الصعبة.",
  },
  {
    id: "backend-not-just-apis",
    title: "كونك مطور خلفيات يعني أكثر من مجرد كتابة APIs",
    summary: "قصة حقيقية عن أهمية التفكير كمهندس معماري في تطوير الواجهات الخلفية، مع التركيز على الأمان، قابلية التوسع، والأداء، وليس فقط كتابة الكود.",
  },
  {
    id: "api-types-comparison",
    title: "دليل معماريات الواجهات البرمجية: REST, GraphQL, WebSockets & gRPC",
    summary: "شرح تفصيلي لأنواع الواجهات البرمجية المختلفة—REST, GraphQL, WebSocket, و gRPC. تعلم حالات استخدامها وكيفية اختيار الأنسب لاحتياجات مشروعك.",
  },
  {
    id: "structured-clone-deep-cloning",
    title: "وداعاً JSON.parse()! أهلاً بـ structuredClone()",
    summary: "اكتشف الدالة الحديثة والمدمجة في جافاسكريبت للنسخ العميق للكائنات. شاهد كيف تتعامل structuredClone() مع التواريخ، الخرائط، المجموعات، والمراجع الدائرية بسهولة.",
  },
  {
    id: "typescript-pick-omit",
    title: "مرات ما بدك كل الخصائص... ومرات بس بدك شوية منهم",
    summary: "نظرة سريعة على أدوات TypeScript المفيدة 'Pick' و 'Omit'. تعلم كيف تنشئ أنواعًا جديدة بسهولة عن طريق تضمين أو استبعاد خصائص من نوع موجود.",
  },
];


export const CONTACT = {
  getInTouch: "تواصل معي",
  description: "أنا منفتح حاليًا على الفرص الجديدة والتعاون. سواء كان لديك سؤال أو ترغب فقط في إلقاء التحية، فلا تتردد في التواصل. سأبذل قصارى جهدي للرد عليك!",
  email: "البريد الإلكتروني",
  phone: "الهاتف",
  location: "الموقع",
  followMe: "تابعني",
  viewCV: "عرض سيرتي الذاتية",
  emailCopied: "تم نسخ البريد الإلكتروني!"
};

export const FOOTER = {
  copyright: "© 2024 عز الدين الفرا. جميع الحقوق محفوظة.",
};

export const AI_CHAT = {
  title: "مساعد Zee-AI",
  placeholder: "اسألني أي شيء...",
  errorUnavailable: "عذراً، الدردشة مع الذكاء الاصطناعي غير متاحة حالياً.",
  errorResponse: "عذراً، لقد واجهت خطأ. يرجى المحاولة مرة أخرى.",
  initializing: "جاري تهيئة مساعد الذكاء الاصطناعي...",
  magicTools: {
    title: "الأدوات السحرية",
    haiku: "أنشئ قصيدة هايكو",
    explain: "اشرح إحدى المهارات",
    joke: "أخبرني نكتة للمطورين",
    haikuPrompt: "اكتب قصيدة هايكو إبداعية عن {tech}.",
    explainPrompt: "بكلمات بسيطة وسهلة، اشرح بإيجاز ما هي {tech}.",
    jokePrompt: "أخبرني نكتة قصيرة وذكية للمطورين.",
  },
};