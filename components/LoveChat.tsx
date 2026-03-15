
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { searchGroundedChat } from '../services/geminiService';

const LoveChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hi there! I'm your Valentine Assistant. Want to know about the best local dinner spots, romantic gift ideas, or trending date nights? Ask away! 🌹" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const { text, links } = await searchGroundedChat(input);
      const modelMsg: ChatMessage = { 
        role: 'model', 
        content: text,
        groundingLinks: links
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "Oops! My love signals got crossed. Try again? 💓" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] max-h-[800px] bg-white rounded-3xl shadow-xl overflow-hidden border border-pink-50">
      <div className="bg-pink-500 p-4 text-white flex items-center gap-3">
        <span className="text-2xl">🪄</span>
        <div>
          <h2 className="font-bold">Date Planner</h2>
          <p className="text-xs opacity-80">Powered by Google Search</p>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-4 ${msg.role === 'user' ? 'bg-pink-500 text-white rounded-br-none' : 'bg-pink-50 text-gray-800 rounded-bl-none'}`}>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</div>
              
              {msg.groundingLinks && msg.groundingLinks.length > 0 && (
                <div className="mt-3 pt-3 border-t border-pink-200">
                  <p className="text-[10px] font-bold uppercase tracking-wider mb-2 opacity-60">Sources:</p>
                  <div className="flex flex-wrap gap-2">
                    {msg.groundingLinks.map((link, lIdx) => (
                      link.web && (
                        <a 
                          key={lIdx} 
                          href={link.web.uri} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-[10px] bg-white text-pink-600 px-2 py-1 rounded border border-pink-200 hover:bg-pink-50 transition-colors flex items-center gap-1"
                        >
                          🌐 {link.web.title || 'Source'}
                        </a>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-pink-50 text-gray-400 rounded-2xl p-4 rounded-bl-none italic text-sm animate-pulse">
              Consulting the stars (and Google Search)... 🌠
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 bg-gray-50 border-t border-pink-100">
        <div className="flex gap-2">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your romantic inquiry..."
            className="flex-grow bg-white border border-pink-200 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="bg-pink-500 hover:bg-pink-600 disabled:bg-pink-300 text-white rounded-full p-3 transition-colors shadow-md shadow-pink-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoveChat;
