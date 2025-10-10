import React, { useState, useEffect, useRef } from 'react';
import { getAiChat, resetAiChat } from '../services/geminiService';
import { useLocalization } from '../hooks/useLocalization';
import { marked } from 'marked';
// FIX: Removed unused import of `config` as API key is handled by environment variables.
// import { config } from '../config';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

// Check for Web Speech API
// FIX: Cast `window` to `any` to access non-standard browser APIs `SpeechRecognition` and `webkitSpeechRecognition`.
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;
if (recognition) {
    recognition.continuous = true;
    recognition.interimResults = true;
}

const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const { language } = useLocalization();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      resetAiChat();
      chatInstance.current = null;
      setMessages([]);
      setIsLoading(true);
      setError(null);
      initializeChat();
    } else {
        if(isListening) toggleListening();
    }
  }, [language, isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const initializeChat = async () => {
    try {
      // FIX: Removed check for API key from config.ts, assuming it's set via environment variables.
      chatInstance.current = getAiChat();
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
      // FIX: Simplified error message. The specific check for a missing key is no longer needed.
      setError("Sorry, the AI chat is currently unavailable.");
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    if(isListening) toggleListening();

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      if (!chatInstance.current) chatInstance.current = getAiChat();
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
      const errorMessage = { sender: 'ai', text: "Sorry, I encountered an error. Please try again." } as Message;
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Voice Input Logic ---
  useEffect(() => {
    if (!recognition) return;
    recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript;
            } else {
                interimTranscript += event.results[i][0].transcript;
            }
        }
        setInput(finalTranscript + interimTranscript);
    };
    recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setError("Speech recognition failed. Please try again.");
        setIsListening(false);
    };
  }, []);

  const toggleListening = () => {
    if (!recognition) {
        setError("Sorry, your browser doesn't support voice recognition.");
        return;
    }
    if (isListening) {
        recognition.stop();
        setIsListening(false);
    } else {
        recognition.lang = language === 'ar' ? 'ar-EG' : 'en-US';
        recognition.start();
        setIsListening(true);
    }
  };

  const toggleChat = () => setIsOpen(!isOpen);
  
  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-sky-500 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-110"
        aria-label="Toggle AI Chat"
      >
        {isOpen ? <i className="fas fa-times text-2xl"></i> : <i className="fas fa-robot text-2xl"></i>}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 z-50 w-[calc(100%-3rem)] max-w-sm h-[70vh] glass-card flex flex-col animate-fade-in-up left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6">
          <header className="flex items-center justify-between p-4 border-b border-white/10">
            <h3 className="text-lg font-bold text-slate-100">Zee-AI Assistant</h3>
            <button onClick={toggleChat} className="text-slate-400 hover:text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
              <i className="fas fa-times"></i>
            </button>
          </header>

          <div className="flex-1 p-4 overflow-y-auto scrollbar-thin">
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-sky-600 text-white rounded-br-lg' : 'bg-slate-700 text-slate-200 rounded-bl-lg'}`}>
                   {msg.sender === 'ai' ? (
                       <div className="markdown-content" dangerouslySetInnerHTML={{ __html: marked.parse(msg.text) }}/>
                   ) : (
                       <div className="whitespace-pre-wrap break-words">{msg.text}</div>
                   )}
                </div>
              </div>
            ))}
            {isLoading && messages.length > 0 && messages[messages.length - 1].sender === 'user' && (
              <div className="flex justify-start mb-4">
                <div className="max-w-[80%] p-3 rounded-lg bg-slate-700 text-slate-200 rounded-bl-none">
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
                 <p className="text-slate-400">Initializing AI assistant...</p>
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
                    placeholder={isListening ? "Listening..." : "Ask me anything..."}
                    className="w-full bg-slate-900/80 border border-slate-700 rounded-full py-2 ps-4 pe-12 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    disabled={isLoading || !!error}
                />
                {recognition && (
                    <button type="button" onClick={toggleListening} disabled={isLoading || !!error} className={`absolute end-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full transition-colors ${isListening ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-white'}`}>
                        <i className={`fas ${isListening ? 'fa-microphone-slash' : 'fa-microphone'}`}></i>
                    </button>
                )}
              </div>
              <button
                type="submit"
                className="w-10 h-10 bg-gradient-to-br from-sky-500 to-purple-600 text-white rounded-full flex items-center justify-center disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed transition-all transform hover:scale-110"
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