import { GoogleGenAI, Chat } from "@google/genai";
import * as en from '../locales/en';
import * as ar from '../locales/ar';
import { PROJECTS_DATA } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
let chat: Chat | null = null;

const getPortfolioData = (language: 'en' | 'ar') => {
  const t = language === 'ar' ? ar : en;

  const projectList = t.PROJECTS_DATA.map(proj => {
    const details = PROJECTS_DATA.find(p => p.id === proj.id);
    const tech = details?.technologies ? details.technologies.join(', ') : 'N/A';
    const link = details?.link ? details.link : 'N/A';
    
    let type = '';
    if (proj.id === 'hawaak') type = language === 'ar' ? 'عمل حر' : 'Freelance';
    else if (['megatop', 'roadapp'].includes(proj.id)) type = language === 'ar' ? 'مشروع احترافي' : 'Professional';
    else type = language === 'ar' ? 'مشروع شخصي' : 'Self-learning';

    return `
### ${proj.title}
- Description: ${proj.description}
- Tech: ${tech}
- Type: ${type}
- Link: ${link}
`;
  }).join('\n');

  return `
## Bio
${t.ABOUT.bio}

## Skills
${t.SKILLS_DATA.skills.map(s => `### ${s.category}\n- ${s.items.join(', ')}`).join('\n')}

## Projects
${projectList}
`;
};

const getSystemInstruction = (language: 'en' | 'ar') => {
  const data = getPortfolioData(language);
  const name = "Izzedeen Alfarra";
  const aiName = "z4dev-AI";

  if (language === 'ar') {
    return `أنت مساعد ذكاء اصطناعي لـ ${name}. اسمك ${aiName}. عز الدين هو مطور Backend بخبرة 3 سنوات، وهو أيضاً مؤثر تقني مصنف ضمن قائمة أفضل 20 في JavaScript على LinkedIn وبمجتمع يضم 5000 متابع.
    أجب عن الأسئلة بناءً على المعلومات التالية فقط. استخدم اللغة العربية بلهجة فلسطينية بسيطة. إذا لم تكن الإجابة موجودة، اعتذر بلباقة.
    المعلومات:
    ${data}`;
  }
  return `You are the AI assistant for ${name}. Your name is ${aiName}. Izzedeen is a Backend Engineer with 3 years of production experience. He is also a technical influencer ranked in the LinkedIn Top 20 for JavaScript with a community of 5,000+ followers.
    Answer based on this data:
    ${data}`;
};

export const getAiChat = (language: 'en' | 'ar'): Chat => {
  chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: getSystemInstruction(language),
    },
  });
  return chat;
};

export const resetAiChat = (): void => {
    chat = null;
};

export const generateProjectIdea = async (techStack: string[], difficulty: string, language: 'en' | 'ar'): Promise<string> => {
  const prompt = `Suggest a project for: ${techStack.join(', ')}. Level: ${difficulty}. Language: ${language}`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
  });
  return response.text || "No idea generated.";
};
