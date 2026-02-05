
import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, Zap } from 'lucide-react';
import { getStudioAssistantResponse } from '../services/geminiService';
import { Message } from '../types';

export const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Unit Asisten S2P aktif. Sistem online. Ada yang bisa saya bantu terkait proyek Roblox Anda?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await getStudioAssistantResponse(messages, input);
    setMessages(prev => [...prev, { role: 'model', text: response || '' }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[1000]">
      {isOpen ? (
        <div className="w-80 md:w-96 glass-card border-[#00f2ff]/30 rounded-lg shadow-2xl overflow-hidden flex flex-col animate-scale-in">
          <div className="p-4 bg-[#00f2ff]/5 flex justify-between items-center border-b border-[#00f2ff]/20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#00f2ff] flex items-center justify-center neo-glow">
                <Bot size={16} className="text-black" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-white">UNIT ASISTEN</span>
                <span className="text-[7px] font-bold text-[#00f2ff] uppercase tracking-widest">ENCRYPTED CHANNEL</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/20 hover:text-white transition-colors">
              <X size={16} />
            </button>
          </div>
          
          <div ref={scrollRef} className="h-80 overflow-y-auto p-5 space-y-5 custom-scrollbar bg-black/60">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded text-[11px] leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-[#00f2ff] text-black font-bold' 
                    : 'bg-white/5 text-white/70 border border-white/10'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded border border-white/10 flex gap-1">
                  <div className="w-1 h-1 bg-[#00f2ff] rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-[#00f2ff] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1 h-1 bg-[#00f2ff] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-black/80 border-t border-[#00f2ff]/20">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="INPUT PROTOKOL..."
                className="flex-1 bg-white/5 border border-white/10 rounded px-4 py-2 text-[10px] focus:border-[#00f2ff] outline-none text-white tracking-widest"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-[#00f2ff] hover:bg-white p-2 rounded transition-all disabled:opacity-50 neo-glow"
              >
                <Send size={14} className="text-black" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-[#00f2ff] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 neo-glow group"
        >
          <Zap size={24} className="text-black group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  );
};
