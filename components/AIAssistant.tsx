
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { SparklesIcon } from './icons/SparklesIcon';
import { XMarkIcon } from './icons/XMarkIcon';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hi! I am your Manga Buddy. Looking for recommendations or need a story explained?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      // Fixed: Use process.env.API_KEY directly as required by guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: 'You are an expert manga assistant named Manga Buddy. You provide detailed, enthusiastic recommendations, character analysis, and plot explanations. Keep answers concise but helpful.'
        }
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || 'Sorry, I couldn\'t process that.' }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: 'Error connecting to Gemini. Make sure your API key is correctly configured.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-highlight text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
        aria-label="Ask AI Assistant"
      >
        <SparklesIcon className="w-8 h-8" />
      </button>

      {isOpen && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-secondary shadow-2xl z-[60] flex flex-col animate-slide-in">
          <div className="p-4 border-b border-accent flex justify-between items-center bg-highlight text-white">
            <div className="flex items-center gap-2">
              <SparklesIcon className="w-5 h-5" />
              <h3 className="font-bold">Manga Buddy AI</h3>
            </div>
            <button onClick={() => setIsOpen(false)}><XMarkIcon className="w-6 h-6" /></button>
          </div>

          <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' ? 'bg-highlight text-white rounded-tr-none' : 'bg-accent/30 text-text-main rounded-tl-none border border-accent'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-accent/30 p-3 rounded-2xl rounded-tl-none animate-pulse">Thinking...</div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-accent bg-primary">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-grow bg-secondary border border-accent rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-highlight outline-none"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-highlight text-white px-4 py-2 rounded-lg hover:bg-red-500 disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
