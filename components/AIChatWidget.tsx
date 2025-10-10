import React, { useState, useEffect, useRef } from 'react';
import { getAiChat, resetAiChat } from '../services/geminiService';
import { useLocalization } from '../hooks/useLocalization';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { language } = useLocalization();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<any>(null); // Using 'any' for Chat because of potential type issues with stream

  // Effect to reset chat when language changes or widget is opened
  useEffect(() => {
    if (isOpen) {
      resetAiChat();
      chatInstance.current = null;
      setMessages([]);
      setIsLoading(true);
      setError(null);
      initializeChat();
    }
  }, [language, isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const initializeChat = async () => {
    try {
      chatInstance.current = getAiChat();
      // Send an empty message to get the initial greeting
      const stream = await chatInstance.current.sendMessageStream({ message: "" });
      let fullResponse = "";
      setIsLoading(false);
      setMessages([{ sender: 'ai', text: '' }]);

      for await (const chunk of stream) {
        if (chunk.text) {
          fullResponse += chunk.text;
          setMessages([{ sender: 'ai', text: fullResponse }]);
        }
      }
    } catch (e: any) {
      console.error("Failed to initialize AI Chat:", e);
      if (e.message.includes("API key is not configured")) {
        setError("AI feature is disabled. API key is missing.");
      } else {
        setError("Sorry, the AI chat is currently unavailable.");
      }
      setIsLoading(false);
    }
  };


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      if (!chatInstance.current) {
        chatInstance.current = getAiChat();
      }
      
      const stream = await chatInstance.current.sendMessageStream({ message: input });
      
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
      const errorMessage = { sender: 'ai', text: "Sorry, I encountered an error. Please try again." } as Message;
      setMessages(prev => {
        const newMessages = [...prev];
        // replace the empty AI message placeholder
        if(newMessages[newMessages.length-1].sender === 'ai' && newMessages[newMessages.length-1].text === ''){
             newMessages[newMessages.length-1] = errorMessage;
        } else {
            newMessages.push(errorMessage);
        }
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };
  
  // FIX: As per guidelines, the API key must be sourced from process.env.API_KEY.
  // The widget will not render if the environment variable is not set.
  if (!process.env.API_KEY) {
      return null; // Don't render if API key is not set
  }

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-sky-500 text-white rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-110"
        aria-label="Toggle AI Chat"
      >
        {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-robot text-2xl"></i>}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 z-50 w-[calc(100%-3rem)] max-w-sm h-[60vh] bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl flex flex-col animate-fade-in-up left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6">
          <header className="flex items-center justify-between p-4 border-b border-slate-700">
            <h3 className="text-lg font-bold text-slate-100">Zee-AI Assistant</h3>
            <button onClick={toggleChat} className="text-slate-400 hover:text-white">
              <i className="fas fa-times"></i>
            </button>
          </header>

          <div className="flex-1 p-4 overflow-y-auto scrollbar-thin">
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-sky-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>
                   <div className="whitespace-pre-wrap break-words">{msg.text}</div>
                </div>
              </div>
            ))}
            {isLoading && messages.length > 0 && messages[messages.length - 1].sender === 'user' && (
              <div className="flex justify-start mb-4">
                <div className="max-w-[80%] p-3 rounded-lg bg-slate-700 text-slate-200 rounded-bl-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></span>
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse delay-150"></span>
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse delay-300"></span>
                  </div>
                </div>
              </div>
            )}
             {isLoading && messages.length === 0 && !error && (
               <div className="flex justify-center items-center h-full">
                 <p className="text-slate-400">Initializing AI assistant...</p>
               </div>
            )}
            {error && (
                <div className="flex justify-center my-4">
                    <p className="text-red-400 text-sm bg-red-500/10 p-2 rounded-md">{error}</p>
                </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <footer className="p-4 border-t border-slate-700">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-slate-700 border border-slate-600 rounded-full py-2 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
                disabled={isLoading || !!error}
              />
              <button
                type="submit"
                className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center disabled:bg-slate-600 disabled:cursor-not-allowed"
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