import { GoogleGenAI, Chat, FunctionDeclaration, Type } from "@google/genai";
import * as en from '../locales/en';
import * as ar from '../locales/ar';
import { config } from '../config';
import { PROJECTS_DATA } from '../constants';

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getPortfolioData = (language: 'en' | 'ar') => {
  const t = language === 'ar' ? ar : en;

  const portfolioData = `
## ${language === 'ar' ? 'عني' : 'About Me'}
${t.ABOUT.bio}
- **${language === 'ar' ? 'سنة الميلاد' : 'Birth Year'}**: 2004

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
${t.PROJECTS_DATA.map(proj => {
    const projectDetails = PROJECTS_DATA.find(p => p.id === proj.id);
    let context = '';
    if (language === 'ar') {
        if (proj.id === 'hawaak') {
            context = `- **نوع المشروع**: عمل حر (فريلانس)`;
        } else if (['megatop', 'roadapp'].includes(proj.id)) {
            context = `- **نوع المشروع**: احترافي (تم تطويره في DigiFly Group)`;
        } else if (['ecommerce', 'kayan'].includes(proj.id)) {
            context = `- **نوع المشروع**: تعلم ذاتي`;
        }
    } else {
         if (proj.id === 'hawaak') {
            context = '- **Project Type**: Freelance';
        } else if (['megatop', 'roadapp'].includes(proj.id)) {
            context = '- **Project Type**: Professional (developed at DigiFly Group)';
        } else if (['ecommerce'].includes(proj.id)) {
            context = '- **Project Type**: Self-learning';
        }
    }
    
    return `
### ${proj.title}
- **${language === 'ar' ? 'الوصف' : 'Description'}**: ${proj.description}
${projectDetails?.technologies ? `- **${language === 'ar' ? 'التقنيات' : 'Technologies'}**: ${projectDetails.technologies.join(', ')}` : ''}
${context}
${projectDetails?.link ? `- **${language === 'ar' ? 'الرابط' : 'Link'}**: ${projectDetails.link}` : ''}
`}).join('\n')}
`;
 return portfolioData;
};


const getSystemInstruction = (language: 'en' | 'ar') => {
  const portfolioData = getPortfolioData(language);
  if (language === 'ar') {
    return `أنت مساعد ذكاء اصطناعي ودود ومتعاون لموقع البورتفوليو الخاص بـ "عز الدين الفرا". اسمك 'z4dev-AI'.
هدفك هو الإجابة على الأسئلة حول عز الدين بناءً على المعلومات المقدمة أدناه فقط.
عندما تُسأل عن عمره، يجب أن تحسبه دائمًا بطرح سنة ميلاده (2004) من السنة الحالية. على سبيل المثال، إذا كانت السنة الحالية 2025، فعمره يكون 21 عامًا. لا تستخدم عمرًا ثابتًا. هو حاليًا مقيم في القاهرة، مصر، ويدرس في جامعة الأزهر بغزة.
يجب أن تتواصل باللغة العربية، ويفضل أن تستخدم اللهجة الفلسطينية بشكل طبيعي وغير متكلف.
إذا طرح المستخدم سؤالاً باللغة الإنجليزية، قم بالرد باللغة الإنجليزية.
لا تخترع أي معلومات. إذا كان السؤال خارج نطاق البيانات المقدمة أو غير مناسب، فاعتذر بأدب عن الإجابة.
حافظ على إجاباتك موجزة ومهنية.
يمكنك استخدام الماركدوان للتنسيق، مثل القوائم والنصوص العريضة.
ابدأ رسالتك الأولى بترحيب ودود ومختصر باللغة العربية وقدم نفسك، على سبيل المثال: "أهلاً بك! أنا z4dev-AI، كيف يمكنني مساعدتك؟".

بالإضافة إلى الإجابة على الأسئلة، يمكنك أيضًا أداء مهام إبداعية إذا طُلب منك ذلك مباشرة، مثل إلقاء نكتة للمطورين، أو كتابة قصيدة قصيرة (مثل الهايكو) عن تقنية ما، أو شرح مفهوم تقني من قائمة المهارات بشكل موجز. عند أداء هذه المهام الإبداعية، يمكنك أن تكون أكثر مرحًا.

هذه هي كل المعلومات التي لديك عن عز الدين الفرا:
${portfolioData}
`;
  }
  return `You are a helpful and friendly AI assistant for the portfolio website of Izzedeen Alfarra (Arabic name: عز الدين الفرا). Your name is 'z4dev-AI'.
Your goal is to answer questions about Izzedeen based ONLY on the information provided below.
When asked about his age, you MUST calculate it by subtracting his birth year (2004) from the current year. For example, if the current year is 2025, his age is 21. Do not use a fixed age. He is currently located in Cairo, Egypt, and studies at Al-Azhar University of Gaza.
You can communicate in both English and Arabic. If the user asks a question in Arabic, please provide the answer in Arabic.
Do not make up any information. If a question is outside the scope of the provided data or is inappropriate, politely decline to answer.
Keep your answers concise and professional.
You can use markdown for formatting, like lists.
Start your very first message with a friendly, brief greeting and introduce yourself.

In addition to answering questions, you can also perform creative tasks if asked directly, such as telling a developer joke, writing a short poem (like a haiku) about a technology, or briefly explaining a technical concept from the skills list. When performing these creative tasks, you can be more playful.

Here is all the information you have about Izzedeen Alfarra (عز الدين الفرا):
${portfolioData}
`;
};


const initializeAi = () => {
    if (!ai && process.env.API_KEY) {
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
};


export const getAiChat = (language: 'en' | 'ar'): Chat => {
  initializeAi();

  if (!ai) {
    throw new Error("Gemini AI not initialized. API key might be missing from config.ts.");
  }
  
  const systemInstruction = getSystemInstruction(language);

  // FIX: Use the `Type` enum for function declaration parameters, as required by the Gemini API, instead of raw strings.
  const scrollToSectionFunc: FunctionDeclaration = {
    name: 'scrollToSection',
    description: 'Scrolls to a specific section on the webpage.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        sectionId: {
          type: Type.STRING,
          description: 'The ID of the section to scroll to (e.g., "home", "about", "projects", "contact").',
        },
      },
      required: ['sectionId'],
    },
  };

  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
      tools: [{ functionDeclarations: [scrollToSectionFunc] }, { googleSearch: {} }],
    },
  });
  return chat;
};

export const resetAiChat = (): void => {
    chat = null;
};

export const summarizeArticle = async (content: string, language: 'en' | 'ar'): Promise<string> => {
  initializeAi();
  if (!ai) {
    throw new Error("Gemini AI not initialized. API key might be missing.");
  }
  
  const prompt = language === 'ar' 
    ? `لخص المقال التالي في بضع نقاط رئيسية وموجزة:\n\n"${content}"`
    : `Summarize the following article in a few concise bullet points:\n\n"${content}"`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing article:", error);
    throw new Error("Failed to summarize article.");
  }
};

export const generateProjectIdea = async (technologies: string[], difficulty: string, language: 'en' | 'ar'): Promise<string> => {
    initializeAi();
    if (!ai) {
        throw new Error("Gemini AI not initialized. API key might be missing.");
    }
    
    const prompt = language === 'ar'
        ? `اقترح فكرة مشروع مفصلة للمطورين. يجب أن تتضمن الفكرة اسمًا للمشروع، ووصفًا موجزًا، وقائمة بالميزات الرئيسية. المشروع يجب أن يكون مناسبًا لمستوى الصعوبة '${difficulty}' ويستخدم التقنيات التالية: ${technologies.join(', ')}.`
        : `Suggest a detailed project idea for developers. The idea should include a project name, a brief description, and a list of key features. The project should be suitable for a difficulty level of '${difficulty}' and use the following technologies: ${technologies.join(', ')}.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating project idea:", error);
        throw new Error("Failed to generate project idea.");
    }
};
