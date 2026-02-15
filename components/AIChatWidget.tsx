import React, { useState, useEffect, useRef } from 'react';
import { getAiChat, resetAiChat } from '../services/geminiService';
import { useLocalization } from '../hooks/useLocalization';
import { marked } from 'marked';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  sources?: { uri: string; title: string }[];
}

const triggerScroll = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
};

const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMagicMenuOpen, setIsMagicMenuOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { language, t } = useLocalization();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<any>(null);
  const magicMenuRef = useRef<HTMLDivElement>(null);

  const initializeChat = async () => {
    try {
      chatInstance.current = getAiChat(language);
      const stream = await chatInstance.current.sendMessageStream({ message: "" });
      let fullResponse = "";
      setMessages([{ sender: 'ai', text: '' }]);

      for await (const chunk of stream) {
        if (chunk.text) {
          fullResponse += chunk.text;
          setMessages([{ sender: 'ai', text: fullResponse }]);
        }
      }
    } catch (e: any) {
      console.error("Failed to initialize AI Chat:", e);
      setError(t.AI_CHAT.errorUnavailable);
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    resetAiChat();
    chatInstance.current = null;
    setMessages([]);
    setIsLoading(true);
    setError(null);
    initializeChat();
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  // Close magic menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (magicMenuRef.current && !magicMenuRef.current.contains(event.target as Node)) {
        setIsMagicMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const submitMessage = async (message: string) => {
    if (!message.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: message };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      if (!chatInstance.current) {
        chatInstance.current = getAiChat(language);
      }
      const stream = await chatInstance.current.sendMessageStream({ message });
      
      let fullResponse = "";
      let sources: { uri: string; title: string }[] = [];
      setMessages(prev => [...prev, { sender: 'ai', text: "" }]);

      for await (const chunk of stream) {
          if (chunk.text) {
              fullResponse += chunk.text;
          }

          // Handle Function Calling for navigation
          if (chunk.functionCalls) {
              for (const fc of chunk.functionCalls) {
                  if (fc.name === 'scrollToSection') {
                      const { sectionId } = fc.args;
                      if (sectionId) {
                          triggerScroll(sectionId);
                          // Send response back to model
                          await chatInstance.current.sendMessage({
                              toolResponses: [{
                                  id: fc.id,
                                  name: fc.name,
                                  response: { result: `Successfully scrolled to ${sectionId}` }
                              }]
                          });
                      }
                  }
              }
          }

          if (chunk.candidates?.[0]?.groundingMetadata?.groundingChunks) {
            const newSources = chunk.candidates[0].groundingMetadata.groundingChunks
              .filter((c: any) => c.web && c.web.uri)
              .map((c: any) => ({ 
                uri: c.web.uri, 
                title: c.web.title || c.web.uri.split('//')[1]?.split('/')[0] || c.web.uri
              }));
            sources = [...new Map(sources.concat(newSources).map(item => [item.uri, item])).values()];
          }
          
          setMessages(prev => {
              const newMessages = [...prev];
              const lastMessage = newMessages[newMessages.length - 1];
              if(lastMessage.sender === 'ai') {
                newMessages[newMessages.length - 1] = { 
                  sender: 'ai', 
                  text: fullResponse, 
                  sources: sources.length > 0 ? sources : undefined
                };
              }
              return newMessages;
          });
      }
    } catch (e: any) {
      console.error("AI chat error:", e);
      const errorMessage = { sender: 'ai', text: t.AI_CHAT.errorResponse } as Message;
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMessage(input);
    setInput('');
  }

  const handleMagicToolSelect = (type: 'haiku' | 'joke' | 'explain') => {
    setIsMagicMenuOpen(false);
    let prompt = '';
    switch (type) {
      case 'joke':
        prompt = t.AI_CHAT.magicTools.jokePrompt;
        break;
      case 'haiku': {
        const allSkills = t.SKILLS_DATA.skills.flatMap(s => s.items);
        const randomSkill = allSkills[Math.floor(Math.random() * allSkills.length)];
        prompt = t.AI_CHAT.magicTools.haikuPrompt.replace('{tech}', randomSkill);
        break;
      }
      case 'explain': {
        const explainableSkills = ["Nest.js", "GraphQL", "Docker", "WebSockets", "Prisma", "REST APIs", "Microservices"];
        const randomSkill = explainableSkills[Math.floor(Math.random() * explainableSkills.length)];
        prompt = t.AI_CHAT.magicTools.explainPrompt.replace('{tech}', randomSkill);
        break;
      }
    }
    submitMessage(prompt);
  };

  const toggleChat = () => setIsOpen(!isOpen);
  
  const MagicToolButton: React.FC<{icon: string, label: string, onClick: () => void}> = ({icon, label, onClick}) => (
    <button onClick={onClick} className="w-full flex items-center gap-3 text-left p-2.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
        <i className={`fas ${icon} w-5 text-center text-sky-500 dark:text-sky-400`}></i>
        <span>{label}</span>
    </button>
  );

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed right-6 z-[10001] w-16 h-16 bg-gradient-to-br from-sky-500 to-teal-600 text-white rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-110"
        aria-label="Toggle AI Chat"
        style={{ bottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }}
      >
        {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-robot text-2xl"></i>}
      </button>

      {isOpen && (
        <div 
          className="fixed z-[10001] w-[calc(100%-3rem)] max-w-sm max-h-[70vh] glass-card flex flex-col animate-fade-in-up right-6"
          style={{ bottom: 'calc(6rem + env(safe-area-inset-bottom))' }}
        >
          <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 rounded-t-2xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{t.AI_CHAT.title}</h3>
            <button onClick={toggleChat} className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
              <i className="fas fa-times"></i>
            </button>
          </header>

          <div className="flex-1 p-4 overflow-y-auto scrollbar-thin bg-white/30 dark:bg-transparent">
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-4 animate-message-in ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl shadow-sm ${
                    msg.sender === 'user' 
                    ? 'bg-sky-600 text-white ltr:rounded-br-lg rtl:rounded-bl-lg' 
                    : 'bg-white border border-slate-100 dark:border-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 ltr:rounded-bl-lg rtl:rounded-br-lg'
                    }`}>
                   {msg.sender === 'ai' ? (
                     <>
                       <div className="markdown-content" dir="auto" dangerouslySetInnerHTML={{ __html: marked.parse(msg.text) }}/>
                       {msg.sources && msg.sources.length > 0 && (
                           <div className="mt-3 pt-3 border-t border-slate-200 dark:border-white/15">
                               <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">{t.AI_CHAT.sources}</h4>
                               <ul className="space-y-1.5">
                                   {msg.sources.map((source, i) => (
                                       <li key={i} className="text-xs">
                                           <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:text-sky-500 dark:hover:text-sky-300 transition-colors flex items-start gap-2 group">
                                              <i className="fas fa-link text-slate-400 mt-0.5 group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors"></i>
                                              <span className="underline decoration-sky-400/30 group-hover:decoration-sky-400/70">{source.title}</span>
                                           </a>
                                       </li>
                                   ))}
                               </ul>
                           </div>
                       )}
                     </>
                   ) : (
                       <div className="whitespace-pre-wrap break-words" dir="auto">{msg.text}</div>
                   )}
                </div>
              </div>
            ))}
            {isLoading && messages.length > 0 && messages[messages.length - 1].sender === 'user' && (
              <div className="flex justify-start mb-4 animate-message-in">
                <div className="max-w-[85%] p-3 rounded-2xl bg-white border border-slate-100 dark:border-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 ltr:rounded-bl-lg rtl:rounded-br-lg shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-sky-500 dark:bg-sky-400 rounded-full animate-pulse"></span>
                    <span className="w-2 h-2 bg-sky-500 dark:bg-sky-400 rounded-full animate-pulse [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-sky-500 dark:bg-sky-400 rounded-full animate-pulse [animation-delay:0.4s]"></span>
                  </div>
                </div>
              </div>
            )}
             {isLoading && messages.length === 0 && !error && (
               <div className="flex justify-center items-center h-full">
                 <p className="text-slate-500 dark:text-slate-400">{t.AI_CHAT.initializing}</p>
               </div>
            )}
            {error && <div className="text-red-600 dark:text-red-400 text-sm bg-red-100 dark:bg-red-500/10 p-2 rounded-md text-center my-2">{error}</div>}
            <div ref={messagesEndRef} />
          </div>

          <footer className="p-4 border-t border-slate-200 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 rounded-b-2xl">
            <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={t.AI_CHAT.placeholder}
                    className="w-full bg-white dark:bg-slate-900/50 backdrop-blur-sm border border-slate-300 dark:border-slate-600 rounded-full py-2 pl-4 pr-10 text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-300 placeholder-slate-400"
                    disabled={isLoading || !!error}
                />
                 <div className="absolute right-1 top-1/2 -translate-y-1/2">
                    {isMagicMenuOpen && (
                       <div ref={magicMenuRef} className="absolute bottom-full right-0 mb-2 w-60 glass-card p-2 origin-bottom-right animate-fade-in-up border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95" style={{animationDuration: '200ms'}}>
                          <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2.5 pb-2">{t.AI_CHAT.magicTools.title}</h4>
                           <MagicToolButton icon="fa-feather-alt" label={t.AI_CHAT.magicTools.haiku} onClick={() => handleMagicToolSelect('haiku')} />
                           <MagicToolButton icon="fa-lightbulb" label={t.AI_CHAT.magicTools.explain} onClick={() => handleMagicToolSelect('explain')} />
                           <MagicToolButton icon="fa-smile-beam" label={t.AI_CHAT.magicTools.joke} onClick={() => handleMagicToolSelect('joke')} />
                       </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsMagicMenuOpen(prev => !prev)}
                      className="w-8 h-8 text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-white/10"
                      aria-label="Open AI Magic Tools"
                      title="AI Magic Tools"
                      disabled={isLoading || !!error}
                    >
                      <i className="fas fa-wand-magic-sparkles"></i>
                    </button>
                 </div>
              </div>
              <button
                type="submit"
                className="w-10 h-10 bg-gradient-to-br from-sky-500 to-teal-600 text-white rounded-full flex-shrink-0 flex items-center justify-center disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed transition-all transform hover:scale-110 shadow-md"
                disabled={isLoading || !input.trim() || !!error}
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </footer>
        </div>
      )}
    </>
  );
};

export default AIChatWidget;