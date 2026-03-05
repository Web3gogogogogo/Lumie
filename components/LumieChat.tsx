
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, X } from 'lucide-react';
import { chatWithLumie } from '../services/geminiService';
import { content, Language } from '../utils/translations';

interface Message {
  id: string;
  role: 'user' | 'lumie';
  text: string;
}

interface LumieChatProps {
  lang: Language;
  assets?: any;
}

const STORAGE_KEY = 'lumie_chat_history';

export const LumieChat: React.FC<LumieChatProps> = ({ lang, assets }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  
  // Initialize messages from localStorage (Last 15)
  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            return parsed.slice(-15);
          }
        }
      } catch (error) {
        console.error('Error loading chat history:', error);
      }
    }
    return [];
  });

  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevLangRef = useRef(lang);

  // Save to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-15)));
      } catch (error) {
        // Silently catch quota errors if storage is full from user uploads
        console.warn('Failed to save chat history to localStorage:', error);
      }
    }
  }, [messages]);

  // Initialize or update greeting when language changes
  useEffect(() => {
    // If language actually changed (user switched it), reset chat to new language greeting
    if (prevLangRef.current !== lang) {
      setMessages([
        { id: Date.now().toString(), role: 'lumie', text: content[lang].chat.greeting }
      ]);
      prevLangRef.current = lang;
    } 
    // If it's the initial load and we have no history, show greeting
    else if (messages.length === 0) {
      setMessages([
        { id: Date.now().toString(), role: 'lumie', text: content[lang].chat.greeting }
      ]);
    }
  }, [lang, messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Prepare history for the API
    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const responseText = await chatWithLumie(input, history, lang);
    
    setIsTyping(false);
    const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'lumie', text: responseText || "..." };
    setMessages(prev => [...prev, aiMsg]);
  };

  const t = content[lang].chat;

  return (
    <div className={`fixed bottom-6 ${lang === 'ar' ? 'left-6 items-start' : 'right-6 items-end'} z-[120] flex flex-col`}>
      {/* Chat Window */}
      {isOpen && (
        <div className={`mb-4 w-80 sm:w-96 h-[500px] glass-panel rounded-2xl flex flex-col shadow-2xl shadow-amber-500/10 border border-amber-500/30 overflow-hidden transition-all duration-300 ${lang === 'ar' ? 'origin-bottom-left' : 'origin-bottom-right'}`}>
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-600/20 to-slate-900/50 p-4 flex justify-between items-center border-b border-amber-500/20">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse shadow-[0_0_8px_#fbbf24]"></div>
              <span className="font-semibold text-amber-50">{t.title}</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? (lang === 'ar' ? 'justify-start' : 'justify-end') : (lang === 'ar' ? 'justify-end' : 'justify-start')}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-slate-700 text-white ' + (lang === 'ar' ? 'rounded-bl-none' : 'rounded-br-none')
                    : 'bg-amber-500/10 text-amber-50 border border-amber-500/20 shadow-[0_0_10px_rgba(251,191,36,0.05)] ' + (lang === 'ar' ? 'rounded-br-none' : 'rounded-bl-none')
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className={`flex ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                <div className="bg-amber-500/10 p-3 rounded-2xl flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-amber-500/20 bg-slate-900/80">
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.placeholder}
                className="flex-1 bg-slate-800/50 text-white text-sm rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-amber-500/50 border border-transparent focus:border-amber-500/30 transition-all placeholder-slate-500 text-start"
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
              />
              <button 
                onClick={handleSend}
                className="p-2 bg-amber-500 text-slate-900 rounded-xl hover:bg-amber-400 transition-all shadow-[0_0_10px_rgba(251,191,36,0.4)]"
              >
                <Send size={18} className={lang === 'ar' ? 'rotate-180' : ''} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center justify-center w-14 h-14 rounded-full bg-transparent border border-amber-500/50 shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] transition-all duration-300 overflow-hidden"
      >
        {isOpen ? (
          <X className="text-amber-400" />
        ) : (
          assets?.['chat icon.svg'] ? (
             <img src={assets['chat icon.svg']} alt="Chat" className="w-6 h-6 object-contain group-hover:rotate-12 transition-transform" />
          ) : (
            <Sparkles className="text-amber-400 group-hover:rotate-12 transition-transform" />
          )
        )}
      </button>
    </div>
  );
};
