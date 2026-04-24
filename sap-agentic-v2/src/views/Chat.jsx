import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Brain, 
  Sparkles,
  Lock,
  Settings as SettingsIcon,
  ChevronRight
} from 'lucide-react';
import markdownit from 'markdown-it';
import DOMPurify from 'dompurify';
import useStore from '../store/useStore';
import { useLLM } from '../hooks/useLLM';
import { mockDatabase } from '../data/mockDatabase';
import { TRANSLATIONS } from '../data/translations';

const md = markdownit({
  html: true,
  linkify: true,
  typographer: true
});

const MessageBubble = ({ sender, text }) => {
  const isBot = sender === 'bot';
  const htmlContent = DOMPurify.sanitize(md.render(text));
  
  return (
    <div className={`flex gap-4 p-5 rounded-2xl transition-all ${
      isBot 
        ? 'bg-sky-500/10 border border-sky-500/20' 
        : 'bg-[var(--bg-tertiary)]/50 border border-[var(--border-ui)] self-end ml-12'
    } max-w-[85%] group shadow-md`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg ${
        isBot ? 'bg-sky-500 text-white shadow-sky-500/20' : 'bg-slate-700 text-white shadow-slate-900/50'
      }`}>
        {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest leading-none">
            {isBot ? 'IncidentBot Agent' : 'User Session'}
          </span>
          {isBot && <Sparkles className="w-3 h-3 text-sky-400 opacity-50 group-hover:opacity-100 transition-opacity" />}
        </div>
        <div 
          className="text-sm leading-relaxed text-[var(--text-primary)] chat-markdown prose prose-invert prose-sm max-w-none prose-p:leading-relaxed"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>
    </div>
  );
};

const ThinkingStep = ({ text }) => (
  <div className="flex items-center gap-3 animate-in slide-in-from-left duration-300">
    <div className="w-6 h-6 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
      <div className="w-1.5 h-1.5 bg-current rounded-full animate-pulse"></div>
    </div>
    <span className="text-[11px] font-bold text-sky-500 uppercase tracking-widest leading-none opacity-80">{text}</span>
  </div>
);

const Chat = () => {
  const { t, apiKey, llmProvider } = useStore();
  const [messages, setMessages] = useState([
    { sender: 'bot', text: TRANSLATIONS['es'].chat_initial_1 }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingSteps, setThinkingSteps] = useState([]);
  const { sendMessage } = useLLM();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSend = async (customText = null) => {
    const text = customText || input;
    if (!text.trim()) return;

    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);
    setThinkingSteps([]);

    // Determinar respuesta simulada o real
    let responseText = "";
    if (!apiKey) {
      // Mock logic
      const prompt = text.toLowerCase();
      let mockType = 'default';
      if (prompt.includes('bloqueo') || prompt.includes('locked')) mockType = 'locked';
      if (prompt.includes('sm50') || prompt.includes('priv')) mockType = 'sm50';
      
      const mock = mockDatabase.chatResponses[mockType];
      
      // Simulate thinking steps
      for (const step of mock.thinking) {
        setThinkingSteps(prev => [...prev, step]);
        await new Promise(r => setTimeout(r, 800));
      }
      
      responseText = mock.response;
    } else {
      // Real LLM call
      try {
        setThinkingSteps([{ text: 'Connecting to SAP Brain LLM...' }]);
        const result = await sendMessage(text);
        responseText = result;
      } catch (e) {
        responseText = "Error conectando con el servicio de IA: " + e.message;
      }
    }

    setMessages(prev => [...prev, { sender: 'bot', text: responseText }]);
    setIsThinking(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-14rem)] animate-in fade-in duration-500">
      {/* Header View */}
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight uppercase tracking-tight">{t('page_chat_title')}</h1>
          <p className="text-[var(--text-secondary)] mt-1">{t('page_chat_subtitle')}</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-ui)] text-[10px] font-bold text-[var(--text-secondary)]">
          <Lock className="w-3 h-3" />
          {apiKey ? 'CONNECTED TO LLM' : 'MOCK MODE'}
        </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 bg-[var(--bg-secondary)] border border-[var(--border-ui)] rounded-2xl overflow-hidden flex flex-col shadow-2xl relative">
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 scrollbar-thin scrollbar-thumb-[var(--border-ui)]">
          {messages.map((m, i) => (
            <MessageBubble key={i} sender={m.sender} text={m.text} />
          ))}

          {isThinking && (
            <div className="bg-sky-500/5 border border-dashed border-sky-500/20 rounded-2xl p-6 self-start max-w-[70%] ml-12 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-sky-400 animate-pulse" />
                <span className="text-[10px] font-bold text-sky-500 uppercase tracking-widest leading-none">{t('thinking_label')}</span>
              </div>
              <div className="space-y-3">
                {thinkingSteps.map((s, i) => (
                  <ThinkingStep key={i} text={s.text} />
                ))}
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0">
                    <div className="w-1 h-1 bg-sky-400 rounded-full animate-bounce"></div>
                  </div>
                  <div className="h-2 w-32 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                    <div className="h-full bg-sky-500/30 animate-shimmer" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,174,239,0.2), transparent)', backgroundSize: '200% 100%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions & Input */}
        <div className="p-6 bg-[var(--bg-tertiary)]/10 border-t border-[var(--border-ui)]">
          <div className="flex gap-2 mb-4 flex-wrap">
            <button
              onClick={() => handleSend("User locked in SAP SU01")}
              className="px-3 py-1.5 rounded-lg bg-[var(--bg-tertiary)]/50 border border-[var(--border-ui)] text-[10px] font-bold text-[var(--text-secondary)] hover:text-sky-400 hover:bg-sky-500/10 hover:border-sky-500/30 transition-all flex items-center gap-2 uppercase tracking-widest"
            >
              <Lock className="w-3 h-3" /> 🔒 Locked User
            </button>
            <button
              onClick={() => handleSend("SM50 process in PRIV state")}
              className="px-3 py-1.5 rounded-lg bg-[var(--bg-tertiary)]/50 border border-[var(--border-ui)] text-[10px] font-bold text-[var(--text-secondary)] hover:text-sky-400 hover:bg-sky-500/10 hover:border-sky-500/30 transition-all flex items-center gap-2 uppercase tracking-widest"
            >
              <SettingsIcon className="w-3 h-3" /> ⚙️ SM50 Hung
            </button>
          </div>

          <div className="relative group">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type message to agent..."
              className="w-full bg-[var(--bg-primary)] border border-[var(--border-ui)] rounded-xl py-3.5 pl-5 pr-14 text-sm text-[var(--text-primary)] focus:outline-none focus:border-sky-500/50 transition-all shadow-inner"
            />
            <button 
              onClick={() => handleSend()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-sky-500 text-white flex items-center justify-center hover:bg-sky-400 active:scale-95 transition-all shadow-[0_4px_15px_rgba(0,174,239,0.3)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-3 text-[10px] text-[var(--text-secondary)]/60 text-center font-bold uppercase tracking-widest leading-none">
            AI can make mistakes. Verify critical actions in SAP transaction consoles.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chat;
