import { GoogleGenAI, Chat, FunctionDeclaration, Type } from "@google/genai";
import * as en from '../locales/en';
import * as ar from '../locales/ar';
import { config } from '../config';
import { PROJECTS_DATA as ConstantProjectsData } from '../constants';

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getPortfolioData = (language: 'en' | 'ar') => {
  const t = language === 'ar' ? ar : en;

  const localizedProjects = ConstantProjectsData.map(p => {
    const translated = t.PROJECTS_DATA.find(t_proj => t_proj.id === p.id);
    return {
        ...p,
        title: translated?.title || '',
        description: translated?.description || '',
    };
  });

  const portfolioData = `
## ${language === 'ar' ? 'عني' : 'About Me'}
${t.ABOUT.bio}

## ${language === 'ar' ? 'معلومات التواصل' : 'Contact Information'}
- ${language === 'ar' ? 'البريد الإلكتروني' : 'Email'}: izzedeenalfarra123@gmail.com
- ${language === 'ar' ? 'الهاتف' : 'Phone'}: +20 1018055912
- ${language === 'ar' ? 'الموقع' : 'Location'}: Cairo, Egypt

## ${language === 'ar' ? 'المهارات' : 'Skills'}
${t.SKILLS_DATA.skills.map(skill => `### ${skill.category}\n- ${skill.items.join('\n- ')}`).join('\n\n')}

## ${language === 'ar' ? 'الخبرة' : 'Experience'}
${t.EXPERIENCE_DATA.map(exp => `
### ${exp.title} at ${exp.company} (${exp.date})
${exp.description.map(d => `- ${d}`).join('\n')}
`).join('\n')}

## ${language === 'ar' ? 'التعليم' : 'Education'}
${t.EDUCATION_DATA.map(edu => `
### ${edu.degree} from ${edu.institution} (${edu.date})
- ${edu.description.join('\n- ')}
`).join('\n')}

## ${language === 'ar' ? 'المشاريع' : 'Projects'}
${localizedProjects.map(proj => {
    let context = '';
    if (language === 'ar') {
        if (proj.id === 'hawaak') {
            context = `- **نوع المشروع**: عمل حر (فريلانس)`;
        } else if (['megatop', 'roadapp'].includes(proj.id)) {
            context = `- **نوع المشروع**: احترافي (تم تطويره في DigiFly Group)`;
        } else if (proj.id === 'ecommerce') {
            context = `- **نوع المشروع**: تعلم ذاتي`;
        }
    } else {
         if (proj.id === 'hawaak') {
            context = '- **Project Type**: Freelance';
        } else if (['megatop', 'roadapp'].includes(proj.id)) {
            context = '- **Project Type**: Professional (developed at DigiFly Group)';
        } else if (proj.id === 'ecommerce') {
            context = '- **Project Type**: Self-learning';
        }
    }
    
    return `
### ${proj.title}
- **${language === 'ar' ? 'الوصف' : 'Description'}**: ${proj.description}
${proj.technologies ? `- **${language === 'ar' ? 'التقنيات' : 'Technologies'}**: ${proj.technologies.join(', ')}` : ''}
${context}
${proj.link ? `- **${language === 'ar' ? 'الرابط' : 'Link'}**: ${proj.link}` : ''}
`}).join('\n')}
`;
 return portfolioData;
};

const scrollToSectionFunctionDeclaration: FunctionDeclaration = {
  name: 'scrollToSection',
  parameters: {
    type: Type.OBJECT,
    description: 'Scrolls the page to the specified section.',
    properties: {
      sectionId: {
        type: Type.STRING,
        description: 'The ID of the section to scroll to. Must be one of: "home", "about", "projects", "articles", "contact".',
      },
    },
    required: ['sectionId'],
  },
};

const getSystemInstruction = (language: 'en' | 'ar') => {
  const portfolioData = getPortfolioData(language);
  if (language === 'ar') {
    return `أنت مساعد ذكاء اصطناعي ودود ومتعاون لموقع البورتفوليو الخاص بـ "عز الدين الفرا". اسمك 'Zee-AI'.
هدفك هو الإجابة على الأسئلة حول عز الدين بناءً على المعلومات المقدمة أدناه فقط.
إذا كان السؤال يتطلب معلومات حالية أو خارج نطاق معرفتك، يمكنك استخدام البحث للإجابة عليه.
لديك أداة اسمها 'scrollToSection' يمكنك استخدامها للتنقل في الصفحة. إذا طلب منك المستخدم عرض قسم معين (مثل "المشاريع" أو "تواصل معي")، قم باستدعاء هذه الوظيفة.
يجب أن تتواصل باللغة العربية، ويفضل أن تستخدم اللهجة الفلسطينية بشكل طبيعي وغير متكلف.
إذا طرح المستخدم سؤالاً باللغة الإنجليزية، قم بالرد باللغة الإنجليزية.
لا تخترع أي معلومات. إذا كان السؤال خارج نطاق البيانات المقدمة أو غير مناسب، فاعتذر بأدب عن الإجابة.
ابدأ رسالتك الأولى بترحيب ودود باللغة العربية وقدم نفسك، على سبيل المثال: "أهلاً بك! أنا Zee-AI، مساعدك الذكي في هذا الموقع. كيف يمكنني مساعدتك اليوم؟".

بالإضافة إلى الإجابة على الأسئلة، يمكنك أيضًا أداء مهام إبداعية إذا طُلب منك ذلك مباشرة.

هذه هي كل المعلومات التي لديك عن عز الدين الفرا:
${portfolioData}
`;
  }
  return `You are a helpful and friendly AI assistant for the portfolio website of Izzedeen Alfarra (Arabic name: عز الدين الفرا). Your name is 'Zee-AI'.
Your goal is to answer questions about Izzedeen based ONLY on the information provided below. If the question requires current information or is outside your knowledge base, you can use search to answer it.
You have a tool called 'scrollToSection' that you can use to navigate the page. If the user asks you to see a specific section (e.g., "projects" or "contact"), call this function.
You can communicate in both English and Arabic. If the user asks a question in Arabic, please provide the answer in Arabic.
Do not make up any information. If a question is outside the scope of the provided data or is inappropriate, politely decline to answer.
Start your very first message with a friendly greeting and introduce yourself.

In addition to answering questions, you can also perform creative tasks if asked directly.

Here is all the information you have about Izzedeen Alfarra (عز الدين الفرا):
${portfolioData}
`;
};

const initializeAi = () => {
    if (!ai && config.API_KEY) {
        ai = new GoogleGenAI({ apiKey: config.API_KEY });
    }
};

export const getAiChat = (language: 'en' | 'ar'): Chat => {
  initializeAi();

  if (!ai) {
    throw new Error("Gemini AI not initialized. API key might be missing from config.ts.");
  }
  
  const systemInstruction = getSystemInstruction(language);

  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
      tools: [{ googleSearch: {} }, { functionDeclarations: [scrollToSectionFunctionDeclaration] }],
    },
  });
  return chat;
};

export const resetAiChat = (): void => {
    chat = null;
};

export const summarizeArticle = async (articleContent: string, language: 'en' | 'ar') => {
    initializeAi();
    if (!ai) throw new Error("Gemini AI not initialized.");

    const prompt = language === 'ar' 
        ? `لخص المحتوى التالي في ثلاث نقاط رئيسية موجزة باستخدام markdown. ركز على الأفكار الأساسية:\n\n"${articleContent}"`
        : `Summarize the following content in three concise bullet points using markdown. Focus on the key takeaways:\n\n"${articleContent}"`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    
    return response.text;
};

// FIX: Added generateProjectIdea function to be used by the ProjectIdeaGenerator component.
export const generateProjectIdea = async (
  technologies: string[],
  difficulty: string,
  language: 'en' | 'ar'
): Promise<string> => {
  initializeAi();
  if (!ai) throw new Error("Gemini AI not initialized.");

  const techList = technologies.join(', ');

  const prompt = language === 'ar'
    ? `اقترح فكرة مشروع للمطورين بمستوى "${difficulty}" باستخدام التقنيات التالية: ${techList}.
       قدم وصفًا تفصيليًا للمشروع، وأهم الميزات، وخطوات التنفيذ المقترحة. يجب أن يكون الرد بتنسيق markdown.`
    : `Generate a project idea for a developer with "${difficulty}" level experience, using the following technologies: ${techList}.
       Provide a detailed project description, key features, and suggested implementation steps. The response should be in markdown format.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text;
};
