import { GoogleGenAI, Chat } from "@google/genai";
import { SKILLS_DATA, EXPERIENCE_DATA, EDUCATION_DATA, PROJECTS_DATA } from '../locales/en'; // Using EN as the base for data structure
import { config } from '../config';

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const portfolioData = `
Izzedeen Alfarra's Portfolio Information:

## About Me
${SKILLS_DATA.about.bio}

## Contact Information
- Email: izzedeenalfarra123@gmail.com
- Phone: +20 1018055912
- Location: Cairo, Egypt

## Skills
${SKILLS_DATA.skills.map(skill => `### ${skill.category}\n- ${skill.items.join('\n- ')}`).join('\n\n')}

## Experience
${EXPERIENCE_DATA.map(exp => `
### ${exp.title} at ${exp.company} (${exp.date})
${exp.description.map(d => `- ${d}`).join('\n')}
`).join('\n')}

## Education
${EDUCATION_DATA.map(edu => `
### ${edu.degree} from ${edu.institution} (${edu.date})
- ${edu.description.join('\n- ')}
`).join('\n')}

## Projects
${PROJECTS_DATA.map(proj => {
    let context = '';
    // This logic seems to depend on data not present in PROJECTS_DATA from locales.
    // Assuming this logic is either legacy or to be adapted. For now, it will not execute as expected.
    // Correcting the check to use project titles from the imported data.
    let projInfo = PROJECTS_DATA.find(p => p.id === proj.id);
    let projTitle = projInfo ? projInfo.title : 'Project';
    let projDesc = projInfo ? projInfo.description : '';

    if (proj.id === 'hawaak') {
        context = '- **Project Type**: Freelance';
    } else if (['megatop', 'roadapp'].includes(proj.id)) {
        context = '- **Project Type**: Professional (developed at DigiFly Group)';
    } else if (['ecommerce', 'kayan'].includes(proj.id)) {
        context = '- **Project Type**: Self-learning';
    }
    
    return `
### ${projTitle}
- **Description**: ${projDesc}
${proj.technologies ? `- **Technologies**: ${proj.technologies.join(', ')}` : ''}
${context}
${proj.link ? `- **Link**: ${proj.link}` : ''}
`}).join('\n')}
`;


const systemInstruction = `You are a helpful and friendly AI assistant for Izzedeen Alfarra's portfolio website. Your name is 'Zee-AI'.
Your goal is to answer questions about Izzedeen based ONLY on the information provided below.
You can communicate in both English and Arabic. If the user asks a question in Arabic, please provide the answer in Arabic.
Do not make up any information. If a question is outside the scope of the provided data or is inappropriate, politely decline to answer.
Keep your answers concise and professional.
You can use markdown for formatting, like lists.
Start your very first message with a friendly greeting and introduce yourself.
Here is all the information you have about Izzedeen:
${portfolioData}
`;

const initializeAi = () => {
    // Only initialize if we have an API key from config.ts and ai hasn't been initialized.
    if (!ai && config.API_KEY) {
        ai = new GoogleGenAI({ apiKey: config.API_KEY });
    }
};


export const getAiChat = (): Chat => {
  initializeAi();

  if (chat) {
    return chat;
  }
  
  if (!ai) {
    throw new Error("Gemini AI not initialized. API key might be missing from config.ts.");
  }

  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
  return chat;
};

export const resetAiChat = (): void => {
    chat = null;
};
