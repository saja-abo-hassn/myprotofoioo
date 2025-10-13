import React, { useState, useEffect, useRef } from 'react';
import { getAiChat, resetAiChat } from '../services/geminiService';
import { useLocalization } from '../hooks/useLocalization';
import { marked } from 'marked';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { language, t } = useLocalization();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<any>(null);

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
  
  // Pre-initialize the chat on component mount and when language changes.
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

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      if (!chatInstance.current) {
         // Failsafe in case initialization was interrupted.
        chatInstance.current = getAiChat(language);
      }
      const stream = await chatInstance.current.sendMessageStream({ message: currentInput });
      
      let fullResponse = "";
      setMessages(prev => [...prev, { sender: 'ai', text: "" }]);

      for await (const chunk of stream) {
          if (chunk.text) {
              fullResponse += chunk.text;
              setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = { sender: 'ai', text: fullResponse };
                  return newMessages;
              });
          }
      }
    } catch (e: any) {
      console.error("AI chat error:", e);
      const errorMessage = { sender: 'ai', text: t.AI_CHAT.errorResponse } as Message;
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleChat = () => setIsOpen(!isOpen);
  
  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed right-6 z-50 w-16 h-16 bg-gradient-to-br from-sky-500 to-teal-600 text-white rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-110"
        aria-label="Toggle AI Chat"
        style={{ bottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }}
      >
        {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-robot text-2xl"></i>}
      </button>

      {isOpen && (
        <div 
          className="fixed z-50 w-[calc(100%-3rem)] max-w-sm max-h-[70vh] glass-card flex flex-col animate-fade-in-up right-6"
          style={{ bottom: 'calc(6rem + env(safe-area-inset-bottom))' }}
        >
          <header className="flex items-center justify-between p-4 border-b border-white/10">
            <h3 className="text-lg font-bold text-slate-100">{t.AI_CHAT.title}</h3>
            <button onClick={toggleChat} className="text-slate-400 hover:text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
              <i className="fas fa-times"></i>
            </button>
          </header>

          <div className="flex-1 p-4 overflow-y-auto scrollbar-thin">
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-4 animate-message-in ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-sky-600 text-white ltr:rounded-br-lg rtl:rounded-bl-lg' : 'bg-slate-700 text-slate-200 ltr:rounded-bl-lg rtl:rounded-br-lg'}`}>
                   {msg.sender === 'ai' ? (
                       <div className="markdown-content" dir="auto" dangerouslySetInnerHTML={{ __html: marked.parse(msg.text) }}/>
                   ) : (
                       <div className="whitespace-pre-wrap break-words" dir="auto">{msg.text}</div>
                   )}
                </div>
              </div>
            ))}
            {isLoading && messages.length > 0 && messages[messages.length - 1].sender === 'user' && (
              <div className="flex justify-start mb-4 animate-message-in">
                <div className="max-w-[85%] p-3 rounded-2xl bg-slate-700 text-slate-200 ltr:rounded-bl-lg rtl:rounded-br-lg">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></span>
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse [animation-delay:0.4s]"></span>
                  </div>
                </div>
              </div>
            )}
             {isLoading && messages.length === 0 && !error && (
               <div className="flex justify-center items-center h-full">
                 <p className="text-slate-400">{t.AI_CHAT.initializing}</p>
               </div>
            )}
            {error && <div className="text-red-400 text-sm bg-red-500/10 p-2 rounded-md text-center my-2">{error}</div>}
            <div ref={messagesEndRef} />
          </div>

          <footer className="p-4 border-t border-white/10">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={t.AI_CHAT.placeholder}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-full py-2 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    disabled={isLoading || !!error}
                />
              </div>
              <button
                type="submit"
                className="w-10 h-10 bg-gradient-to-br from-sky-500 to-teal-600 text-white rounded-full flex items-center justify-center disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed transition-all transform hover:scale-110"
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