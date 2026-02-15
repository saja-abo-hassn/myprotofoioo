import { GoogleGenAI, Chat } from "@google/genai";
import * as en from '../locales/en';
import * as ar from '../locales/ar';

const getApiKey = () => {
  try {
    return process.env.API_KEY || 'AIzaSyCpUTlFlgqjhlgp2XXZnP55HS3NYD6m1rM';
  } catch (e) {
    return '';
  }
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });
let chat: Chat | null = null;

const getPortfolioData = (language: 'en' | 'ar') => {
  const t = language === 'ar' ? ar : en;

  return `
## Bio
${t.ABOUT.bio}

## Skills
${t.SKILLS_DATA.skills.map(s => `### ${s.category}\n- ${s.items.join(', ')}`).join('\n')}

## Influence
Ranked Top 20 for JavaScript on LinkedIn.
Community of over 5,000 followers.
Provides mentorship in backend architecture and LinkedIn strategy.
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
