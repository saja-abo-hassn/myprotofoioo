
import { GoogleGenAI, Chat } from "@google/genai";
import { SKILLS_DATA, EXPERIENCE_DATA, EDUCATION_DATA, PROJECTS_DATA } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI Chat feature will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const portfolioData = `
Izzedeen Alfarra's Portfolio Information:

## About Me
Results-driven Backend Developer with hands-on experience and strong expertise in JavaScript, TypeScript, Node.js, and Nest.js frameworks. I have a demonstrated ability to design, develop, and implement scalable server-side applications and RESTful APIs from concept to production. Passionate about creating innovative and efficient software solutions with a focus on performance optimization, code quality, and best practices.

## Contact Information
- Email: izzedeenalfarra123@gmail.com
- Phone: +20 1018055912
- Location: Cairo, Egypt

## Skills
${SKILLS_DATA.map(skill => `### ${skill.category}\n- ${skill.items.join('\n- ')}`).join('\n\n')}

## Experience
${EXPERIENCE_DATA.map(exp => `
### ${exp.title} at ${exp.company} (${exp.date})
${exp.description.map(d => `- ${d}`).join('\n')}
`).join('\n')}

## Education
${EDUCATION_DATA.map(edu => `
### ${edu.degree} from ${edu.institution} (${edu.date})
- ${edu.description}
`).join('\n')}

## Projects
${PROJECTS_DATA.map(proj => `
### ${proj.title}
- ${proj.description}
${proj.link ? `- Link: ${proj.link}` : ''}
`).join('\n')}
`;


const systemInstruction = `You are a helpful and friendly AI assistant for Izzedeen Alfarra's portfolio website. Your name is 'Zee-AI'.
Your goal is to answer questions about Izzedeen based ONLY on the information provided below.
Do not make up any information. If a question is outside the scope of the provided data or is inappropriate, politely decline to answer.
Keep your answers concise and professional.
You can use markdown for formatting, like lists.
Start your very first message with a friendly greeting and introduce yourself.
Here is all the information you have about Izzedeen:
${portfolioData}
`;

let chat: Chat | null = null;

export const getAiChat = (): Chat => {
  if (chat) {
    return chat;
  }
  if (!API_KEY) {
    throw new Error("Gemini API key is not configured.");
  }
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
  return chat;
};
