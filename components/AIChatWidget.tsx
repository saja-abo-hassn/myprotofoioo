import React, { useState, useRef, useEffect } from 'react';
import { getAiChat } from '../services/geminiService';
import type { Chat } from '@google/genai';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

// Renders basic markdown (bold, lists) from the AI's response into styled HTML.
const MarkdownRenderer: React.FC<{ text: string }> = ({ text }) => {
    const createMarkup = () => {
        // Convert markdown-like syntax to HTML
        let html = text
            // Escape HTML to prevent XSS, just in case
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        // Bold: **text** -> <strong>text</strong>
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        // Lists: - item
        const lines = html.split('\n');
        let inList = false;
        html = lines.map(line => {
            const trimmedLine = line.trim();
            if (trimmedLine.startsWith('- ')) {
                const content = trimmedLine.substring(2).trim();
                if (!inList) {
                    inList = true;
                    // Using inline classes for styling the list
                    return `<ul class="list-disc pl-5 space-y-1">${`<li>${content}</li>`}`;
                }
                return `<li>${content}</li>`;
            } else {
                if (inList) {
                    inList = false;
                    // Wrap non-list lines in <p> for consistent spacing
                    return `</ul><p class="mt-2">${line}</p>`;
                }
                // Wrap other lines in <p> tags
                return line.trim() ? `<p>${line}</p>` : '';
            }
        }).join('');

        if (inList) {
            html += '</ul>';
        }
        
        // Clean up any empty paragraphs that might have been created
        html = html.replace(/<p><\/p>/g, '');

        return { __html: html };
    };

    return <div className="text-sm space-y-2" dangerouslySetInnerHTML={createMarkup()} />;
};


const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatInstance = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      try {
        chatInstance.current = getAiChat();
        setIsLoading(true);
        const firstMessage = "Hello! Introduce yourself.";
        
        const streamResponse = async () => {
            const result = await chatInstance.current?.sendMessageStream({ message: firstMessage });
            let text = '';
            setMessages(prev => [...prev, { sender: 'ai', text: '' }]);
            for await (const chunk of result!) {
                text += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = text;
                    return newMessages;
                });
            }
            setIsLoading(false);
        }
        streamResponse();

      } catch (error) {
        console.error("Failed to initialize AI Chat:", error);
        setMessages([{ sender: 'ai', text: 'Sorry, the AI assistant is currently unavailable.' }]);
        setIsLoading(false);
      }
    }
  }, [isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        if (!chatInstance.current) {
            throw new Error("Chat not initialized");
        }
        const result = await chatInstance.current.sendMessageStream({ message: input });
        
        let text = '';
        setMessages(prev => [...prev, { sender: 'ai', text: '' }]);

        for await (const chunk of result) {
            text += chunk.text;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].text = text;
                return newMessages;
            });
        }
    } catch (error) {
        console.error("AI chat error:", error);
        setMessages(prev => [...prev, { sender: 'ai', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-[#30a8f2] text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-3xl z-50 transition-transform transform hover:scale-110"
        aria-label="Toggle AI Chat"
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-robot'}`}></i>
      </button>

      <div className={`fixed bottom-24 right-6 w-[90vw] max-w-sm h-[70vh] max-h-[600px] bg-[#161b22] border border-[#21262d] rounded-lg shadow-2xl flex flex-col z-50 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <header className="p-4 border-b border-[#21262d] flex items-center">
          <i className="fas fa-robot text-[#30a8f2] mr-3 text-xl"></i>
          <h3 className="font-bold text-white">AI Assistant</h3>
        </header>
        
        <div className="flex-1 p-4 overflow-y-auto scrollbar-thin">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-[#30a8f2] text-white' : 'bg-[#21262d] text-[#c9d1d9]'}`}>
                   {msg.sender === 'user' 
                     ? <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                     : <MarkdownRenderer text={msg.text} />
                   }
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.sender === 'user' && (
               <div className="flex justify-start">
                 <div className="max-w-[80%] p-3 rounded-lg bg-[#21262d] text-[#c9d1d9]">
                   <i className="fas fa-spinner fa-spin"></i>
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
        
        <form onSubmit={handleSendMessage} className="p-4 border-t border-[#21262d] flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about my skills..."
            className="flex-1 bg-[#0d1117] border border-[#21262d] text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#30a8f2] transition-all"
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading || !input.trim()} className="bg-[#30a8f2] text-white p-2 rounded-md w-10 h-10 flex items-center justify-center disabled:bg-opacity-50 disabled:cursor-not-allowed">
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </>
  );
};

export default AIChatWidget;
